(function () {
  const state = {
    papers: Array.isArray(window.ARXIV_PAPERS) ? window.ARXIV_PAPERS : [],
    field: "all",
    query: "",
    versionOnly: false,
    view: "daily",
    candidates: [],
    selected: new Set()
  };

  const els = {
    paperCount: document.querySelector("#paperCount"),
    dateCount: document.querySelector("#dateCount"),
    versionCount: document.querySelector("#versionCount"),
    fieldCount: document.querySelector("#fieldCount"),
    fieldList: document.querySelector("#fieldList"),
    paperFeed: document.querySelector("#paperFeed"),
    emptyState: document.querySelector("#emptyState"),
    activeHint: document.querySelector("#activeHint"),
    searchInput: document.querySelector("#searchInput"),
    clearFilters: document.querySelector("#clearFilters"),
    versionOnly: document.querySelector("#versionOnly"),
    dailyViewButton: document.querySelector("#dailyViewButton"),
    randomViewButton: document.querySelector("#randomViewButton"),
    randomPanel: document.querySelector("#randomPanel"),
    randomTopic: document.querySelector("#randomTopic"),
    randomCount: document.querySelector("#randomCount"),
    randomMinimum: document.querySelector("#randomMinimum"),
    fetchRandom: document.querySelector("#fetchRandom"),
    randomStatus: document.querySelector("#randomStatus"),
    candidateList: document.querySelector("#candidateList"),
    importSelected: document.querySelector("#importSelected"),
    selectedCount: document.querySelector("#selectedCount"),
    dialog: document.querySelector("#paperDialog"),
    dialogContent: document.querySelector("#dialogContent"),
    closeDialog: document.querySelector("#closeDialog")
  };

  function normalize(value) {
    return String(value || "").toLowerCase();
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function uniqueFields() {
    const counts = new Map();
    for (const paper of state.papers) {
      for (const field of paper.fields || []) {
        counts.set(field, (counts.get(field) || 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }

  function searchableText(paper) {
    return [
      paper.title,
      paper.id,
      paper.authors?.join(" "),
      paper.fields?.join(" "),
      paper.why,
      paper.verdict,
      paper.summary?.join(" "),
      paper.deepIntro ? Object.values(paper.deepIntro).join(" ") : ""
    ].join(" ");
  }

  function filteredPapers() {
    return state.papers.filter((paper) => {
      const fieldMatch = state.field === "all" || (paper.fields || []).includes(state.field);
      const queryMatch = !state.query || normalize(searchableText(paper)).includes(normalize(state.query));
      const versionMatch = !state.versionOnly || paper.isNewVersion;
      return fieldMatch && queryMatch && versionMatch;
    });
  }

  function byDate(list) {
    const groups = new Map();
    for (const paper of list) {
      const key = paper.date || "未分类日期";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(paper);
    }
    return [...groups.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }

  function fieldPills(fields) {
    return (fields || []).map((field) => `<span class="pill">${escapeHtml(field)}</span>`).join("");
  }

  function judgeMeta(judge) {
    if (!judge) return "";
    const source = judge.source === "llm"
      ? `${judge.provider || "模型"} · ${judge.model || ""}`
      : "本地启发式";
    return `${source} · ${judge.overall ?? ""}/100 · 置信度 ${judge.confidence || "unknown"}`;
  }

  function judgeScores(judge) {
    if (!judge?.scores) return "";
    const labels = {
      topic_fit: "方向",
      system_contribution: "系统",
      evidence_strength: "证据",
      novelty: "新意",
      practical_value: "价值",
      credibility: "可信",
      risk: "风险"
    };
    return Object.entries(labels)
      .filter(([key]) => judge.scores[key] !== undefined)
      .map(([key, label]) => `<span class="score-pill">${label} ${escapeHtml(judge.scores[key])}</span>`)
      .join("");
  }

  function listItems(items) {
    return (items || []).filter(Boolean).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  function judgeDetails(judge, compact = false) {
    if (!judge) return "";
    const strengths = listItems(judge.strengths);
    const weaknesses = listItems(judge.weaknesses);
    const checklist = listItems(judge.reading_checklist);
    const flags = judge.evidence_flags || {};
    const flagRows = Object.entries(flags)
      .map(([key, value]) => `<span class="score-pill">${escapeHtml(key)} ${escapeHtml(value)}</span>`)
      .join("");
    return `
      <div class="judge-box">
        <div>${escapeHtml(judgeMeta(judge))}</div>
        <div class="score-grid">${judgeScores(judge)}</div>
        ${!compact && judge.score_cap !== undefined ? `<p><strong>分数封顶：</strong>${escapeHtml(judge.score_cap)} / 100。${escapeHtml(judge.cap_reason || "")}</p>` : ""}
        ${!compact && flagRows ? `<div class="score-grid">${flagRows}</div>` : ""}
        ${judge.recommendation ? `<p><strong>推荐原因：</strong>${escapeHtml(judge.recommendation)}</p>` : ""}
        ${judge.reasoning ? `<p><strong>评分理由：</strong>${escapeHtml(judge.reasoning)}</p>` : ""}
        ${!compact && strengths ? `<div class="judge-list"><strong>优势信号</strong><ul>${strengths}</ul></div>` : ""}
        ${!compact && weaknesses ? `<div class="judge-list"><strong>风险/扣分</strong><ul>${weaknesses}</ul></div>` : ""}
        ${!compact && checklist ? `<div class="judge-list"><strong>阅读核查点</strong><ul>${checklist}</ul></div>` : ""}
        ${compact && judge.why_maybe_skip ? `<p><strong>风险：</strong>${escapeHtml(judge.why_maybe_skip)}</p>` : ""}
      </div>
    `;
  }

  function pdfLink(paper) {
    const href = paper.pdfUrl || paper.url;
    const label = paper.pdfStatus?.ok ? "本地 PDF" : "PDF";
    return `<a href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${label}</a>`;
  }

  function paperCard(paper) {
    const version = paper.isNewVersion
      ? `<span class="version new-version">新版本 ${escapeHtml(paper.version)}</span>`
      : `<span class="version">${escapeHtml(paper.version || "v1")}</span>`;
    const source = paper.source === "random" ? `<span>随机导入</span>` : "";
    const judge = paper.judge
      ? `<span>${escapeHtml(paper.score || paper.judge.overall || "")}/100</span><span>${escapeHtml(paper.judge.source === "llm" ? "模型评分" : "启发式评分")}</span>`
      : "";

    return `
      <article class="paper-card" data-paper-id="${escapeHtml(paper.id)}">
        <div class="card-meta">
          ${version}
          <span>${escapeHtml(paper.quality || "待评估")}</span>
          ${judge}
          <span>${escapeHtml(paper.id)}</span>
          ${source}
        </div>
        <h3>${escapeHtml(paper.title)}</h3>
        <p class="why">${escapeHtml(paper.why || "")}</p>
        <div class="pills">${fieldPills(paper.fields)}</div>
        <div class="card-actions">
          <button type="button" data-open-paper="${escapeHtml(paper.id)}">阅读详解</button>
          ${paper.judge ? `<button type="button" data-open-judge="${escapeHtml(paper.id)}">模型评价</button>` : ""}
          ${pdfLink(paper)}
          <a href="${escapeHtml(paper.url)}" target="_blank" rel="noreferrer">arXiv</a>
        </div>
      </article>
    `;
  }

  function renderFilters() {
    const fields = uniqueFields();
    els.fieldCount.textContent = fields.length;
    els.fieldList.innerHTML = `
      <button class="${state.field === "all" ? "is-active" : ""}" type="button" data-field="all">
        <span>全部</span><strong>${state.papers.length}</strong>
      </button>
      ${fields.map(([field, count]) => `
        <button class="${state.field === field ? "is-active" : ""}" type="button" data-field="${escapeHtml(field)}">
          <span>${escapeHtml(field)}</span><strong>${count}</strong>
        </button>
      `).join("")}
    `;
  }

  function renderStats(list) {
    els.paperCount.textContent = list.length;
    els.dateCount.textContent = new Set(list.map((paper) => paper.date)).size;
    els.versionCount.textContent = list.filter((paper) => paper.isNewVersion).length;
    const bits = [];
    if (state.field !== "all") bits.push(`领域：${state.field}`);
    if (state.query) bits.push(`搜索：${state.query}`);
    if (state.versionOnly) bits.push("只看新版本");
    els.activeHint.textContent = bits.length ? bits.join(" / ") : "显示全部论文";
  }

  function renderFeed() {
    const list = filteredPapers();
    renderStats(list);
    els.emptyState.hidden = list.length > 0;
    els.paperFeed.innerHTML = byDate(list).map(([date, items]) => `
      <section class="date-group">
        <div class="date-heading">
          <h2>${escapeHtml(date)}</h2>
          <span>${items.length} 篇</span>
        </div>
        <div class="cards">${items.map(paperCard).join("")}</div>
      </section>
    `).join("");
    typeset();
  }

  function renderView() {
    const daily = state.view === "daily";
    document.querySelector(".layout").hidden = !daily;
    els.randomPanel.hidden = daily;
    document.querySelector(".layout").style.display = daily ? "" : "none";
    els.randomPanel.style.display = daily ? "none" : "";
    els.dailyViewButton.classList.toggle("is-active", daily);
    els.randomViewButton.classList.toggle("is-active", !daily);
  }

  function findPaper(id) {
    return state.papers.find((paper) => paper.id === id);
  }

  function introSections(paper) {
    if (paper.deepIntro) {
      const labels = [
        ["background", "背景：这篇论文在解决什么类型的问题"],
        ["problem", "问题：为什么它可能值得你花时间"],
        ["method", "方法直觉：作者大概做了什么"],
        ["value", "含金量：如果是真的，它有什么价值"],
        ["skepticism", "该怀疑什么：阅读时优先核查"]
      ];
      return labels
        .filter(([key]) => paper.deepIntro[key])
        .map(([key, label]) => `<section><h3>${label}</h3><p>${escapeHtml(paper.deepIntro[key])}</p></section>`)
        .join("");
    }
    return `
      <section>
        <h3>为什么值得看</h3>
        <p>${escapeHtml(paper.why || "")}</p>
      </section>
      <section>
        <h3>摘要</h3>
        <ul>${(paper.summary || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
      </section>
    `;
  }

  function showPaper(id) {
    const paper = findPaper(id);
    if (!paper) return;
    const pdfStatus = paper.pdfStatus?.ok
      ? `PDF 已下载到本地（${escapeHtml(paper.pdfStatus.via || "local")}）。`
      : paper.pdfStatus?.error
        ? `PDF 下载失败：${escapeHtml(paper.pdfStatus.error)}`
        : "";

    els.dialogContent.innerHTML = `
      <header class="dialog-header">
        <div class="card-meta">
          ${paper.isNewVersion ? `<span class="version new-version">新版本 ${escapeHtml(paper.version)}</span>` : `<span class="version">${escapeHtml(paper.version || "v1")}</span>`}
          <span>${escapeHtml(paper.quality || "待评估")}</span>
          <span>${escapeHtml(paper.id)}</span>
        </div>
        <h2>${escapeHtml(paper.title)}</h2>
        <p>${escapeHtml((paper.authors || []).join(", "))}</p>
      </header>
      <div class="pills">${fieldPills(paper.fields)}</div>
      ${introSections(paper)}
      ${paper.math ? `<section><h3>公式/量化信号</h3><p class="math-copy">${escapeHtml(paper.math)}</p></section>` : ""}
      ${paper.isNewVersion ? `<section><h3>版本更新</h3><p>${escapeHtml(paper.updateNote || "未能可靠判断相对上一版的具体更新。")}</p></section>` : ""}
      <section>
        <h3>PDF</h3>
        <p>${pdfStatus || "尚未下载本地 PDF，仍可打开 arXiv 页面。"}</p>
      </section>
      <footer class="dialog-footer">
        ${pdfLink(paper)}
        <a href="${escapeHtml(paper.url)}" target="_blank" rel="noreferrer">打开 arXiv</a>
      </footer>
    `;
    els.dialog.showModal();
    typeset();
  }

  function showJudge(id) {
    const paper = findPaper(id);
    if (!paper?.judge) return;
    els.dialogContent.innerHTML = `
      <header class="dialog-header">
        <div class="card-meta">
          <span>${escapeHtml(paper.quality || "待评估")}</span>
          <span>${escapeHtml(paper.score || paper.judge.overall || "")}/100</span>
          <span>${escapeHtml(paper.id)}</span>
        </div>
        <h2>${escapeHtml(paper.title)}</h2>
        <p>${escapeHtml(judgeMeta(paper.judge))}</p>
      </header>
      <div class="pills">${fieldPills(paper.fields)}</div>
      <section>
        <h3>模型评价</h3>
        ${judgeDetails(paper.judge)}
      </section>
      <footer class="dialog-footer">
        <button type="button" data-open-paper="${escapeHtml(paper.id)}">阅读详解</button>
        ${pdfLink(paper)}
        <a href="${escapeHtml(paper.url)}" target="_blank" rel="noreferrer">打开 arXiv</a>
      </footer>
    `;
    els.dialog.showModal();
    typeset();
  }

  function renderCandidates() {
    els.selectedCount.textContent = `已选 ${state.selected.size} 篇`;
    if (!state.candidates.length) {
      els.candidateList.innerHTML = "";
      return;
    }
    els.candidateList.innerHTML = state.candidates.map((paper) => `
      <article class="candidate-card">
        <label>
          <input type="checkbox" data-candidate="${escapeHtml(paper.id)}" ${state.selected.has(paper.id) ? "checked" : ""} />
          <span>
            <strong>${escapeHtml(paper.title)}</strong>
            <small>${escapeHtml(paper.id)} · ${escapeHtml(paper.quality)} · ${escapeHtml(paper.score || paper.judge?.overall || "")}/100 · ${escapeHtml(paper.published || "")}</small>
          </span>
        </label>
        <div class="pills">${fieldPills(paper.fields)}</div>
        ${judgeDetails(paper.judge, true)}
        <p class="candidate-line">${escapeHtml(paper.brief?.oneLine || paper.reason || "")}</p>
        ${paper.brief ? `
          <dl class="candidate-brief">
            ${paper.brief.source === "model" ? `<div><dt>来源</dt><dd>AI 分析摘要，不是原文直译。</dd></div>` : ""}
            <div>
              <dt>问题</dt>
              <dd>${escapeHtml(paper.brief.problem || "")}</dd>
            </div>
            <div>
              <dt>方法</dt>
              <dd>${escapeHtml(paper.brief.method || "")}</dd>
            </div>
            <div>
              <dt>判断</dt>
              <dd>${escapeHtml(paper.brief.value || paper.reason || "")}</dd>
            </div>
          </dl>
        ` : ""}
      </article>
    `).join("");
  }

  async function loadServerPapers() {
    try {
      const response = await fetch("./api/papers");
      if (!response.ok) return;
      const data = await response.json();
      if (Array.isArray(data)) {
        state.papers = data;
        renderFilters();
        renderFeed();
      }
    } catch (_) {
      // Static mode fallback.
    }
  }

  async function fetchRandom() {
    state.selected.clear();
    els.fetchRandom.disabled = true;
    els.randomStatus.textContent = "正在抓取 arXiv 摘要并生成候选分析；如已配置模型评分，会按顺序调用评分模型，数量越多越慢。";
    els.candidateList.innerHTML = "";
    try {
      const response = await fetch("./api/random", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: els.randomTopic.value,
          count: Number(els.randomCount.value || 10),
          minimum: els.randomMinimum.value
        })
      });
      const data = await response.json();
      if (!response.ok || data.error) throw new Error(data.error || "随机抓取失败");
      state.candidates = data.candidates || [];
      els.randomStatus.textContent = state.candidates.length
        ? `抓到 ${state.candidates.length} 篇候选。勾选你感兴趣的论文后确认导入。`
        : "没有抓到满足阈值的候选，可以降低最低评级或换个大领域。";
      renderCandidates();
    } catch (error) {
      els.randomStatus.textContent = `抓取失败：${error.message}`;
    } finally {
      els.fetchRandom.disabled = false;
    }
  }

  async function importSelected() {
    const ids = [...state.selected];
    if (!ids.length) {
      els.randomStatus.textContent = "请先勾选至少一篇论文。";
      return;
    }
    els.importSelected.disabled = true;
    els.randomStatus.textContent = "正在拉取详情、下载 PDF、写入本地数据。";
    try {
      const response = await fetch("./api/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids })
      });
      const data = await response.json();
      if (!response.ok || data.error) throw new Error(data.error || "导入失败");
      if (Array.isArray(data.imported) && data.imported.length) {
        const known = new Set(state.papers.map((paper) => paper.id));
        for (const paper of data.imported) {
          if (!known.has(paper.id)) state.papers.unshift(paper);
        }
        state.selected.clear();
        renderFilters();
        renderFeed();
        renderCandidates();
      }
      const errors = data.errors?.length ? `；${data.errors.join("；")}` : "";
      els.randomStatus.textContent = `已导入 ${data.imported?.length || 0} 篇${errors}`;
    } catch (error) {
      els.randomStatus.textContent = `导入失败：${error.message}`;
    } finally {
      els.importSelected.disabled = false;
    }
  }

  function typeset() {
    if (window.MathJax?.typesetPromise) {
      window.MathJax.typesetPromise().catch(() => {});
    }
  }

  function bindEvents() {
    els.dailyViewButton.addEventListener("click", () => {
      state.view = "daily";
      renderView();
    });

    els.randomViewButton.addEventListener("click", () => {
      state.view = "random";
      renderView();
    });

    els.fieldList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-field]");
      if (!button) return;
      state.field = button.dataset.field;
      renderFilters();
      renderFeed();
    });

    els.paperFeed.addEventListener("click", (event) => {
      const paperButton = event.target.closest("[data-open-paper]");
      if (paperButton) {
        showPaper(paperButton.dataset.openPaper);
        return;
      }
      const judgeButton = event.target.closest("[data-open-judge]");
      if (judgeButton) showJudge(judgeButton.dataset.openJudge);
    });

    els.dialogContent.addEventListener("click", (event) => {
      const paperButton = event.target.closest("[data-open-paper]");
      if (paperButton) showPaper(paperButton.dataset.openPaper);
    });

    els.searchInput.addEventListener("input", (event) => {
      state.query = event.target.value.trim();
      renderFeed();
    });

    els.versionOnly.addEventListener("change", (event) => {
      state.versionOnly = event.target.checked;
      renderFeed();
    });

    els.clearFilters.addEventListener("click", () => {
      state.field = "all";
      state.query = "";
      state.versionOnly = false;
      els.searchInput.value = "";
      els.versionOnly.checked = false;
      renderFilters();
      renderFeed();
    });

    els.fetchRandom.addEventListener("click", fetchRandom);
    els.importSelected.addEventListener("click", importSelected);

    els.candidateList.addEventListener("change", (event) => {
      const box = event.target.closest("[data-candidate]");
      if (!box) return;
      if (box.checked) state.selected.add(box.dataset.candidate);
      else state.selected.delete(box.dataset.candidate);
      renderCandidates();
    });

    els.closeDialog.addEventListener("click", () => els.dialog.close());
    els.dialog.addEventListener("click", (event) => {
      if (event.target === els.dialog) els.dialog.close();
    });
  }

  renderFilters();
  renderFeed();
  renderView();
  bindEvents();
  loadServerPapers();
})();
