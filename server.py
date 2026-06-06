#!/usr/bin/env python3
import json
import os
import random
import re
import subprocess
import socket
import sys
import time
import tomllib
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import date, datetime, timedelta, timezone
from hashlib import sha1
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
DATA_JSON = DATA_DIR / "papers.json"
DATA_JS = DATA_DIR / "papers.js"
BRIEF_CACHE_JSON = DATA_DIR / "brief_cache.json"
JUDGE_CACHE_JSON = DATA_DIR / "judge_cache.json"
JUDGE_CONFIG = ROOT / "config" / "llm_judges.toml"
PDF_DIR = ROOT / "pdfs"
ARXIV_API = "https://export.arxiv.org/api/query"
BRIEF_MODEL = "god-liao/gpt-5.5"
JUDGE_PROMPT_VERSION = "judge-v3"
TOPIC_CATEGORIES = {
    "all": ["cs.DC", "cs.NI", "cs.OS", "cs.DB", "cs.PF", "cs.SE", "cs.AI", "cs.LG", "cs.CL", "stat.ML"],
    "systems": ["cs.DC", "cs.NI", "cs.OS", "cs.DB", "cs.PF", "cs.SE"],
    "ai": ["cs.AI", "cs.LG", "cs.CL", "stat.ML"],
}


def ensure_storage():
    DATA_DIR.mkdir(exist_ok=True)
    PDF_DIR.mkdir(exist_ok=True)
    if not DATA_JSON.exists():
        if DATA_JS.exists():
            try:
                script = (
                    "const fs=require('fs'),vm=require('vm');"
                    f"const code=fs.readFileSync({json.dumps(str(DATA_JS))},'utf8');"
                    "const sandbox={window:{}};vm.createContext(sandbox);vm.runInContext(code,sandbox);"
                    "process.stdout.write(JSON.stringify(sandbox.window.ARXIV_PAPERS||[],null,2));"
                )
                raw = subprocess.check_output(["node", "-e", script], text=True)
                DATA_JSON.write_text(raw + "\n", encoding="utf-8")
            except Exception:
                DATA_JSON.write_text("[]\n", encoding="utf-8")
        else:
            DATA_JSON.write_text("[]\n", encoding="utf-8")


def load_papers():
    ensure_storage()
    return json.loads(DATA_JSON.read_text(encoding="utf-8"))


def save_papers(papers):
    DATA_JSON.write_text(json.dumps(papers, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    DATA_JS.write_text("window.ARXIV_PAPERS = " + json.dumps(papers, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")


def load_brief_cache():
    ensure_storage()
    if not BRIEF_CACHE_JSON.exists():
        return {}
    try:
        return json.loads(BRIEF_CACHE_JSON.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {}


def save_brief_cache(cache):
    DATA_DIR.mkdir(exist_ok=True)
    BRIEF_CACHE_JSON.write_text(json.dumps(cache, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def load_judge_cache():
    ensure_storage()
    if not JUDGE_CACHE_JSON.exists():
        return {}
    try:
        return json.loads(JUDGE_CACHE_JSON.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {}


def save_judge_cache(cache):
    DATA_DIR.mkdir(exist_ok=True)
    JUDGE_CACHE_JSON.write_text(json.dumps(cache, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def brief_cache_key(entry):
    text = "\n".join([
        BRIEF_MODEL,
        entry.get("baseId", ""),
        entry.get("title", ""),
        entry.get("summaryRaw", ""),
    ])
    return sha1(text.encode("utf-8")).hexdigest()


def judge_cache_key(entry, fields):
    text = "\n".join([
        JUDGE_PROMPT_VERSION,
        entry.get("baseId", ""),
        entry.get("id", ""),
        entry.get("title", ""),
        entry.get("summaryRaw", ""),
        entry.get("comment", ""),
        ",".join(fields),
    ])
    return sha1(text.encode("utf-8")).hexdigest()


def clean(value):
    return " ".join((value or "").replace("\n", " ").split())


def send_json(handler, payload, status=200):
    raw = json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(raw)))
    handler.end_headers()
    handler.wfile.write(raw)


def read_body(handler):
    length = int(handler.headers.get("Content-Length", "0"))
    if length == 0:
        return {}
    return json.loads(handler.rfile.read(length).decode("utf-8"))


def fetch_url(url, timeout=35, proxy=False):
    cmd = [
        "curl", "-L", "-sS", "--max-time", str(timeout),
        "-A", "local-arxiv-reading-desk/0.2 (personal research briefing)",
    ]
    if proxy:
        cmd.extend(["--proxy", "http://127.0.0.1:7897"])
    cmd.append(url)
    try:
        return subprocess.check_output(cmd, stderr=subprocess.STDOUT)
    except subprocess.CalledProcessError as exc:
        raise urllib.error.URLError(exc.output.decode("utf-8", errors="ignore") or str(exc))


def query_arxiv(search_query, start=0, max_results=50, sort_by="lastUpdatedDate"):
    params = urllib.parse.urlencode({
        "search_query": search_query,
        "start": start,
        "max_results": max_results,
        "sortBy": sort_by,
        "sortOrder": "descending",
    })
    return parse_feed(fetch_url(f"{ARXIV_API}?{params}"))


def get_entry(arxiv_id):
    try:
      entries = query_arxiv(f"id:{arxiv_id}", max_results=1)
      if entries:
          return entries[0]
    except Exception as exc:
      print(f"api detail failed {arxiv_id}: {exc}", file=sys.stderr)
    return scrape_abs(arxiv_id)


def parse_feed(raw):
    ns = {"a": "http://www.w3.org/2005/Atom", "arxiv": "http://arxiv.org/schemas/atom"}
    root = ET.fromstring(raw)
    entries = []
    for item in root.findall("a:entry", ns):
        full_id = item.findtext("a:id", default="", namespaces=ns).rsplit("/abs/", 1)[-1]
        base_id = full_id.split("v", 1)[0]
        authors = [
            clean(author.findtext("a:name", default="", namespaces=ns))
            for author in item.findall("a:author", ns)
        ]
        categories = [cat.attrib.get("term", "") for cat in item.findall("a:category", ns)]
        entries.append({
            "id": full_id,
            "baseId": base_id,
            "title": clean(item.findtext("a:title", default="", namespaces=ns)),
            "url": f"https://arxiv.org/abs/{base_id}",
            "pdfRemote": f"https://arxiv.org/pdf/{base_id}",
            "published": item.findtext("a:published", default="", namespaces=ns),
            "updated": item.findtext("a:updated", default="", namespaces=ns),
            "summaryRaw": clean(item.findtext("a:summary", default="", namespaces=ns)),
            "authors": authors,
            "categories": categories,
            "comment": clean(item.findtext("arxiv:comment", default="", namespaces=ns)),
        })
    return entries


def topic_query(topic):
    cats = TOPIC_CATEGORIES.get(topic, TOPIC_CATEGORIES["all"])
    return "(" + " OR ".join(f"cat:{cat}" for cat in cats) + ")"


def is_recent_enough(entry):
    cutoff = datetime.now(timezone.utc) - timedelta(days=365 * 3)
    stamp = entry.get("published") or entry.get("updated") or ""
    try:
        return datetime.fromisoformat(stamp.replace("Z", "+00:00")) >= cutoff
    except ValueError:
        return True


def detect_fields(entry):
    text = " ".join([entry.get("title", ""), entry.get("summaryRaw", ""), entry.get("comment", "")])
    categories = set(entry.get("categories", []))
    rules = [
        ("RDMA", r"\b(RDMA|RoCE|InfiniBand|Slingshot|one-sided|RMA)\b"),
        ("Networking", r"\b(datacenter|data center|congestion|packet|switch|traffic|RDMA|RoCE|InfiniBand)\b"),
        ("Distributed Training", r"distributed training|all-reduce|collective|parallel training|pipeline parallel"),
        ("LLM", r"\bLLM(s)?\b|large language model|language model|multi-agent reasoning|\bRAG\b|retrieval augmented|in-context learning"),
        ("Storage", r"storage|file system|filesystem|key-value|KV store|object store|database"),
        ("Memory", r"\b(NUMA|CXL|DRAM|NVM|persistent memory|memory allocator|memory system|cache coherence)\b"),
        ("GPU", r"\bGPU\b|tensor core|CUDA|accelerator|H100|heterogeneous"),
        ("Compiler", r"compiler|code generation|optimization pass|\bIR\b|LLVM"),
        ("Systems", r"system|runtime|scheduler|operating system|kernel|cluster|serving"),
        ("Machine Learning", r"learning|model|training|inference|neural"),
    ]
    fields = [label for label, pattern in rules if re.search(pattern, text, re.I)]
    if "cs.NI" in categories and "Networking" not in fields:
        fields.append("Networking")
    if {"cs.DC", "cs.OS", "cs.PF"} & categories and "Systems" not in fields:
        fields.append("Systems")
    if {"cs.AI", "cs.LG", "cs.CL", "stat.ML"} & categories and "Machine Learning" not in fields:
        fields.append("Machine Learning")
    return fields[:7] or ["Research"]


def quality_score(entry):
    text = " ".join([entry.get("title", ""), entry.get("summaryRaw", ""), entry.get("comment", "")])
    score = 56
    strong_terms = [
        "implementation", "prototype", "library", "framework", "system", "open-source",
        "code", "benchmark", "evaluation", "experiments", "real-world", "production",
        "cluster", "nodes", "GPU", "H100", "RDMA", "InfiniBand", "Slingshot",
        "latency", "throughput", "bandwidth", "scalability", "microbenchmark", "trace",
        "ablation", "dataset"
    ]
    weak_terms = ["position paper", "survey", "preliminary", "work in progress", "vision paper", "conceptual"]
    for term in strong_terms:
        if re.search(re.escape(term), text, re.I):
            score += 4
    for term in weak_terms:
        if re.search(re.escape(term), text, re.I):
            score -= 8
    if len(entry.get("authors", [])) >= 3:
        score += 3
    if re.search(r"\b\d+(\.\d+)?\s*(x|%|nodes|GPUs|processes|TB|GB|ms|us)\b", text, re.I):
        score += 8
    return max(0, min(score, 95))


def grade(score):
    if score >= 86:
        return "A-"
    if score >= 76:
        return "B+"
    if score >= 68:
        return "B"
    return "B-"


def clamp_int(value, low=0, high=10):
    try:
        number = int(round(float(value)))
    except (TypeError, ValueError):
        number = low
    return max(low, min(high, number))


def weighted_overall(scores, weights):
    total_weight = 0
    weighted = 0
    for key, weight in weights.items():
        value = scores.get(key)
        if isinstance(value, (int, float)):
            total_weight += abs(weight)
            weighted += (10 - value if key == "risk" else value) * abs(weight)
    if not total_weight:
        return None
    return round(weighted / total_weight * 10)


def heuristic_judgement(entry, fields, score):
    abstract = entry.get("summaryRaw", "")
    text = " ".join([entry.get("title", ""), abstract, entry.get("comment", "")])
    has_impl = bool(re.search(r"implementation|prototype|library|framework|system|open-source|code", text, re.I))
    has_eval = bool(re.search(r"experiment|benchmark|evaluation|nodes|GPU|processes|trace|latency|throughput|speedup|bandwidth", text, re.I))
    has_numbers = bool(re.search(r"\b\d+(\.\d+)?\s*(x|%|nodes|GPUs|processes|TB|GB|ms|us)\b", text, re.I))
    return {
        "source": "heuristic",
        "provider": "heuristic",
        "model": "local-rules",
        "scores": {
            "topic_fit": 8 if fields and fields != ["Research"] else 5,
            "system_contribution": 8 if has_impl else 5,
            "evidence_strength": 8 if has_eval and has_numbers else 6 if has_eval else 4,
            "novelty": 6,
            "practical_value": 7 if has_impl or has_eval else 5,
            "credibility": 6 if len(entry.get("authors", [])) >= 3 else 5,
            "risk": 4 if has_eval else 6,
        },
        "overall": score,
        "grade": grade(score),
        "confidence": "low",
        "why_read": candidate_reason(entry, fields, score),
        "why_maybe_skip": "这是启发式兜底判断，只基于标题、摘要和少量关键词；需要打开 PDF 核查 baseline、实验规模和复现线索。",
        "recommendation": candidate_reason(entry, fields, score),
        "reasoning": "本地启发式评分主要依据标题、摘要、comment 中的系统实现、实验规模、性能指标和弱信号关键词；它适合做预筛，不适合替代 PDF 阅读。",
        "strengths": ["本地关键词显示主题相关", "可见到一定系统或实验信号" if has_impl or has_eval else "主题与大领域相关"],
        "weaknesses": ["未调用外部模型", "无法核查 baseline、公平性和复现细节"],
        "reading_checklist": ["看实验规模和硬件配置", "看 baseline 是否足够强", "看代码/数据/trace 是否可复现"],
        "evidence_flags": {
            "has_real_system": has_impl,
            "has_system_mechanism": has_impl,
            "has_quantitative_results": has_numbers,
            "has_strong_baseline": "unknown",
            "has_real_workload_or_trace": bool(re.search(r"real-world|production|trace|workload", text, re.I)),
            "has_reproducibility_signal": bool(re.search(r"open-source|code|artifact|dataset", text, re.I)),
            "has_clear_novelty_claim": "unknown",
            "is_survey_or_position": bool(re.search(r"survey|position paper|vision paper", text, re.I)),
        },
        "score_cap": score,
        "cap_reason": "本地启发式评分没有模型级封顶判断。",
        "uncertainty": "high",
        "evidence": ["本地关键词评分", "arXiv 元数据"],
        "error": "",
    }


def load_judge_config():
    if not JUDGE_CONFIG.exists():
        return {"enabled": False, "providers": []}
    try:
        raw = tomllib.loads(JUDGE_CONFIG.read_text(encoding="utf-8"))
    except (tomllib.TOMLDecodeError, OSError) as exc:
        print(f"judge config failed: {exc}", file=sys.stderr)
        return {"enabled": False, "providers": []}

    settings = raw.get("settings", {})
    providers = []
    for provider in raw.get("providers", []):
        if not provider.get("enabled", True):
            continue
        api_key = provider.get("api_key", "")
        api_key_env = provider.get("api_key_env", "")
        if api_key_env:
            api_key = os.environ.get(api_key_env, api_key)
        if not provider.get("base_url") or not provider.get("model") or not api_key:
            continue
        providers.append({
            "name": provider.get("name") or provider.get("model"),
            "base_url": str(provider["base_url"]).rstrip("/"),
            "api_key": api_key,
            "model": provider["model"],
            "temperature": float(provider.get("temperature", settings.get("temperature", 0.1))),
            "timeout": int(provider.get("timeout", settings.get("timeout", 60))),
            "max_tokens": int(provider.get("max_tokens", settings.get("max_tokens", 900))),
        })
    return {
        "enabled": bool(settings.get("enabled", True)) and bool(providers),
        "providers": providers,
        "weights": settings.get("weights", {}),
    }


def judge_prompt(entry, fields, heuristic_score):
    return f"""
你是一个严苛但务实的系统与 AI 论文评审助手。你的任务是给“阅读优先级”评分，不是判断真实刊会等级、CCF 等级或最终学术地位。

只允许根据给定 arXiv 元数据、标题、摘要和 comment 评分。不要编造未给出的作者机构、代码开源、实验细节、baseline、数据集、会议接收或引用情况。看不到就写 unknown，并因此保守扣分。

评分宪法：
1. 分数代表是否值得系统开发/AI 系统读者优先阅读，不代表论文已经达到 A 会/A 刊。
2. 先判断证据信号，再给分；不能因为题目热门或模型名热门而高分。
3. 摘要没有明确量化实验结果时，evidence_strength 最高 5，overall 通常不能超过 72。
4. 没有明确系统、运行时、框架、实现、协议、调度、存储、网络、编译或性能工程贡献时，system_contribution 最高 6，overall 通常不能超过 74。
5. 没有 baseline 信息或 baseline 强弱 unknown 时，risk 至少 4；如果同时没有量化结果，risk 至少 6。
6. 没有复现信号（代码、数据、trace、artifact、实现细节）不能直接判死刑，但 credibility 最高 7。
7. survey、position、vision、conceptual、benchmark-only 或纯想法论文默认降档；除非摘要显示非常强的系统贡献或高价值数据/工具。
8. venue/comment 信息只能辅助 credibility，不能替代技术贡献和实验证据。
9. A- 必须同时满足：topic_fit >= 8、system_contribution >= 8、evidence_strength >= 8、practical_value >= 8、risk <= 3，并且摘要中能看到硬证据。
10. B+ 是“值得读”，但允许有 baseline、泛化、复现或新意不确定。
11. B 是“边界候选”，主题相关但证据或贡献不够硬。
12. B- 是“默认不打扰”，除非当天没有更好的或它有特殊兴趣价值。

等级边界：
- A- / 86-95：非常值得优先读。必须有清晰系统贡献、实现或机制、强实验信号、明确实践价值和低风险。摘要层面也要能看到硬证据。
- B+ / 76-85：值得读。方向贴合，贡献明确，有一定实验或实现信号，但可能存在 baseline、泛化、复现或新意不确定。
- B / 68-75：边界候选。主题相关，有潜在价值，但证据不够强、贡献不够系统、或风险较多。
- B- / 0-67：默认不打扰。可能只是概念包装、证据弱、方向偏、缺少系统贡献，或者不适合当前阅读目标。

封顶规则：
- 如果 has_quantitative_results=false，score_cap 通常不超过 72。
- 如果 has_real_system=false 且 has_system_mechanism=false，score_cap 通常不超过 74。
- 如果 has_strong_baseline=false 或 unknown，score_cap 通常不超过 82。
- 如果 risk >= 7，score_cap 通常不超过 70。
- 如果只是新版本但没有 changelog，不因为“新版本”加分。

评分维度均为 0-10 分：
- topic_fit: 是否贴近系统开发、AI 系统、LLM 系统、分布式训练/推理、网络、存储、OS、数据库、编译、GPU/异构计算等方向。
- system_contribution: 是否有明确系统、运行时、调度、协议、框架、实现、工程机制或性能优化贡献。
- evidence_strength: 摘要中实现、实验、真实 workload、baseline、规模、消融、trace、数字指标等证据强度。
- novelty: 相对常见套路是否可能有新抽象、新机制、新经验发现或新工程路线。
- practical_value: 对工程实践、研究选题、系统设计或 benchmark 设计的启发价值。
- credibility: 仅基于可见元数据判断可信信号，例如作者数量、comment、摘要具体程度、量化结果；不知道就保守。
- risk: 0 表示风险低，10 表示很可能标题党、概念包装、实验弱、baseline 不清、泛化差或不可复现。

输出严格 JSON，不要 Markdown，不要代码块。字段必须是：
{{
  "evidence_flags": {{
    "has_real_system": true,
    "has_system_mechanism": true,
    "has_quantitative_results": true,
    "has_strong_baseline": "unknown",
    "has_real_workload_or_trace": "unknown",
    "has_reproducibility_signal": false,
    "has_clear_novelty_claim": true,
    "is_survey_or_position": false
  }},
  "score_cap": 82,
  "cap_reason": "中文，120字以内，解释封顶依据；如果不封顶也说明原因",
  "scores": {{
    "topic_fit": 0,
    "system_contribution": 0,
    "evidence_strength": 0,
    "novelty": 0,
    "practical_value": 0,
    "credibility": 0,
    "risk": 0
  }},
  "overall": 0,
  "grade": "B-",
  "confidence": "low",
  "why_read": "中文，120字以内，推荐理由摘要",
  "why_maybe_skip": "中文，120字以内，主要风险摘要",
  "recommendation": "中文，180字以内，放在网页推荐原因里的完整推荐判断",
  "reasoning": "中文，260字以内，解释为什么这样评分，必须点名分数最高和扣分最多的维度",
  "strengths": ["最多4条中文优势，每条80字以内"],
  "weaknesses": ["最多4条中文弱点或不确定性，每条80字以内"],
  "reading_checklist": ["最多4条阅读PDF时该核查的问题，每条80字以内"],
  "uncertainty": "low/medium/high",
  "evidence": ["最多4个中文证据信号"]
}}

overall 是 0-100 整数；grade 只能是 A-、B+、B、B-；confidence 只能是 low、medium、high。
overall 不得超过 score_cap，除非 cap_reason 明确说明为什么本例例外。

标题：{entry.get("title", "")}
arXiv ID：{entry.get("baseId", "")}
领域标签：{"、".join(fields)}
分类：{", ".join(entry.get("categories", []))}
作者：{", ".join(entry.get("authors", [])[:12])}
Comments：{entry.get("comment", "")}
发布时间：{entry.get("published", "")}
更新时间：{entry.get("updated", "")}
本地启发式分数：{heuristic_score}，评级：{grade(heuristic_score)}
摘要：
{entry.get("summaryRaw", "")}
""".strip()


def extract_json_object(raw):
    text = raw.strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text)
        text = re.sub(r"\s*```$", "", text)
    text = re.sub(r",\s*([}\]])", r"\1", text)
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        match = re.search(r"\{.*\}", text, re.S)
        if not match:
            raise
        repaired = re.sub(r",\s*([}\]])", r"\1", match.group(0))
        return json.loads(repaired)


def call_openai_compatible(provider, prompt, force_json=True):
    url = provider["base_url"]
    if not url.endswith("/chat/completions"):
        url += "/chat/completions"
    payload = {
        "model": provider["model"],
        "messages": [
            {"role": "system", "content": "You score research papers and return strict JSON only."},
            {"role": "user", "content": prompt},
        ],
        "temperature": provider["temperature"],
        "max_tokens": provider["max_tokens"],
    }
    if force_json:
        payload["response_format"] = {"type": "json_object"}
    raw = json.dumps(payload).encode("utf-8")
    request = urllib.request.Request(
        url,
        data=raw,
        headers={
            "Authorization": f"Bearer {provider['api_key']}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=provider["timeout"]) as response:
            body = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        if force_json and exc.code in {400, 404, 422}:
            return call_openai_compatible(provider, prompt, force_json=False)
        raise
    content = body["choices"][0]["message"]["content"]
    if not content and force_json:
        return call_openai_compatible(provider, prompt, force_json=False)
    return extract_json_object(content)


def normalize_judgement(data, provider, entry, fields, heuristic_score, weights):
    scores = data.get("scores") if isinstance(data.get("scores"), dict) else {}
    normalized_scores = {
        "topic_fit": clamp_int(scores.get("topic_fit")),
        "system_contribution": clamp_int(scores.get("system_contribution")),
        "evidence_strength": clamp_int(scores.get("evidence_strength")),
        "novelty": clamp_int(scores.get("novelty")),
        "practical_value": clamp_int(scores.get("practical_value")),
        "credibility": clamp_int(scores.get("credibility")),
        "risk": clamp_int(scores.get("risk")),
    }
    default_weights = {
        "topic_fit": 1.2,
        "system_contribution": 1.4,
        "evidence_strength": 1.3,
        "novelty": 0.9,
        "practical_value": 1.2,
        "credibility": 0.8,
        "risk": -0.9,
    }
    merged_weights = {**default_weights, **{key: float(value) for key, value in weights.items() if key in default_weights}}
    overall = data.get("overall")
    try:
        overall = int(round(float(overall)))
    except (TypeError, ValueError):
        overall = weighted_overall(normalized_scores, merged_weights)
    if overall is None:
        overall = heuristic_score
    try:
        score_cap = int(round(float(data.get("score_cap"))))
    except (TypeError, ValueError):
        score_cap = 100
    score_cap = max(0, min(100, score_cap))
    overall = min(overall, score_cap)
    overall = max(0, min(100, overall))
    flags = data.get("evidence_flags") if isinstance(data.get("evidence_flags"), dict) else {}
    evidence = data.get("evidence") if isinstance(data.get("evidence"), list) else []
    strengths = data.get("strengths") if isinstance(data.get("strengths"), list) else []
    weaknesses = data.get("weaknesses") if isinstance(data.get("weaknesses"), list) else []
    checklist = data.get("reading_checklist") if isinstance(data.get("reading_checklist"), list) else []
    why_read = clean(data.get("why_read"))[:260] or candidate_reason(entry, fields, overall)
    why_maybe_skip = clean(data.get("why_maybe_skip"))[:260] or "需要核查 PDF 中的 baseline、实验规模和复现细节。"
    recommendation = clean(data.get("recommendation"))[:420] or why_read
    reasoning = clean(data.get("reasoning"))[:520]
    if not reasoning:
        reasoning = "模型给出了结构化评分，但没有返回足够详细的评分解释；建议结合分项分数和 PDF 里的实验部分核查。"
    return {
        "source": "llm",
        "provider": provider["name"],
        "model": provider["model"],
        "scores": normalized_scores,
        "overall": overall,
        "grade": grade(overall),
        "confidence": data.get("confidence") if data.get("confidence") in {"low", "medium", "high"} else "medium",
        "why_read": why_read,
        "why_maybe_skip": why_maybe_skip,
        "recommendation": recommendation,
        "reasoning": reasoning,
        "strengths": [clean(item)[:140] for item in strengths[:4] if clean(item)],
        "weaknesses": [clean(item)[:140] for item in weaknesses[:4] if clean(item)],
        "reading_checklist": [clean(item)[:140] for item in checklist[:4] if clean(item)],
        "evidence_flags": flags,
        "score_cap": score_cap,
        "cap_reason": clean(data.get("cap_reason"))[:260] or "模型未给出明确封顶理由。",
        "uncertainty": data.get("uncertainty") if data.get("uncertainty") in {"low", "medium", "high"} else "medium",
        "evidence": [clean(item)[:120] for item in evidence[:4] if clean(item)],
        "error": "",
    }


def model_judgement(entry, fields, heuristic_score):
    fallback = heuristic_judgement(entry, fields, heuristic_score)
    config = load_judge_config()
    if not config["enabled"]:
        fallback["error"] = "未启用模型评分配置，使用本地启发式评分。"
        return fallback

    cache = load_judge_cache()
    cache_key = judge_cache_key(entry, fields)
    cached = cache.get(cache_key)
    if isinstance(cached, dict):
        cached["cached"] = True
        return cached

    prompt = judge_prompt(entry, fields, heuristic_score)
    errors = []
    for provider in config["providers"]:
        try:
            data = call_openai_compatible(provider, prompt)
            judgement = normalize_judgement(data, provider, entry, fields, heuristic_score, config.get("weights", {}))
            judgement["cached"] = False
            cache[cache_key] = judgement
            save_judge_cache(cache)
            return judgement
        except Exception as exc:
            errors.append(f"{provider['name']}: {exc}")
            print(f"judge provider failed {entry.get('baseId')} {provider['name']}: {exc}", file=sys.stderr)
    fallback["error"] = "；".join(errors) or "模型评分失败，使用本地启发式评分。"
    return fallback


def candidate_reason(entry, fields, score):
    text = " ".join([entry.get("summaryRaw", ""), entry.get("comment", "")])
    signals = []
    if re.search(r"implementation|prototype|library|framework|system", text, re.I):
        signals.append("有实现或框架信号")
    if re.search(r"experiment|benchmark|evaluation|nodes|GPU|processes|trace", text, re.I):
        signals.append("有实验/规模信号")
    if re.search(r"latency|throughput|speedup|bandwidth|scalability", text, re.I):
        signals.append("关注性能指标")
    if not signals:
        signals.append("主题与你的大领域相关")
    return f"{'、'.join(fields[:3])}；{grade(score)} 候选，{'; '.join(signals[:2])}。"


def candidate_brief(entry, fields, score):
    abstract = entry.get("summaryRaw", "")
    title = entry.get("title", "")
    field_text = "、".join(fields[:3])
    if not abstract:
        return {
            "oneLine": f"{field_text} 方向，摘要暂未抓到；建议导入前谨慎看标题和作者。",
            "problem": "摘要缺失，暂时无法判断问题设定。",
            "method": "摘要缺失，暂时无法判断方法。",
            "value": candidate_reason(entry, fields, score),
            "skepticism": "摘要缺失是风险信号，可能需要打开 arXiv 页面确认。"
        }

    sentences = re.split(r"(?<=[.!?])\s+", abstract)
    sentences = [clean(sentence) for sentence in sentences if clean(sentence)]
    first = sentences[0] if sentences else abstract[:220]
    method = " ".join(sentences[1:3]) if len(sentences) > 1 else abstract[:360]
    one_line = (
        f"{field_text} 方向。摘要显示它主要处理这个问题：{first[:180]}"
        + ("..." if len(first) > 180 else "")
    )
    value = candidate_reason(entry, fields, score)
    if re.search(r"experiment|benchmark|evaluation|nodes|GPU|processes|latency|throughput|speedup|bandwidth", abstract, re.I):
        value += " 摘要里出现实验或性能指标，值得进一步看实验设置。"
    else:
        value += " 摘要里实验信号不强，导入后要优先核查评估部分。"
    return {
        "oneLine": one_line,
        "problem": first,
        "method": method[:420] + ("..." if len(method) > 420 else ""),
        "value": value,
        "skepticism": "候选阶段只基于摘要快速判断；真正质量仍要看 PDF 里的 baseline、实验规模、代码/数据和限制。"
    }


def model_candidate_brief(entry, fields, score):
    abstract = entry.get("summaryRaw", "")
    if not abstract:
        return candidate_brief(entry, fields, score)
    cache = load_brief_cache()
    cache_key = brief_cache_key(entry)
    cached = cache.get(cache_key)
    if isinstance(cached, dict):
        cached["source"] = cached.get("source") or "model-cache"
        return cached

    prompt = f"""
你是一个严苛但务实的系统与 AI 论文筛选助手。请基于 arXiv 标题和摘要，生成中文候选解读。

要求：
- 不要照搬英文摘要，不要逐句翻译。
- 面向“系统开发者，懂 AI，但不一定懂该细分领域”的读者。
- 解释问题背景、方法直觉、为什么可能有含金量、需要怀疑什么。
- 如果摘要听起来标题党、实验弱、或只是概念包装，要明确说。
- 只根据给定信息，不要编造作者机构、实验细节、代码开源情况。
- 输出严格 JSON，不要 Markdown，不要代码块。

输出要求：
- 只输出 5 行，不要 Markdown，不要编号，不要额外解释。
- 每行必须使用下面的固定标签开头。
- 不要在内容里换行。

ONE_LINE: 一句话中文总结，80字以内
PROBLEM: 它到底想解决什么问题，尽量说人话，120字以内
METHOD: 方法/系统设计的直觉，160字以内
VALUE: 为什么可能值得看，或为什么只是边界候选，160字以内
SKEPTICISM: 阅读时最该核查的风险点，120字以内

标题：{entry.get("title", "")}
领域标签：{"、".join(fields)}
启发式评级：{grade(score)}，分数 {score}
摘要：
{abstract}
""".strip()
    try:
        output = subprocess.check_output(
            ["crush", "run", "--quiet", "--model", BRIEF_MODEL, prompt],
            text=True,
            stderr=subprocess.STDOUT,
            timeout=80,
        ).strip()
        data = parse_model_lines(output)
        required = ["oneLine", "problem", "method", "value", "skepticism"]
        if not all(isinstance(data.get(key), str) and data.get(key).strip() for key in required):
            raise ValueError("model json missing fields")
        data["source"] = "model"
        cache[cache_key] = data
        save_brief_cache(cache)
        return data
    except Exception as exc:
        print(f"model brief failed {entry.get('baseId')}: {exc}", file=sys.stderr)
        brief = candidate_brief(entry, fields, score)
        brief["source"] = "fallback"
        return brief


def parse_model_json(raw):
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        # Some local models occasionally emit literal newlines in string values.
        repaired = []
        in_string = False
        escaped = False
        for char in raw:
            if char == "\\" and in_string:
                repaired.append(char)
                escaped = not escaped
                continue
            if char == '"' and not escaped:
                in_string = not in_string
            if char in "\r\n" and in_string:
                repaired.append("\\n")
            else:
                repaired.append(char)
            if char != "\\":
                escaped = False
        return json.loads("".join(repaired))


def parse_model_lines(raw):
    labels = {
        "ONE_LINE": "oneLine",
        "PROBLEM": "problem",
        "METHOD": "method",
        "VALUE": "value",
        "SKEPTICISM": "skepticism",
    }
    data = {}
    current = None
    for raw_line in raw.splitlines():
        line = raw_line.strip().strip("-").strip()
        if not line:
            continue
        matched = False
        for label, key in labels.items():
            prefix = label + ":"
            if line.startswith(prefix):
                data[key] = line[len(prefix):].strip()
                current = key
                matched = True
                break
        if not matched and current:
            data[current] += " " + line
    missing = [key for key in labels.values() if not data.get(key)]
    if missing:
        raise ValueError("model returned incomplete labeled output: " + ",".join(missing))
    return data


def make_candidate(entry):
    fields = detect_fields(entry)
    score = quality_score(entry)
    judgement = model_judgement(entry, fields, score)
    brief = model_candidate_brief(entry, fields, score)
    return {
        "id": entry["baseId"],
        "title": entry["title"],
        "url": entry["url"],
        "fields": fields,
        "quality": judgement["grade"],
        "score": judgement["overall"],
        "heuristicScore": score,
        "reason": judgement.get("recommendation") or judgement.get("why_read") or candidate_reason(entry, fields, score),
        "judge": judgement,
        "abstract": entry.get("summaryRaw", ""),
        "brief": brief,
        "published": (entry.get("published") or "")[:10],
        "updated": (entry.get("updated") or "")[:10],
    }


def random_candidates(body):
    topic = body.get("topic", "all")
    count = max(1, min(int(body.get("count", 3)), 12))
    minimum = body.get("minimum", "B")
    threshold = {"B": 68, "B+": 76, "A-": 86}.get(minimum, 68)
    pool = scrape_recent(topic)
    seen = set()
    enriched_pool = []
    random.shuffle(pool)
    enrich_limit = min(len(pool), max(count * 4, 10))
    for entry in pool:
        if len(enriched_pool) >= enrich_limit:
            break
        if entry["baseId"] in seen or not is_recent_enough(entry):
            continue
        seen.add(entry["baseId"])
        try:
            enriched_pool.append(scrape_abs(entry["baseId"]))
            time.sleep(0.15)
        except Exception as exc:
            print(f"candidate abstract failed {entry.get('baseId')}: {exc}", file=sys.stderr)
            enriched_pool.append(entry)

    scored_entries = []
    for entry in enriched_pool:
        score = quality_score(entry)
        scored_entries.append((entry, score))

    qualified = [(entry, score) for entry, score in scored_entries if score >= threshold]
    if not qualified and minimum == "B":
        qualified = sorted(scored_entries, key=lambda item: item[1], reverse=True)[:count]
    else:
        top_window = sorted(qualified, key=lambda item: item[1], reverse=True)[:max(count * 2, count)]
        random.shuffle(top_window)
        qualified = top_window[:count]

    candidates = []
    with ThreadPoolExecutor(max_workers=min(2, max(1, len(qualified)))) as executor:
        future_map = {executor.submit(make_candidate, entry): (entry, score) for entry, score in qualified}
        for future in as_completed(future_map):
            entry, score = future_map[future]
            try:
                candidate = future.result()
            except Exception as exc:
                print(f"candidate make failed {entry.get('baseId')}: {exc}", file=sys.stderr)
                candidate = make_candidate_fallback(entry)
            candidates.append(candidate)
    random.shuffle(candidates)
    return candidates[:count]


def make_candidate_fallback(entry):
    fields = detect_fields(entry)
    score = quality_score(entry)
    judgement = heuristic_judgement(entry, fields, score)
    brief = candidate_brief(entry, fields, score)
    brief["source"] = "fallback"
    return {
        "id": entry["baseId"],
        "title": entry["title"],
        "url": entry["url"],
        "fields": fields,
        "quality": judgement["grade"],
        "score": judgement["overall"],
        "heuristicScore": score,
        "reason": judgement.get("recommendation") or judgement.get("why_read") or candidate_reason(entry, fields, score),
        "judge": judgement,
        "abstract": entry.get("summaryRaw", ""),
        "brief": brief,
        "published": (entry.get("published") or "")[:10],
        "updated": (entry.get("updated") or "")[:10],
    }


def scrape_recent(topic):
    if topic == "ai":
        paths = ["cs.AI", "cs.LG", "cs.CL"]
    elif topic == "systems":
        paths = ["cs.DC", "cs.NI", "cs.OS"]
    else:
        paths = ["cs.DC", "cs.NI", "cs.AI", "cs.LG"]
    entries = []
    for cat in paths:
        try:
            raw = fetch_url(f"https://arxiv.org/list/{cat}/recent", timeout=10).decode("utf-8", errors="ignore")
            entries.extend(parse_recent_html(raw, cat))
            time.sleep(0.3)
        except Exception as exc:
            print(f"recent scrape failed {cat}: {exc}", file=sys.stderr)
    return entries


def strip_html(value):
    value = re.sub(r"<[^>]+>", " ", value or "")
    return clean(value.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">"))


def parse_recent_html(raw, cat):
    entries = []
    for match in re.finditer(r"<dt>(.*?)</dt>\s*<dd>(.*?)</dd>", raw, re.S):
        dt, dd = match.groups()
        id_match = re.search(r'id="(\d{4}\.\d{4,5})(?:v\d+)?"', dt)
        if not id_match:
            continue
        base_id = id_match.group(1)
        title_match = re.search(r"<div class='list-title mathjax'><span class='descriptor'>Title:</span>\s*(.*?)\s*</div>", dd, re.S)
        authors_match = re.search(r"<div class='list-authors'>(.*?)</div>", dd, re.S)
        subjects_match = re.search(r"<div class='list-subjects'><span class='descriptor'>Subjects:</span>\s*(.*?)\s*</div>", dd, re.S)
        comments_match = re.search(r"<div class='list-comments mathjax'><span class='descriptor'>Comments:</span>\s*(.*?)\s*</div>", dd, re.S)
        subjects = strip_html(subjects_match.group(1) if subjects_match else cat)
        categories = re.findall(r"\((cs\.[A-Z]+|stat\.ML)\)", subjects)
        if not categories:
            categories = [cat]
        entries.append({
            "id": base_id,
            "baseId": base_id,
            "title": strip_html(title_match.group(1) if title_match else ""),
            "url": f"https://arxiv.org/abs/{base_id}",
            "pdfRemote": f"https://arxiv.org/pdf/{base_id}",
            "published": datetime.now(timezone.utc).isoformat(),
            "updated": datetime.now(timezone.utc).isoformat(),
            "summaryRaw": subjects,
            "authors": [strip_html(authors_match.group(1) if authors_match else "")],
            "categories": categories,
            "comment": strip_html(comments_match.group(1) if comments_match else ""),
        })
    return entries


def scrape_abs(arxiv_id):
    raw = fetch_url(f"https://arxiv.org/abs/{arxiv_id}", timeout=15).decode("utf-8", errors="ignore")
    def first(pattern, default=""):
        match = re.search(pattern, raw, re.S)
        return strip_html(match.group(1)) if match else default

    title = first(r'<h1 class="title mathjax">\s*<span class="descriptor">Title:</span>\s*(.*?)\s*</h1>')
    authors_raw = first(r'<div class="authors">\s*<span class="descriptor">Authors:</span>(.*?)</div>')
    abstract = first(r'<blockquote class="abstract mathjax">\s*<span class="descriptor">Abstract:</span>\s*(.*?)\s*</blockquote>')
    comments = first(r'<td class="tablecell comments mathjax">(.*?)</td>')
    subjects = first(r'<td class="tablecell subjects">(.*?)</td>')
    submitted = first(r'<div class="dateline">(.*?)</div>')
    version_match = re.search(r"<strong>\[v(\d+)\]</strong>|<strong>v(\d+)</strong>", raw)
    version = f"v{version_match.group(1) or version_match.group(2)}" if version_match else "v1"
    categories = re.findall(r"\((cs\.[A-Z]+|stat\.ML)\)", subjects)
    if not categories:
        categories = ["cs.AI"] if "language" in subjects.lower() else ["cs.DC"]
    date_match = re.search(r"Submitted on ([^\]]+)", submitted)
    published = datetime.now(timezone.utc).isoformat()
    if date_match:
        try:
            published = datetime.strptime(date_match.group(1), "%d %b %Y").replace(tzinfo=timezone.utc).isoformat()
        except ValueError:
            pass
    return {
        "id": arxiv_id + version if "v" not in arxiv_id else arxiv_id,
        "baseId": arxiv_id.split("v", 1)[0],
        "title": title or arxiv_id,
        "url": f"https://arxiv.org/abs/{arxiv_id}",
        "pdfRemote": f"https://arxiv.org/pdf/{arxiv_id}",
        "published": published,
        "updated": published,
        "summaryRaw": abstract,
        "authors": [part.strip() for part in authors_raw.split(",") if part.strip()],
        "categories": categories,
        "comment": comments,
    }


def long_intro(entry, fields, paper_grade):
    abstract = entry.get("summaryRaw", "")
    field_text = "、".join(fields[:3])
    score = quality_score(entry)
    brief = model_candidate_brief(entry, fields, score)
    if brief.get("source") == "model":
        return {
            "background": brief["problem"],
            "problem": brief["problem"],
            "method": brief["method"],
            "value": brief["value"],
            "skepticism": brief["skepticism"],
        }
    return {
        "background": (
            f"这篇论文大致落在 {field_text} 方向。可以先把它放进一个工程语境里理解："
            "作者通常不是在追求一个孤立的模型分数，而是在试图降低某类系统里的延迟、通信成本、内存压力、工程复杂度或数据治理成本。"
        ),
        "problem": (
            "它值得关注的前提是：现有方法在真实负载、真实硬件或较大规模上会遇到瓶颈。读这类论文时，不要只看标题和 claimed speedup，"
            "要看作者是否说清楚了瓶颈来自哪里，以及 baseline 是否是当前工程里真正会用的方案。"
        ),
        "method": (
            "从摘要看，作者的核心做法是：" + abstract[:650] + ("..." if len(abstract) > 650 else "")
        ),
        "value": (
            f"初步质量判断是 {paper_grade}。如果实验可信，它的含金量在于能提供一个可复用的系统抽象、实现路线或评估视角；"
            "即使最后不直接采用，也可能启发你判断类似系统工作的 benchmark 应该怎么设计。"
        ),
        "skepticism": (
            "需要怀疑和核查的点：实验规模是否只是看起来大、对比对象是否偏弱、是否只有少数数据集有效、关键优化是否依赖特殊硬件或隐藏假设、"
            "以及代码/PDF 里的细节是否足以复现。"
        ),
    }


def download_pdf(arxiv_id):
    target = PDF_DIR / f"{arxiv_id}.pdf"
    if target.exists() and target.stat().st_size > 10_000:
        return {"ok": True, "path": f"./pdfs/{arxiv_id}.pdf", "via": "cached"}
    remote = f"https://arxiv.org/pdf/{arxiv_id}"
    last_error = ""
    for proxy in (False, True):
        try:
            raw = fetch_url(remote, timeout=18, proxy=proxy)
            if not raw.startswith(b"%PDF"):
                raise ValueError("返回内容不是 PDF")
            target.write_bytes(raw)
            return {"ok": True, "path": f"./pdfs/{arxiv_id}.pdf", "via": "proxy-7897" if proxy else "direct"}
        except (urllib.error.URLError, socket.timeout, TimeoutError, ValueError) as exc:
            last_error = str(exc)
    return {"ok": False, "path": "", "fallback": remote, "error": last_error}


def import_selected(body):
    ids = body.get("ids") or []
    papers = load_papers()
    existing = {paper.get("id") for paper in papers}
    imported = []
    errors = []
    for item in ids:
        arxiv_id = str(item).strip()
        if not arxiv_id or arxiv_id in existing:
            continue
        try:
            entry = get_entry(arxiv_id)
            fields = detect_fields(entry)
            score = quality_score(entry)
            judgement = model_judgement(entry, fields, score)
            paper_grade = judgement["grade"]
            intro = long_intro(entry, fields, paper_grade)
            pdf = download_pdf(entry["baseId"])
            version_match = re.search(r"v(\d+)$", entry["id"])
            version = f"v{version_match.group(1)}" if version_match else "v1"
            paper = {
                "id": entry["baseId"],
                "title": entry["title"],
                "url": entry["url"],
                "pdfUrl": pdf.get("path") or pdf.get("fallback") or entry["pdfRemote"],
                "pdfStatus": pdf,
                "date": date.today().isoformat(),
                "submitted": (entry.get("published") or "")[:10],
                "updated": (entry.get("updated") or "")[:10],
                "version": version,
                "isNewVersion": version != "v1",
                "fields": fields,
                "authors": entry.get("authors", []),
                "quality": paper_grade,
                "score": judgement["overall"],
                "heuristicScore": score,
                "judge": judgement,
                "verdict": judgement.get("recommendation") or judgement.get("why_read") or intro["value"],
                "why": judgement.get("recommendation") or judgement.get("why_read") or candidate_reason(entry, fields, score),
                "summary": [
                    intro["background"],
                    intro["problem"],
                    intro["method"],
                    intro["value"],
                    judgement.get("why_maybe_skip") or intro["skepticism"],
                ],
                "deepIntro": intro,
                "math": "",
                "updateNote": "随机抓取导入；如需精确比较版本，需要继续抓取上一版 PDF 或版本历史。",
                "source": "random",
            }
            papers.append(paper)
            existing.add(paper["id"])
            imported.append(paper)
            time.sleep(0.5)
        except Exception as exc:
            errors.append(f"{arxiv_id}: {exc}")
    papers.sort(key=lambda paper: (paper.get("date", ""), paper.get("id", "")), reverse=True)
    save_papers(papers)
    return {"imported": imported, "errors": errors}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.path == "/api/papers":
            send_json(self, load_papers())
            return
        super().do_GET()

    def do_POST(self):
        try:
            body = read_body(self)
            if self.path == "/api/random":
                send_json(self, {"candidates": random_candidates(body)})
                return
            if self.path == "/api/import":
                send_json(self, import_selected(body))
                return
            send_json(self, {"error": "unknown endpoint"}, 404)
        except Exception as exc:
            send_json(self, {"error": str(exc)}, 500)

    def log_message(self, fmt, *args):
        try:
            sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), fmt % args))
            sys.stderr.flush()
        except (BrokenPipeError, OSError):
            # The service is often launched from short-lived Codex sessions. If
            # that session closes, stderr can disappear; request handling should
            # keep working anyway.
            pass


def main():
    ensure_storage()
    if not DATA_JSON.exists() and DATA_JS.exists():
        pass
    port = int(os.environ.get("PORT", "8765"))
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"arXiv Reading Desk: http://127.0.0.1:{port}/")
    server.serve_forever()


if __name__ == "__main__":
    main()
