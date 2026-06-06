# arXiv Reading Desk

本地论文摘要站点。直接打开 `index.html` 可以浏览已有数据；如果要使用随机抓取、导入和 PDF 下载，请运行本地服务。

```bash
python3 server.py
```

然后打开：

```text
http://127.0.0.1:8765/
```

更推荐使用后台启动脚本，它会写入 `output/server.pid` 和 `output/server.log`：

```bash
python3 start_server.py
```

停止服务：

```bash
python3 stop_server.py
```

## 数据入口

论文数据主要在 `data/papers.json`，同时会同步生成 `data/papers.js` 作为静态浏览 fallback：

- `date` 控制主页日期分组。
- `fields` 控制领域筛选，页面会自动收集所有领域，不需要改代码。
- `isNewVersion` 为 `true` 时会显示“新版本”，并读取 `updateNote`。
- `math` 中可以写 LaTeX，例如 `$O(n \\log n)$` 或 `$$x = A^{-1}b$$`。

后续自动化可以调用本地服务写入 `data/papers.json`，或直接追加数据后同步 `data/papers.js`。

PDF 会下载到 `pdfs/`。如果直连 arXiv PDF 超时，服务会尝试 `127.0.0.1:7897` 代理。

## 模型评分配置

随机候选和导入流程支持调用 OpenAI-compatible Chat Completions 接口做结构化论文评分。真实配置文件是：

```text
config/llm_judges.toml
```

先复制模板：

```bash
cp config/llm_judges.example.toml config/llm_judges.toml
```

然后按需填写：

```toml
[settings]
enabled = true
timeout = 60
temperature = 0.1
max_tokens = 900

[settings.weights]
topic_fit = 1.2
system_contribution = 1.4
evidence_strength = 1.3
novelty = 0.9
practical_value = 1.2
credibility = 0.8
risk = 0.9

[[providers]]
name = "primary"
enabled = true
base_url = "https://api.example.com/v1"
api_key_env = "ARXIV_JUDGE_API_KEY"
api_key = ""
model = "your-model"
```

`providers` 会按文件里的顺序依次尝试；前一个不可用时会自动 fallback 到下一个。`base_url` 填到 `/v1` 即可，服务会自动请求 `/chat/completions`。推荐用 `api_key_env` 从环境变量读取密钥；如果要直接写 `api_key`，不要分享这个文件。

模型会输出并缓存分项评分：

- `topic_fit`：与你关注方向的贴合度
- `system_contribution`：系统/工程贡献强度
- `evidence_strength`：实验、实现、baseline、规模等证据强度
- `novelty`：新意
- `practical_value`：实践或研究启发价值
- `credibility`：可见可信信号
- `risk`：标题党、实验弱、不可复现等风险

网页会优先展示模型返回的详细推荐判断：

- `recommendation`：放在卡片“推荐原因”里的完整判断
- `reasoning`：解释为什么这样评分，尤其是高分项和扣分项
- `strengths`：优势信号
- `weaknesses`：风险或扣分点
- `reading_checklist`：打开 PDF 时优先核查的问题

如果没有配置模型，或者所有 provider 都失败，系统会退回本地启发式评分。
