window.ARXIV_PAPERS = [
  {
    "id": "2606.05933",
    "title": "Beyond Greedy Chunking: SLO-Aware Sliding-Window Scheduling for LLM Inference",
    "url": "https://arxiv.org/abs/2606.05933",
    "pdfUrl": "./pdfs/2606.05933.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05933.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-06",
    "submitted": "2026-06-04",
    "updated": "2026-06-04",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "LLM",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Yuansheng Chen",
      "Yue Zhang",
      "Xuan Mo",
      "Weigang Wu",
      "Jialun Li"
    ],
    "quality": "B+",
    "verdict": "对做 LLM 推理服务、调度与 QoS 保障的工程与系统研究者值得一读，摘要层证据足以列入优先候选；但需在 PDF 中确认 baseline 名称、负载曲线、prefill/decode 拆分、TTFT/TPOT 指标等关键细节后再判断是否真正优于 vLLM/Sarathi/StreamingLLM 等系统。",
    "why": "对做 LLM 推理服务、调度与 QoS 保障的工程与系统研究者值得一读，摘要层证据足以列入优先候选；但需在 PDF 中确认 baseline 名称、负载曲线、prefill/decode 拆分、TTFT/TPOT 指标等关键细节后再判断是否真正优于 vLLM/Sarathi/StreamingLLM 等系统。",
    "summary": [
      "这篇论文关注在线 LLM 服务的核心矛盾：系统想提高吞吐，但用户感知的是延迟和 SLO。多请求共享 GPU 时，粗粒度输出约束很难处理请求之间的资源竞争。",
      "作者认为现有 greedy chunking 或粗粒度 batching 不够细，尤其在重负载下容易让部分请求逼近或违反 SLO。",
      "SlidingServe 用轻量 batch latency predictor 估计 batch 执行时间，再用 sliding-window 信息做动态 chunking；同时引入多级优先级排序和动态规划式 batch constructor，在多个请求接近 SLO 违规时选择当前轮该执行谁。",
      "摘要称服务容量最高提升 30%，重负载下 SLO violation 降低 16%-53%。如果实验基线强，它对推理 scheduler 设计有直接参考价值。",
      "需要核查 predictor 在不同模型、prompt/output 分布、spec decode/KV cache 策略下是否稳定，以及“advanced scheduling systems”基线是否足够强。"
    ],
    "deepIntro": {
      "background": "这篇论文关注在线 LLM 服务的核心矛盾：系统想提高吞吐，但用户感知的是延迟和 SLO。多请求共享 GPU 时，粗粒度输出约束很难处理请求之间的资源竞争。",
      "problem": "作者认为现有 greedy chunking 或粗粒度 batching 不够细，尤其在重负载下容易让部分请求逼近或违反 SLO。",
      "method": "SlidingServe 用轻量 batch latency predictor 估计 batch 执行时间，再用 sliding-window 信息做动态 chunking；同时引入多级优先级排序和动态规划式 batch constructor，在多个请求接近 SLO 违规时选择当前轮该执行谁。",
      "value": "摘要称服务容量最高提升 30%，重负载下 SLO violation 降低 16%-53%。如果实验基线强，它对推理 scheduler 设计有直接参考价值。",
      "skepticism": "需要核查 predictor 在不同模型、prompt/output 分布、spec decode/KV cache 策略下是否稳定，以及“advanced scheduling systems”基线是否足够强。"
    },
    "math": "up to 30% service capacity; 16%-53% fewer SLO violations",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 6,
        "practical_value": 8,
        "credibility": 6,
        "risk": 5
      },
      "overall": 76,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "直接面向 LLM 推理调度这一系统热点，提出 SlidingServe 并以滑窗+DP 批构造等多机制解决 SLO 保障与吞吐权衡，摘要给出 30% 容量提升和 16%-53% SLO 违例率下降的量化结果。",
      "why_maybe_skip": "未点名具体 baseline，workload/trace 细节未知，缺少代码/artifact 信号，复现可信度受限；滑窗+chunk 的思路相对主流方向偏增量。",
      "recommendation": "对做 LLM 推理服务、调度与 QoS 保障的工程与系统研究者值得一读，摘要层证据足以列入优先候选；但需在 PDF 中确认 baseline 名称、负载曲线、prefill/decode 拆分、TTFT/TPOT 指标等关键细节后再判断是否真正优于 vLLM/Sarathi/StreamingLLM 等系统。",
      "reasoning": "topic_fit 与 system_contribution 是主要加分项：系统命名清晰、四个子机制（BatchLatency Predictor、SlidingChunker、Multi-Level Priority Sorter、BatchConstructor）描述具体，含 DP 求解，属于明确系统贡献。evidence_strength 因 baseline 仅称 advanced scheduling systems、未给出 trace/真实负载、缺 artifact 而只能给 7。novelty 滑窗+chunk 组合在已有 ChunkedPrefill/FlowCon 路线上偏增量，给 6。credibility 因无代码/数据/复现信号且作者机构未披露，仅 6。综合在 82 封顶下取 76，落在 B+。",
      "strengths": [
        "系统化命名四个子组件，机制描述具体，含 DP 批构造等可工程化的设计",
        "聚焦 LLM 在线推理 SLO 保障这一真实痛点，主题贴合度高",
        "给出明确量化收益：容量提升 30%、SLO 违例率下降 16%-53%",
        "对 fairness 与 efficiency 的权衡有显式设计（Multi-Level Priority Sorter）"
      ],
      "weaknesses": [
        "baseline 仅以 advanced scheduling systems 概括，未点名 vLLM/Sarathi/StreamingLLM/FlowCon 等具体系统，难以判断比较公平性",
        "workload/trace 细节缺失，不知是合成还是真实多轮对话、是否含 prefill+decode 混合",
        "无代码/artifact/复现说明，credibility 打折",
        "滑窗+chunk 的整体抽象相对主流 ChunkedPrefill 路线偏增量，理论新颖性有限"
      ],
      "reading_checklist": [
        "PDF 中 baseline 部分是否点名 vLLM、Sarathi、DistServe、FlowCon 等并说明配置一致性",
        "是否提供 TTFT/TPOT/ITL 等标准 SLO 指标及不同请求长度分布下的曲线",
        "BatchConstructor 的 DP 复杂度、运行时开销与在线性是否给出分析",
        "是否在真实多轮对话或生产 trace 上评估，还是仅合成负载"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": "unknown",
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "baseline 强弱未明（仅称 advanced scheduling systems），按规则封顶 82；其余维度证据完整。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确给出 30% 容量提升和 16%-53% SLO 违例率下降的量化数字",
        "系统含四个具名子机制，含动态规划求解，属于硬系统贡献",
        "baseline 仅称 advanced scheduling systems，未具体命名",
        "无代码/artifact/复现信号，arXiv comment 字段为空"
      ],
      "error": ""
    },
    "score": 76,
    "abstract": "With the rapid growth of interactive applications in large language model (LLM) online services, maintaining high system throughput while ensuring user-perceived latency has become a key issue in inference scheduling. Existing LLM service systems rely on coarse-grained output constraints, making it difficult to effectively handle resource contention among multiple requests, resulting in low resource utilization efficiency and limited support for fine-grained quality of service (QoS) differentiation. We present SlidingServe, a sliding-window-driven SLO-Aware scheduling system for online LLM inference. SlidingServe designed a lightweight batch latency predictor to estimate the execution time of a batch. Based on this, SlidingServe uses SlidingChunker to combine information from the current iteration and the next iteration to achieve dynamic chunking and improve the overall system throughput while maintaining strict QoS guarantees. SlidingServe introduces Multi-Level Priority Sorter to sort candidate requests in order to balance fairness and efficiency. Additionally, when multiple requests within the same batch are at risk of SLO violating,SlidingServe introduces BatchConstructor, which uses dynamic programming to select the set of requests to execute in the current round, mitigating the SLO violation risk of critical requests.Our evaluation demonstrates that SlidingServe can improve service capacity by up to 30% compared to advanced scheduling systems under various load conditions, and further reduces the rate of SLO violation by 16%-53% under heavy-load inference mode."
  },
  {
    "id": "2606.05875",
    "title": "QCFuse: Query-Aware Cache Fusion via Compressed View for Efficient RAG Serving",
    "url": "https://arxiv.org/abs/2606.05875",
    "pdfUrl": "./pdfs/2606.05875.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05875.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-06",
    "submitted": "2026-06-04",
    "updated": "2026-06-04",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "LLM",
      "Storage",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Jianxin Yan",
      "Wangze Ni",
      "Zhenxin Li",
      "Jiabao Jin",
      "Zhitao Shen",
      "Haoyang Li",
      "Jia Zhu",
      "Peng Cheng",
      "Xuemin Lin",
      "Lei Chen",
      "Kui Ren"
    ],
    "quality": "B+",
    "verdict": "推荐阅读。QCFuse 解决了 RAG 服务中预填充阶段真实且突出的系统瓶颈，提出压缩视图下的 query-aware selector 机制，并在主流推理框架 SGLang 中完成工程实现，配合 4 个 LLM × 6 个数据集的实证。对做 LLM 推理/缓存/RAG 系统的读者有较高参考价值。需在正文中核查：消融是否充分、\"matched quality\"的具体度量、是否存在更强或更新 baseline、端到端吞吐量与显存收益、以及代码是否会开源。",
    "why": "推荐阅读。QCFuse 解决了 RAG 服务中预填充阶段真实且突出的系统瓶颈，提出压缩视图下的 query-aware selector 机制，并在主流推理框架 SGLang 中完成工程实现，配合 4 个 LLM × 6 个数据集的实证。对做 LLM 推理/缓存/RAG 系统的读者有较高参考价值。需在正文中核查：消融是否充分、\"matched quality\"的具体度量、是否存在更强或更新 baseline、端到端吞吐量与显存收益、以及代码是否会开源。",
    "summary": [
      "这篇论文关注 RAG serving 的成本：检索到的上下文会让 prefill 成为主要开销，而每次完整重算 retrieved chunks 的 KV cache 很浪费。",
      "已有 RAG cache fusion 方法在质量和效率之间两难：query-agnostic selector 快但可能漏掉相关证据，full-view query-aware selector 准但会阻塞逐层 cache-fusion pipeline。",
      "QCFuse 用 compressed-view query-aware selector：通过 chunk-anchor query probing 让 query 状态感知压缩后的 chunk anchor，再用 critical-layer profiling 找出需要 recompute 的 token，而不是做全层检查。",
      "它实现于 SGLang，在 4 个 open-weight LLM、6 个数据集上达到 full-prefill 级质量；同质量下平均 prefill speedup 为 1.7x，相比 ProphetKV 为 1.5x。",
      "需要核查 retrieval chunk 分布、长上下文/多轮 RAG 情况，以及 selector 的 profiling 成本是否会迁移到生产负载。"
    ],
    "deepIntro": {
      "background": "这篇论文关注 RAG serving 的成本：检索到的上下文会让 prefill 成为主要开销，而每次完整重算 retrieved chunks 的 KV cache 很浪费。",
      "problem": "已有 RAG cache fusion 方法在质量和效率之间两难：query-agnostic selector 快但可能漏掉相关证据，full-view query-aware selector 准但会阻塞逐层 cache-fusion pipeline。",
      "method": "QCFuse 用 compressed-view query-aware selector：通过 chunk-anchor query probing 让 query 状态感知压缩后的 chunk anchor，再用 critical-layer profiling 找出需要 recompute 的 token，而不是做全层检查。",
      "value": "它实现于 SGLang，在 4 个 open-weight LLM、6 个数据集上达到 full-prefill 级质量；同质量下平均 prefill speedup 为 1.7x，相比 ProphetKV 为 1.5x。",
      "skepticism": "需要核查 retrieval chunk 分布、长上下文/多轮 RAG 情况，以及 selector 的 profiling 成本是否会迁移到生产负载。"
    },
    "math": "SGLang; 4 LLMs; 6 datasets; 1.7x over full prefill; 1.5x over ProphetKV",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 7,
        "risk": 4
      },
      "overall": 79,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "针对 RAG 推理 prefill 瓶颈提出 QCFuse，在 SGLang 中实现，给出 1.7x/1.5x 加速并声称达到 full-prefill 质量，是面向 LLM 推理服务系统的工程优化工作。",
      "why_maybe_skip": "摘要中未给出代码/artifact 链接，仅 ProphetKV 一个明确 baseline，缺乏消融与各数据集细分指标，\"匹配质量\"的成立边界需读正文核实。",
      "recommendation": "推荐阅读。QCFuse 解决了 RAG 服务中预填充阶段真实且突出的系统瓶颈，提出压缩视图下的 query-aware selector 机制，并在主流推理框架 SGLang 中完成工程实现，配合 4 个 LLM × 6 个数据集的实证。对做 LLM 推理/缓存/RAG 系统的读者有较高参考价值。需在正文中核查：消融是否充分、\"matched quality\"的具体度量、是否存在更强或更新 baseline、端到端吞吐量与显存收益、以及代码是否会开源。",
      "reasoning": "topic_fit 最高（9）——直接命中 RAG/LLM 推理服务系统；system_contribution 8，有真实 SGLang 实现与具体机制（chunk-anchor probing、critical-layer profiling）。evidence_strength 7，摘要提供了 1.7x/1.5x 平均加速但缺少逐数据集、显存、吞吐与消融细节。novelty 7，'compressed-view query-aware' 属于合理但非颠覆的新抽象。practical_value 8，问题真实且能直接接入 SGLang。credibility 7，无 artifact 信号略扣。risk 4，baseline 全貌未知、'matched quality' 需验证。封顶 82 由 baseline 强度 unknown 与无复现信号共同决定，最终取 79 落入 B+。",
      "strengths": [
        "聚焦 RAG 推理预填充阶段这一真实且高价值的系统瓶颈，问题定义清晰。",
        "在 SGLang 中完成工程实现，属于可落地的系统级贡献而非纯算法想法。",
        "实验覆盖 4 个开源 LLM 与 6 个数据集，规模与代表性较好。",
        "相对最强质量保持 baseline（ProphetKV）有 1.5x 加速，说明并非 trivial 优化。"
      ],
      "weaknesses": [
        "摘要中未提及代码/artifact 可用性，复现信号缺失。",
        "仅明确命名 ProphetKV 一个 baseline，缺少与最新 KV cache / RAG 加速方法的对比全貌。",
        "摘要中\"达到 full-prefill 质量\"是核心论断，但未给出具体的 quality 指标数值与匹配判据。",
        "缺少显存占用、端到端吞吐、TTFT 等系统级关键指标的摘要级数字。"
      ],
      "reading_checklist": [
        "核查 chunk-anchor 选择策略、anchor 数量与 critical-layer 判定准则及其消融。",
        "核实\"matched quality\"的具体度量（如 EM/F1/LLM-judge 差距阈值）以及逐数据集结果。",
        "检查是否与最新 KV cache 压缩/跳过类方法（如 LazyKV、ChunkAttention 等）做对比。",
        "确认 SGLang 集成的工程细节：是否影响调度、显存峰值变化、端到端吞吐提升幅度。"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "has_quantitative_results=true 且有真实系统实现，但 has_strong_baseline=unknown（仅明确提及 ProphetKV 一个 baseline，未知是否还有更强/更新的 baseline），且无代码/artifact 复现信号，封顶 82。",
      "uncertainty": "medium",
      "evidence": [
        "摘要声明在 SGLang 中实现，属真实系统贡献。",
        "摘要给出 1.7x（vs full prefill）与 1.5x（vs ProphetKV）的具体加速数字。",
        "实验规模为 4 个 LLM × 6 个数据集。",
        "Baseline 描述为 'strongest quality-preserving baseline'，暗示存在多个对比但未列全。"
      ],
      "error": ""
    },
    "score": 79,
    "abstract": "Retrieval-augmented generation (RAG) improves large language model (LLM) answer quality by grounding generation in external evidence, but processing retrieved contexts makes the prefill stage a dominant serving cost. RAG cache fusion reduces this cost by reusing precomputed key-value (KV) caches for retrieved chunks and selectively recomputing tokens under the current prompt. Existing selectors, however, face a dilemma between quality and efficiency: fast query-agnostic or final-layer query-to-context selectors can miss request-relevant evidence, whereas full-view query-aware selectors require broad context and layer visibility before recomputation and therefore stall the layer-wise cache-fusion pipeline. We present QCFuse, a compressed-view query-aware selector for RAG cache fusion. QCFuse uses chunk-anchor query probing to condition user-query states on compact per-chunk anchors and critical-layer profiling to identify recomputation tokens without all-layer inspection. We implement QCFuse in SGLang and evaluate it on four open-weight LLMs across six datasets. QCFuse reaches full-prefill-level quality. At matched quality, QCFuse achieves an average prefill-time speedup of 1.7x over full prefill and 1.5x over ProphetKV, the strongest quality-preserving baseline."
  },
  {
    "id": "2606.05495",
    "title": "SET: Stream-Event-Triggered Scheduling for Efficient CUDA Graph Pipelines",
    "url": "https://arxiv.org/abs/2606.05495",
    "pdfUrl": "./pdfs/2606.05495.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05495.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-06",
    "submitted": "2026-06-03",
    "updated": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "GPU",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Zhengxiong Li",
      "Tsung-Wei Huang",
      "Umit Ogras"
    ],
    "quality": "B+",
    "verdict": "建议系统/AI 基础设施方向读者花 30–45 分钟阅读：问题定义真实、机制描述清晰（事件链、work-stealing、按流缓冲），可作为多流 CUDA 调度的工程参考。但摘要级别的加速比偏温和，且未公开具体 baseline 与 workload 名称，泛化与边界条件需在正文中重点核查。",
    "why": "建议系统/AI 基础设施方向读者花 30–45 分钟阅读：问题定义真实、机制描述清晰（事件链、work-stealing、按流缓冲），可作为多流 CUDA 调度的工程参考。但摘要级别的加速比偏温和，且未公开具体 baseline 与 workload 名称，泛化与边界条件需在正文中重点核查。",
    "summary": [
      "这篇论文处理 GPU pipeline 里一个很工程的问题：即使 kernel 已经优化，host-device synchronization 和 kernel scheduling overhead 仍会让 GPU 吃不满。",
      "作者指出现有 CUDA Graph baseline 仍可能因为调度开销低效利用 compute cores 和 copy engines，尤其是 task-parallel pipeline 有多个 in-flight jobs 时。",
      "SET 提供一个 CUDA runtime framework：用 multi-stream task-parallel programming model、event chaining 和 work stealing 提高硬件利用率，并用 graph execution flow 与 per-stream buffer 保证并发 job 的内存安全。",
      "摘要给出代表性真实 workload 上 1.15-1.44x speedup，调度开销降低 18%-54%。作为 Euro-Par 2026 接收论文，质量信号还不错。",
      "需要看它和手写 stream/event 优化、CUDA Graph capture/update、现代框架 runtime 的对比是否公平，以及 API 侵入性如何。"
    ],
    "deepIntro": {
      "background": "这篇论文处理 GPU pipeline 里一个很工程的问题：即使 kernel 已经优化，host-device synchronization 和 kernel scheduling overhead 仍会让 GPU 吃不满。",
      "problem": "作者指出现有 CUDA Graph baseline 仍可能因为调度开销低效利用 compute cores 和 copy engines，尤其是 task-parallel pipeline 有多个 in-flight jobs 时。",
      "method": "SET 提供一个 CUDA runtime framework：用 multi-stream task-parallel programming model、event chaining 和 work stealing 提高硬件利用率，并用 graph execution flow 与 per-stream buffer 保证并发 job 的内存安全。",
      "value": "摘要给出代表性真实 workload 上 1.15-1.44x speedup，调度开销降低 18%-54%。作为 Euro-Par 2026 接收论文，质量信号还不错。",
      "skepticism": "需要看它和手写 stream/event 优化、CUDA Graph capture/update、现代框架 runtime 的对比是否公平，以及 API 侵入性如何。"
    },
    "math": "1.15-1.44x speedup; 18%-54% scheduling overhead reduction",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 8,
        "risk": 4
      },
      "overall": 78,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "面向 CUDA 运行时调度开销这一真实痛点，提出事件链+work-stealing 的多流流水线与按流缓冲的图执行框架，是可落地的系统级贡献，已被 Euro-Par 接收。",
      "why_maybe_skip": "加速比仅 1.15–1.44× 且调度开销降低 18–54%，数字区间宽；baseline 仅称 SOTA 未点名，工作负载仅称 representative，泛化与可复现信号不足。",
      "recommendation": "建议系统/AI 基础设施方向读者花 30–45 分钟阅读：问题定义真实、机制描述清晰（事件链、work-stealing、按流缓冲），可作为多流 CUDA 调度的工程参考。但摘要级别的加速比偏温和，且未公开具体 baseline 与 workload 名称，泛化与边界条件需在正文中重点核查。",
      "reasoning": "最高分维度是 topic_fit（9），紧贴 GPU 运行时与调度优化，是系统读者核心关注方向；system_contribution（8）和 practical_value（8）次之，机制明确、可工程化。扣分最多的是 evidence_strength（7）与 novelty（7）：摘要虽给出量化结果，但 baseline 与 workload 均未点名，work-stealing 用于 GPU 流水线并非全新思路，且缺乏代码/artifact 复现信号，因此 risk 给到 4。综合判断为 B+ 档，约 78 分。",
      "strengths": [
        "聚焦 GPU host-device 同步与调度开销这一系统性瓶颈，工程价值明确",
        "提出事件链+work-stealing 的多流流水线与按流缓冲图执行，机制组合具体可分析",
        "已被 Euro-Par 2026 接收，具备基本同行评审背书",
        "实验覆盖调度开销（18–54%）与端到端加速（1.15–1.44×）两个维度"
      ],
      "weaknesses": [
        "加速比上限 1.44× 偏温和，场景适用性需进一步论证",
        "baseline 仅称 state-of-the-art CUDA graph，未点名具体系统（如 cudaGraph/cuStream），难判对比强度",
        "workload 仅称 representative real-world，未列具体 benchmark 名称与规模",
        "摘要未提及代码、artifact 或实现细节，复现成本与可验证性 unknown"
      ],
      "reading_checklist": [
        "具体与哪些 CUDA graph 实现对比？是否覆盖 NVIDIA 官方 cudaGraph 与已有第三方库？",
        "实验用了哪些 workload？规模与 batch 维度如何？1.15–1.44× 在哪些场景下退化或扩大？",
        "work-stealing 跨流开销是否被计入？按流缓冲对显存峰值的影响？",
        "是否提供代码或 artifact？若否，参数与调优细节是否充分以便复现？"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": "unknown",
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "摘要提到 SOTA CUDA graph baseline 但未点名具体系统或实现，且无代码/artifact 复现信号，强 baseline 强度按 unknown 处理，封顶 82。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确给出 1.15–1.44× 加速与 18–54% 调度开销降低的量化区间",
        "提出两个具体机制：多流事件链+work-stealing、按流缓冲的图执行",
        "已被 Euro-Par 2026 接收，cs.DC/cs.AR 分类与 GPU systems 主题一致",
        "未在摘要中提及代码开源、具体 baseline 名称或 workload 列表"
      ],
      "error": ""
    },
    "score": 78,
    "abstract": "Achieving peak GPU performance remains a significant challenge as the system throughput is constrained by host-device synchronization delays and kernel scheduling overheads, even with aggressive kernel optimizations and batch processing. Furthermore, existing approaches often underutilize hardware resources such as compute cores and copy engines due to scheduling overheads. To address these problems, we propose a CUDA runtime framework for task-parallel pipelines to minimize the synchronization overheads and the gap between kernel executions. The proposed solution combines two innovations: (1) a multi-stream task-parallel pipeline programming model that leverages event-chaining and work-stealing mechanisms to fully utilize available hardware resources; (2) a graph-based execution flow with per-stream buffers to ensure memory safety for multiple in-flight jobs running concurrently. Extensive evaluations on representative real-world workloads show 1.15--1.44X speedup and reduce scheduling overheads by 18--54% compared to state-of-the-art CUDA graph baselines."
  },
  {
    "id": "2606.05271",
    "title": "BIDENT: Heterogeneous Operator-level Mapping for Efficient Edge Inference",
    "url": "https://arxiv.org/abs/2606.05271",
    "pdfUrl": "./pdfs/2606.05271.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05271.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-06",
    "submitted": "2026-06-03",
    "updated": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "GPU",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Hoseok Kim",
      "Arghadip Das",
      "Soumendu Ghosh",
      "Arnab Raha",
      "Vijay Raghunathan"
    ],
    "quality": "B+",
    "verdict": "BIDENT 提出了算子级（而非模型级）异构映射的统一框架，用最短路公式在延迟与能量目标下联合调度串行、模型内并行与多模型并发。在 Intel Core Ultra 上跨 10 类模型（含 SSM/KAN/脉冲网络）取得 1.60x 模型内并行加速、190 组多模型组合 3.42x 几何均值加速及 48.2% 能量下降，证据较硬。对边缘异构推理、调度器设计、模型-硬件协同的研究与工程师值得优先读；但评估仅限单 SoC、基线未具名、无开源 artifact，建议阅读时重点核查对比对象、跨硬件泛化与开销建模。",
    "why": "BIDENT 提出了算子级（而非模型级）异构映射的统一框架，用最短路公式在延迟与能量目标下联合调度串行、模型内并行与多模型并发。在 Intel Core Ultra 上跨 10 类模型（含 SSM/KAN/脉冲网络）取得 1.60x 模型内并行加速、190 组多模型组合 3.42x 几何均值加速及 48.2% 能量下降，证据较硬。对边缘异构推理、调度器设计、模型-硬件协同的研究与工程师值得优先读；但评估仅限单 SoC、基线未具名、无开源 artifact，建议阅读时重点核查对比对象、跨硬件泛化与开销建模。",
    "summary": [
      "这篇论文关注 edge SoC 上的异构推理。现代 SoC 同时有 CPU、GPU、NPU，但很多 inference stack 仍把整个模型粗粒度放到单个处理单元，浪费异构硬件。",
      "问题在新模型结构下更明显：SSM、KAN、多阶段 VLA pipeline 的 operator 特性差异很大，没有任何单个 PU 对所有 operator 都最优。",
      "BIDENT 把 operator-to-PU assignment 建模成 weighted execution graph 上的 shortest-path 问题，既支持延迟/能耗优化，也支持顺序执行、intra-model parallelism 和多模型并发调度。",
      "它在 Intel Core Ultra SoC 上实现，覆盖 CNN、Transformer、SSM、KAN、SNN、多阶段 pipeline 等 10 个模型族；并发场景 190 个组合上几何平均 3.42x speedup，能耗平均降 48.2%。",
      "需要核查 profiling 成本、PU 间数据搬移开销、模型动态 shape 支持，以及 Intel Core Ultra 上的结论能否迁移到移动 SoC/NPU。"
    ],
    "deepIntro": {
      "background": "这篇论文关注 edge SoC 上的异构推理。现代 SoC 同时有 CPU、GPU、NPU，但很多 inference stack 仍把整个模型粗粒度放到单个处理单元，浪费异构硬件。",
      "problem": "问题在新模型结构下更明显：SSM、KAN、多阶段 VLA pipeline 的 operator 特性差异很大，没有任何单个 PU 对所有 operator 都最优。",
      "method": "BIDENT 把 operator-to-PU assignment 建模成 weighted execution graph 上的 shortest-path 问题，既支持延迟/能耗优化，也支持顺序执行、intra-model parallelism 和多模型并发调度。",
      "value": "它在 Intel Core Ultra SoC 上实现，覆盖 CNN、Transformer、SSM、KAN、SNN、多阶段 pipeline 等 10 个模型族；并发场景 190 个组合上几何平均 3.42x speedup，能耗平均降 48.2%。",
      "skepticism": "需要核查 profiling 成本、PU 间数据搬移开销、模型动态 shape 支持，以及 Intel Core Ultra 上的结论能否迁移到移动 SoC/NPU。"
    },
    "math": "Intel Core Ultra; 10 model families; 190 multi-model combinations; 3.42x geomean speedup; 48.2% energy reduction",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 8,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 7,
        "risk": 4
      },
      "overall": 80,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "在真实 Intel Core Ultra SoC 上实现算子级异构调度，覆盖 CNN/Transformer/SSM/KAN/脉冲/多阶段 10 类模型与 190 种多模型组合，给出延迟与能量双目标量化结果，方向贴合边缘 AI 系统。",
      "why_maybe_skip": "基线未具名，仅用'prior work'概括，最强对手是单 PU 映射还是已有异构调度器不清楚；仅在单款 SoC 上评估，且无代码/artifact 公开信号。",
      "recommendation": "BIDENT 提出了算子级（而非模型级）异构映射的统一框架，用最短路公式在延迟与能量目标下联合调度串行、模型内并行与多模型并发。在 Intel Core Ultra 上跨 10 类模型（含 SSM/KAN/脉冲网络）取得 1.60x 模型内并行加速、190 组多模型组合 3.42x 几何均值加速及 48.2% 能量下降，证据较硬。对边缘异构推理、调度器设计、模型-硬件协同的研究与工程师值得优先读；但评估仅限单 SoC、基线未具名、无开源 artifact，建议阅读时重点核查对比对象、跨硬件泛化与开销建模。",
      "reasoning": "主题贴合度最高（topic_fit 9）：直接面向边缘异构 SoC 上的推理调度，是系统+ML 交叉热点。系统贡献次高（system_contribution 8）：有真实硬件实现、统一调度公式、多种执行模式。证据强度 8：模型族覆盖面广、组合规模大、多指标齐全，但扣分在基线未具名。新颖性 7：算子级粒度是有意义的抽象升级，最短路本身是成熟方法。credibility 7：无 artifact、基线模糊、单 SoC。封顶 82 来自基线 unknown，overall 80 处于 B+ 区间。",
      "strengths": [
        "在真实 Intel Core Ultra SoC 上实现，覆盖 CPU/GPU/NPU 三种 PU，硬件信号真实",
        "将串行、模型内并行、多模型并发统一为最短路调度问题，抽象干净且支持延迟/能量双目标",
        "模型覆盖广：CNN、Transformer、SSM、KAN、脉冲网络及多阶段 VLA 流水线，190 种多模型组合规模可观",
        "量化结果具体：1.60x 模型内并行、3.42x 多模型并发几何均值加速、48.2% 能量下降"
      ],
      "weaknesses": [
        "基线仅用'prior model-specific heuristics or coarse-grained partitioning'概括，未具名也未给强弱对比",
        "评估限于单款 SoC（Intel Core Ultra），对异构架构多样性泛化未知",
        "无代码/artifact/数据公开信号，复现成本与可信度打折",
        "算子剖析开销、最短路求解时间常数与端到端推理时延叠加未在摘要中说明"
      ],
      "reading_checklist": [
        "正文是否列出明确命名的基线（MPSoC 调度器、HEAT、对比单 PU 映射等）及其强弱差异",
        "算子剖析 profiling 成本、调度求解时延是否纳入端到端推理时间",
        "Intel Core Ultra 三类 PU 的利用率分解与算子放置决策示例",
        "190 种多模型组合的生成方式与是否覆盖尾延迟/最坏情况"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "基线名称与强弱未明确披露（仅泛指'prior model-specific heuristics / coarse-grained partitioning'），按规则保守封顶 82。",
      "uncertainty": "medium",
      "evidence": [
        "真实硬件：'implemented on an Intel Core Ultra SoC'",
        "量化结果：'3.42x geometric mean speedup across 190 multi-model combinations'、'48.2% energy reduction'",
        "模型广度：'10 model families spanning CNNs, Transformers, SSMs, KANs, spiking networks, and multi-stage pipelines'",
        "统一公式：'formulates operator-to-PU assignment as a shortest-path problem over a weighted execution graph'"
      ],
      "error": ""
    },
    "score": 80,
    "abstract": "Modern edge System-on-Chips (SoCs) integrate heterogeneous processing units (PUs) such as CPUs, GPUs, and NPUs, yet current inference stacks map entire models to a single PU, leaving significant performance and energy efficiency on the table. This is exacerbated by emerging architectures such as state-space models (SSMs), Kolmogorov-Arnold networks (KANs), and multi-stage vision-language-action (VLA) pipelines, whose diverse operator characteristics are not uniformly suited to any single PU. We present BIDENT, a unified operator-level orchestration framework for heterogeneous edge inference that maps individual operators to the most suitable PU based on profiled execution characteristics. BIDENT formulates operator-to-PU assignment as a shortest-path problem over a weighted execution graph, enabling efficient and optimal scheduling under the cost model for both latency- and energy-minimization objectives. Unlike prior work relying on model-specific heuristics or coarse-grained partitioning, BIDENT is model-agnostic and jointly supports sequential execution, intra-model parallelism across independent operators, and multi-model concurrent scheduling in a single formulation. We implement BIDENT on an Intel Core Ultra SoC and evaluate it across 10 model families spanning CNNs, Transformers, SSMs, KANs, spiking networks, and multi-stage pipelines. BIDENT achieves up to 1.60x speedup via intra-model parallelism and a 3.42x geometric mean speedup across 190 multi-model combinations by utilizing otherwise idle compute. Sequential heterogeneous mapping yields more modest gains (up to 1.58x, 1.09x geometric mean), while energy-aware scheduling reduces energy consumption by 48.2% on average in concurrent settings. These results show that operator-level orchestration, not model-level mapping, is the key abstraction for fully exploiting heterogeneity in next-generation edge AI."
  },
  {
    "id": "2604.24027",
    "title": "KubePACS: Kubernetes Cluster Using Performant, Highly Available, and Cost Efficient Spot Instances",
    "url": "https://arxiv.org/abs/2604.24027",
    "pdfUrl": "./pdfs/2604.24027.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2604.24027.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-06",
    "submitted": "2026-04-27",
    "updated": "2026-06-04",
    "version": "v2",
    "isNewVersion": true,
    "fields": [
      "Systems"
    ],
    "authors": [
      "Taeyoon Kim",
      "Kyumin Kim",
      "Enrique Molina-Giménez",
      "Pedro García-López",
      "Kyungyong Lee"
    ],
    "quality": "B+",
    "verdict": "推荐阅读。KubePACS针对云成本与可靠性的经典权衡，将多目标优化(ILP+GSS)落地到Kubernetes实际provisioning流程，集成Karpenter这一主流autoscaler，并对比Karpenter/SpotVerse/SpotKube等明确基线，摘要给出平均55.09%、最高81.06%的性能/美元提升，证据较硬。被ACM Middleware 2026接收也提升可信度。对做集群调度、云成本优化、Kubernetes系统的读者有较高参考价值。",
    "why": "推荐阅读。KubePACS针对云成本与可靠性的经典权衡，将多目标优化(ILP+GSS)落地到Kubernetes实际provisioning流程，集成Karpenter这一主流autoscaler，并对比Karpenter/SpotVerse/SpotKube等明确基线，摘要给出平均55.09%、最高81.06%的性能/美元提升，证据较硬。被ACM Middleware 2026接收也提升可信度。对做集群调度、云成本优化、Kubernetes系统的读者有较高参考价值。",
    "summary": [
      "这篇论文关注云上 spot instance 的真实运维问题：便宜但会中断，不同 instance type 性能差异大，而现有 provisioning 往往只看资源需求或价格。",
      "作者要解决的是 cost、performance、availability 三者同时优化，而不是只做便宜节点或只做可用性规避。",
      "KubePACS 是 Kubernetes-native 系统，结合实时 spot price、performance benchmark、availability score 和 multi-node Spot Placement Score，把 node selection 做成多目标优化，并接入 Karpenter autoscaler。",
      "摘要称相比 Karpenter、SpotVerse、SpotKube 等，performance per dollar 平均提升 55.09%，最高 81.06%。Middleware 2026 接收给了不错质量信号。",
      "新版本 v2 于 2026-06-04 提交；arXiv 页面没有可靠 changelog，我只能确认版本更新，不能准确说明相对 v1 改动。阅读时重点看云厂商数据获取、spot interruption 建模和 ILP/GSS 的调度开销。"
    ],
    "deepIntro": {
      "background": "这篇论文关注云上 spot instance 的真实运维问题：便宜但会中断，不同 instance type 性能差异大，而现有 provisioning 往往只看资源需求或价格。",
      "problem": "作者要解决的是 cost、performance、availability 三者同时优化，而不是只做便宜节点或只做可用性规避。",
      "method": "KubePACS 是 Kubernetes-native 系统，结合实时 spot price、performance benchmark、availability score 和 multi-node Spot Placement Score，把 node selection 做成多目标优化，并接入 Karpenter autoscaler。",
      "value": "摘要称相比 Karpenter、SpotVerse、SpotKube 等，performance per dollar 平均提升 55.09%，最高 81.06%。Middleware 2026 接收给了不错质量信号。",
      "skepticism": "新版本 v2 于 2026-06-04 提交；arXiv 页面没有可靠 changelog，我只能确认版本更新，不能准确说明相对 v1 改动。阅读时重点看云厂商数据获取、spot interruption 建模和 ILP/GSS 的调度开销。"
    },
    "math": "Middleware 2026; +55.09% avg / +81.06% max performance per dollar",
    "updateNote": "新版本 v2 于 2026-06-04 提交；arXiv 页面未给出可靠 changelog，无法准确判断相对 v1 的具体更新。",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 9,
        "evidence_strength": 8,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 8,
        "risk": 3
      },
      "overall": 84,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "针对Kubernetes spot实例调度，提出同时优化成本、性能与可用性的多目标系统KubePACS，集成Karpenter并给出明确量化收益",
      "why_maybe_skip": "摘要未提及代码开源与artifact链接，实验规模、统计显著性、跨云泛化性等关键细节需看正文确认",
      "recommendation": "推荐阅读。KubePACS针对云成本与可靠性的经典权衡，将多目标优化(ILP+GSS)落地到Kubernetes实际provisioning流程，集成Karpenter这一主流autoscaler，并对比Karpenter/SpotVerse/SpotKube等明确基线，摘要给出平均55.09%、最高81.06%的性能/美元提升，证据较硬。被ACM Middleware 2026接收也提升可信度。对做集群调度、云成本优化、Kubernetes系统的读者有较高参考价值。",
      "reasoning": "topic_fit与system_contribution并列最高(均9分)：主题完全命中云系统/Kubernetes/调度方向，且贡献是真实可运行系统+明确算法机制(ILP+GSS)+Karpenter集成，工程深度足。evidence_strength 8分：摘要给出具体百分比、对照SOTA系统、合成与真实工作负载双轨评估，但缺少实验规模、消融和统计细节说明。novelty 7分：多目标联合优化并不全新，但在provisioning层面把性能维度纳入节点选择有实践新意。扣分最多在credibility与novelty：未提及代码/artifact可复现信号，对学术新颖性持保守判断。整体84分B+。",
      "strengths": [
        "系统贡献明确：真实实现并集成Karpenter，ILP+GSS算法机制具体可查",
        "对比基线硬：明确点名Karpenter、SpotVerse、SpotKube三个SOTA系统",
        "量化结果具体：平均55.09%、最高81.06%的性能/美元提升",
        "实用价值高：直接对应云用户的成本-性能-可用性核心痛点"
      ],
      "weaknesses": [
        "无代码/artifact可复现信号：摘要未提及开源或复现链接",
        "泛化性未知：是否跨云厂商(AWS/Azure/GCP)或多种工作负载类型需正文确认",
        "新颖性有限：多目标优化本身成熟，主要工程组合创新",
        "实验细节不充分：测试规模、运行时间、统计显著性等关键信息未在摘要披露"
      ],
      "reading_checklist": [
        "ILP的具体目标函数与约束是什么？GSS如何与ILP配合？是否随实例类型规模出现可扩展性问题？",
        "实验用了多少种实例类型、工作负载和云区域？消融实验是否隔离了成本、性能、可用性三个维度的贡献？",
        "与Karpenter原生策略、SpotVerse、SpotKube的具体对比设置是否公平(同硬件/同预算)？",
        "中断容忍与checkpoint/工作负载迁移机制如何实现？是否依赖特定云API？"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "yes",
        "has_real_workload_or_trace": "yes",
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 95,
      "cap_reason": "无封顶限制：具有真实系统、明确机制(ILP+GSS)、量化结果、明确SOTA基线和真实工作负载，风险较低",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确给出ILP+GSS算法机制和Karpenter集成点",
        "量化收益55.09%平均/81.06%最高，对比Karpenter/SpotVerse/SpotKube",
        "评估覆盖synthetic与real-world workloads",
        "已被ACM Middleware 2026接收，5位作者"
      ],
      "error": ""
    },
    "score": 84,
    "abstract": "Cloud users aim to minimize cost while maximizing performance by selecting the most suitable instance types for their workloads. To reduce expenses, spot instances have been widely adopted due to their steep discounts compared to on-demand pricing. However, their use introduces reliability risks due to potential interruptions, and existing research has primarily focused on mitigating this trade-off from a cost or availability perspective alone. Despite the diversity in hardware capabilities among instance types, current provisioning systems tend to ignore performance variation, selecting nodes solely based on minimum resource requirements. In this paper, we present KubePACS, a Kubernetes-native spot instance provisioning system that constructs node pools optimized for both cost and performance while guaranteeing high availability. KubePACS formulates the node selection process as a multi-objective optimization problem, incorporating real-time data such as spot prices, performance benchmarks, and availability scores, including the multi-node Spot Placement Score (SPS). It solves this problem efficiently using an Integer Linear Programming (ILP) approach guided by the Golden Section Search (GSS) algorithm to find the optimal configuration. By integrating with the Karpenter node autoscaler, KubePACS jointly optimizes instance-type selection and node scaling decisions within a standard provisioning workflow. KubePACS also adopts a novel heuristic to support workload-specific preferences by scaling performance metrics for specialized instances. Through extensive evaluation across synthetic and real-world workloads, KubePACS demonstrates on average 55.09% and up to 81.06% higher performance per dollar over state-of-the-art solutions such as Karpenter, SpotVerse, and SpotKube, which only reference the spot instance prices and limited availability data."
  },
  {
    "id": "2604.01489",
    "title": "CuTeGen: An LLM-Based Agentic Framework for Generation and Optimization of High-Performance GPU Kernels using CuTe",
    "url": "https://arxiv.org/abs/2604.01489",
    "pdfUrl": "./pdfs/2604.01489.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2604.01489.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-06",
    "submitted": "2026-04-01",
    "updated": "2026-06-03",
    "version": "v2",
    "isNewVersion": true,
    "fields": [
      "LLM",
      "GPU",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Tara Saba",
      "Zhiyang Chen",
      "Jikai Jason Li",
      "Anne Ouyang",
      "Xujie Si",
      "Fan Long"
    ],
    "quality": "B+",
    "verdict": "对关注 LLM for Systems、GPU 内核自动生成方向的读者值得优先阅读。论文在 KernelBench 209 题上取得 1.71× 相对 PyTorch 的加速并优于 CudaForge，代码已开源，机制描述具体。但建议阅读时重点核查：是否与手工 CUTLASS 内核或更近期的 LLM 内核生成工作比较、两个设计选择的消融是否充分、生成成本与质量的权衡。整体属于方向贴合、贡献明确、证据尚可的 B+ 级别工作。",
    "why": "对关注 LLM for Systems、GPU 内核自动生成方向的读者值得优先阅读。论文在 KernelBench 209 题上取得 1.71× 相对 PyTorch 的加速并优于 CudaForge，代码已开源，机制描述具体。但建议阅读时重点核查：是否与手工 CUTLASS 内核或更近期的 LLM 内核生成工作比较、两个设计选择的消融是否充分、生成成本与质量的权衡。整体属于方向贴合、贡献明确、证据尚可的 B+ 级别工作。",
    "summary": [
      "这篇论文关注 GPU kernel 生成自动化。高性能 kernel 仍高度依赖专家手写，LLM 直接写 CUDA 又容易不稳定、性能低或难以持续优化。",
      "作者把 kernel development 做成 generate-test-refine workflow，并选择 CuTe 作为抽象层，既暴露 tiling/data movement 等性能结构，又比 raw CUDA 更适合迭代。",
      "CuTeGen 的另一个设计是 delayed profiling：先让高层结构稳定，再给低层性能反馈，避免 agent 过早围绕噪声 profile 局部优化。",
      "在 KernelBench Level-1/2 的 209 个任务上，平均相对 PyTorch 1.71x speedup，并超过 prior agentic baseline CudaForge；摘要称代码可用。",
      "新版本 v2 于 2026-06-03 提交；arXiv 页面没有 changelog，无法可靠说明具体改动。风险是 KernelBench 任务是否代表真实训练/推理 kernel，以及 CuTe 约束是否限制泛化。"
    ],
    "deepIntro": {
      "background": "这篇论文关注 GPU kernel 生成自动化。高性能 kernel 仍高度依赖专家手写，LLM 直接写 CUDA 又容易不稳定、性能低或难以持续优化。",
      "problem": "作者把 kernel development 做成 generate-test-refine workflow，并选择 CuTe 作为抽象层，既暴露 tiling/data movement 等性能结构，又比 raw CUDA 更适合迭代。",
      "method": "CuTeGen 的另一个设计是 delayed profiling：先让高层结构稳定，再给低层性能反馈，避免 agent 过早围绕噪声 profile 局部优化。",
      "value": "在 KernelBench Level-1/2 的 209 个任务上，平均相对 PyTorch 1.71x speedup，并超过 prior agentic baseline CudaForge；摘要称代码可用。",
      "skepticism": "新版本 v2 于 2026-06-03 提交；arXiv 页面没有 changelog，无法可靠说明具体改动。风险是 KernelBench 任务是否代表真实训练/推理 kernel，以及 CuTe 约束是否限制泛化。"
    },
    "math": "209 KernelBench tasks; 1.71x over PyTorch; CudaForge baseline 0.89x; code available",
    "updateNote": "新版本 v2 于 2026-06-03 提交；arXiv 页面未给出可靠 changelog，无法准确判断相对 v1 的具体更新。",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 7,
        "risk": 4
      },
      "overall": 78,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "面向 LLM 自动生成 GPU 内核这一热门方向，给出基于 CuTe 抽象层的 agentic 框架，含 generate-test-refine 流程和延迟 profiling 两个具体机制，209 题 KernelBench 上量化结果明确，代码开源。",
      "why_maybe_skip": "摘要未提与手工调优参考内核或 KernelBench 内置参考实现的对比，也未提对两个设计选择的消融，证据深度和泛化性需要看正文。",
      "recommendation": "对关注 LLM for Systems、GPU 内核自动生成方向的读者值得优先阅读。论文在 KernelBench 209 题上取得 1.71× 相对 PyTorch 的加速并优于 CudaForge，代码已开源，机制描述具体。但建议阅读时重点核查：是否与手工 CUTLASS 内核或更近期的 LLM 内核生成工作比较、两个设计选择的消融是否充分、生成成本与质量的权衡。整体属于方向贴合、贡献明确、证据尚可的 B+ 级别工作。",
      "reasoning": "topic_fit 最高（9）：LLM 自动生成 GPU 内核是 AI 系统热门交叉方向。system_contribution 较高（8）：有明确框架、两个具体设计选择、开源代码。evidence_strength（7）扣分在于只与一个 agentic 基线 CudaForge 对比，未提与手工参考内核或其他近期工作比较，也未见消融。novelty（7）方面，CuTe 抽象层 + 延迟 profiling 有新意但 generate-test-refine 本身不新。practical_value（8）因开源和真实 benchmark。credibility（7）保守因 arXiv ID 时间异常且摘要中细节有限。risk（4）中等偏上因 baseline 广度不足。",
      "strengths": [
        "针对 LLM 自动生成 GPU 内核这一重要问题，给出基于 CuTe 抽象层的具体框架，而非停留在概念层面",
        "在 KernelBench Level-1/2 共 209 题上取得平均 1.71× 相对 PyTorch 的加速，并明确优于 CudaForge",
        "两个设计选择（CuTe 抽象层 + 延迟 profiling）描述清晰，具有可解释的工程动机",
        "代码已开源，提供了复现信号"
      ],
      "weaknesses": [
        "摘要未提与手工调优 CUTLASS 参考内核或 KernelBench 内置参考实现的比较，基线广度不足",
        "未在摘要中提及对 CuTe 抽象层和延迟 profiling 两个设计选择的消融实验",
        "仅在 KernelBench Level-1/2 上评估，泛化性证据有限",
        "arXiv ID 时间戳（2026-04）异常，可能为预印本系统时区或元数据问题，可信度需保守判断"
      ],
      "reading_checklist": [
        "是否与手工调优 CUTLASS/CuTe 内核或其他近期 LLM 内核生成工作（如 KernelBench 内置对比）进行了比较",
        "对 CuTe 抽象层选择和延迟 profiling 两个设计是否有消融实验支撑",
        "生成成本（API 调用次数、token 消耗、wall-clock 时间）的具体分布和方差",
        "在 KernelBench Level-3 或更大规模/更复杂内核上的泛化表现"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "partial",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": true,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "有量化结果和真实系统，但仅与 CudaForge 一个 agentic 基线对比，未提与手工调优 CUTLASS 内核或其他近期 LLM 内核生成工作比较，baseline 强度只能算部分，封顶 82。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确给出 209 题 KernelBench 上的 1.71× 相对 PyTorch 和 0.89× CudaForge 的对比",
        "代码仓库已公开 (github.com/taratt/cutegen.git)",
        "两个具体设计选择（CuTe 抽象层 + 延迟 profiling）在摘要中清晰描述",
        "使用 KernelBench 作为标准化 benchmark，具备真实 workload 信号"
      ],
      "error": ""
    },
    "score": 78,
    "abstract": "High-performance GPU kernels are critical to modern machine learning systems, yet developing them remains a manual, expert-driven process. Recent work has explored using LLMs to automate kernel generation, but generated kernels still fall short of carefully tuned references on standardized benchmarks. We present CuTeGen, an agentic GPU kernel synthesis framework that treats kernel development as a structured generate-test-refine workflow over the CuTe abstraction layer. Two design choices distinguish CuTeGen from prior work: targeting CuTe rather than raw CUDA, which exposes performance-critical structures such as tiling and data movement while remaining stable enough for iterative refinement, and a delayed profiling schedule that withholds low-level performance feedback until the kernel's high-level structure has stabilized. On the 209 tasks of KernelBench Level-1 and Level-2, CuTeGen achieves an average speedup of 1.71$\\times$ over PyTorch and outperforms the prior agentic baseline CudaForge (0.89$\\times$) at comparable per-task generation cost. Code available at https://github.com/taratt/cutegen.git"
  },
  {
    "id": "2606.05951",
    "title": "Demystifying NVSHMEM: A System-Level Analysis on Symmetric Memory and Device-Initiated Operations in GPU Communication",
    "url": "https://arxiv.org/abs/2606.05951",
    "pdfUrl": "./pdfs/2606.05951.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05951.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-06",
    "submitted": "2026-06-04",
    "updated": "2026-06-04",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "RDMA",
      "Distributed Training",
      "GPU",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Yijun Ma",
      "Siyuan Shen",
      "Tiancheng Chen",
      "Akhil Langer",
      "Jiri Kraus",
      "Benjamin Glick",
      "Craig Belusar",
      "Jeff Hammond",
      "Torsten Hoefler"
    ],
    "quality": "B",
    "verdict": "主题高度贴合 GPU 系统与分布式训练通信栈，作者阵容包含 NVIDIA NVSHMEM 核心工程师与 Torsten Hoefler，可信度较好。但摘要层面缺乏明确量化实验与 baseline 描述，本质是系统级 measurement/demystification 论文而非新系统贡献。建议作为 NVSHMEM/GPU 通信方向的参考资料阅读，而非优先项；若你正做 GPU 通信运行时、RDMA 优化或 DeepEP 类 MoE 训练系统，可优先看。",
    "why": "主题高度贴合 GPU 系统与分布式训练通信栈，作者阵容包含 NVIDIA NVSHMEM 核心工程师与 Torsten Hoefler，可信度较好。但摘要层面缺乏明确量化实验与 baseline 描述，本质是系统级 measurement/demystification 论文而非新系统贡献。建议作为 NVSHMEM/GPU 通信方向的参考资料阅读，而非优先项；若你正做 GPU 通信运行时、RDMA 优化或 DeepEP 类 MoE 训练系统，可优先看。",
    "summary": [
      "这篇论文不是提出一个全新通信库，而是把 NVSHMEM 这个已经在 GPU 集群里越来越重要的组件系统化拆开。对做分布式训练、MoE 通信、GPU runtime 的人，理解它的内存模型和 device-side 操作很有价值。",
      "它要解决的问题是：NVSHMEM 的真实行为散落在文档、源码和使用经验里，开发者知道它能跑，但不一定清楚 symmetric memory、one-sided communication 和 GPU 侧 collective 的边界在哪里。",
      "作者梳理 NVSHMEM 的 programming model、实现和性能特征，并用 DeepEP 作为稀疏深度学习 workload 案例，说明 GPU-driven fine-grained communication 为什么接近硬件性能上限。",
      "含金量在于它很可能帮助判断什么时候该用 NVSHMEM、什么时候会被 symmetric memory 或 runtime tradeoff 卡住。作者阵容包含 NVIDIA/Hoefler 相关信号，可信度较高。",
      "风险是它偏分析/经验总结，不一定有完整新系统；阅读时要看实验是否足够量化，以及 DeepEP 案例是否覆盖你关心的训练/推理通信模式。"
    ],
    "deepIntro": {
      "background": "这篇论文不是提出一个全新通信库，而是把 NVSHMEM 这个已经在 GPU 集群里越来越重要的组件系统化拆开。对做分布式训练、MoE 通信、GPU runtime 的人，理解它的内存模型和 device-side 操作很有价值。",
      "problem": "它要解决的问题是：NVSHMEM 的真实行为散落在文档、源码和使用经验里，开发者知道它能跑，但不一定清楚 symmetric memory、one-sided communication 和 GPU 侧 collective 的边界在哪里。",
      "method": "作者梳理 NVSHMEM 的 programming model、实现和性能特征，并用 DeepEP 作为稀疏深度学习 workload 案例，说明 GPU-driven fine-grained communication 为什么接近硬件性能上限。",
      "value": "含金量在于它很可能帮助判断什么时候该用 NVSHMEM、什么时候会被 symmetric memory 或 runtime tradeoff 卡住。作者阵容包含 NVIDIA/Hoefler 相关信号，可信度较高。",
      "skepticism": "风险是它偏分析/经验总结，不一定有完整新系统；阅读时要看实验是否足够量化，以及 DeepEP 案例是否覆盖你关心的训练/推理通信模式。"
    },
    "math": "NVSHMEM; symmetric memory; GPU-initiated one-sided operations; DeepEP case study",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 6,
        "evidence_strength": 5,
        "novelty": 5,
        "practical_value": 7,
        "credibility": 7,
        "risk": 4
      },
      "overall": 68,
      "grade": "B",
      "confidence": "medium",
      "why_read": "对 NVIDIA NVSHMEM 这一 GPU 集群关键通信库做系统级剖析，聚焦对称内存、单边通信与设备端 collective，并以 DeepEP 稀疏训练为案例，对 GPU 通信运行时设计选型有直接参考价值。",
      "why_maybe_skip": "定位偏测量/分析而非提出新系统或新机制，摘要未呈现硬数字（带宽/延迟/对比），新意主要集中在系统知识整理，对追求新技术的读者边际收益有限。",
      "recommendation": "主题高度贴合 GPU 系统与分布式训练通信栈，作者阵容包含 NVIDIA NVSHMEM 核心工程师与 Torsten Hoefler，可信度较好。但摘要层面缺乏明确量化实验与 baseline 描述，本质是系统级 measurement/demystification 论文而非新系统贡献。建议作为 NVSHMEM/GPU 通信方向的参考资料阅读，而非优先项；若你正做 GPU 通信运行时、RDMA 优化或 DeepEP 类 MoE 训练系统，可优先看。",
      "reasoning": "topic_fit 最高分（9），NVSHMEM 对称内存 + 设备端通信是 GPU 系统核心议题。system_contribution 限于 6 分，因这是对已有库的分析而非新框架/新协议/新调度贡献，且按宪法第4条无明确新系统贡献时该维度封顶 6。evidence_strength 5 分，摘要只有'接近硬件性能极限'等定性表述，无具体数字、baseline、消融。novelty 5 分，demystifying 类工作新意主要在系统知识整合而非新抽象。practical_value 给到 7，DeepEP 案例对 MoE/稀疏训练通信优化有直接借鉴。risk 4 分，无明显标题党但分析深度需看正文验证。",
      "strengths": [
        "主题精准命中 GPU 集群通信运行时方向，NVSHMEM 是分布式训练与 MoE 推理的关键基础设施",
        "作者包含 NVIDIA NVSHMEM 核心开发团队与 Torsten Hoefler，领域权威性高",
        "DeepEP 作为性能敏感稀疏负载的真实案例分析，落地价值强",
        "系统级分析涵盖编程模型、实现与性能特征，对设计 GPU 通信系统有参考意义"
      ],
      "weaknesses": [
        "摘要无任何量化实验数据（延迟/带宽/加速比/吞吐），无法判断证据硬度",
        "定位偏 demystifying/measurement 而非新机制或新系统，系统贡献偏弱",
        "未提及 baseline、对比对象或消融，泛化与公平性难以评估",
        "无代码/artifact 开源信号，复现性 unknown"
      ],
      "reading_checklist": [
        "正文是否给出具体性能数字：对称内存带宽、单边 RMA 延迟、设备端 collective 吞吐等",
        "是否与 UCX、OpenSHMEM、CUDA IPC、MPI 等做对比，baseline 强度如何",
        "DeepEP 案例的实验设置、数据规模、是否覆盖实际 MoE 训练负载",
        "是否提出可落地的改进方向，还是仅停留在设计 trade-off 描述"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": false,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": "unknown",
        "has_clear_novelty_claim": false,
        "is_survey_or_position": false
      },
      "score_cap": 72,
      "cap_reason": "摘要未给出具体量化指标（延迟、带宽、加速比、吞吐等），仅有定性描述（接近硬件极限、performance characteristics），按宪法第3条 evidence_strength≤5、overall≤72。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确提到 NVSHMEM 对称内存编程模型、one-sided 通信、device-side collective 等机制",
        "DeepEP 作为真实稀疏深度学习负载案例被分析",
        "作者包含 NVIDIA 工程师（Langer, Kraus, Glick, Belusar, Hammond）与 Hoefler",
        "comment 字段为空，无 artifact/代码/会议接收信号"
      ],
      "error": ""
    },
    "score": 68,
    "abstract": "NVSHMEM is NVIDIA's OpenSHMEM-based PGAS communication library for GPU clusters, enabling GPU-initiated, one-sided communication through symmetric memory. Despite its growing adoption, a system-level understanding of its design and behavior remains scattered across documentation, source code, and application experience. This paper presents a concise study of NVSHMEM's programming model, implementation, and performance characteristics, focusing on symmetric memory, one-sided operations, and device-side collectives. We also examine DeepEP as a case study of NVSHMEM in performance-critical sparse deep learning workloads. Our analysis shows that NVSHMEM pioneered a device-side symmetric-memory programming model that enables fine-grained GPU-driven communication and is important for approaching the hardware performance limit. Overall, this work defines NVSHMEM's role as a systems building block, highlights its design tradeoffs, and identifies opportunities for improving GPU communication runtimes."
  },
  {
    "id": "2606.05423",
    "title": "Policy-Compliant Cloud Storage Systems",
    "url": "https://arxiv.org/abs/2606.05423",
    "pdfUrl": "./pdfs/2606.05423.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05423.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-06",
    "submitted": "2026-06-03",
    "updated": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "Storage",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Dimitrios Stavrakakis",
      "Masanori Misono",
      "Julian Pritzi",
      "Harshavardhan Unnibhavi",
      "Nuno Santos",
      "Pramod Bhatotia"
    ],
    "quality": "B+",
    "verdict": "对关注云存储安全、机密计算与合规中间件的读者值得优先阅读。系统设计完整、有真实实现与量化数据，但摘要未给出与同类 GDPR 合规方案的对比，读时需重点核查 baseline 选择、元数据编码开销模型以及 CVM 假设对实际部署的影响。",
    "why": "对关注云存储安全、机密计算与合规中间件的读者值得优先阅读。系统设计完整、有真实实现与量化数据，但摘要未给出与同类 GDPR 合规方案的对比，读时需重点核查 baseline 选择、元数据编码开销模型以及 CVM 假设对实际部署的影响。",
    "summary": [
      "这篇论文把隐私合规落到存储系统里：KVS 延迟敏感、模型简单，但在不可信云环境里要满足 GDPR 的存储、处理、审计要求很难。",
      "现有方案常需要改应用/存储代码，或者开销高，或者没有保证合规机制本身的完整性。",
      "GDPRuler 用 Confidential VM 中的 trusted middleware 作为透明 proxy，对未修改 Redis/RocksDB 执行策略、维护合规 metadata 和 tamper-evident audit logs；同时用声明式 policy language 表达 GDPR obligation。",
      "摘要中有较完整系统信号：YCSB 和 GDPR-inspired workload，吞吐约为 native KVS 的 61%，metadata overhead 低于 20%，GDPR query 通过 metadata index 加速 13-182x。",
      "需要看 threat model 是否现实，CVM TCB 多大，GDPR policy 覆盖是否真能应对复杂业务语义，以及 61% native throughput 对低延迟业务是否可接受。"
    ],
    "deepIntro": {
      "background": "这篇论文把隐私合规落到存储系统里：KVS 延迟敏感、模型简单，但在不可信云环境里要满足 GDPR 的存储、处理、审计要求很难。",
      "problem": "现有方案常需要改应用/存储代码，或者开销高，或者没有保证合规机制本身的完整性。",
      "method": "GDPRuler 用 Confidential VM 中的 trusted middleware 作为透明 proxy，对未修改 Redis/RocksDB 执行策略、维护合规 metadata 和 tamper-evident audit logs；同时用声明式 policy language 表达 GDPR obligation。",
      "value": "摘要中有较完整系统信号：YCSB 和 GDPR-inspired workload，吞吐约为 native KVS 的 61%，metadata overhead 低于 20%，GDPR query 通过 metadata index 加速 13-182x。",
      "skepticism": "需要看 threat model 是否现实，CVM TCB 多大，GDPR policy 覆盖是否真能应对复杂业务语义，以及 61% native throughput 对低延迟业务是否可接受。"
    },
    "math": "ACM CCS 2026; Redis/RocksDB; ~61% native KVS throughput; <20% metadata overhead; 13-182x GDPR query speedup",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 8,
        "system_contribution": 8,
        "evidence_strength": 8,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 8,
        "risk": 3
      },
      "overall": 80,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "GDPRuler 在 CVM 中以透明代理方式为 Redis/RocksDB 提供可验证 GDPR 合规，给出吞吐量、元数据存储与查询加速等具体数字，贴近存储系统与机密计算交集。",
      "why_maybe_skip": "基线主要为原生 KVS 而非已有合规方案，对比强度 unknown；仅验证两种 KVS，泛化面与复现信号需进一步核查。",
      "recommendation": "对关注云存储安全、机密计算与合规中间件的读者值得优先阅读。系统设计完整、有真实实现与量化数据，但摘要未给出与同类 GDPR 合规方案的对比，读时需重点核查 baseline 选择、元数据编码开销模型以及 CVM 假设对实际部署的影响。",
      "reasoning": "最高分项是 system_contribution(8) 与 evidence_strength(8)：有 CVM 代理、声明式策略语言、元数据编码、专用索引与 YCSB 评估，数字具体。topic_fit(8) 与 practical_value(8) 因贴近存储系统+机密计算的工程痛点。novelty(7) 扣分因透明代理+CVM 是已知思路的组合。扣分最多在 has_strong_baseline=unknown，基线为 native KVS 而非已有 GDPR 合规系统，且 CCS 标注为'26（未来会议）需谨慎对待。",
      "strengths": [
        "完整系统实现：透明代理支持未修改的 Redis 与 RocksDB，无需侵入 KVS 代码库",
        "CVM 内可信 GDPR 监控器，配合声明式策略语言与防篡改审计日志形成可信链",
        "量化证据充分：~61% 吞吐、CVM 28-32% 开销、元数据存储 <20%、GDPR 查询 13-182× 加速",
        "ACM CCS 接收信号（注意标注为 26）增强可信度，作者团队完整"
      ],
      "weaknesses": [
        "基线主要为原生无合规 KVS，未明确对比已有 GDPR 合规中间件/加密方案，强度 unknown",
        "仅覆盖 Redis 和 RocksDB 两种 KVS，对其他存储引擎泛化性待验证",
        "摘要未提及代码/artifact 开源与可复现信号",
        "CCS'26 标注为未来会议，发表状态与最终版本内容需确认"
      ],
      "reading_checklist": [
        "GDPRuler 与已有 GDPR 合规方案（如 CryptDB 类、SGX 中间件）在吞吐/延迟/功能上如何对比",
        "元数据编码与索引方案的存储/查询开销模型及最坏情况分析",
        "CVM 假设（Intel TDX/AMD SEV）在不同云厂商下的实际可行性与侧信道风险",
        "策略语言表达力与审计日志的防篡改机制（merkle/区块链？）具体实现"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "摘要未明确对比已有 GDPR 合规方案，主要基线为原生 KVS，has_strong_baseline=unknown，按规则封顶 82。",
      "uncertainty": "medium",
      "evidence": [
        "系统实现指向 Redis + RocksDB 透明代理，含 CVM、策略语言、元数据索引",
        "YCSB + GDPR-inspired 工作负载，给出 ~61% 吞吐、<20% 元数据存储、13-182× 查询加速",
        "基线描述中仅出现 'native KVS'，未提及其他合规方案对比",
        "venue 标注 ACM CCS'26（2026 年会议），接受信号强但时间需核实"
      ],
      "error": ""
    },
    "score": 80,
    "abstract": "Privacy regulations such as the General Data Protection Regulation (GDPR) impose strict requirements on how personal data is stored, processed, and audited. While key-value stores (KVS) are widely used in latency-sensitive applications, their simple data model and untrusted cloud deployment environments make GDPR compliance particularly challenging. Existing approaches require invasive code modifications, impose high performance overheads, or overlook the integrity of compliance mechanisms themselves. This paper presents GDPRuler, a trusted middleware system that enables verifiable GDPR compliance for KVS on untrusted clouds without modifying their codebase. GDPRuler deploys a trusted GDPR monitor inside a Confidential Virtual Machine (CVM), which enforces GDPR policies, manages compliance metadata, and maintains tamper-evident audit logs. A declarative policy language translates core GDPR obligations into enforceable runtime rules. To ensure efficiency, GDPRuler encodes metadata compactly within KV records, builds dedicated metadata indexes for GDPR-specific queries, and logs only compliance-relevant events in a space-efficient format. We implement GDPRuler as a transparent proxy for unmodified Redis and RocksDB deployments. Evaluation with YCSB and GDPR-inspired workloads shows that GDPRuler enforces core compliance guarantees with low overheads: GDPRuler achieves ~61% of native KVS throughput with the CVM environment contributing 28%-32% of it, metadata storage overhead remains below 20%, and GDPR queries benefit from 13-182x speedup through metadata indexing. By embedding verifiable policy enforcement into a trusted middleware layer, GDPRuler offers a practical path toward GDPR-compliant KVS on untrusted cloud infrastructures."
  },
  {
    "id": "2606.05094",
    "title": "RAMC: Remote Access Memory Channels over HPE Slingshot",
    "url": "https://arxiv.org/abs/2606.05094",
    "pdfUrl": "./pdfs/2606.05094.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05094.pdf",
      "via": "direct"
    },
    "date": "2026-06-05",
    "submitted": "2026-06-03",
    "updated": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "RDMA",
      "Networking",
      "Distributed Training",
      "Machine Learning"
    ],
    "authors": [
      "Whit Schonbein",
      "Matthew G. F. Dosanjh",
      "Scott Levy"
    ],
    "quality": "B+",
    "verdict": "对做 HPC/AI 网络与 RDMA 通信库的读者值得一读，能看到 Slingshot 硬件特性如何被挖掘成新的通信抽象，并有真实量化的带宽收益与伸缩结果。但若你不在 Slingshot 集群上工作，或更关心 LLM 训练实际通信模式，价值打折。建议看 PDF 重点确认是否覆盖 GPU/AI 实际消息模式、是否对比了 NCCL/UCX 等。",
    "why": "对做 HPC/AI 网络与 RDMA 通信库的读者值得一读，能看到 Slingshot 硬件特性如何被挖掘成新的通信抽象，并有真实量化的带宽收益与伸缩结果。但若你不在 Slingshot 集群上工作，或更关心 LLM 训练实际通信模式，价值打折。建议看 PDF 重点确认是否覆盖 GPU/AI 实际消息模式、是否对比了 NCCL/UCX 等。",
    "summary": [
      "RAMC 面向 HPC/集群网络里的远端内存访问。它把通信抽象成持久单向 memory channel，而不是 MPI RMA/OpenSHMEM 那类对称共享内存窗口。",
      "它想解决的是现有 one-sided framework 的可用性和扩展性问题：窗口创建可能依赖阻塞 collective，对称内存模型也不总是匹配真实通信需求。",
      "方法上，RAMC 利用 HPE Cray Slingshot 的 memory region counter 做高效完成通知，并以 libfabric 为底层构建更动态的 RDMA/RMA 风格接口。",
      "摘要给出 250 节点、19.6k 进程 heat diffusion，以及多 libfabric 版本 microbenchmark。小消息带宽相对 Cray MPI 有 30%-130% 区间提升，这对通信库设计很有参考价值。",
      "需要核查平台特异性、latency 小消息表现、接口是否真的比现有 RMA 简洁，以及结果是否依赖特定 libfabric/Slingshot 版本。"
    ],
    "deepIntro": {
      "background": "RAMC 面向 HPC/集群网络里的远端内存访问。它把通信抽象成持久单向 memory channel，而不是 MPI RMA/OpenSHMEM 那类对称共享内存窗口。",
      "problem": "它想解决的是现有 one-sided framework 的可用性和扩展性问题：窗口创建可能依赖阻塞 collective，对称内存模型也不总是匹配真实通信需求。",
      "method": "方法上，RAMC 利用 HPE Cray Slingshot 的 memory region counter 做高效完成通知，并以 libfabric 为底层构建更动态的 RDMA/RMA 风格接口。",
      "value": "摘要给出 250 节点、19.6k 进程 heat diffusion，以及多 libfabric 版本 microbenchmark。小消息带宽相对 Cray MPI 有 30%-130% 区间提升，这对通信库设计很有参考价值。",
      "skepticism": "需要核查平台特异性、latency 小消息表现、接口是否真的比现有 RMA 简洁，以及结果是否依赖特定 libfabric/Slingshot 版本。"
    },
    "math": "19.6k processes; 250 nodes; +100%-130% bandwidth for 1B-4KiB under libfabric 1.15.2; +30%-45% under libfabric 2.3.1",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 8,
        "system_contribution": 9,
        "evidence_strength": 8,
        "novelty": 7,
        "practical_value": 7,
        "credibility": 7,
        "risk": 4
      },
      "overall": 80,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "明确系统贡献：在 Slingshot 上设计持久单向通道库，利用内存域计数器做完成通知，挑战 MPI RMA/OpenSHMEM 的共享内存假设。",
      "why_maybe_skip": "仅在 Slingshot 硬件上有效，迁移性受限；小消息延迟被作者自己指出偏弱；无代码开源，应用仅热扩散一个。",
      "recommendation": "对做 HPC/AI 网络与 RDMA 通信库的读者值得一读，能看到 Slingshot 硬件特性如何被挖掘成新的通信抽象，并有真实量化的带宽收益与伸缩结果。但若你不在 Slingshot 集群上工作，或更关心 LLM 训练实际通信模式，价值打折。建议看 PDF 重点确认是否覆盖 GPU/AI 实际消息模式、是否对比了 NCCL/UCX 等。",
      "reasoning": "最高分给 system_contribution（9）：明确提出了 RAMC 这一持久单向通道库，有机制、API、硬件特性利用的完整设计；其次 evidence_strength（8）有 19600 进程伸缩和具体带宽提升百分比，baseline 是 Cray 自家 MPI，属强基线。扣分最多的是 practical_value（7）和 credibility（7）：厂商硬件绑定限制通用性，无复现信号，arXiv 2026 时间戳可疑，且应用仅一个热扩散。小消息延迟被作者自承。novelty 给 7：通道抽象不算全新，但利用 Slingshot 内存域计数器做完成通知是较新思路。topic_fit 给 8 而非 9：摘要未涉及 ML/LLM 实际通信模式。",
      "strengths": [
        "明确的新系统/新机制贡献：持久单向通道抽象 + 利用 Slingshot 内存域计数器做高效完成通知",
        "强基线对比：直接对比 Cray 自家专有 MPI，给出 1B-4KiB 消息 30%-130% 的带宽提升",
        "真实大规模伸缩验证：19,600 进程 / 250 节点，覆盖实际 HPC 规模",
        "诚实自评局限：明确指出小消息延迟仍有改进空间，研究态度可信"
      ],
      "weaknesses": [
        "硬件厂商绑定：仅 Slingshot 有效，不清楚在其他 RDMA NIC（CX 系列、BF 系列）上的可移植性",
        "应用面窄：摘要只提热扩散一个应用，未覆盖 AI/LLM 训练实际通信模式",
        "无复现信号：未提代码、artifact 或参数公开，复现性信号缺失",
        "arXiv 时间戳为 2026-06 可疑，可能为预印本/时间标注异常，需关注正式出处"
      ],
      "reading_checklist": [
        "RAMC 的 API 是否在 GPU 显存/跨节点 GPU 通信场景可用？还是只覆盖 host memory",
        "与 NCCL、UCX、OpenSHMEM 在 AI 训练典型 AllReduce/All-to-All 上的对比是否包含",
        "Slingshot 内存域计数器的具体硬件语义，以及 RAMC 对 NIC firmware 的依赖程度",
        "小消息延迟偏弱的根因：是协议设计还是硬件原语限制，后续优化路线是什么"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "yes",
        "has_real_workload_or_trace": "yes",
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "无可复现信号（无代码/artifact）且基线仅 Cray 自家 MPI、单一应用、厂商硬件绑定，封顶 82。不再因有量化结果突破。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确给出 19,600 进程 / 250 节点伸缩结果",
        "摘要给出 Cray MPI 基线下 1B-4KiB 消息带宽提升 30%-130% 的量化数字",
        "摘要明确设计机制：持久单向通道 + Slingshot 内存域计数器做完成通知",
        "无代码/artifact 复现信号，作者机构未在元数据中给出"
      ],
      "error": ""
    },
    "score": 80,
    "abstract": "In this paper, we present Remote Access Memory Channels (RAMC), an explicit one-sided communication library designed to leverage the capabilities of HPE Cray Slingshot network hardware. Existing one-sided communication frameworks, such as MPI RMA and OpenSHMEM, rely on monolithic shared memory models that introduce scalability and usability challenges. These frameworks often assume symmetric memory regions or require blocking collective operations for window creation, which can mismatch user communication needs and hinder performance. Implicit models, such as PGAS and UPC, aim to simplify programming by treating local and remote memory as a unified region but ultimately rely on explicit mechanisms to implement data movement. MPI's recently-introduced partitioned communication API offers a persistent point-to-point interface but sacrifices the dynamic flexibility of RDMA. RAMC is designed to address these limitations. Based on the core concept of a persistent uni-directional communication channel, RAMC leverages Slingshot's unique memory region counters to enable efficient completion notification. Experiments with a RAMC-based heat diffusion code demonstrate RAMC has no difficulty scaling to 19.6 thousand processes across 250 nodes, and microbenchmark studies across multiple libfabric versions show RAMC can outperform Cray's proprietary MPI implementation (e.g., increases in bandwidth ranging from approx. 100%-130% for 1B-4KiB messages under libfabric 1.15.2, and from approx. 30%-45% under libfabric 2.3.1) while identifying additional areas for improvement, such as small message latencies."
  },
  {
    "id": "2606.05081",
    "title": "Graph Traversal on Tensor Cores: A BFS Framework for Modern GPUs",
    "url": "https://arxiv.org/abs/2606.05081",
    "pdfUrl": "./pdfs/2606.05081.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05081.pdf",
      "via": "direct"
    },
    "date": "2026-06-05",
    "submitted": "2026-06-03",
    "updated": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "GPU",
      "Systems"
    ],
    "authors": [
      "Deniz Elbek",
      "Kamer Kaya"
    ],
    "quality": "A-",
    "verdict": "对 GPU 系统、异构计算、图处理及 LLM 时代大规模图分析（如 GNN 前处理、影响力计算）感兴趣的读者强烈建议优先阅读。BLEST 给出明确的 TC 利用范式与一组可迁移的工程技巧（位级 MMA 布局、warp 级负载均衡、TC/CUDA 动态切换），并有 100 张 H100 上的真实扩展证据，对系统设计与未来基准都有参考价值。",
    "why": "对 GPU 系统、异构计算、图处理及 LLM 时代大规模图分析（如 GNN 前处理、影响力计算）感兴趣的读者强烈建议优先阅读。BLEST 给出明确的 TC 利用范式与一组可迁移的工程技巧（位级 MMA 布局、warp 级负载均衡、TC/CUDA 动态切换），并有 100 张 H100 上的真实扩展证据，对系统设计与未来基准都有参考价值。",
    "summary": [
      "这篇论文关注 GPU 图计算，尤其是 BFS 这类不规则、数据依赖强的算法如何利用 Tensor Core。传统 Tensor Core 擅长密集矩阵，而图遍历的 frontier 和邻接访问通常很难喂满它。",
      "作者要解决的是先前 TC 图计算方法里的三类瓶颈：work imbalance、memory inefficiency 和 synchronization/atomic 开销。",
      "BLEST 把 BFS 表述成 bit-level sparse matrix-vector computation，用 Binarized Virtual Slice Sets 把工作切成更均衡的 warp 级单元，只调度 frontier 相关区域；同时设计更省 MMA 的 TC layout、lazy vertex update 和 TC/CUDA core 动态切换。",
      "摘要称相对 GAP、Gunrock、GSWITCH、BerryBees 分别平均加速 22.0x、7.7x、8.1x、5.9x，并能用 100 H100 在一小时内计算 65.6M 顶点、3.6B 边图的 exact closeness centrality。",
      "重点核查 graph reordering 的预处理成本、不同图分布下收益是否稳定、baseline 调参是否公平，以及多 GPU 扩展里通信是否被淡化。"
    ],
    "deepIntro": {
      "background": "这篇论文关注 GPU 图计算，尤其是 BFS 这类不规则、数据依赖强的算法如何利用 Tensor Core。传统 Tensor Core 擅长密集矩阵，而图遍历的 frontier 和邻接访问通常很难喂满它。",
      "problem": "作者要解决的是先前 TC 图计算方法里的三类瓶颈：work imbalance、memory inefficiency 和 synchronization/atomic 开销。",
      "method": "BLEST 把 BFS 表述成 bit-level sparse matrix-vector computation，用 Binarized Virtual Slice Sets 把工作切成更均衡的 warp 级单元，只调度 frontier 相关区域；同时设计更省 MMA 的 TC layout、lazy vertex update 和 TC/CUDA core 动态切换。",
      "value": "摘要称相对 GAP、Gunrock、GSWITCH、BerryBees 分别平均加速 22.0x、7.7x、8.1x、5.9x，并能用 100 H100 在一小时内计算 65.6M 顶点、3.6B 边图的 exact closeness centrality。",
      "skepticism": "重点核查 graph reordering 的预处理成本、不同图分布下收益是否稳定、baseline 调参是否公平，以及多 GPU 扩展里通信是否被淡化。"
    },
    "math": "22.0x / 7.7x / 8.1x / 5.9x speedups; 100 H100; 65.6M vertices; 3.6B edges",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 9,
        "evidence_strength": 8,
        "novelty": 8,
        "practical_value": 8,
        "credibility": 7,
        "risk": 3
      },
      "overall": 88,
      "grade": "A-",
      "confidence": "medium",
      "why_read": "BLEST 将 BFS 重新表述为按位稀疏矩阵-向量运算，利用 Tensor Core 的二进制 MMA，提出 BVSS 图划分、8× 减少 MMA 调用的布局、惰性更新与 TC↔CUDA core 动态切换机制，实验充分且规模大。",
      "why_maybe_skip": "摘要未提及代码/数据开源，TC 上跑 BFS 的应用面较窄，复现信号弱；若对图遍历或 TC 编程无直接兴趣可略过。",
      "recommendation": "对 GPU 系统、异构计算、图处理及 LLM 时代大规模图分析（如 GNN 前处理、影响力计算）感兴趣的读者强烈建议优先阅读。BLEST 给出明确的 TC 利用范式与一组可迁移的工程技巧（位级 MMA 布局、warp 级负载均衡、TC/CUDA 动态切换），并有 100 张 H100 上的真实扩展证据，对系统设计与未来基准都有参考价值。",
      "reasoning": "最高分给 system_contribution（9）与 topic_fit（9）：BLEST 是一个有明确机制链的真实框架，且直击 GPU/Tensor Core 系统热点。evidence_strength 8 来自清晰的逐基线加速比与 3.6B 边规模，但缺消融与复现信号拖到 8 而非 9。credibility 因无代码/数据链接停在 7；risk 3 主要因基线覆盖完整、量级可信。novelty 与 practical_value 同为 8：BVSS 与位级 MMA 重构有新意，但 BFS 是成熟问题，且 TC 路线受众相对窄。",
      "strengths": [
        "提出 BLEST 真实框架，将 BFS 重新表述为按位 SpMV 并在二进制 MMA 上执行，机制链完整。",
        "对比 GAP、Gunrock、GSWITCH、BerryBees 四套基线，平均加速 22.0×/7.7×/8.1×/5.9×，覆盖强基线。",
        "MMA 调用减少 8× 的位级布局与 TC↔CUDA 动态切换是可迁移的工程经验。",
        "100 张 H100 上 1 小时完成 3.6B 边图的精确 closeness centrality，展示真实扩展能力。"
      ],
      "weaknesses": [
        "摘要未提及代码、数据或 artifact 开源，复现信号缺失。",
        "TC 路线主要服务于 BFS/closeness centrality，应用面相对窄，对非图计算读者价值有限。",
        "缺少单卡消融与不同 GPU 架构（如 A100 vs H100）的可移植性讨论。",
        "Gunrock/GSWITCH 等基线的版本、配置和对比条件未在摘要中交代，需查正文核实公平性。"
      ],
      "reading_checklist": [
        "BVSS 在不同幂律/非幂律图上的负载均衡表现，以及 warp 级划分的开销与可扩展性。",
        "二进制 MMA 布局相对 GSWITCH 的 8× 减少是在哪些图/workload 上测得，是否对所有阶段成立。",
        "TC↔CUDA core 动态切换的判定阈值与边界情况，是否存在抖动或回退代价。",
        "100 H100 扩展时的通信、同步与图划分开销，以及强可扩展性曲线（理想线 vs 实测）。"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": true,
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 95,
      "cap_reason": "无封顶限制：含明确量化结果、真实系统与机制、强基线（GAP/Gunrock/GSWITCH/BerryBees）、真实大规模图负载，且风险≤3。",
      "uncertainty": "medium",
      "evidence": [
        "摘要给出 22.0×/7.7×/8.1×/5.9× 四个逐基线平均加速比。",
        "MMA 调用数相对先前布局减少 8× 的具体声明。",
        "100 H100 上 1 小时完成 65.6M 顶点、3.6B 边社会网络精确 closeness centrality。",
        "15 页正文、5 图、8 表、5 算法，体量支撑完整系统描述。"
      ],
      "error": ""
    },
    "score": 88,
    "abstract": "Modern GPUs have Tensor Cores (TCs) capable of extremely high-throughput matrix operations, yet graph algorithms remain difficult to accelerate because of their irregular and data-dependent execution patterns. This work presents BLEST, a TC-accelerated framework that reformulates Breadth-First Search (BFS) as a bit-level sparse matrix-vector computation while addressing the load imbalance, memory inefficiency, and synchronization overheads that limit prior approaches. BLEST introduces Binarized Virtual Slice Sets (BVSS), a graph representation that partitions work into balanced warp-level units and schedules only frontier-relevant regions of the graph. It further employs an optimized TC layout that maps neighbour checks onto binary MMA instructions without wasted outputs, reducing the number of required MMA calls by 8$\\times$ compared with prior layouts. To mitigate atomic and cache bottlenecks, BLEST incorporates a lazy vertex-update scheme. We revisit the switching terminology for BFS and propose a mechanism that dynamically transitions from TCs to CUDA cores when it becomes more efficient. We also extend BLEST to multi-source BFS and closeness centrality workloads. Finally, we introduce a scalable graph reordering method that improves compression for scale-free-like graphs, while using RCM to improve locality for others. Across a broad set of real-world graphs, BLEST achieves average speedups of 22.0$\\times$, 7.7$\\times$, 8.1$\\times$, and 5.9$\\times$ over GAP, Gunrock, GSWITCH, and BerryBees, respectively, establishing a new BFS baseline on GPUs. Thanks to its high performance, BLEST can compute the exact closeness centralities of 65.6M vertices in a social network with 3.6B edges in an hour using 100 H100 GPUs."
  },
  {
    "id": "2606.04908",
    "title": "GNStor: Design of GPU-Native High-Performance Remote All-Flash Array",
    "url": "https://arxiv.org/abs/2606.04908",
    "pdfUrl": "./pdfs/2606.04908.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.04908.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-05",
    "submitted": "2026-06-03",
    "updated": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "RDMA",
      "Networking",
      "GPU",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Shushu Yi",
      "Wenbo Wu",
      "Guoci Chen",
      "Junrong Zhu",
      "Shengwen Liang",
      "Mao Bo",
      "Chenying Huan",
      "Chen Tian",
      "Jie Zhang"
    ],
    "quality": "B+",
    "verdict": "对关注 GPU 存储栈、RDMA 卸载、SSD 固件协同和 AI 训练/推理 I/O 优化的读者值得优先阅读，特别是需要把 GPU 直接对远端 NVMe 设备做 I/O 的工程团队。但建议先快速扫 PDF 核查 baseline 列表、SSD 端实现细节、端到端在不同数据规模/并发下的扩展性，再判断是否纳入工作参考。",
    "why": "对关注 GPU 存储栈、RDMA 卸载、SSD 固件协同和 AI 训练/推理 I/O 优化的读者值得优先阅读，特别是需要把 GPU 直接对远端 NVMe 设备做 I/O 的工程团队。但建议先快速扫 PDF 核查 baseline 列表、SSD 端实现细节、端到端在不同数据规模/并发下的扩展性，再判断是否纳入工作参考。",
    "summary": [
      "这篇论文关注 GPU 与远端全闪存阵列之间的 I/O 路径。很多 GPU 数据密集应用的数据集越来越大，需要远端 AFA 支撑共享、容量和容错，但现有路径仍常由 CPU 编排远端 I/O。",
      "问题是 CPU-centric I/O 会带来 CPU-GPU 交互开销和 I/O traffic amplification。GPU 是计算中心，但 I/O 控制权在 CPU 和集中式 AFA engine 手里，端到端吞吐被系统边界吃掉。",
      "GNStor 的核心直觉是把 I/O path 改成 GPU-native：设计 GPU-centric NVMe over RDMA 软件栈 GNoR，让 GPU 直接发起远端 SSD 请求；再把阵列级功能拆到 SSD firmware 里的 decentralized engine。",
      "如果实现可信，这篇对 GPU 存储系统很有价值。摘要称相比 state-of-the-art AFA 系统 I/O 吞吐提升 3.2x，应用执行时间降低 31.1%，说明它不只是 API 包装，而是在数据路径上动了结构。",
      "重点核查 SSD firmware 修改成本、故障恢复和权限控制如何处理，RDMA/NVMe 实现是否可复现，以及对比对象是不是当前最强 GPU Direct Storage/远端存储方案。"
    ],
    "deepIntro": {
      "background": "这篇论文关注 GPU 与远端全闪存阵列之间的 I/O 路径。很多 GPU 数据密集应用的数据集越来越大，需要远端 AFA 支撑共享、容量和容错，但现有路径仍常由 CPU 编排远端 I/O。",
      "problem": "问题是 CPU-centric I/O 会带来 CPU-GPU 交互开销和 I/O traffic amplification。GPU 是计算中心，但 I/O 控制权在 CPU 和集中式 AFA engine 手里，端到端吞吐被系统边界吃掉。",
      "method": "GNStor 的核心直觉是把 I/O path 改成 GPU-native：设计 GPU-centric NVMe over RDMA 软件栈 GNoR，让 GPU 直接发起远端 SSD 请求；再把阵列级功能拆到 SSD firmware 里的 decentralized engine。",
      "value": "如果实现可信，这篇对 GPU 存储系统很有价值。摘要称相比 state-of-the-art AFA 系统 I/O 吞吐提升 3.2x，应用执行时间降低 31.1%，说明它不只是 API 包装，而是在数据路径上动了结构。",
      "skepticism": "重点核查 SSD firmware 修改成本、故障恢复和权限控制如何处理，RDMA/NVMe 实现是否可复现，以及对比对象是不是当前最强 GPU Direct Storage/远端存储方案。"
    },
    "math": "GPU-centric NVMe over RDMA; 3.2x I/O throughput; 31.1% application time reduction",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 8,
        "practical_value": 8,
        "credibility": 7,
        "risk": 4
      },
      "overall": 80,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "提出 GPU-native 远端全闪存阵列架构，绕过 CPU 的 I/O 路径，融合 NVMe over RDMA、原子操作编排与 SIMT 适配，并下沉到 SSD 固件去中心化执行，思路系统且面向 AI 数据密集负载。",
      "why_maybe_skip": "摘要未给出具体 baseline 名称、实验规模、SSD 型号与 trace，复现性信号缺失；若 baseline 较弱则 3.2× 可能被高估。",
      "recommendation": "对关注 GPU 存储栈、RDMA 卸载、SSD 固件协同和 AI 训练/推理 I/O 优化的读者值得优先阅读，特别是需要把 GPU 直接对远端 NVMe 设备做 I/O 的工程团队。但建议先快速扫 PDF 核查 baseline 列表、SSD 端实现细节、端到端在不同数据规模/并发下的扩展性，再判断是否纳入工作参考。",
      "reasoning": "topic_fit 最高（9），因为同时覆盖 GPU 系统、RDMA 网络、NVMe 存储和 AI 负载，是典型系统栈交叉工作。system_contribution 给 8，提出 GNoR 软件栈和 deEngine 去中心化引擎两个具名组件，机制描述具体（原子操作、SIMT 编排、CPU-bypass）。evidence_strength 给 7 而非更高，原因是摘要只给两个汇总数字、没列 baseline、没给工作负载与规模。扣分最多的维度是 evidence_strength 与 credibility（均 7），主因 baseline 名称和复现信号缺失。risk 给 4，因系统工作但泛化性和对比公平性未知。",
      "strengths": [
        "明确把 CPU-bypass 理念落到 GPU-Native AFA 这一系统层，定位清晰，区别于常见 GPU 直连本地 NVMe 工作。",
        "提出 GNoR（GPU 端 NVMe over RDMA 软件栈）+ deEngine（SSD 固件侧去中心化引擎）双组件，机制层面可拆解可讨论。",
        "采用原子操作与 SIMT 适配来匹配 GPU 大规模并行执行模型，不是简单把 CPU 栈移植。",
        "摘要给出 3.2× 吞吐和 31.1% 端到端时间下降两个具体数字，方向有量化证据。"
      ],
      "weaknesses": [
        "摘要未点名对比的 state-of-the-art AFA 系统，baseline 强度与公平性无法判断。",
        "缺少工作负载、SSD 型号、并发规模、队列深度等实验细节，泛化性存疑。",
        "没有代码/artifact/trace 等复现信号，SSD 固件侧修改的实现成本未讨论。",
        "未讨论与 GPUDirect Storage、SPDK、用户态 RDMA 等已有栈的差异边界，定位略模糊。"
      ],
      "reading_checklist": [
        "具体对比了哪些 AFA 系统（SPDK-based？DPDK？GPUDirect Storage？），配置是否对等？",
        "GNoR 在 GPU 端的资源占用（寄存器、shared memory、sm 占用率）以及与 kernel launch 的交互开销是多少？",
        "deEngine 下沉到 SSD 固件的可编程接口和延迟代价是什么，是否依赖特定 SSD 控制器？",
        "实验使用了哪些真实应用 trace 或合成负载，跨节点扩展性和多租户隔离表现如何？"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": "unknown",
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "具有明确系统机制和量化结果（3.2× 吞吐、31.1% 执行时间下降），但摘要未点名 baseline 名称，复现信号缺失，baseline 强度 unknown，封顶 82。",
      "uncertainty": "medium",
      "evidence": [
        "摘要给出 3.2× I/O 吞吐和 31.1% 应用执行时间下降两项具体数字。",
        "明确提出 GNoR 与 deEngine 两个具名系统组件，并描述原子操作+SIMT 编排机制。",
        "作者数 9 人且分类为 cs.OS，属于系统方向常规体量。",
        "摘要未提及代码开源、artifact、具体 baseline 名称和实验规模。"
      ],
      "error": ""
    },
    "score": 80,
    "abstract": "GPU has become the leading computing device for a wide range of data-intensive applications, which tightly collaborates with remote all-flash array (AFA) to accommodate ever-expanding datasets, facilitate multi-client data sharing, and guarantee fault tolerance. Although GPU is the center of computation, all I/O processes in existing GPU-AFA systems are still CPU-centric. CPU orchestrates remote I/O requests and executes a centralized AFA engine to take charge of AFA-level functionalities (e.g., access control and metadata persistence). This design disparity suffers from substantial CPU-GPU interaction overhead and I/O traffic amplification, compromising end-to-end I/O performance. In this work, we present \\emph{GNStor}, a GPU-native AFA system that enables GPU to directly access remote AFA without CPU intervention in the I/O path, thereby fully exploiting the performance of AFA. Specifically, GNStor first proposes a GPU-centric NVMe over RDMA (NoR) software stack (named \\emph{GNoR}), paving a fast path for GPUs to directly initiate NoR I/O requests to SSDs within remote AFA. GNoR employs an atomic-operation-based I/O orchestration design and follows the single-instruction-multiple-thread (SIMT) execution model of GPU, fully exploiting the massive parallelism of GPU architectures. To facilitate essential AFA functionalities in a CPU-bypass I/O path, GNStor further designs \\emph{deEngine}, a decentralized AFA engine that seamlessly decomposes and integrates AFA-level tasks into each SSD firmware, thereby achieving efficient AFA access at low cost. Evaluation results show that GNStor achieves 3.2$\\times$ higher I/O throughput and reduces application execution time by 31.1\\%, compared to state-of-the-art AFA systems."
  },
  {
    "id": "2606.04415",
    "title": "FlexNPU: Transparent NPU Virtualization for Dynamic LLM Prefill-Decode Co-location",
    "url": "https://arxiv.org/abs/2606.04415",
    "pdfUrl": "./pdfs/2606.04415.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.04415.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-05",
    "submitted": "2026-06-03",
    "updated": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "LLM",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Jiongjiong Gu",
      "Jianfeng Wang",
      "Zidong Han",
      "Yongqiao Wang",
      "Pengfei Xia",
      "Mingjie Zhang",
      "Hong Liu",
      "Yuanyi Xia",
      "Jiajia Chu",
      "Yifeng Tang",
      "Hui Zang",
      "Xin Yao",
      "Qijie Qiu",
      "Yuzhao Wang",
      "Chuanfei Xu",
      "Lin Zhang",
      "Zhuonan Lai",
      "Hongming Huang",
      "Jiawei Qiu",
      "Gong Zhang",
      "Zhong Ming",
      "Weipeng Cao"
    ],
    "quality": "B+",
    "verdict": "FlexNPU 是面向 Ascend NPU 的 LLM 推理调度系统工作，核心贡献是通过 AscendCL API 拦截实现透明虚拟化与动态 prefill-decode 共置，在真实 384 卡部署中取得了可量化的吞吐和延迟收益。摘要层面证据较硬、规模可观，值得系统方向读者优先浏览。但其对比基线较窄、未公开 artifact，结论的通用性和可复现性需读全文确认。整体为 B+ 级'值得读'。",
    "why": "FlexNPU 是面向 Ascend NPU 的 LLM 推理调度系统工作，核心贡献是通过 AscendCL API 拦截实现透明虚拟化与动态 prefill-decode 共置，在真实 384 卡部署中取得了可量化的吞吐和延迟收益。摘要层面证据较硬、规模可观，值得系统方向读者优先浏览。但其对比基线较窄、未公开 artifact，结论的通用性和可复现性需读全文确认。整体为 B+ 级'值得读'。",
    "summary": [
      "这篇论文可以理解为 LLM serving 的 runtime 控制问题。很多 NPU 部署把物理设备直接暴露给应用，框架和模型代码能跑，但系统层很难根据 prefill/decode 阶段差异做灵活调度。",
      "它想解决的是静态 PD disaggregation 或静态 co-location 的资源错配：prefill 偏计算密集，decode 常被 memory bandwidth 和 KV-cache access 限制，两者互补但负载动态变化。",
      "FlexNPU 在 AscendCL API 层做用户态透明虚拟化，把未修改的模型/框架请求转给 per-device daemon，从而虚拟化 NPU 对象、控制 operator dispatch，并在运行时动态调整 prefill/decode 共置。",
      "价值在于它提供了一个可落地的 NPU serving substrate。摘要称 direct passthrough 无可测开销，在 384 卡 Ascend 910C 的 DeepSeek-R1 部署上相对静态 PD disaggregation 提升 5.15% 和 26.33%，在 Qwen2.5-7B 上显著降低 TTFT。",
      "需要怀疑的是平台绑定：AscendCL interposition、daemon 边界和调度策略能否迁移到其他 NPU/GPU 栈，以及实验 workload 是否覆盖了真实线上突发和多租户干扰。"
    ],
    "deepIntro": {
      "background": "这篇论文可以理解为 LLM serving 的 runtime 控制问题。很多 NPU 部署把物理设备直接暴露给应用，框架和模型代码能跑，但系统层很难根据 prefill/decode 阶段差异做灵活调度。",
      "problem": "它想解决的是静态 PD disaggregation 或静态 co-location 的资源错配：prefill 偏计算密集，decode 常被 memory bandwidth 和 KV-cache access 限制，两者互补但负载动态变化。",
      "method": "FlexNPU 在 AscendCL API 层做用户态透明虚拟化，把未修改的模型/框架请求转给 per-device daemon，从而虚拟化 NPU 对象、控制 operator dispatch，并在运行时动态调整 prefill/decode 共置。",
      "value": "价值在于它提供了一个可落地的 NPU serving substrate。摘要称 direct passthrough 无可测开销，在 384 卡 Ascend 910C 的 DeepSeek-R1 部署上相对静态 PD disaggregation 提升 5.15% 和 26.33%，在 Qwen2.5-7B 上显著降低 TTFT。",
      "skepticism": "需要怀疑的是平台绑定：AscendCL interposition、daemon 边界和调度策略能否迁移到其他 NPU/GPU 栈，以及实验 workload 是否覆盖了真实线上突发和多租户干扰。"
    },
    "math": "384 Ascend 910C cards; +5.15% / +26.33% throughput; >92% TTFT reduction on Qwen2.5-7B",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 7,
        "risk": 4
      },
      "overall": 79,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "针对 Ascend NPU 提出透明虚拟化层做动态 PD co-location，在 384 卡 DeepSeek-R1 和 Qwen2.5-7B 上给出具体吞吐与 TTFT 数据，TTFT 降幅超过 92%，对国产 NPU 上的 LLM 服务调度有直接参考价值。",
      "why_maybe_skip": "baseline 仅对比 direct passthrough 和 static PD，未与 DistServe/SplitServe 等已知动态 PD 方案对比；实现绑定 Huawei Ascend 生态，泛化性受限；无代码或 artifact 开源信号，复现性需自行评估。",
      "recommendation": "FlexNPU 是面向 Ascend NPU 的 LLM 推理调度系统工作，核心贡献是通过 AscendCL API 拦截实现透明虚拟化与动态 prefill-decode 共置，在真实 384 卡部署中取得了可量化的吞吐和延迟收益。摘要层面证据较硬、规模可观，值得系统方向读者优先浏览。但其对比基线较窄、未公开 artifact，结论的通用性和可复现性需读全文确认。整体为 B+ 级'值得读'。",
      "reasoning": "topic_fit 最高(9)，明确面向 NPU 虚拟化与 LLM 推理调度，是系统读者高优先级话题。system_contribution 8，API interposition、per-device daemon、phase-aware scheduling 是具体的运行时机制。evidence_strength 7，有 384 卡真实部署、两个模型、具体数字，但缺 ablation 和跨系统 baseline 是主要扣分点。novelty 7，透明虚拟化不算全新思路，但在 NPU + PD co-location 结合点上有新意。practical_value 8，对 Ascend 用户直接有用。risk 4 因 baseline 弱且无 artifact。",
      "strengths": [
        "真实系统实现：基于 AscendCL API 拦截的用户态虚拟化层，无需修改模型代码或驱动，工程边界清晰",
        "大规模部署验证：384 卡 Ascend 910C 跑 DeepSeek-R1 给出吞吐改善 5.15% 和 26.33%，规模信号强",
        "TTFT 改善显著：Qwen2.5-7B 上 TTFT 降低 92%+ 且 TPOT 基本不变，对延迟敏感场景价值高",
        "动态 PD co-location 设计：利用 prefill 和 decode 互补资源特征做相位感知调度，思路合理"
      ],
      "weaknesses": [
        "baseline 较窄：仅与 direct passthrough 和 static PD 对比，缺少与 DistServe/Splitwise 等动态 PD 方案的横向比较",
        "无代码/artifact 开源信号，复现性依赖对 Ascend 生态的访问门槛",
        "通用性受限：实现绑定 Huawei Ascend NPUs 和 AscendCL，其他 NPU/GPU 生态适配性未知",
        "缺少 ablation：API 拦截开销、调度策略收益拆分、虚拟化层 overhead 细节在摘要中未交代"
      ],
      "reading_checklist": [
        "对照实验是否包含 DistServe/Splitwise 等动态 PD 系统，还是仅与自家 static PD 基线比较",
        "API 拦截在 hot path 上的真实开销是多少？是否在不同 batch/length 下都'无可测量'",
        "动态调度策略的具体决策信号是什么？负载/队列长度/SLO？论文是否给出 ablation",
        "结论是否在多模型、多 sequence length 区间下都成立？TTFT 92% 的适用条件是什么"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "有量化结果且为真实系统实现，但未与 DistServe/Splitwise 等动态 PD 调度系统对比，baseline 强度 unknown，触发 82 封顶。",
      "uncertainty": "medium",
      "evidence": [
        "摘要声明 384 卡 Ascend 910C 部署 DeepSeek-R1，吞吐提升 5.15%/26.33%",
        "摘要声明 Qwen2.5-7B 上 TTFT 降低 92%+，TPOT 基本不变",
        "系统设计明确：AscendCL API interposition + per-device daemon + phase-aware scheduler",
        "作者列表较长（11 人），署名含华为/产业背景，但无会议接收或代码公开信息"
      ],
      "error": ""
    },
    "score": 79,
    "abstract": "Modern AI serving increasingly relies on NPUs for conventional inference and large language model serving. However, current NPU deployments commonly expose physical devices directly to applications, which limits runtime control over scheduling and makes it difficult to adapt execution to phase-level workload behavior. This limitation is particularly evident in LLM serving, where the prefill phase is compute-intensive while the decode phase is often constrained by memory bandwidth and KV-cache accesses. Static prefill-decode (PD) disaggregation reduces phase interference, but can introduce resource imbalance and unnecessary data movement. We present FlexNPU, a transparent user-space virtualization layer for Ascend NPUs. FlexNPU interposes on AscendCL APIs and routes NPU operations through per-device daemons, decoupling unmodified from physical NPU devices without modifying model code, AI frameworks, or NPU drivers. This runtime boundary allows FlexNPU to virtualize NPU objects, control operator dispatch, and support phase-aware scheduling for LLM serving. In particular, FlexNPU enables dynamic PD co-location, which adapts scheduling between prefill and decode according to their complementary resource characteristics. We implement FlexNPU on Huawei Ascend NPUs and evaluate it with typical LLM workloads. Compared with direct NPU passthrough, FlexNPU introduces no measurable inference overhead and slightly improves throughput in some scenarios. On a 384-card Ascend 910C deployment of DeepSeek-R1, FlexNPU improves throughput over static PD disaggregation by 5.15% and 26.33%. On Qwen2.5-7B, compared with static PD co-location, FlexNPU maintains comparable throughput while reducing TTFT by over 92% across tested workloads with nearly unchanged TPOT. These results show that transparent NPU virtualization is a practical substrate for efficient and responsive LLM serving."
  },
  {
    "id": "2501.01062",
    "title": "Fides: Secure and Scalable Asynchronous DAG Consensus via Trusted Components",
    "url": "https://arxiv.org/abs/2501.01062",
    "pdfUrl": "./pdfs/2501.01062.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2501.01062.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-05",
    "submitted": "2025-01-02",
    "updated": "2026-06-02",
    "version": "v4",
    "isNewVersion": true,
    "fields": [
      "Systems"
    ],
    "authors": [
      "Shaokang Xie",
      "Dakai Kang",
      "Hanzheng Lyu",
      "Jianyu Niu",
      "Mohammad Sadoghi"
    ],
    "quality": "B+",
    "verdict": "对分布式共识、BFT系统、区块链/复制数据库方向的读者值得优先阅读：将TEE引入DAG-BFT的设计空间有意义，原语命名清晰、理论分析较完整，且与Tusk/Bullshark/Mysticeti等近期强基线对比，工程参考价值较高。但需在阅读时核实：TEE具体实现与信任根、实际吞吐/延迟提升幅度、f+1参考结构在拜占庭场景下的实证代价，以及代码是否可获取。建议作为共识协议方向周度阅读清单的优先项。",
    "why": "对分布式共识、BFT系统、区块链/复制数据库方向的读者值得优先阅读：将TEE引入DAG-BFT的设计空间有意义，原语命名清晰、理论分析较完整，且与Tusk/Bullshark/Mysticeti等近期强基线对比，工程参考价值较高。但需在阅读时核实：TEE具体实现与信任根、实际吞吐/延迟提升幅度、f+1参考结构在拜占庭场景下的实证代价，以及代码是否可获取。建议作为共识协议方向周度阅读清单的优先项。",
    "summary": [
      "这篇论文属于分布式数据库/复制协议方向，研究 DAG-based BFT consensus 如何在不可信环境里保持高吞吐和异步容错，同时降低通信开销和 commit latency。",
      "作者想解决的是现有 DAG BFT 协议通信复杂、提交慢的问题。传统协议为了 Byzantine 安全需要较强连接和昂贵认证；Fides 尝试用少量硬件信任换取协议结构上的简化。",
      "方法上，它用 TEE 辅助 Reliable Broadcast，把 DAG 连边引用要求从 2f+1 降到 f+1；由于这会改变 DAG 连通性，作者重新推导 liveness bound，并设计四轮 commit rule、T-RoundCert 和 T-Coin。",
      "值得看在于它和 Tusk、Bullshark、Mysticeti、RCC、Damysus 等做了系统对比，若实验完整，对理解 TEE 在 BFT consensus 里到底能换来什么很有帮助。",
      "风险在于 TEE 信任模型和现实部署成本，尤其是 side-channel、rollback、attestation 运维，以及实验是否公平覆盖 geo-distributed 和 local testbed。"
    ],
    "deepIntro": {
      "background": "这篇论文属于分布式数据库/复制协议方向，研究 DAG-based BFT consensus 如何在不可信环境里保持高吞吐和异步容错，同时降低通信开销和 commit latency。",
      "problem": "作者想解决的是现有 DAG BFT 协议通信复杂、提交慢的问题。传统协议为了 Byzantine 安全需要较强连接和昂贵认证；Fides 尝试用少量硬件信任换取协议结构上的简化。",
      "method": "方法上，它用 TEE 辅助 Reliable Broadcast，把 DAG 连边引用要求从 2f+1 降到 f+1；由于这会改变 DAG 连通性，作者重新推导 liveness bound，并设计四轮 commit rule、T-RoundCert 和 T-Coin。",
      "value": "值得看在于它和 Tusk、Bullshark、Mysticeti、RCC、Damysus 等做了系统对比，若实验完整，对理解 TEE 在 BFT consensus 里到底能换来什么很有帮助。",
      "skepticism": "风险在于 TEE 信任模型和现实部署成本，尤其是 side-channel、rollback、attestation 运维，以及实验是否公平覆盖 geo-distributed 和 local testbed。"
    },
    "math": "metadata complexity O(kappa n^2 + n^3); four-round commit rule",
    "updateNote": "新版本 v4 于 2026-06-02 提交。arXiv 页面未给出可靠 changelog；目前只能确认版本更新，不能精确说明相对 v3 的内容差异。",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 8,
        "practical_value": 8,
        "credibility": 7,
        "risk": 3
      },
      "overall": 82,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "面向DAG-BFT共识的工程与理论双向改进：TEE辅助的T-RBC/T-RoundCert/T-Coin原语、参考数从2f+1降到f+1、理论最小四轮提交规则，并对比七个SOTA基线。",
      "why_maybe_skip": "依赖TEE信任假设；摘要未给具体数字；无代码/artifact信号，复现和具体增益需读全文确认。",
      "recommendation": "对分布式共识、BFT系统、区块链/复制数据库方向的读者值得优先阅读：将TEE引入DAG-BFT的设计空间有意义，原语命名清晰、理论分析较完整，且与Tusk/Bullshark/Mysticeti等近期强基线对比，工程参考价值较高。但需在阅读时核实：TEE具体实现与信任根、实际吞吐/延迟提升幅度、f+1参考结构在拜占庭场景下的实证代价，以及代码是否可获取。建议作为共识协议方向周度阅读清单的优先项。",
      "reasoning": "topic_fit最高（9）：BFT/共识/复制是典型系统方向。system_contribution与novelty并列次高（8）：T-RBC等三个原语、参考数降阶、四轮提交均为明确新机制。evidence_strength=7扣分因摘要未给量化数字但有强基线和双测试床；credibility=7因无复现信号但作者署多家机构、理论清晰。risk=3因TEE信任模型边界明确、理论分析较严格。综合落在B+上沿，未达A-主要因evidence_strength未到8及缺artifact。",
      "strengths": [
        "将TEE可信组件系统化引入异步DAG-BFT，弥补Tusk/Bullshark类协议在通信复杂度与提交延迟上的不足。",
        "新原语T-RBC/T-RoundCert/T-Coin设计清晰，并给出复杂度与活性新理论界。",
        "对比基线全面：涵盖Tusk、Bullshark、Mysticeti、RCC、Damysus、Achilles、HybridSet七个近期SOTA。",
        "提交规则降至理论最小四轮，对延迟敏感的复制与区块链场景有直接价值。"
      ],
      "weaknesses": [
        "摘要未给出任何具体吞吐/延迟/扩展性数字，证据停留在定性'大幅优于'。",
        "TEE信任假设限制了部署场景与威胁模型，需在系统角度权衡硬件依赖。",
        "未见代码、开源仓库或artifact链接，复现信号缺失。",
        "f+1参考结构在worst-case拜占庭行为下的实证代价未在摘要中说明。"
      ],
      "reading_checklist": [
        "TEE信任根假设具体是什么（Intel SGX/TDX、AMD SEV等），是否需要远程证明轮次计入延迟。",
        "摘要中'substantially outperforms'对应的具体吞吐/延迟提升倍数与测试规模是多少。",
        "T-RBC的'线性一步广播'在f+1引用结构下如何保证活性，是否有额外假设。",
        "代码与实验配置是否可获取，是否提供Docker/脚本以复现跨地测试床结果。"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": true,
        "has_real_workload_or_trace": "unknown",
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 90,
      "cap_reason": "无强复现信号（无代码/artifact链接），且摘要未给具体吞吐/延迟数字，evidence_strength受限；具备强baseline、真实系统实现与理论分析，不触发更严封顶。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确声明在geo-distributed和local测试床上对比七个SOTA基线。",
        "提出O(κn²+n³)元数据通信复杂度与四轮最小提交延迟等可验证理论声明。",
        "三个明确命名的新原语T-RBC、T-RoundCert、T-Coin。",
        "无代码/artifact链接、无具体量化数字、元数据更新较新（2026-06），需核实最终版本。"
      ],
      "error": ""
    },
    "score": 82,
    "abstract": "DAG-based BFT consensus has attracted growing interest in distributed data management systems for consistent replication in untrusted settings due to its high throughput and resilience to asynchrony. However, existing protocols still suffer from high communication overhead and long commit latency. In parallel, introducing minimal hardware trust has proven effective in reducing the complexity of BFT consensus. Inspired by these works, we present Fides, an asynchronous DAG-based BFT consensus protocol that, to our knowledge, is among the first to leverage TEEs to enhance both scalability and efficiency. Fides tolerates a minority of Byzantine replicas and achieves $O(κn^2 + n^3)$ metadata communication complexity through a customized TEE-assisted Reliable Broadcast (T-RBC) primitive with linear communication complexity in one-step broadcast. Building on T-RBC, Fides redefines the DAG construction rules by reducing the reference requirement from $2f+1$ to $f+1$ between consecutive vertices. This new structure weakens DAG connectivity and invalidates traditional commit rules, so we formally abstract the problem and derive new theoretical bounds of liveness. We further propose a four-round commit rule that achieves the theoretically minimal commit latency. Besides, we design two additional primitives, T-RoundCert and T-Coin, to efficiently certify DAG references and replace the costly cryptographic common coin used in prior protocols. Comprehensive evaluations on geo-distributed and local testbeds show that Fides substantially outperforms state-of-the-art protocols, including Tusk, Bullshark, Mysticeti, RCC, Damysus, Achilles and HybridSet, achieving lower latency and higher throughput while preserving strong safety and liveness guarantees."
  },
  {
    "id": "2606.04594",
    "title": "Ekka: Automated Diagnosis of Silent Errors in LLM Inference",
    "url": "https://arxiv.org/abs/2606.04594",
    "pdfUrl": "./pdfs/2606.04594.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.04594.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-05",
    "submitted": "2026-06-03",
    "updated": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "LLM",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Yile Gu",
      "Zhen Zhang",
      "Shaowei Zhu",
      "Xinwei Fu",
      "Jun Wu",
      "Yida Wang",
      "Baris Kasikci"
    ],
    "quality": "B+",
    "verdict": "这是一篇对 LLM 推理系统方向读者很值得读的论文：它把静默错误诊断这个真实痛点形式化为差分调试问题，给出了可量化的诊断准确率，并在真实 serving 框架中产出了被开发者确认的新 bug，兼具系统贡献与工程落地价值。阅读时建议重点确认 baseline 构成、benchmark 规模与构造方式、是否开源代码与 trace，以及方法对无参考实现场景的扩展性。整体属于 B+ 档优先阅读候选。",
    "why": "这是一篇对 LLM 推理系统方向读者很值得读的论文：它把静默错误诊断这个真实痛点形式化为差分调试问题，给出了可量化的诊断准确率，并在真实 serving 框架中产出了被开发者确认的新 bug，兼具系统贡献与工程落地价值。阅读时建议重点确认 baseline 构成、benchmark 规模与构造方式、是否开源代码与 trace，以及方法对无参考实现场景的扩展性。整体属于 B+ 档优先阅读候选。",
    "summary": [
      "这篇论文关注 LLM serving 栈里的 silent error：系统不崩溃、不报错，但输出质量悄悄变差。随着 inference framework 叠加 KV cache、speculative decoding、kernel fusion、并行调度等优化，这类问题会越来越难靠日志和单元测试发现。",
      "作者要解决的是高层语义症状和低层执行 root cause 之间的断层。用户看到的是回答变差，工程师需要定位的却可能是某个算子、缓存、调度或数值路径的微妙偏差。",
      "Ekka 的方法直觉是差分调试：找一个语义正确的参考实现，把目标框架和参考框架的中间执行状态系统性对齐和比较，从差异传播路径里定位根因。",
      "摘要给出的信号比较强：真实 silent-error benchmark 上 pass@1 诊断准确率 80%，pass@5 为 88%，并发现 4 个新 silent errors 且被开发者确认。对做 serving runtime、推理优化或框架验证的人，这很可能比普通 benchmark 论文更值得看。",
      "风险点是 reference implementation 是否真的覆盖目标行为，benchmark 是否足够多样，以及诊断过程在大模型、分布式推理、多 backend 场景下的成本是否可接受。"
    ],
    "deepIntro": {
      "background": "这篇论文关注 LLM serving 栈里的 silent error：系统不崩溃、不报错，但输出质量悄悄变差。随着 inference framework 叠加 KV cache、speculative decoding、kernel fusion、并行调度等优化，这类问题会越来越难靠日志和单元测试发现。",
      "problem": "作者要解决的是高层语义症状和低层执行 root cause 之间的断层。用户看到的是回答变差，工程师需要定位的却可能是某个算子、缓存、调度或数值路径的微妙偏差。",
      "method": "Ekka 的方法直觉是差分调试：找一个语义正确的参考实现，把目标框架和参考框架的中间执行状态系统性对齐和比较，从差异传播路径里定位根因。",
      "value": "摘要给出的信号比较强：真实 silent-error benchmark 上 pass@1 诊断准确率 80%，pass@5 为 88%，并发现 4 个新 silent errors 且被开发者确认。对做 serving runtime、推理优化或框架验证的人，这很可能比普通 benchmark 论文更值得看。",
      "skepticism": "风险点是 reference implementation 是否真的覆盖目标行为，benchmark 是否足够多样，以及诊断过程在大模型、分布式推理、多 backend 场景下的成本是否可接受。"
    },
    "math": "ICML 2026; 80% pass@1; 88% pass@5; 4 new confirmed silent errors",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 8,
        "risk": 4
      },
      "overall": 80,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "直接针对 LLM serving 框架中的静默错误，提出基于差分调试的自动化诊断系统 Ekka，构造真实错误基准并报告 80%/88% pass@1/pass@5，且在流行框架中发现 4 个被开发者确认的新 bug，系统贡献与实践价值明确。",
      "why_maybe_skip": "摘要未披露对比的 SOTA baseline 具体名单与强度，也未提及代码或 artifact 开源信号；方法依赖存在语义正确的参考实现，泛化边界与适用面需读正文进一步核查。",
      "recommendation": "这是一篇对 LLM 推理系统方向读者很值得读的论文：它把静默错误诊断这个真实痛点形式化为差分调试问题，给出了可量化的诊断准确率，并在真实 serving 框架中产出了被开发者确认的新 bug，兼具系统贡献与工程落地价值。阅读时建议重点确认 baseline 构成、benchmark 规模与构造方式、是否开源代码与 trace，以及方法对无参考实现场景的扩展性。整体属于 B+ 档优先阅读候选。",
      "reasoning": "topic_fit 给到 9，因为论文直接面向 LLM serving/inference 系统的静默错误诊断，是 AI 系统方向的高匹配主题。system_contribution 给到 8，Ekka 提出了具体的差分调试机制与中间状态对齐方法，并构建了真实错误基准。evidence_strength 扣到 7，摘要给了量化结果与真实 bug 确认，但 baseline 名称与强度、benchmark 规模、消融均未在摘要中明确，reproducibility 信号缺失。novelty 给 7，把静默错误诊断重构为差分调试是有新意的观察，但思路在传统系统调试中也有前例，谨慎。practical_value 给 8，4 个被开发者确认的 bug 是硬证据。credibility 受益于 ICML 2026 接收。risk 给 4，主要不确定在方法对参考实现依赖的泛化性。最高维度 topic_fit，扣分最多在 evidence_strength 与 baseline 不透明。",
      "strengths": [
        "主题高度贴合 LLM 推理系统，针对静默错误这一真实且高价值的痛点",
        "提出差分调试框架并实现 Ekka 系统，中间状态对齐机制具体可分析",
        "构造了来自流行 serving 框架的真实静默错误基准，并报告 80%/88% 的 pass@1/pass@5",
        "在真实框架中发现 4 个新 bug 并被开发者确认，工程影响力强"
      ],
      "weaknesses": [
        "摘要未列出对比的 SOTA baseline 名称与具体表现，baseline 强度与公平性待核查",
        "未在摘要中提及代码、数据集或 trace 等 artifact 开放信号，复现成本未知",
        "方法依赖存在语义正确的参考实现，对无参考或闭源场景的适用边界需正文论证",
        "benchmark 规模、错误类型覆盖与代表性在摘要中未给出，泛化结论需谨慎"
      ],
      "reading_checklist": [
        "对比 baseline 的具体方法、覆盖范围与公平性，是否真正构成强 baseline",
        "benchmark 的规模、错误来源分布、构造流程与跨框架覆盖度",
        "差分对齐机制在中间状态不一致时的判定准则与开销，运行时/内存代价",
        "是否开源代码、错误样本与 trace，以及 4 个被确认 bug 的具体位置与影响"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "摘要未明确给出对比的 state-of-the-art baseline 细节或强度，按规则 has_strong_baseline=unknown 封顶 82；其余信号（真实系统、量化结果、ICML 接收）均支持在此上限内给分。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确报告 80% pass@1 与 88% pass@5 的诊断准确率，属于硬量化结果",
        "摘要提到在 serving 框架中发现 4 个新静默错误且被开发者确认",
        "comment 显示已被 ICML 2026 接收，提升可信度",
        "提出 Ekka 作为自动化诊断系统并构建真实错误基准，具备系统贡献信号"
      ],
      "error": ""
    },
    "score": 80,
    "abstract": "LLM serving frameworks are quickly evolving with a complex software stack and a vast number of optimizations. The rapid development process can introduce silent errors where output quality silently degrades without any explicit error signals. Diagnosing silent errors is notoriously difficult due to the substantial semantic gap between the high-level symptoms and the low-level root causes. We observe that diagnosis of silent errors can be effectively framed as a differential debugging problem by leveraging the existence of semantically correct reference implementations. We propose Ekka, an automated diagnosis system that identifies root causes by systematically aligning and comparing intermediate execution states between a target and a reference framework. We constructed a benchmark of real-world silent errors from popular serving frameworks, where Ekka shows 80% pass@1 diagnosis accuracy and 88% pass@5 diagnosis accuracy, outperforming state-of-the-art systems. Ekka also diagnoses 4 new silent errors from serving frameworks, all of which have been confirmed by the developers."
  },
  {
    "id": "2606.04101",
    "title": "UltraEP: Unleash MoE Training and Inference on Rack-Scale Nodes with Near-Optimal Load Balancing",
    "url": "https://arxiv.org/abs/2606.04101",
    "pdfUrl": "./pdfs/2606.04101.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.04101.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-05",
    "submitted": "2026-06-02",
    "updated": "2026-06-02",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Xinming Wei",
      "Chao Jin",
      "Tuo Dai",
      "Yinmin Zhong",
      "Shan Yu",
      "Chengxu Yang",
      "Bingyang Wu",
      "Zili Zhang",
      "Jing Mai",
      "Qianchao Zhu",
      "Zhouyang Li",
      "Yuliang Liu",
      "Guojie Luo"
    ],
    "quality": "B+",
    "verdict": "推荐优先阅读摘要与系统设计章节，特别关注 RSN 扩展互联假设、persistent tile streaming 与 relay-based fan-out 的实现开销分析，以及是否在不同 skew 负载下仍保持 94.3% 理想吞吐。若读者关注 MoE 训练系统的工程实现，这是一篇结构完整、生产规模验证充分的论文；但在精读前应核查其与已有负载均衡方法的对比是否充分，以及 rack-scale 互联假设是否可迁移到通用集群。",
    "why": "推荐优先阅读摘要与系统设计章节，特别关注 RSN 扩展互联假设、persistent tile streaming 与 relay-based fan-out 的实现开销分析，以及是否在不同 skew 负载下仍保持 94.3% 理想吞吐。若读者关注 MoE 训练系统的工程实现，这是一篇结构完整、生产规模验证充分的论文；但在精读前应核查其与已有负载均衡方法的对比是否充分，以及 rack-scale 互联假设是否可迁移到通用集群。",
    "summary": [
      "这篇论文落在大规模 MoE 训练和 serving 系统方向。MoE 的 expert parallelism 会把 gating 后的负载不均放大成 compute straggler、token all-to-all 瓶颈和 activation memory 峰值，所以它不是单纯模型问题，而是调度、通信和内存共同造成的系统问题。",
      "作者想解决的是：传统 expert balancer 按历史负载周期性调整，但生产负载非平稳，等它反应过来时当前 microbatch 的慢专家已经拖住关键路径。对系统开发者来说，这相当于把负载均衡从“离线/周期策略”推进到“每层、每个 microbatch 的在线执行决策”。",
      "UltraEP 的直觉是先看 post-gating 的真实负载，再用 quota-driven planning 做精确均衡；同时用 rack-scale 节点的 scale-up connectivity 来做专家状态迁移，通过 persistent tile streaming 和 relay fan-out mitigation 控制不规则迁移的暴露开销。",
      "含金量主要在工程路径：摘要称在 106B 到 671B MoE 训练和 prefill 上达到理想均衡吞吐的 94.3%，比不均衡方案提升 1.49x，并把 inter-rank imbalance 从 1.30-4.01 降到 1.01-1.04。若实验可信，它对大模型训练/推理集群有直接启发。",
      "阅读时要重点核查硬件假设是否依赖特定 rack-scale interconnect，计划求解和状态迁移是否会在更复杂 workload 下变贵，以及 baseline 是否代表当前 MoE runtime 的强实现。"
    ],
    "deepIntro": {
      "background": "这篇论文落在大规模 MoE 训练和 serving 系统方向。MoE 的 expert parallelism 会把 gating 后的负载不均放大成 compute straggler、token all-to-all 瓶颈和 activation memory 峰值，所以它不是单纯模型问题，而是调度、通信和内存共同造成的系统问题。",
      "problem": "作者想解决的是：传统 expert balancer 按历史负载周期性调整，但生产负载非平稳，等它反应过来时当前 microbatch 的慢专家已经拖住关键路径。对系统开发者来说，这相当于把负载均衡从“离线/周期策略”推进到“每层、每个 microbatch 的在线执行决策”。",
      "method": "UltraEP 的直觉是先看 post-gating 的真实负载，再用 quota-driven planning 做精确均衡；同时用 rack-scale 节点的 scale-up connectivity 来做专家状态迁移，通过 persistent tile streaming 和 relay fan-out mitigation 控制不规则迁移的暴露开销。",
      "value": "含金量主要在工程路径：摘要称在 106B 到 671B MoE 训练和 prefill 上达到理想均衡吞吐的 94.3%，比不均衡方案提升 1.49x，并把 inter-rank imbalance 从 1.30-4.01 降到 1.01-1.04。若实验可信，它对大模型训练/推理集群有直接启发。",
      "skepticism": "阅读时要重点核查硬件假设是否依赖特定 rack-scale interconnect，计划求解和状态迁移是否会在更复杂 workload 下变贵，以及 baseline 是否代表当前 MoE runtime 的强实现。"
    },
    "math": "94.3% ideal throughput; 1.49x throughput; imbalance 1.30-4.01 -> 1.01-1.04; 2560 GPUs",
    "updateNote": "",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 10,
        "system_contribution": 9,
        "evidence_strength": 7,
        "novelty": 8,
        "practical_value": 9,
        "credibility": 7,
        "risk": 4
      },
      "overall": 80,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "针对大规模 MoE 训练/推理中专家负载不均与 all-to-all 瓶颈，提出 rack-scale node 上每 microbatch/layer 的实时精确再均衡器，含规划求解与通信协同的多项系统机制。",
      "why_maybe_skip": "对照基线只有 non-balancing，缺少与主流 MoE 均衡方案（如 auxiliary loss、DeepSeek 路线）的横向比较；无代码或 artifact 公开信号，复现性受限。",
      "recommendation": "推荐优先阅读摘要与系统设计章节，特别关注 RSN 扩展互联假设、persistent tile streaming 与 relay-based fan-out 的实现开销分析，以及是否在不同 skew 负载下仍保持 94.3% 理想吞吐。若读者关注 MoE 训练系统的工程实现，这是一篇结构完整、生产规模验证充分的论文；但在精读前应核查其与已有负载均衡方法的对比是否充分，以及 rack-scale 互联假设是否可迁移到通用集群。",
      "reasoning": "topic_fit 接近满分的核心原因是论文直接命中 MoE 训练/推理系统这一当前最受关注的系统方向；system_contribution 也因 quota-driven planning、persistent tile streaming、relay-based fan-out 等多项具体机制拿到 9 分。evidence_strength 扣分最多，仅 7 分，原因是对照只有 non-balancing、未见与 GShard/DeepSeek/Expert Choice 等已有方案的量化对比；credibility 同样因缺少开源/复现信号被压到 7。综合看，论文方向、规模、量化指标都很硬，但基线厚度不足以支撑 A-。",
      "strengths": [
        "明确针对 rack-scale node 的扩展互联做系统协同设计，区分了与普通集群的不同假设",
        "在 106B-671B 参数 MoE 模型上量化给出 94.3% 理想吞吐与 1.49× 提升，指标具体",
        "在 2560 GPU 生产环境中验证可扩展性与鲁棒性，工程可信度较高",
        "将负载再均衡粒度下沉到每个 microbatch 与每层，机制上明显区别于周期重分配方案"
      ],
      "weaknesses": [
        "对照基线仅有 non-balancing，未与 DeepSeek-MoE、Expert Choice、auxiliary loss 等主流均衡方案横向比较",
        "无代码、artifact 或 trace 公开信号，复现性无法从摘要判断",
        "94.3% 理想吞吐为相对指标，未给出绝对吞吐/MFU/时延等系统读者更关心的绝对数",
        "rack-scale 互联假设的普适性受限，普通数据中心网络下 persistent tile streaming 的开销未在摘要中讨论"
      ],
      "reading_checklist": [
        "核查与已有 MoE 负载均衡方案（auxiliary loss 变体、Expert Choice、DeepSeek 路线）的对比表与负载分布",
        "确认 persistent tile streaming 和 relay-based fan-out 在非 RSN 互联下的开销与退化情况",
        "检查 2560 GPU 实验的 skew 负载是否覆盖非平稳模式，以及是否包含推理 decode 阶段",
        "核实是否提供 MFU/绝对吞吐、专家通信带宽占用、显存峰值等绝对系统指标"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "摘要仅以 non-balancing 为对照基线，未提及与 DeepSeek-MoE、Expert Choice 等已有 MoE 负载均衡方案的直接对比，基线强度不明确，触发 82 分封顶。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确给出 94.3% 理想吞吐、1.49× 提升、imbalance 1.30-4.01 降至 1.01-1.04 等量化结果",
        "验证规模为 2560 GPU 生产训练，模型覆盖 106B-671B 参数",
        "提出多项系统机制：quota-driven planning、persistent tile streaming、relay-based fan-out",
        "基线仅声明 non-balancing，缺少与领域主流方案的直接对比"
      ],
      "error": ""
    },
    "score": 80,
    "abstract": "Large-scale expert parallelism (EP) is becoming pivotal for training and serving frontier MoE models, but it also amplifies device-level expert load imbalance into compute stragglers, token all-to-all bottlenecks, and activation-memory spikes. Existing balancers redistribute experts periodically based on historical load, which becomes unreliable for production deployments with non-stationary load patterns. We present UltraEP, the first exact-load, real-time balancer for large-EP MoE training and serving prefill on rack-scale nodes (RSNs). Built upon the extended scale-up connectivity of RSNs, UltraEP rebalances every microbatch and layer on critical paths, which requires nontrivial co-design of plan solving and expert replication communication to minimize exposed overhead. To this end, UltraEP eagerly reacts to post-gating load with efficient quota-driven planning, and executes the resulting irregular expert-state transfers with RSN-native persistent tile streaming and relay-based fan-out mitigation. Averaged across MoE models from 106B to 671B parameters in training and prefill, UltraEP achieves 94.3% of the force-balanced ideal throughput, delivering 1.49$\\times$ improvement over non-balancing, while reducing the final inter-rank imbalance from 1.30$-$4.01 to 1.01$-$1.04. Additionally, we validate UltraEP's scalability and robustness in production MoE training with 2560 GPUs."
  },
  {
    "id": "2606.01143",
    "title": "Schedule-Level Shared-Prefix Reuse for LLM RL Training",
    "url": "https://arxiv.org/abs/2606.01143",
    "pdfUrl": "./pdfs/2606.01143.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.01143.pdf",
      "via": "downloaded"
    },
    "date": "2026-06-05",
    "submitted": "2026-05-31",
    "updated": "2026-06-03",
    "version": "v3",
    "isNewVersion": true,
    "fields": [
      "LLM",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Pengbo Li",
      "Feiyuan Zhang",
      "Guangming Sheng",
      "Guangxin He",
      "Di Chai",
      "Ziniu Li",
      "Taiqiang Wu",
      "Wenyu Mao",
      "Binhang Yuan",
      "Kai Chen"
    ],
    "quality": "B+",
    "verdict": "这是一篇对LLM RL训练系统读者有明确价值的论文。核心是把推理侧的prefix-cache思想系统化地搬到RL训练图（forward+backward）中，并把prefix的gK/gV累积做成等价于密集训练的计算重排。摘要给出了多模型（Llama3-8B、Qwen3-8B、Qwen3-MoE-30B-A3B）、多并行维度匹配、100步真实trace回放、4.395x加速和59.1%峰值HBM下降、以及把容量前沿从17,920推到29,696 tokens。整体证据信号较强，但baseline系统未点名、代码未声明、up-to数字需看PDF确认场景，因此给B+稳妥而非A-。建议关注其等价性证明细节、compile-on对比是否覆盖竞品、gK/gV通信开销在多节点下的实测。",
    "why": "这是一篇对LLM RL训练系统读者有明确价值的论文。核心是把推理侧的prefix-cache思想系统化地搬到RL训练图（forward+backward）中，并把prefix的gK/gV累积做成等价于密集训练的计算重排。摘要给出了多模型（Llama3-8B、Qwen3-8B、Qwen3-MoE-30B-A3B）、多并行维度匹配、100步真实trace回放、4.395x加速和59.1%峰值HBM下降、以及把容量前沿从17,920推到29,696 tokens。整体证据信号较强，但baseline系统未点名、代码未声明、up-to数字需看PDF确认场景，因此给B+稳妥而非A-。建议关注其等价性证明细节、compile-on对比是否覆盖竞品、gK/gV通信开销在多节点下的实测。",
    "summary": [
      "这篇论文针对 LLM RL/post-training，特别是 GRPO 类 workload：同一个 prompt 会采样多个 trajectory，而长上下文 prompt 可能包含 RAG 文档、工具 schema、系统提示或视觉 token。",
      "核心问题是标准 dense trainer 会对每条 trajectory 重复计算相同 prefix 的 forward/backward，长上下文和 group size 一大，计算和 HBM 都被重复 prefix 吃掉。",
      "作者把训练 schedule 重排：prefix forward 只跑一次，suffix 作为普通 microbatch 执行并读取 prefix K/V，同时累积 prefix 侧 gK/gV，最后 prefix backward 只跑一次。摘要称该重排在实数下等价，有限精度内数值对齐。",
      "价值很直接：它同时碰到训练吞吐、HBM 峰值、长上下文 RL 和 TP/EP/CP/PP/DP 组合执行。摘要称最高 4.395x 加速，保守 compile-on 对比 2.930x，Phase-B peak HBM 降 59.1%。",
      "需要核查的是等价性证明在 MoE aux loss、pipeline bubble、gradient accumulation 和真实框架实现里是否仍然干净，以及 trace replay 是否代表线上 RL 训练。"
    ],
    "deepIntro": {
      "background": "这篇论文针对 LLM RL/post-training，特别是 GRPO 类 workload：同一个 prompt 会采样多个 trajectory，而长上下文 prompt 可能包含 RAG 文档、工具 schema、系统提示或视觉 token。",
      "problem": "核心问题是标准 dense trainer 会对每条 trajectory 重复计算相同 prefix 的 forward/backward，长上下文和 group size 一大，计算和 HBM 都被重复 prefix 吃掉。",
      "method": "作者把训练 schedule 重排：prefix forward 只跑一次，suffix 作为普通 microbatch 执行并读取 prefix K/V，同时累积 prefix 侧 gK/gV，最后 prefix backward 只跑一次。摘要称该重排在实数下等价，有限精度内数值对齐。",
      "value": "价值很直接：它同时碰到训练吞吐、HBM 峰值、长上下文 RL 和 TP/EP/CP/PP/DP 组合执行。摘要称最高 4.395x 加速，保守 compile-on 对比 2.930x，Phase-B peak HBM 降 59.1%。",
      "skepticism": "需要核查的是等价性证明在 MoE aux loss、pipeline bubble、gradient accumulation 和真实框架实现里是否仍然干净，以及 trace replay 是否代表线上 RL 训练。"
    },
    "math": "up to 4.395x speedup; 2.930x conservative compile-on speedup; up to 59.1% peak HBM reduction",
    "updateNote": "新版本 v3 于 2026-06-03 提交。arXiv 页面未给出可靠 changelog；目前只能确认版本更新，不能精确说明相对 v2 的内容差异。",
    "source": "daily-monitor",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 9,
        "evidence_strength": 8,
        "novelty": 7,
        "practical_value": 9,
        "credibility": 7,
        "risk": 4
      },
      "overall": 82,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "面向GRPO长上下文RL训练的prefix复用系统机制，覆盖TP/EP/CP/PP/DP并行与MoE语义，给出等价性论证、真实100步trace回放、4.395x加速与59.1%峰值HBM下降，证据较硬。",
      "why_maybe_skip": "未声明代码开源，baseline具体系统未点名，最佳加速为up-to数字且compile-on对比下回落到2.93x，复现与泛化仍需读PDF确认。",
      "recommendation": "这是一篇对LLM RL训练系统读者有明确价值的论文。核心是把推理侧的prefix-cache思想系统化地搬到RL训练图（forward+backward）中，并把prefix的gK/gV累积做成等价于密集训练的计算重排。摘要给出了多模型（Llama3-8B、Qwen3-8B、Qwen3-MoE-30B-A3B）、多并行维度匹配、100步真实trace回放、4.395x加速和59.1%峰值HBM下降、以及把容量前沿从17,920推到29,696 tokens。整体证据信号较强，但baseline系统未点名、代码未声明、up-to数字需看PDF确认场景，因此给B+稳妥而非A-。建议关注其等价性证明细节、compile-on对比是否覆盖竞品、gK/gV通信开销在多节点下的实测。",
      "reasoning": "分数最高的维度是topic_fit、system_contribution和practical_value（均9分）：方向高度命中LLM RL训练系统，且给出可落地的schedule级机制、并行兼容、MoE语义保持与HBM/capacity收益。evidence_strength给8分：有量化结果与真实trace回放，但baseline具体系统名未出现，最佳为up-to。credibility给7分：作者数较多且数字具体，但缺少代码/artifact信号。risk给4分：主要风险是baseline透明度和复现性未在元数据中确认，2.93x的保守数字也削弱了up-to的冲击力。综合看，A-要求risk≤3未满足，定档B+顶格82分。",
      "strengths": [
        "Schedule级prefix/suffix解耦机制覆盖forward与backward，且声明与密集训练在实数算术下等价、数值在有限精度内对齐",
        "原生兼容TP/EP/CP/PP/DP放置与aux-loss MoE路由器语义，工程侵入面看起来较低",
        "量化证据较完整：4.395x加速、2.930x保守加速、59.1% HBM下降、容量从17,920推到29,696 tokens，并附带100步真实GRPO trace回放",
        "在dense与MoE两种架构、多种并行组合下都验证匹配优化器更新，鲁棒性信号较好"
      ],
      "weaknesses": [
        "摘要未点名所对比的baseline系统（自研密集trainer还是Megatron/verl等），strong_baseline只能判unknown",
        "无代码/artifact声明，复现信号缺失",
        "4.395x为up-to数字，保守compile-on对比下回落到2.93x，需读PDF确认触发场景与可重复性",
        "等价性论证仅摘要级别，未见长上下文下的端到端A/B训练质量（reward/收敛）数据"
      ],
      "reading_checklist": [
        "baseline具体是哪些系统、是否包含当前RL训练框架的SOTA",
        "100步trace回放是否覆盖完整rollout-actor-update链路，KL/clip等GRPO项是否匹配",
        "gK/gV跨microbatch累积的通信/存储代价在多节点PP/EP下的实测开销",
        "compile-on对比的编译baseline是否启用flash-attn/FlashInfer等推理优化"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "具备真实系统机制和量化结果，但具体baseline系统名单与代码可复现信号未在元数据中体现，strong_baseline按unknown处理，封顶82。",
      "uncertainty": "medium",
      "evidence": [
        "等价性：声明prefix/suffix schedule在实数算术下等价于密集训练",
        "匹配：Llama3-8B/Qwen3-8B/Qwen3-MoE-30B-A3B在TP/CP/PP/EP下匹配优化器更新",
        "回放：100步真实GRPO actor-update trace",
        "性能：4.395x up-to、2.930x conservative、59.1% Phase-B peak HBM、容量17,920→29,696"
      ],
      "error": ""
    },
    "score": 82,
    "abstract": "GRPO-based LLM post-training commonly samples multiple trajectories from the same prompt and then trains on the resulting group. In long-context GRPO workloads, this shared prompt-side prefix can contain retrieved passages, visual tokens, tool schemas, system instructions, or task context, while the full rollout group is still too large to pack into one training microbatch. Standard dense trainers therefore recompute the same prefix forward and backward for every trajectory. We present a schedule-level reuse mechanism that decouples prefix and suffix computation. The schedule runs prefix forward once, executes suffixes as ordinary microbatches while reading prefix K/V and accumulating prefix-side gK/gV , and then runs prefix backward once on the accumulated gradient cache. This reordered schedule is equivalent to baseline training over real arithmetic and aligns numerically within finite-precision tolerance. Because only K/V and gK/gV are hot during suffix computation, the approach offloads dormant prefix activations, integrates with TP/EP/CP/PP and DP-style placement at the execution level, and preserves aux-loss-based MoE router semantics through logical prefix-token accounting. On dense Llama3-8B, Qwen3-8B, and MoE Qwen3-MoE-30B-A3B configurations, the schedule matches optimizer updates across TP/CP/PP/EP combinations, aligns on a 100-step real GRPO actor-update trace replay, reaches up to 4.395x speedup (2.930x under a conservative compile-on comparison) as prefix ratio and GRPO group size grow, and reduces Phase-B peak HBM by up to 59.1%, extending the Llama3-8B capacity frontier from 17,920 to 29,696 total tokens."
  },
  {
    "id": "2606.05165",
    "title": "STRIDE: Training Data Attribution via Sparse Recovery from Subset Perturbations",
    "url": "https://arxiv.org/abs/2606.05165",
    "date": "2026-06-04",
    "submitted": "2026-06-03",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "LLM",
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Rishit Dagli",
      "Abir Harrasse",
      "Luke Zhang",
      "Florent Draye",
      "Amirali Abdullah",
      "Bernhard Schölkopf",
      "Zhijing Jin"
    ],
    "quality": "B",
    "verdict": "对专注 LLM 数据溯源、训练数据治理与数据选择的研究者值得一读；对系统/性能工程读者属于边界相关——主题涉及 LLM 训练效率与可解释性，但核心是方法学而非系统实现。建议优先看实验章节的 baseline 设置、规模、加速来源与稀疏恢复的代价是否被充分讨论。",
    "why": "对专注 LLM 数据溯源、训练数据治理与数据选择的研究者值得一读；对系统/性能工程读者属于边界相关——主题涉及 LLM 训练效率与可解释性，但核心是方法学而非系统实现。建议优先看实验章节的 baseline 设置、规模、加速来源与稀疏恢复的代价是否被充分讨论。",
    "summary": [
      "STRIDE 将训练数据归因从参数梯度近似转向 activation/functional effect。",
      "它学习轻量 steering operators 来模拟训练子集对模型行为的影响，再用 sparse recovery 估计单样本影响。",
      "论文声称在 LLM pre-training attribution 上达到 SOTA，并比前作快一个数量级。",
      "下游应用包括 data selection、data contamination 检测和定性分析。"
    ],
    "math": "The method frames attribution as a sparse recovery problem, roughly recovering influences from $y \\approx A x$ under sparsity assumptions.",
    "updateNote": "",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.05165.pdf",
      "via": "direct"
    },
    "pdfUrl": "./pdfs/2606.05165.pdf",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 5,
        "system_contribution": 5,
        "evidence_strength": 6,
        "novelty": 7,
        "practical_value": 7,
        "credibility": 7,
        "risk": 5
      },
      "overall": 72,
      "grade": "B",
      "confidence": "medium",
      "why_read": "把 TDA 从参数空间梯度近似转到激活空间稀疏恢复，提出 steering operator 框架并声称 13× 加速与 SOTA，且有数据选择/污染检测等下游应用。",
      "why_maybe_skip": "摘要未点名具体 baseline 与对比方法规模；对系统读者而言更偏 ML 方法论文，系统工程贡献有限，13× 加速的硬件/实现前提不明。",
      "recommendation": "对专注 LLM 数据溯源、训练数据治理与数据选择的研究者值得一读；对系统/性能工程读者属于边界相关——主题涉及 LLM 训练效率与可解释性，但核心是方法学而非系统实现。建议优先看实验章节的 baseline 设置、规模、加速来源与稀疏恢复的代价是否被充分讨论。",
      "reasoning": "最高分给 novelty（激活空间+压缩感知视角较新）与 practical_value（数据选择/污染检测场景实用）。扣分最多在 topic_fit 与 system_contribution：本文本质是 ML 方法论文，提出的 steering operator 更像算法框架而非系统/运行时/调度贡献，对系统读者贴合度中等。evidence_strength 受限于 baseline 未点名；risk 因对比基线不明且 SOTA/13× 声明需验证而保持中等。",
      "strengths": [
        "视角新颖：将 TDA 从参数空间转移到激活空间，避开十亿参数梯度计算",
        "量化信号强：明确声称 SOTA 与 13× 加速，附带多个下游应用验证",
        "作者团队可信：包含 Schölkopf、Zhijing Jin 等知名学者，配套项目页",
        "实用场景丰富：覆盖数据选择、数据污染检测与定性分析"
      ],
      "weaknesses": [
        "baseline 信息缺失：摘要未点名对比方法，难以判断 13× 加速与 SOTA 的含金量",
        "系统贡献有限：steering operator 偏方法学，缺乏系统/运行时/调度层面工程贡献",
        "可复现信号弱：仅有项目页，未声明代码或 artifact 开放",
        "真实 workload 规模未明：LLM 预训练归因的具体模型规模与数据量未在摘要交代"
      ],
      "reading_checklist": [
        "实验章节是否点名 baseline（如 TRAK、Influence Functions、DataInf 等）并交代具体模型规模",
        "13× 加速的对比是否在等精度下测量，steering operator 训练本身的成本是否计入",
        "稀疏恢复中稀疏度、字典选择与误差上界是否有理论或消融支撑",
        "下游数据选择/污染检测实验是否使用独立验证集，是否存在过拟合风险"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": "unknown",
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "有量化结果与系统机制故不限 72/74；但摘要未明确列出 baseline 名称与强弱，按规则封顶 82。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确给出 13× 加速与 SOTA 声明，属于硬量化信号",
        "项目页 stride-tda.github.io 提供但摘要未提代码/数据开源",
        "作者列表含多位知名学者，提升整体可信度但需注意署名≠贡献",
        "分类 cs.LG/cs.CL 偏方法学，与 LLM Systems 标签的方向略有偏差"
      ],
      "error": ""
    },
    "score": 72,
    "updated": "2026-06-03",
    "abstract": "Training Data Attribution (TDA) seeks to trace a model's predictions back to its training data. The gold standard for TDA relies on causal interventions, observing how a model changes when data is added or removed, but repeated retraining is computationally challenging for Large Language Models (LLMs). Consequently, most approaches approximate this effect in the parameter space using gradients. However, tracking gradients across billions of parameters is not only prohibitively expensive but relies on local approximations. In this work, we propose a shift: rather than estimating parameter changes, we model the functional effect of training data in the activation space. We introduce STRIDE (Steering-based Training Data Influence Decomposition), a framework that formulates TDA as a sparse recovery problem in the spirit of compressive sensing. STRIDE learns lightweight \"steering operators\" that mimic the behavioral shift caused by training on data subsets. By measuring how these operators perturb test predictions, we recover individual training example influences via sparse linear decomposition. STRIDE achieves state-of-the-art for LLM pre-training attribution while being an order of magnitude ($13\\times$) faster than previous art. We further validate its practical utility through downstream applications including data selection, data contamination, and qualitative analysis."
  },
  {
    "id": "2606.03519",
    "title": "SIGMA: A Versatile Streaming Graph Partitioner for Vertex- and Edge-Balanced Distributed GNN Training",
    "url": "https://arxiv.org/abs/2606.03519",
    "pdfUrl": "./pdfs/2606.03519.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.03519.pdf",
      "via": "direct"
    },
    "date": "2026-06-04",
    "submitted": "2026-06-02",
    "updated": "2026-06-02",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Barbara Hoffmann",
      "Shai Dorian Peretz",
      "Adil Chhabra",
      "Ahmet Kadir Yalcinkaya",
      "Ruben Mayer",
      "Christian Schulz"
    ],
    "quality": "B+",
    "verdict": "对做分布式GNN训练系统、图划分或大规模图计算的读者,这是一篇值得优先看的工程导向论文:它把现实中常被分开处理的vertex/edge partitioning合并到同一流式框架中,并直接接入了两种主流分布式GNN后端。基线选择(METIS、KaHIP、HEP)合理,实验覆盖多领域图,能学到流式划分在质量-效率-内存之间的权衡经验。但如果只关心LLM serving/训练或OS内核,相关性较弱。",
    "why": "对做分布式GNN训练系统、图划分或大规模图计算的读者,这是一篇值得优先看的工程导向论文:它把现实中常被分开处理的vertex/edge partitioning合并到同一流式框架中,并直接接入了两种主流分布式GNN后端。基线选择(METIS、KaHIP、HEP)合理,实验覆盖多领域图,能学到流式划分在质量-效率-内存之间的权衡经验。但如果只关心LLM serving/训练或OS内核,相关性较弱。",
    "summary": [
      "分布式GNN训练很吃图划分质量；现有工具常只服务一种划分模式、一个通信目标或一个均衡约束，迁移到不同训练系统时容易不合适。",
      "分布式GNN训练很吃图划分质量；现有工具常只服务一种划分模式、一个通信目标或一个均衡约束，迁移到不同训练系统时容易不合适。",
      "它把顶点划分和边划分放进同一套多目标、多约束框架，可按目标系统选择偏edge-cut或vertex-cut，同时约束点和边负载；再用聚类预处理注入全局结构，弥补纯流式方法视野短的问题。",
      "值得看在于它瞄准真实系统差异：Dist-GNN和DistDGL代表不同分区架构，若结果可靠，能减少为每套GNN系统重做分区器的成本；B+更像系统工程增强而非范式突破。",
      "重点核查聚类预处理是否破坏“流式”可扩展性、与METIS/KaHIP比较是否公平、训练加速是否来自划分本身而非系统/数据集选择。"
    ],
    "deepIntro": {
      "background": "分布式GNN训练很吃图划分质量；现有工具常只服务一种划分模式、一个通信目标或一个均衡约束，迁移到不同训练系统时容易不合适。",
      "problem": "分布式GNN训练很吃图划分质量；现有工具常只服务一种划分模式、一个通信目标或一个均衡约束，迁移到不同训练系统时容易不合适。",
      "method": "它把顶点划分和边划分放进同一套多目标、多约束框架，可按目标系统选择偏edge-cut或vertex-cut，同时约束点和边负载；再用聚类预处理注入全局结构，弥补纯流式方法视野短的问题。",
      "value": "值得看在于它瞄准真实系统差异：Dist-GNN和DistDGL代表不同分区架构，若结果可靠，能减少为每套GNN系统重做分区器的成本；B+更像系统工程增强而非范式突破。",
      "skepticism": "重点核查聚类预处理是否破坏“流式”可扩展性、与METIS/KaHIP比较是否公平、训练加速是否来自划分本身而非系统/数据集选择。"
    },
    "math": "",
    "updateNote": "随机抓取导入；如需精确比较版本，需要继续抓取上一版 PDF 或版本历史。",
    "source": "random",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 7,
        "novelty": 7,
        "practical_value": 8,
        "credibility": 7,
        "risk": 4
      },
      "overall": 80,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "把流式图划分从单一目标/约束升级为同时支持vertex与edge partitioning的统一多目标框架,并在两个真实分布式GNN系统( Dist-GNN、DistDGL )上对比METIS/KaHIP/HEP,系统贡献与实用价值明确。",
      "why_maybe_skip": "摘要未给出具体数字、加速比或内存节省,统一框架的复杂度收益和集群预处理开销需要看实验才能确认;代码未声明,复现门槛未知。",
      "recommendation": "对做分布式GNN训练系统、图划分或大规模图计算的读者,这是一篇值得优先看的工程导向论文:它把现实中常被分开处理的vertex/edge partitioning合并到同一流式框架中,并直接接入了两种主流分布式GNN后端。基线选择(METIS、KaHIP、HEP)合理,实验覆盖多领域图,能学到流式划分在质量-效率-内存之间的权衡经验。但如果只关心LLM serving/训练或OS内核,相关性较弱。",
      "reasoning": "topic_fit最高(9):分布式GNN+图划分+流式算法,正中系统与ML交叉热点。system_contribution(8)次高:提出统一多目标流式划分器并配集群预处理阶段,机制清晰。evidence_strength(7)因摘要没有量化数字被扣,只能看到评估设置而非结果。novelty(7)统一vertex+edge partitioning有一定新意但流式划分+集群预处理并不罕见,给中等。risk(4)主要来自摘要级数字缺失和无可复现信号。整体处于B+区间。",
      "strengths": [
        "将vertex partitioning与edge partitioning整合到同一流式多目标框架,降低系统选型成本",
        "对比基线强且全面,涵盖METIS、KaHIP、HEP等高质量内存划分器,而非仅流式baseline",
        "在两个不同架构的分布式GNN系统( Dist-GNN、DistDGL )上端到端验证,贴近真实训练场景",
        "引入全局结构的集群预处理阶段,试图兼顾流式划分的可扩展性与内存划分器的质量"
      ],
      "weaknesses": [
        "摘要未给出任何具体数字(加速比、edge cut降幅、内存占用等),证据强度难以在阅读前判断",
        "未声明代码或artifact开源计划,复现门槛与可验证性存在不确定性",
        "统一框架同时优化多目标多约束,实现复杂度与调参成本是否值得需要实验验证",
        "6个图虽跨领域但数量有限,在更大规模或异构图上的泛化情况未明"
      ],
      "reading_checklist": [
        "查看实验表:流式版本相对METIS/KaHIP/HEP在partitioning时间、edge/vertex cut与训练epoch时间上的具体差距",
        "确认集群预处理阶段的额外时间与内存开销,以及它在不同图规模下的扩展性",
        "检查在Dist-GNN与DistDGL上,统一的划分器是否需要对两端做不同配置,以及多目标权重如何选择",
        "看是否提供代码仓库、Docker镜像或可复现脚本,以判断后续工程落地难度"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": true,
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 84,
      "cap_reason": "具备真实系统、多目标机制、强baseline（METIS/KaHIP/HEP）、真实GNN系统与6个图，但摘要未给出具体数字且无代码信号，evidence_strength与credibility保守封顶在84左右。",
      "uncertainty": "medium",
      "evidence": [
        "评估在6个benchmark图上进行,覆盖不同领域与规模",
        "对比基线包括METIS、KaHIP、HEP等强内存划分器,而非仅流式baseline",
        "实验接入了Dist-GNN(edge-partitioned)与DistDGL(vertex-partitioned)两个真实分布式GNN系统",
        "摘要明确提出多目标多约束统一框架与集群预处理阶段,机制描述具体"
      ],
      "error": ""
    },
    "score": 80,
    "abstract": "Distributed Graph Neural Network (GNN) training depends critically on how the underlying graph is partitioned across compute resources. Existing graph partitioners focus either on vertex partitioning or edge partitioning and typically optimize only a single communication objective (edge cut or vertex cut) under a single balance constraint (vertex balance or edge balance). We present SIGMA (Streaming Integrated Graph Partitioning with Multi-objective Awareness), a versatile streaming graph partitioner that supports both vertex and edge partitioning within a unified multi-objective, multi-constraint framework. Depending on the target distributed GNN system, SIGMA can be configured for edgecut-oriented vertex partitioning or vertex-cut-oriented edge partitioning while simultaneously accounting for both vertex and edge balancing. A clustering-based preprocessing stage incorporates global graph structure to improve partition quality while preserving the efficiency and scalability advantages of streaming partitioning. We evaluate SIGMA on six benchmark graphs spanning diverse domains and scales using two distributed GNN training systems: Dist-GNN (edge-partitioned) and DistDGL (vertex-partitioned). Across both settings, SIGMA consistently achieves strong performance, showing its ability to navigate complex trade-offs between partition quality, training efficiency, and memory consumption, frequently outperforming streaming baselines while remaining competitive with high-quality in-memory partitioners such as METIS, KaHIP and HEP. These results demonstrate that a unified streaming partitioner can effectively address the communication, compute, and memory challenges of distributed GNN training across fundamentally different system architectures."
  },
  {
    "id": "2606.00455",
    "title": "Beyond Edge Coverage: Per-Task Data-Flow Extraction at Kernel Function Boundaries via LLVM",
    "url": "https://arxiv.org/abs/2606.00455",
    "pdfUrl": "./pdfs/2606.00455.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.00455.pdf",
      "via": "direct"
    },
    "date": "2026-06-04",
    "submitted": "2026-05-30",
    "updated": "2026-05-30",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "Compiler",
      "Systems"
    ],
    "authors": [
      "Yunseong Kim"
    ],
    "quality": "B+",
    "verdict": "对做内核 fuzzing、LLVM 插桩、kernel 安全分析或编译器的读者值得优先读系统设计与 Rust 兼容方案；评估部分偏弱，读取时应核查是否有 coverage 增益和 bug-finding 数字、是否真能区分仅参数不同的路径。单一作者且 cs.CR/cs.OS 跨分类，但代码与 RFC patch 已公开，复现门槛低。",
    "why": "对做内核 fuzzing、LLVM 插桩、kernel 安全分析或编译器的读者值得优先读系统设计与 Rust 兼容方案；评估部分偏弱，读取时应核查是否有 coverage 增益和 bug-finding 数字、是否真能区分仅参数不同的路径。单一作者且 cs.CR/cs.OS 跨分类，但代码与 RFC patch 已公开，复现门槛低。",
    "summary": [
      "这篇论文大致落在 Compiler、Systems 方向。可以先把它放进一个工程语境里理解：作者通常不是在追求一个孤立的模型分数，而是在试图降低某类系统里的延迟、通信成本、内存压力、工程复杂度或数据治理成本。",
      "它值得关注的前提是：现有方法在真实负载、真实硬件或较大规模上会遇到瓶颈。读这类论文时，不要只看标题和 claimed speedup，要看作者是否说清楚了瓶颈来自哪里，以及 baseline 是否是当前工程里真正会用的方案。",
      "从摘要看，作者的核心做法是：Coverage-guided kernel fuzzers such as syzkaller rely on edge coverage (trace-pc) as their sole feedback signal. This context-blind approach cannot distinguish execution paths that differ only in argument values. for example, two invocations of copy_from_user() with different size parameters hit identical basic blocks yet have vastly different security implications. We present BOUNDARY FLOW, an LLVM-based instrumentation framework that extends Linux KCOV with data-flow extraction of function arguments and return values. A compiler pass (-fsanitize-coverage=dataflow-args, dataflow-ret) emits lightweight callbacks capturing a structured tuple <...",
      "初步质量判断是 B。如果实验可信，它的含金量在于能提供一个可复用的系统抽象、实现路线或评估视角；即使最后不直接采用，也可能启发你判断类似系统工作的 benchmark 应该怎么设计。",
      "需要怀疑和核查的点：实验规模是否只是看起来大、对比对象是否偏弱、是否只有少数数据集有效、关键优化是否依赖特殊硬件或隐藏假设、以及代码/PDF 里的细节是否足以复现。"
    ],
    "deepIntro": {
      "background": "这篇论文大致落在 Compiler、Systems 方向。可以先把它放进一个工程语境里理解：作者通常不是在追求一个孤立的模型分数，而是在试图降低某类系统里的延迟、通信成本、内存压力、工程复杂度或数据治理成本。",
      "problem": "它值得关注的前提是：现有方法在真实负载、真实硬件或较大规模上会遇到瓶颈。读这类论文时，不要只看标题和 claimed speedup，要看作者是否说清楚了瓶颈来自哪里，以及 baseline 是否是当前工程里真正会用的方案。",
      "method": "从摘要看，作者的核心做法是：Coverage-guided kernel fuzzers such as syzkaller rely on edge coverage (trace-pc) as their sole feedback signal. This context-blind approach cannot distinguish execution paths that differ only in argument values. for example, two invocations of copy_from_user() with different size parameters hit identical basic blocks yet have vastly different security implications. We present BOUNDARY FLOW, an LLVM-based instrumentation framework that extends Linux KCOV with data-flow extraction of function arguments and return values. A compiler pass (-fsanitize-coverage=dataflow-args, dataflow-ret) emits lightweight callbacks capturing a structured tuple <...",
      "value": "初步质量判断是 B。如果实验可信，它的含金量在于能提供一个可复用的系统抽象、实现路线或评估视角；即使最后不直接采用，也可能启发你判断类似系统工作的 benchmark 应该怎么设计。",
      "skepticism": "需要怀疑和核查的点：实验规模是否只是看起来大、对比对象是否偏弱、是否只有少数数据集有效、关键优化是否依赖特殊硬件或隐藏假设、以及代码/PDF 里的细节是否足以复现。"
    },
    "math": "",
    "updateNote": "随机抓取导入；如需精确比较版本，需要继续抓取上一版 PDF 或版本历史。",
    "source": "random",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 5,
        "novelty": 7,
        "practical_value": 7,
        "credibility": 7,
        "risk": 4
      },
      "overall": 76,
      "grade": "B+",
      "confidence": "medium",
      "why_read": "把 LLVM instrumentation 与 Linux KCOV 结合，在函数边界抽取参数/返回值数据流，能给内核 fuzzer 补充 state-aware 反馈；同时用 DWARF 零标注拆解复合类型、支持 Rust 内核模块，工程链路完整且代码与 RFC patch 开源。",
      "why_maybe_skip": "摘要只给出 <3% 开销这一项量化结果，缺少与 syzkaller 在 coverage 增长、漏洞发现数、TTE 等核心 fuzzing 指标上的对比；5 个漏洞类别的评估更像场景列举而非硬数字。",
      "recommendation": "对做内核 fuzzing、LLVM 插桩、kernel 安全分析或编译器的读者值得优先读系统设计与 Rust 兼容方案；评估部分偏弱，读取时应核查是否有 coverage 增益和 bug-finding 数字、是否真能区分仅参数不同的路径。单一作者且 cs.CR/cs.OS 跨分类，但代码与 RFC patch 已公开，复现门槛低。",
      "reasoning": "最高分给 topic_fit：这是典型的编译器+内核+安全交叉的系统工作，完全贴合阅读目标。system_contribution 也很强：LLVM pass、内核 debugfs 设备、lock-free per-task ring buffer、Rust 后端管道等都是硬工程。evidence_strength 扣分最多：摘要只给出 <3% 开销这一项硬数字，对 fuzzer 而言最关键的 coverage/code-path discovery/TTE 数字缺失，5 个漏洞类更像场景列表；novelty 上 DWARF 零标注拆解和不改 rustc 抓 Rust 参数有亮点但非范式转变。",
      "strengths": [
        "明确把 LLVM 插桩与 KCOV 整合，新增 dataflow-args/ret 编译选项和内核设备，链路完整可落地",
        "通过 DWARF DICompositeType 元数据自动拆解复合类型参数，实现零源码标注",
        "不修改 rustc 的 post-compilation pipeline，为 Rust for Linux 模块提供目前少见的运行时参数捕获方案",
        "代码与 Linux kernel RFC patch 公开，14 页 4 图说明文档，复现门槛低"
      ],
      "weaknesses": [
        "摘要唯一量化结果是 <3% 开销，缺少与 syzkaller 在 coverage、unique crash、TTE 等核心 fuzzing 指标上的对比",
        "5 个漏洞类别（OOB/UAF/double-free/链传播/Rust FFI）更像评估场景而非量化指标，能否提升 state transition 发现能力存疑",
        "单一作者且属于 cs.CR/cs.OS 跨分类，社区验证信号偏弱",
        "DWARF 在 -O2 下 elision 的处理路径描述不足，rustc+opt+llc 管线对实际可调试信息的损耗未量化"
      ],
      "reading_checklist": [
        "是否给出与 syzkaller 基线在 edge coverage 之外的 unique-context 或 branch-on-arg 覆盖率提升数字",
        "在 5 个漏洞类别上是否有种子变异后的 TTE/unique crash/命中路径数量对比",
        "<3% 开销的测量条件：是否包含 KCOV 写 buffer 同步开销、是否在多核竞争下测量",
        "rustc+opt+llc 后处理对 DWARF 类型信息的保留率，以及对 Rust 闭包/泛型参数的处理边界"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": true,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 82,
      "cap_reason": "has_strong_baseline=unknown，未在摘要中说明与现有 syzkaller/KCOV/AFL 等方案在 coverage 提升或漏洞发现数上的对比强度，因此封顶 82。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确 LLVM pass 与 kernel debugfs 设备的工程实现，并给出 <3% 开销数字",
        "代码与 Linux kernel RFC patch 公开声明，构成可复现信号",
        "KCOV/syzkaller 作为对比基线被点名，但其强弱未在摘要中量化",
        "Rust for Linux 模块参数捕获在 drgn/vmcore 失效场景下的唯一替代定位，暗示了实用价值"
      ],
      "error": ""
    },
    "score": 76,
    "abstract": "Coverage-guided kernel fuzzers such as syzkaller rely on edge coverage (trace-pc) as their sole feedback signal. This context-blind approach cannot distinguish execution paths that differ only in argument values. for example, two invocations of copy_from_user() with different size parameters hit identical basic blocks yet have vastly different security implications. We present BOUNDARY FLOW, an LLVM-based instrumentation framework that extends Linux KCOV with data-flow extraction of function arguments and return values. A compiler pass (-fsanitize-coverage=dataflow-args, dataflow-ret) emits lightweight callbacks capturing a structured tuple <PC, arg_idx, arg_size, ptr, offsets[]> at function entry and <PC, ret_size, ptr, offsets[]> at return. Composite types are automatically decomposed via DWARF DICompositeType metadata with zero source annotation. A separate kernel device(/sys/kernel/debug/kcov_dataflow) provides lock-free per-task ring buffers with no inter ference to existing KCOV or syzkaller infrastructure. We demonstrate dual utility: fuzzers gain state-aware feedback for mutation guidance into value-dependent state transitions, and security analysts obtain deterministic argument records for root-cause analysis without printk or kprobe overhead. A post-compilation pipeline (rustc, opt, llc) enables Rust kernel module instrumentation without modifying rustc, the only runtime method for capturing Rust function arguments given that drgn/vmcore fails under-O2 DWARF elision. Evaluated on five vulnerability classes (OOB, UAF, double-free, 10 deep chain propagation, Rust FFI, Rust for Linux Modules) with <3% overhead on instrumented paths."
  },
  {
    "id": "2606.04072",
    "title": "CADET: A Modular Platform for Evaluating Distributed Cooperative Autonomy in Connected Autonomous Vehicles",
    "url": "https://arxiv.org/abs/2606.04072",
    "pdfUrl": "./pdfs/2606.04072.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.04072.pdf",
      "via": "direct"
    },
    "date": "2026-06-04",
    "submitted": "2026-06-02",
    "updated": "2026-06-02",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "Systems",
      "Machine Learning"
    ],
    "authors": [
      "Pragya Sharma",
      "Brian Wang",
      "Mani Srivastava"
    ],
    "quality": "B",
    "verdict": "对分布式系统、AI系统、边缘计算或AV系统方向的研究者值得一读。CADET提供了稀缺的协同自主性系统级评测工具，开源且支持分布式推理基准测试。但摘要层面缺少硬数据，建议先看代码和demo再决定深入阅读优先级。如果你的研究关注V2X系统、边缘-云协同推理或多租户资源争用，这篇可作为工具型参考。",
    "why": "对分布式系统、AI系统、边缘计算或AV系统方向的研究者值得一读。CADET提供了稀缺的协同自主性系统级评测工具，开源且支持分布式推理基准测试。但摘要层面缺少硬数据，建议先看代码和demo再决定深入阅读优先级。如果你的研究关注V2X系统、边缘-云协同推理或多租户资源争用，这篇可作为工具型参考。",
    "summary": [
      "自动驾驶不再只是车载单机跑感知、规划、控制；V2X、路侧单元、边缘云和大模型引入延迟、异构算力、资源争用，都会改变安全决策结果。",
      "自动驾驶不再只是车载单机跑感知、规划、控制；V2X、路侧单元、边缘云和大模型引入延迟、异构算力、资源争用，都会改变安全决策结果。",
      "它把自动驾驶流水线拆成可组合模块，可部署到车辆、路侧、边缘或云端，并用网络与负载轨迹模拟真实条件，同时采集模型、系统、任务多层指标。",
      "对系统开发者有价值，因为它不是只报模型精度，而是评估“放在哪里跑、网络多慢、并发多高”对安全的影响；若平台设计扎实，适合作为分布式推理基准。",
      "重点核查真实感是否足够：网络/负载轨迹来源、车辆仿真可信度、模型代表性、并发规模，以及结论是否只适用于少数场景。"
    ],
    "deepIntro": {
      "background": "自动驾驶不再只是车载单机跑感知、规划、控制；V2X、路侧单元、边缘云和大模型引入延迟、异构算力、资源争用，都会改变安全决策结果。",
      "problem": "自动驾驶不再只是车载单机跑感知、规划、控制；V2X、路侧单元、边缘云和大模型引入延迟、异构算力、资源争用，都会改变安全决策结果。",
      "method": "它把自动驾驶流水线拆成可组合模块，可部署到车辆、路侧、边缘或云端，并用网络与负载轨迹模拟真实条件，同时采集模型、系统、任务多层指标。",
      "value": "对系统开发者有价值，因为它不是只报模型精度，而是评估“放在哪里跑、网络多慢、并发多高”对安全的影响；若平台设计扎实，适合作为分布式推理基准。",
      "skepticism": "重点核查真实感是否足够：网络/负载轨迹来源、车辆仿真可信度、模型代表性、并发规模，以及结论是否只适用于少数场景。"
    },
    "math": "",
    "updateNote": "随机抓取导入；如需精确比较版本，需要继续抓取上一版 PDF 或版本历史。",
    "source": "random",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 8,
        "evidence_strength": 5,
        "novelty": 7,
        "practical_value": 7,
        "credibility": 7,
        "risk": 4
      },
      "overall": 70,
      "grade": "B",
      "confidence": "medium",
      "why_read": "面向协同自动驾驶的模块化分布式系统评估平台，涵盖V2V/V2I/云端多级部署、trace驱动网络与负载仿真、模型-系统-任务级同步插桩，开源可复现。",
      "why_maybe_skip": "摘要缺少量化实验数据（延迟、吞吐、安全指标数字），baseline 对比不清，泛化到非AV场景的有效性待验证。",
      "recommendation": "对分布式系统、AI系统、边缘计算或AV系统方向的研究者值得一读。CADET提供了稀缺的协同自主性系统级评测工具，开源且支持分布式推理基准测试。但摘要层面缺少硬数据，建议先看代码和demo再决定深入阅读优先级。如果你的研究关注V2X系统、边缘-云协同推理或多租户资源争用，这篇可作为工具型参考。",
      "reasoning": "topic_fit最高（9分），因覆盖分布式系统、V2X、边缘/云协同、多租户争用等系统核心议题；system_contribution（8分）来自明确的模块化解耦、多层部署、trace驱动仿真与同步插桩机制。evidence_strength仅5分，因摘要无任何具体数字指标，仅给出定性发现如'V2V优于云端感知'。risk为4因baseline和量化对比均不透明。封顶72分由has_quantitative_results=false触发。整体处于B级边界候选，值得系统方向读者关注。",
      "strengths": [
        "明确系统贡献：模块化平台支持跨车辆/基础设施/边缘/云灵活部署，trace驱动网络与负载仿真提升真实性",
        "开源可复现：代码与demo已公开，支持分布式推理workload基准测试，降低复现门槛",
        "系统级发现有价值：V2V intent包优于云端感知、RSU过载时安全降级等定性结论有实践指导意义",
        "超越AV场景的通用性：支持dataset-driven实验，不依赖完整车辆仿真即可评测分布式推理"
      ],
      "weaknesses": [
        "摘要无任何量化结果：缺少延迟、吞吐量、安全指标、通信开销等具体数字",
        "baseline对比不明：未说明对比的部署策略或已有平台的量化差异",
        "venue信息缺失，comment为空，无法辅助判断同行评审质量",
        "定性结论如'outperforming'和'sustaining safety'缺乏量化支撑，存在过度概括风险"
      ],
      "reading_checklist": [
        "核查V2V与云端感知对比的量化指标：延迟、感知精度、通信开销、安全事件率",
        "确认RSU过载阈值的定义和量化边界，验证'concurrent requests'压力测试的具体配置",
        "查看trace驱动仿真的真实性：网络模型、计算模型是否基于实测trace，仿真保真度如何",
        "评估分布式推理基准测试的独立使用价值：不接AV仿真栈时，CADET对纯系统/ML研究者的接口是否完整"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": false,
        "has_strong_baseline": "unknown",
        "has_real_workload_or_trace": true,
        "has_reproducibility_signal": true,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 72,
      "cap_reason": "摘要无具体量化指标（延迟、吞吐、安全指标等），仅给出定性实验发现。has_quantitative_results=false 触发72分封顶。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确描述CADET的模块化解耦、多层部署、trace驱动仿真与同步插桩机制",
        "摘要提及V2V和V2I实验并给出定性发现，但无具体数字",
        "开源信号强：代码和demo链接公开（nesl.github.io/cadet-web）",
        "作者来自NESL（UCLA），Mani Srivastava为知名系统/嵌入式研究学者，credibility信号中等偏上"
      ],
      "error": ""
    },
    "score": 70,
    "abstract": "Deep learning models are increasingly central to autonomous vehicle (AV) pipelines, yet their integration has traditionally followed a monolithic design where perception, planning, and control execute on a single onboard computer. This design overlooks the emerging paradigm of cooperative autonomy, where vehicles interact with roadside units (RSUs), edge servers, and cloud-hosted intelligence through vehicle-to-everything (V2X) connectivity. Cooperative perception and control improve safety and efficiency, but also introduce systems-level challenges: network latency, compute heterogeneity, and multi-tenant contention, all critically affect real-time decision-making. These challenges are further amplified by the increasing reliance on large foundation models, whose scale necessitates cloud deployment. We present CADET (Cooperative Autonomy through Distributed Experimentation Toolkit), a modular platform for systematic and reproducible evaluation of distributed cooperative autonomy systems under realistic deployment conditions. CADET decouples the AV stack into composable modules that can be flexibly deployed across vehicles, infrastructure, and edge/cloud tiers. The framework integrates state-of-the-art models, incorporates trace-driven network and workload emulation, and provides synchronized model-, system-, and task-level instrumentation. Through V2V and V2I experiments, we show that distributed deployment choices fundamentally shape safety, with V2V intent packets outperforming cloud-based perception and RSU-assisted perception sustaining safety until overloaded by concurrent requests. Although designed for AV pipelines, CADET also supports dataset-driven experimentation, enabling systems and ML researchers to benchmark distributed inference workloads independently of full vehicle simulation. CADET is open source, with code and demo available at https://nesl.github.io/cadet-web."
  },
  {
    "id": "2606.03364",
    "title": "BlobShuffle: Cost-Effective Repartitioning in Stream Processing Systems via Object Storage Exemplified with Kafka Streams",
    "url": "https://arxiv.org/abs/2606.03364",
    "pdfUrl": "./pdfs/2606.03364.pdf",
    "pdfStatus": {
      "ok": true,
      "path": "./pdfs/2606.03364.pdf",
      "via": "direct"
    },
    "date": "2026-06-04",
    "submitted": "2026-06-02",
    "updated": "2026-06-02",
    "version": "v1",
    "isNewVersion": false,
    "fields": [
      "Networking",
      "Storage",
      "Systems"
    ],
    "authors": [
      "Sören Henning",
      "Otmar Ertl",
      "Adriano Vogel"
    ],
    "quality": "A-",
    "verdict": "推荐优先阅读。论文针对云上 Kafka Streams 跨 AZ shuffle 成本与一致性的真实痛点，给出可落地的 add-on 设计并以大规模 AWS 部署量化评估，对系统与流处理方向读者有直接参考价值。需在 PDF 中核查：workload 类型与数据倾斜情况、相对其他 shuffle 方案（如 Spark external shuffle 思想、Ray、DuckDB）的对比、批大小与缓存策略的消融，以及代码/Artifact 是否公开。",
    "why": "推荐优先阅读。论文针对云上 Kafka Streams 跨 AZ shuffle 成本与一致性的真实痛点，给出可落地的 add-on 设计并以大规模 AWS 部署量化评估，对系统与流处理方向读者有直接参考价值。需在 PDF 中核查：workload 类型与数据倾斜情况、相对其他 shuffle 方案（如 Spark external shuffle 思想、Ray、DuckDB）的对比、批大小与缓存策略的消融，以及代码/Artifact 是否公开。",
    "summary": [
      "大规模有状态流处理需要频繁shuffle，但云上跨可用区传输和高吞吐强一致消息系统会让Kafka Streams这类方案成本高、运维压力大。",
      "大规模有状态流处理需要频繁shuffle，但云上跨可用区传输和高吞吐强一致消息系统会让Kafka Streams这类方案成本高、运维压力大。",
      "它把待重分区记录按批写入对象存储，Kafka里只传轻量通知；下游按通知拉取批次并筛选目标记录，再用批大小和分布式缓存平衡成本与延迟。",
      "若实验可信，这是系统方向很实用的成本优化：不改Kafka基础设施、以插件方式接入，还声称保留一致性语义，并在AWS/K8s上给出40倍以上成本下降和GiB/s级吞吐。",
      "重点核查成本模型是否公平、对象存储请求费和尾延迟是否被充分计入、故障恢复下的一致性证明、以及2秒P95是否适合真实低延迟业务。"
    ],
    "deepIntro": {
      "background": "大规模有状态流处理需要频繁shuffle，但云上跨可用区传输和高吞吐强一致消息系统会让Kafka Streams这类方案成本高、运维压力大。",
      "problem": "大规模有状态流处理需要频繁shuffle，但云上跨可用区传输和高吞吐强一致消息系统会让Kafka Streams这类方案成本高、运维压力大。",
      "method": "它把待重分区记录按批写入对象存储，Kafka里只传轻量通知；下游按通知拉取批次并筛选目标记录，再用批大小和分布式缓存平衡成本与延迟。",
      "value": "若实验可信，这是系统方向很实用的成本优化：不改Kafka基础设施、以插件方式接入，还声称保留一致性语义，并在AWS/K8s上给出40倍以上成本下降和GiB/s级吞吐。",
      "skepticism": "重点核查成本模型是否公平、对象存储请求费和尾延迟是否被充分计入、故障恢复下的一致性证明、以及2秒P95是否适合真实低延迟业务。"
    },
    "math": "",
    "updateNote": "随机抓取导入；如需精确比较版本，需要继续抓取上一版 PDF 或版本历史。",
    "source": "random",
    "judge": {
      "source": "llm",
      "provider": "minimax",
      "model": "minimax-m3",
      "scores": {
        "topic_fit": 9,
        "system_contribution": 9,
        "evidence_strength": 8,
        "novelty": 7,
        "practical_value": 9,
        "credibility": 7,
        "risk": 3
      },
      "overall": 86,
      "grade": "A-",
      "confidence": "medium",
      "why_read": "面向 Kafka Streams 的真实系统改造，把对象存储当作 shuffle exchange 层，给出 40× 成本下降、p95 < 2s、2 GiB/s 吞吐的硬数字，主题、贡献和证据均达标。",
      "why_maybe_skip": "用对象存储做 shuffle 的思路在批处理/分布式计算中已有先例（如 Spark external shuffle），新意偏应用级而非机制级；未声明代码开源，泛化与负载细节在摘要中也不可见。",
      "recommendation": "推荐优先阅读。论文针对云上 Kafka Streams 跨 AZ shuffle 成本与一致性的真实痛点，给出可落地的 add-on 设计并以大规模 AWS 部署量化评估，对系统与流处理方向读者有直接参考价值。需在 PDF 中核查：workload 类型与数据倾斜情况、相对其他 shuffle 方案（如 Spark external shuffle 思想、Ray、DuckDB）的对比、批大小与缓存策略的消融，以及代码/Artifact 是否公开。",
      "reasoning": "topic_fit 与 system_contribution 是最高维度（9 分），因有明确 Kafka Streams add-on 与 batching + 缓存 + 对象存储通知的工程机制；evidence_strength 给 8 分因有 40×、p95、吞吐三类硬数字且在真实 AWS 部署上评估；novelty 仅 7 分因对象存储做 shuffle 思路在批处理中并非全新；credibility 7 分因作者数 3、comment 为空、未见代码/Artifact 复现信号；risk 3 因结论与机制自洽、保留一致性保证。整体可落入 A- 区间但因复现与新意信号偏弱取低段 86。",
      "strengths": [
        "明确针对云上跨 AZ shuffle 成本与一致性的真实工程痛点，问题定义清晰",
        "把对象存储作为 exchange 层并通过 compact notification 解耦数据面，控制面与数据面分离设计合理",
        "在 Kubernetes + AWS 真实环境给出 40× 成本下降、p95 < 2s、2 GiB/s 吞吐的强量化证据",
        "作为 Kafka Streams 的 add-on 保持原有接口与一致性保证，工程侵入性低、落地门槛小"
      ],
      "weaknesses": [
        "用对象存储做 shuffle 在 Spark/分布式批处理中已有先例，核心思想新意偏应用迁移而非机制突破",
        "摘要未声明代码或 Artifact 公开，复现信号缺失，长期工程参考价值受限",
        "基线仅与 native Kafka Streams 对比，缺少与其它 shuffle-offloading 方案（如 Spark external shuffle service、Ray 等）的横向比较",
        "workload 类型、数据分布与是否含数据倾斜场景未在摘要中说明，泛化性有待验证"
      ],
      "reading_checklist": [
        "workload 类型、key 分布、是否包含数据倾斜以及不同 partition 数下的性能曲线",
        "批大小、缓存命中率、通知频率对延迟与成本影响的消融实验",
        "与 Spark external shuffle service、Ray shuffle、Presto exchange 等对象的成本/延迟对比",
        "一致性、exactly-once / 故障恢复行为在缓存失效或对象存储不可达时的降级路径"
      ],
      "evidence_flags": {
        "has_real_system": true,
        "has_system_mechanism": true,
        "has_quantitative_results": true,
        "has_strong_baseline": "yes",
        "has_real_workload_or_trace": "yes",
        "has_reproducibility_signal": false,
        "has_clear_novelty_claim": true,
        "is_survey_or_position": false
      },
      "score_cap": 92,
      "cap_reason": "有真实系统、明确机制、强量化结果、对比原生基线且风险低，可达 A- 区间；因无复现信号、novelty 中等、未见 workload 与消融细节，封顶 92。",
      "uncertainty": "medium",
      "evidence": [
        "摘要明确报告 40× 成本下降、p95 延迟 < 2s、2 GiB/s 吞吐三项量化结果",
        "实验在 Kubernetes + AWS 真实云环境大规模部署上完成，非模拟",
        "实现为 Kafka Streams 的 add-on，保持原有正确性保证与基础设施不变",
        "基线为 native Kafka Streams shuffling，属强对照但缺乏跨方案横向比较"
      ],
      "error": ""
    },
    "score": 86,
    "abstract": "Shuffling or repartitioning data streams is an essential operation of state-of-the-art stream processing frameworks to support stateful workloads in a large-scale, distributed setting. In today's cloud deployments, however, shuffling can become a major cost driver due to substantial network traffic across multiple availability zones (AZs) as well as an operational burden when operating a high-throughput, strongly consistent messaging backbone at scale. We present BlobShuffle, a novel approach to cost-effective shuffling for stream processing systems that leverages cloud object storage as an intermediate exchange layer. Instead of sending all shuffled records directly, BlobShuffle groups records into batches, stores these batches in cloud object storage, and forwards only compact notifications. Downstream operators use these notifications to retrieve the relevant batches and extract the corresponding records. BlobShuffle balances cost efficiency and latency through configurable batching and a distributed caching mechanism. BlobShuffle is implemented as an add-on for Kafka Streams that requires only minimal code changes to existing applications, leaves Kafka and the underlying infrastructure unmodified, and preserves Kafka Streams' consistency and correctness guarantees. In a large-scale experimental evaluation on a Kubernetes-based AWS deployment, we show that BlobShuffle can reduce shuffling costs by more than 40x compared to native Kafka Streams shuffling while keeping the 95th percentile shuffle latency below 2 seconds. Moreover, it scales to processing more than 2 GiB/s without encountering a scalability limit in our experiments, indicating that BlobShuffle can economically support shuffle-intensive workloads at large scale."
  }
];
