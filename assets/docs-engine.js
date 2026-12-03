/*
 * Enixera Static Documentation Engine (Zero-Build, GitHub Pages Ready)
 * Supports: Hash routing, Collapsible Left Tree, Version Switcher, File-labeled & Tabbed Code Cards,
 * GitHub-Dark Syntax Highlighting, Live Instant Search (/ or Ctrl+K), Right TOC Scrollspy,
 * Copy as Markdown, Raw Markdown (llms.txt), Dark/Light Theme Toggle.
 */
(function () {
  const cfg = window.DOCS_CONFIG;
  if (!cfg || !Array.isArray(cfg.sections)) return;

  // Flatten pages in reading order
  const pages = [];
  const pageById = new Map();
  for (const sec of cfg.sections) {
    for (const p of sec.pages) {
      const full = { ...p, sectionTitle: sec.title };
      pages.push(full);
      pageById.set(p.id, full);
    }
  }

  let activePageId = pages[0]?.id || 'welcome';
  let searchIdx = 0;
  let searchHits = [];
  let tocObserver = null;

  const $ = (id) => document.getElementById(id);

  function escHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = $('docsToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function copyText(text, okMsg = 'Copied to clipboard') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(okMsg);
  }

  // Lightweight safe syntax highlighter (single-pass tokenizer — never breaks HTML)
  function highlightCode(raw, lang) {
    const l = (lang || '').toLowerCase();
    const src = escHtml(raw);
    if (l === 'text' || l === 'plain') return src;

    const patterns = {
      json: /(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;)(?=\s*:)|(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;)|\b(true|false|null)\b|\b(-?\d+(?:\.\d+)?)\b/g,
      sql: /(--[^\n]*)|('(?:\\.|[^'])*')|\b(SELECT|FROM|WHERE|AND|OR|ORDER\s+BY|ASC|DESC|LIMIT|OFFSET|INSERT\s+INTO|VALUES|UPDATE|SET|DELETE|SHOW\s+TABLES|SHOW\s+KV|COUNT|LIKE|IN|AS|NOT|NULL)\b|\b(\d+(?:\.\d+)?)\b/gi,
      bash: /(#[^\n]*)|(&quot;[^&]*?&quot;|'[^']*')|\b(npm|npx|node|cargo|git|gh|docker|curl|pwsh|cd|mkdir|export|set|enixera-db|atn-nosql-rs|agentstown)\b|(--[a-zA-Z0-9-]+)/g,
      rust: /(\/\/[^\n]*)|(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;)|\b(use|pub|fn|let|mut|async|await|struct|enum|impl|match|if|else|return|for|in|mod|const|type|Result|Option|Some|None|Ok|Err)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b(\d+(?:_\d+)*)\b/g,
      dockerfile: /(#[^\n]*)|\b(FROM|WORKDIR|COPY|RUN|ENV|EXPOSE|VOLUME|HEALTHCHECK|CMD|AS)\b|(&quot;[^&]*?&quot;)/g,
      ts: /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`)|\b(import|export|from|const|let|var|async|await|function|return|if|else|for|of|in|new|type|interface|try|catch|finally|true|false|null|undefined)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b(\d+(?:_\d+)*(?:\.\d+)?)\b/g,
    };

    if (l === 'json') {
      return src.replace(patterns.json, (m, key, str, bool, num) => {
        if (key) return `<span class="tok-prop">${key}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (bool) return `<span class="tok-kw">${bool}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        return m;
      });
    }
    if (l === 'sql') {
      return src.replace(patterns.sql, (m, com, str, kw, num) => {
        if (com) return `<span class="tok-com">${com}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (kw) return `<span class="tok-kw">${kw}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        return m;
      });
    }
    if (l === 'bash' || l === 'sh' || l === 'powershell') {
      return src.replace(patterns.bash, (m, com, str, cmd, flag) => {
        if (com) return `<span class="tok-com">${com}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (cmd) return `<span class="tok-fn">${cmd}</span>`;
        if (flag) return `<span class="tok-num">${flag}</span>`;
        return m;
      });
    }
    if (l === 'rust' || l === 'rs') {
      return src.replace(patterns.rust, (m, com, str, kw, typ, num) => {
        if (com) return `<span class="tok-com">${com}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        if (kw) return `<span class="tok-kw">${kw}</span>`;
        if (typ) return `<span class="tok-type">${typ}</span>`;
        if (num) return `<span class="tok-num">${num}</span>`;
        return m;
      });
    }
    if (l === 'dockerfile') {
      return src.replace(patterns.dockerfile, (m, com, kw, str) => {
        if (com) return `<span class="tok-com">${com}</span>`;
        if (kw) return `<span class="tok-kw">${kw}</span>`;
        if (str) return `<span class="tok-str">${str}</span>`;
        return m;
      });
    }
    return src.replace(patterns.ts, (m, com, str, kw, typ, num) => {
      if (com) return `<span class="tok-com">${com}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (typ) return `<span class="tok-type">${typ}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return m;
    });
  }

  // Render inline markdown (bold, italic, inline code, links)
  function renderInline(text) {
    let s = escHtml(text);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      if (href.startsWith('#')) {
        return `<a href="${href}" data-nav="${href.slice(1)}">${label}</a>`;
      }
      return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
    });
    return s;
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\u0E00-\u0E7F]+/g, '-')
      .replace(/^-|-$/g, '') || 'sec';
  }

  // Render structured page blocks into HTML + extract TOC + build Markdown export
  function compilePage(page) {
    const toc = [];
    const mdLines = [`# ${page.title}`, ''];
    if (page.lead) {
      mdLines.push(page.lead, '');
    }

    const htmlParts = [`<h1>${escHtml(page.title)}</h1>`];
    if (page.lead) htmlParts.push(`<p class="lead">${renderInline(page.lead)}</p>`);

    let codeIdx = 0;
    for (const blk of page.blocks || []) {
      if (blk.type === 'h2') {
        const id = blk.id || slugify(blk.text);
        toc.push({ id, text: String(blk.text || '').replace(/`/g, ''), level: 2 });
        htmlParts.push(`<h2 id="${id}">${renderInline(blk.text)}</h2>`);
        mdLines.push(`## ${blk.text}`, '');
      } else if (blk.type === 'h3') {
        const id = blk.id || slugify(blk.text);
        toc.push({ id, text: String(blk.text || '').replace(/`/g, ''), level: 3 });
        htmlParts.push(`<h3 id="${id}">${renderInline(blk.text)}</h3>`);
        mdLines.push(`### ${blk.text}`, '');
      } else if (blk.type === 'p') {
        htmlParts.push(`<p>${renderInline(blk.text)}</p>`);
        mdLines.push(blk.text, '');
      } else if (blk.type === 'ul') {
        const items = (blk.items || []).map((it) => `<li>${renderInline(it)}</li>`).join('');
        htmlParts.push(`<ul>${items}</ul>`);
        for (const it of blk.items || []) mdLines.push(`- ${it}`);
        mdLines.push('');
      } else if (blk.type === 'ol') {
        const items = (blk.items || []).map((it) => `<li>${renderInline(it)}</li>`).join('');
        htmlParts.push(`<ol>${items}</ol>`);
        (blk.items || []).forEach((it, i) => mdLines.push(`${i + 1}. ${it}`));
        mdLines.push('');
      } else if (blk.type === 'callout') {
        const tone = blk.tone || 'info';
        htmlParts.push(
          `<div class="callout ${tone}">` +
            (blk.title ? `<div class="callout-title">${escHtml(blk.title)}</div>` : '') +
            `<div>${renderInline(blk.text)}</div>` +
          `</div>`,
        );
        mdLines.push(`> **${blk.title || tone.toUpperCase()}**: ${blk.text}`, '');
      } else if (blk.type === 'code') {
        const cid = `code-${codeIdx++}`;
        const fname = blk.file || blk.lang || 'snippet';
        const codeStr = blk.code || '';
        htmlParts.push(
          `<div class="code-card" data-code-id="${cid}">` +
            `<div class="code-head">` +
              `<span class="code-file">${escHtml(fname)}</span>` +
              `<button class="copy-btn" data-copy-single="${cid}" title="Copy code">` +
                `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>` +
                `<span>Copy</span>` +
              `</button>` +
            `</div>` +
            `<pre><code>${highlightCode(codeStr, blk.lang)}</code></pre>` +
          `</div>`,
        );
        mdLines.push('```' + (blk.lang || ''), codeStr, '```', '');
      } else if (blk.type === 'tabs') {
        const gid = `tabs-${codeIdx++}`;
        const tabs = blk.tabs || [];
        const btns = tabs
          .map((t, idx) => `<button class="code-tab${idx === 0 ? ' active' : ''}" data-tab-group="${gid}" data-tab-idx="${idx}">${escHtml(t.label)}</button>`)
          .join('');
        const panes = tabs
          .map(
            (t, idx) =>
              `<div class="code-pane${idx === 0 ? ' active' : ''}" data-pane-group="${gid}" data-pane-idx="${idx}">` +
              `<pre><code>${highlightCode(t.code || '', t.lang)}</code></pre>` +
              `</div>`,
          )
          .join('');
        htmlParts.push(
          `<div class="code-card" data-tabs-group="${gid}">` +
            `<div class="code-head">` +
              `<div class="code-tabs">${btns}</div>` +
              `<button class="copy-btn" data-copy-tab="${gid}" title="Copy active tab">` +
                `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>` +
                `<span>Copy</span>` +
              `</button>` +
            `</div>` +
            panes +
          `</div>`,
        );
        for (const t of tabs) {
          mdLines.push(`#### ${t.label}`, '```' + (t.lang || ''), t.code || '', '```', '');
        }
      } else if (blk.type === 'table') {
        const ths = (blk.headers || []).map((h) => `<th>${escHtml(h)}</th>`).join('');
        const trs = (blk.rows || [])
          .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
          .join('');
        htmlParts.push(
          `<div class="table-scroll"><table class="md-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`,
        );
        mdLines.push('| ' + (blk.headers || []).join(' | ') + ' |');
        mdLines.push('| ' + (blk.headers || []).map(() => '---').join(' | ') + ' |');
        for (const r of blk.rows || []) mdLines.push('| ' + r.join(' | ') + ' |');
        mdLines.push('');
      } else if (blk.type === 'cards') {
        const cards = (blk.items || [])
          .map(
            (c) =>
              `<a class="feat-card" href="#${escHtml(c.pageId)}" data-nav="${escHtml(c.pageId)}">` +
                `<strong>${escHtml(c.title)}</strong>` +
                `<span>${escHtml(c.desc)}</span>` +
              `</a>`,
          )
          .join('');
        htmlParts.push(`<div class="card-grid">${cards}</div>`);
      } else if (blk.type === 'svg') {
        htmlParts.push(`<div class="diagram-box">${blk.svg}</div>`);
      }
    }

    return { html: htmlParts.join('\n'), toc, markdown: mdLines.join('\n') };
  }

  // Build search corpus once
  const searchCorpus = pages.map((p) => {
    const parts = [p.title, p.lead || '', p.sectionTitle];
    for (const b of p.blocks || []) {
      if (b.text) parts.push(b.text);
      if (b.items) parts.push(b.items.map((x) => (typeof x === 'string' ? x : `${x.title} ${x.desc}`)).join(' '));
      if (b.code) parts.push(b.code);
      if (b.tabs) parts.push(b.tabs.map((t) => `${t.label} ${t.code}`).join(' '));
      if (b.rows) parts.push(b.rows.flat().join(' '));
    }
    return { page: p, haystack: parts.join(' ').toLowerCase(), preview: p.lead || '' };
  });

  function renderSidebar() {
    const nav = $('sidebarNav');
    if (!nav) return;
    nav.innerHTML = cfg.sections
      .map((sec, idx) => {
        const items = sec.pages
          .map((p) => {
            const act = p.id === activePageId ? ' active' : '';
            const tag = p.badge ? `<span class="side-tag">${escHtml(p.badge)}</span>` : '';
            return `<a class="side-link${act}" href="#${escHtml(p.id)}" data-nav="${escHtml(p.id)}"><span>${escHtml(p.title)}</span>${tag}</a>`;
          })
          .join('');
        return (
          `<div class="side-group" data-sec-idx="${idx}">` +
            `<button class="side-group-title" data-toggle-sec="${idx}">` +
              `<span>${escHtml(sec.title)}</span>` +
              `<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>` +
            `</button>` +
            `<div class="side-items">${items}</div>` +
          `</div>`
        );
      })
      .join('');
  }

  function renderPage(id, pushHash = true) {
    const page = pageById.get(id) || pages[0];
    if (!page) return;
    activePageId = page.id;
    if (pushHash && location.hash !== `#${page.id}`) {
      history.replaceState(null, '', `#${page.id}`);
    }

    document.title = `${page.title} — ${cfg.productName} Docs`;

    // Breadcrumbs
    const bc = $('breadcrumbs');
    if (bc) {
      bc.innerHTML =
        `<a href="#${escHtml(pages[0].id)}" data-nav="${escHtml(pages[0].id)}">${escHtml(cfg.productName)} ${escHtml(cfg.version)}</a>` +
        `<span class="sep">›</span>` +
        `<span>${escHtml(page.sectionTitle)}</span>` +
        `<span class="sep">›</span>` +
        `<span class="curr">${escHtml(page.title)}</span>`;
    }

    const compiled = compilePage(page);
    const art = $('articleBody');
    if (art) {
      art.innerHTML = compiled.html;
      art._pageMarkdown = compiled.markdown;
      art._codeLookup = {};
      art._tabLookup = {};

      // Index code text for copy buttons
      let ci = 0;
      for (const blk of page.blocks || []) {
        if (blk.type === 'code') {
          art._codeLookup[`code-${ci++}`] = blk.code || '';
        } else if (blk.type === 'tabs') {
          art._tabLookup[`tabs-${ci++}`] = (blk.tabs || []).map((t) => t.code || '');
        }
      }
    }

    // Pager (Prev / Next)
    const idx = pages.findIndex((p) => p.id === page.id);
    const prev = idx > 0 ? pages[idx - 1] : null;
    const next = idx >= 0 && idx < pages.length - 1 ? pages[idx + 1] : null;
    const pager = $('articlePager');
    if (pager) {
      pager.innerHTML =
        (prev
          ? `<a class="pager-card prev" href="#${escHtml(prev.id)}" data-nav="${escHtml(prev.id)}"><span class="pager-dir">← Previous</span><span class="pager-title">${escHtml(prev.title)}</span></a>`
          : `<div></div>`) +
        (next
          ? `<a class="pager-card next" href="#${escHtml(next.id)}" data-nav="${escHtml(next.id)}"><span class="pager-dir">Next →</span><span class="pager-title">${escHtml(next.title)}</span></a>`
          : `<div></div>`);
    }

    // Right TOC
    const tocEl = $('tocList');
    if (tocEl) {
      tocEl.innerHTML = compiled.toc.length
        ? compiled.toc
            .map(
              (h) =>
                `<a class="toc-link${h.level === 3 ? ' sub' : ''}" href="#${escHtml(page.id)}" data-scroll-to="${escHtml(h.id)}">${escHtml(h.text)}</a>`,
            )
            .join('')
        : `<span style="font-size:12.5px;color:var(--fg-subtle)">Overview</span>`;
    }

    // Update active sidebar link without rebuilding collapsed state
    document.querySelectorAll('.side-link').forEach((el) => {
      el.classList.toggle('active', el.getAttribute('data-nav') === page.id);
    });

    // Update Edit on GitHub link
    const editLink = $('editPageLink');
    if (editLink && cfg.repoUrl) {
      editLink.href = `${cfg.repoUrl}/blob/${cfg.defaultBranch || 'main'}/${cfg.editPath || 'README.md'}`;
    }

    setupTocScrollspy();
    window.scrollTo({ top: 0, behavior: 'instant' });
    closeMobileDrawer();
  }

  function setupTocScrollspy() {
    if (tocObserver) tocObserver.disconnect();
    const headings = Array.from(document.querySelectorAll('#articleBody h2, #articleBody h3'));
    if (!headings.length) return;
    tocObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const id = e.target.id;
            document.querySelectorAll('.toc-link').forEach((l) => {
              l.classList.toggle('active', l.getAttribute('data-scroll-to') === id);
            });
            break;
          }
        }
      },
      { rootMargin: '-72px 0px -70% 0px', threshold: 0.1 },
    );
    headings.forEach((h) => tocObserver.observe(h));
  }

  // Search Modal
  function openSearch() {
    const bg = $('searchModalBg');
    const inp = $('searchInput');
    if (!bg || !inp) return;
    bg.classList.add('open');
    inp.value = '';
    runSearch('');
    setTimeout(() => inp.focus(), 20);
  }
  function closeSearch() {
    $('searchModalBg')?.classList.remove('open');
  }
  function runSearch(q) {
    const needle = q.trim().toLowerCase();
    searchHits = needle
      ? searchCorpus.filter((c) => c.haystack.includes(needle))
      : searchCorpus.slice(0, 8);
    searchIdx = 0;
    renderSearchHits();
  }
  function renderSearchHits() {
    const box = $('searchResults');
    if (!box) return;
    if (!searchHits.length) {
      box.innerHTML = `<div style="padding:20px;text-align:center;color:var(--fg-muted);font-size:13.5px">No documentation pages matched your search.</div>`;
      return;
    }
    box.innerHTML = searchHits
      .slice(0, 12)
      .map(
        (h, i) =>
          `<button class="search-hit${i === searchIdx ? ' sel' : ''}" data-hit-id="${escHtml(h.page.id)}">` +
            `<div class="search-hit-top"><strong>${escHtml(h.page.title)}</strong><small>${escHtml(h.page.sectionTitle)}</small></div>` +
            `<p>${escHtml(h.preview.slice(0, 125))}</p>` +
          `</button>`,
      )
      .join('');
  }

  // Mobile Drawer
  function openMobileDrawer() {
    $('leftRail')?.classList.add('open');
    $('drawerBackdrop')?.classList.add('open');
  }
  function closeMobileDrawer() {
    $('leftRail')?.classList.remove('open');
    $('drawerBackdrop')?.classList.remove('open');
  }

  // Theme
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('enixera_docs_theme', t); } catch {}
    const btn = $('themeToggleBtn');
    if (btn) {
      btn.title = t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      btn.innerHTML =
        t === 'dark'
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  // Global delegated events
  document.addEventListener('click', (ev) => {
    const navEl = ev.target.closest('[data-nav]');
    if (navEl) {
      ev.preventDefault();
      renderPage(navEl.getAttribute('data-nav'), true);
      return;
    }

    const scrollEl = ev.target.closest('[data-scroll-to]');
    if (scrollEl) {
      ev.preventDefault();
      const target = document.getElementById(scrollEl.getAttribute('data-scroll-to'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const toggleSec = ev.target.closest('[data-toggle-sec]');
    if (toggleSec) {
      toggleSec.closest('.side-group')?.classList.toggle('collapsed');
      return;
    }

    const tabBtn = ev.target.closest('[data-tab-group]');
    if (tabBtn) {
      const grp = tabBtn.getAttribute('data-tab-group');
      const idx = tabBtn.getAttribute('data-tab-idx');
      document.querySelectorAll(`[data-tab-group="${grp}"]`).forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-tab-idx') === idx);
      });
      document.querySelectorAll(`[data-pane-group="${grp}"]`).forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-pane-idx') === idx);
      });
      return;
    }

    const copySingle = ev.target.closest('[data-copy-single]');
    if (copySingle) {
      const cid = copySingle.getAttribute('data-copy-single');
      const raw = $('articleBody')?._codeLookup?.[cid] || '';
      copyText(raw, 'Code copied!');
      copySingle.classList.add('copied');
      const sp = copySingle.querySelector('span');
      if (sp) sp.textContent = 'Copied';
      setTimeout(() => {
        copySingle.classList.remove('copied');
        if (sp) sp.textContent = 'Copy';
      }, 1500);
      return;
    }

    const copyTab = ev.target.closest('[data-copy-tab]');
    if (copyTab) {
      const gid = copyTab.getAttribute('data-copy-tab');
      const activeBtn = document.querySelector(`[data-tab-group="${gid}"].active`);
      const idx = Number(activeBtn?.getAttribute('data-tab-idx') || 0);
      const raw = $('articleBody')?._tabLookup?.[gid]?.[idx] || '';
      copyText(raw, 'Code copied!');
      copyTab.classList.add('copied');
      const sp = copyTab.querySelector('span');
      if (sp) sp.textContent = 'Copied';
      setTimeout(() => {
        copyTab.classList.remove('copied');
        if (sp) sp.textContent = 'Copy';
      }, 1500);
      return;
    }

    const hit = ev.target.closest('[data-hit-id]');
    if (hit) {
      closeSearch();
      renderPage(hit.getAttribute('data-hit-id'), true);
      return;
    }

    if (!ev.target.closest('.version-wrap')) {
      $('versionMenu')?.classList.remove('open');
    }
  });

  // Keyboard shortcuts (/ and Ctrl+K for search, Esc to close)
  document.addEventListener('keydown', (ev) => {
    const modalOpen = $('searchModalBg')?.classList.contains('open');
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      openSearch();
      return;
    }
    if (ev.key === '/' && !modalOpen && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      ev.preventDefault();
      openSearch();
      return;
    }
    if (modalOpen) {
      if (ev.key === 'Escape') { closeSearch(); return; }
      if (ev.key === 'ArrowDown' && searchHits.length) {
        ev.preventDefault();
        searchIdx = (searchIdx + 1) % Math.min(searchHits.length, 12);
        renderSearchHits();
      } else if (ev.key === 'ArrowUp' && searchHits.length) {
        ev.preventDefault();
        searchIdx = (searchIdx - 1 + Math.min(searchHits.length, 12)) % Math.min(searchHits.length, 12);
        renderSearchHits();
      } else if (ev.key === 'Enter' && searchHits[searchIdx]) {
        ev.preventDefault();
        const id = searchHits[searchIdx].page.id;
        closeSearch();
        renderPage(id, true);
      }
    }
  });

  // Wire controls
  $('searchTriggerBtn')?.addEventListener('click', openSearch);
  $('searchModalBg')?.addEventListener('click', (e) => { if (e.target === $('searchModalBg')) closeSearch(); });
  $('searchInput')?.addEventListener('input', (e) => runSearch(e.target.value));
  $('mobileMenuBtn')?.addEventListener('click', openMobileDrawer);
  $('drawerBackdrop')?.addEventListener('click', closeMobileDrawer);
  $('themeToggleBtn')?.addEventListener('click', () => {
    const curr = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(curr === 'dark' ? 'light' : 'dark');
  });
  $('versionBtn')?.addEventListener('click', () => $('versionMenu')?.classList.toggle('open'));
  $('copyMdBtn')?.addEventListener('click', () => {
    const md = $('articleBody')?._pageMarkdown || '';
    copyText(md, 'Copied page as Markdown!');
  });

  // Populate Version Dropdown
  const vm = $('versionMenu');
  if (vm && Array.isArray(cfg.versions)) {
    vm.innerHTML = cfg.versions
      .map(
        (v) =>
          `<button class="version-opt" data-nav="${escHtml(v.pageId || 'changelog')}">` +
            `<span class="mono">${escHtml(v.label)}</span>` +
            `<span class="version-badge">${escHtml(v.tag)}</span>` +
          `</button>`,
      )
      .join('');
  }

  window.addEventListener('hashchange', () => {
    const h = location.hash.replace(/^#/, '');
    if (h && pageById.has(h) && h !== activePageId) renderPage(h, false);
  });

  // Init
  const savedTheme = (() => { try { return localStorage.getItem('enixera_docs_theme'); } catch { return null; } })();
  applyTheme(savedTheme || 'dark');
  renderSidebar();
  const initialHash = location.hash.replace(/^#/, '');
  renderPage(pageById.has(initialHash) ? initialHash : pages[0].id, false);
})();
