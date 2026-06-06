#!/usr/bin/env python3
import argparse
import json
import statistics
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import server

REPORT_PATH = ROOT / "output" / "rejudge_report.json"


def paper_to_entry(paper):
    return {
        "id": paper.get("version")
        and f"{paper.get('id')}v{str(paper.get('version')).lstrip('v')}"
        or paper.get("id", ""),
        "baseId": paper.get("id", ""),
        "title": paper.get("title", ""),
        "url": paper.get("url", ""),
        "published": paper.get("submitted", ""),
        "updated": paper.get("updated", ""),
        "summaryRaw": " ".join(paper.get("summary", []) or []),
        "authors": paper.get("authors", []),
        "categories": [],
        "comment": paper.get("updateNote", ""),
    }


def find_provider(name):
    for provider in server.load_judge_config()["providers"]:
        if name == "first" or provider["name"] == name:
            return provider
    raise SystemExit(f"provider not found or disabled: {name}")


def entry_for_paper(paper, use_original):
    if use_original:
        return server.get_entry(paper.get("id", ""))
    return paper_to_entry(paper)


def judge_one(provider, paper, use_original):
    started = time.perf_counter()
    try:
        entry = entry_for_paper(paper, use_original)
        fields = server.detect_fields(entry)
        heuristic_score = server.quality_score(entry)
        data = server.call_openai_compatible(provider, server.judge_prompt(entry, fields, heuristic_score))
        judgement = server.normalize_judgement(data, provider, entry, fields, heuristic_score, {})
        elapsed = time.perf_counter() - started
        return {
            "ok": True,
            "id": paper.get("id"),
            "title": paper.get("title"),
            "elapsed": elapsed,
            "fields": fields,
            "entry": entry,
            "judgement": judgement,
        }
    except Exception as exc:
        elapsed = time.perf_counter() - started
        return {
            "ok": False,
            "id": paper.get("id"),
            "title": paper.get("title"),
            "elapsed": elapsed,
            "error": str(exc),
        }


def summarize(results):
    ok_times = [item["elapsed"] for item in results if item.get("ok")]
    all_times = [item["elapsed"] for item in results]
    return {
        "total": len(results),
        "ok": sum(1 for item in results if item.get("ok")),
        "failed": sum(1 for item in results if not item.get("ok")),
        "avg_success_seconds": round(statistics.mean(ok_times), 2) if ok_times else None,
        "median_success_seconds": round(statistics.median(ok_times), 2) if ok_times else None,
        "min_success_seconds": round(min(ok_times), 2) if ok_times else None,
        "max_success_seconds": round(max(ok_times), 2) if ok_times else None,
        "avg_all_seconds": round(statistics.mean(all_times), 2) if all_times else None,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--provider", default="first")
    parser.add_argument("--concurrency", type=int, default=3)
    parser.add_argument("--timeout", type=int, default=120)
    parser.add_argument("--limit", type=int, default=0)
    parser.add_argument("--ids", default="")
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--original", action="store_true")
    parser.add_argument("--report", default="")
    args = parser.parse_args()

    provider = find_provider(args.provider)
    provider = dict(provider)
    provider["timeout"] = args.timeout

    papers = server.load_papers()
    if args.ids:
        wanted = {item.strip() for item in args.ids.split(",") if item.strip()}
        papers = [paper for paper in papers if paper.get("id") in wanted]
    if args.limit:
        papers = papers[: args.limit]

    started_at = datetime.now(timezone.utc).isoformat()
    print(f"rejudging {len(papers)} papers with {provider['name']} / {provider['model']}, concurrency={args.concurrency}, timeout={args.timeout}s, original={args.original}", flush=True)

    results = []
    by_id = {paper.get("id"): paper for paper in papers}
    with ThreadPoolExecutor(max_workers=max(1, args.concurrency)) as executor:
        futures = [executor.submit(judge_one, provider, paper, args.original) for paper in papers]
        for index, future in enumerate(as_completed(futures), 1):
            result = future.result()
            results.append(result)
            status = "ok" if result.get("ok") else "failed"
            print(f"[{index}/{len(papers)}] {status} {result.get('id')} {result.get('elapsed'):.2f}s", flush=True)
            if args.write and result.get("ok"):
                paper = by_id.get(result["id"])
                if paper:
                    judgement = result["judgement"]
                    entry = result.get("entry") or {}
                    paper["judge"] = judgement
                    paper["score"] = judgement["overall"]
                    paper["quality"] = judgement["grade"]
                    paper["fields"] = result.get("fields") or paper.get("fields", [])
                    paper["authors"] = entry.get("authors") or paper.get("authors", [])
                    paper["submitted"] = (entry.get("published") or paper.get("submitted", ""))[:10]
                    paper["updated"] = (entry.get("updated") or paper.get("updated", ""))[:10]
                    paper["abstract"] = entry.get("summaryRaw") or paper.get("abstract", "")
                    paper["why"] = judgement.get("recommendation") or judgement.get("why_read") or paper.get("why", "")
                    paper["verdict"] = judgement.get("recommendation") or judgement.get("why_read") or paper.get("verdict", "")

    if args.write:
        all_papers = server.load_papers()
        updated = {paper.get("id"): paper for paper in papers}
        for index, paper in enumerate(all_papers):
            if paper.get("id") in updated:
                all_papers[index] = updated[paper.get("id")]
        server.save_papers(all_papers)

    report = {
        "started_at": started_at,
        "finished_at": datetime.now(timezone.utc).isoformat(),
        "provider": provider["name"],
        "model": provider["model"],
        "concurrency": args.concurrency,
        "timeout": args.timeout,
        "write": args.write,
        "summary": summarize(results),
        "results": results,
    }
    report_path = Path(args.report) if args.report else REPORT_PATH
    if not report_path.is_absolute():
        report_path = ROOT / report_path
    report_path.parent.mkdir(exist_ok=True)
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report["summary"], ensure_ascii=False, indent=2), flush=True)
    print(f"report: {report_path}", flush=True)


if __name__ == "__main__":
    main()
