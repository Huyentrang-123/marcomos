/* ============================================================
   MediaOS — Content kiến thức (kho chủ đề, khung kịch bản, video mẫu)
   Dữ liệu: assets/js/content-data.js
   ============================================================ */

'use strict';

const contentView = {
  tab: 'topics',
  cat: 'all',
  status: JSON.parse(localStorage.getItem('lc_content_status') || '{}')
};

function igLink(code) {
  return `https://www.instagram.com/p/${code}/`;
}

function sampleLink(id) {
  const v = CONTENT_LIB.videos.find(x => x.id === id);
  return v ? `<a class="platform-link ct-link" href="${igLink(v.code)}" target="_blank" rel="noopener">▶ Video mẫu ${v.id}</a>` : '';
}

function frameBadge(id) {
  return `<span class="badge badge-info">${esc(id)}</span>`;
}

function catLabel(id) {
  const c = CONTENT_LIB.categories.find(x => x.id === id);
  return c ? c.label : id;
}

function beatsTable(beats, cols) {
  return `
    <div class="ct-table-wrap">
      <table class="hashtag-table ct-table">
        <thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead>
        <tbody>${beats.map(b => `
          <tr>
            <td class="ct-time">${esc(b.t)}s</td>
            ${b.step !== undefined ? `<td><strong>${esc(b.step)}</strong></td>` : ''}
            <td>${esc(b.vn)}</td>
            <td class="ct-zh">${esc(b.zh)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* --- Tab 1: Kho chủ đề --- */
function renderTopicsTab() {
  const L = CONTENT_LIB;
  const list = L.topics.filter(t => contentView.cat === 'all' || t.cat === contentView.cat);

  const chips = L.categories.map(c => `
    <button class="chip chip-light ${contentView.cat === c.id ? 'active' : ''}" data-ccat="${c.id}">${c.label}</button>`).join('');

  const cards = list.map(t => {
    const st = contentView.status[t.id] || 0;
    return `
      <div class="card ct-topic" data-topic="${t.id}">
        <div class="flex justify-between items-center mb-8">
          <span class="tag">${catLabel(t.cat)}</span>
          ${frameBadge(t.frame)}
        </div>
        <div class="ct-topic-title">${esc(t.title)}</div>
        <div class="ct-topic-pain">${esc(t.pain)}</div>
        <div class="ct-topic-meta">
          <span>📅 Tuần ${t.week} · ${t.date}</span>
          <span>💬 ${esc(t.kw)}</span>
        </div>
        <div class="flex justify-between items-center gap-8 mt-auto">
          <select class="filter-select ct-status ct-st-${st}" data-status="${t.id}" aria-label="Trạng thái">
            ${L.statuses.map((s, i) => `<option value="${i}" ${i === st ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
          <button class="btn btn-primary btn-sm" data-open="${t.id}">Xem sườn</button>
        </div>
      </div>`;
  }).join('');

  const done = L.topics.filter(t => (contentView.status[t.id] || 0) === L.statuses.length - 1).length;

  return `
    <div class="card ct-summary mb-16">
      <div><strong>${L.topics.length}</strong> chủ đề cho 8 tuần · mỗi tuần 2 video · đã đăng <strong>${done}/${L.topics.length}</strong></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(done / L.topics.length * 100)}%"></div></div>
    </div>
    <div class="chip-group mb-16">${chips}</div>
    ${list.length ? `<div class="grid-auto">${cards}</div>` : `<div class="empty-state"><div class="empty-state-title">Chưa có chủ đề trong nhóm này</div></div>`}`;
}

function openTopic(id) {
  const t = CONTENT_LIB.topics.find(x => x.id === id);
  if (!t) return;
  const fr = CONTENT_LIB.frames.find(f => f.id === t.frame);
  openModal(t.title, `
    <div class="flex items-center gap-8 mb-16" style="flex-wrap:wrap">
      <span class="tag">${catLabel(t.cat)}</span>
      ${frameBadge(t.frame)} <span class="ct-muted">${fr ? esc(fr.name) : ''}</span>
      <span class="ct-muted">· Tuần ${t.week} (${t.date})</span>
      ${t.full ? '<span class="badge badge-success">Kịch bản đầy đủ</span>' : '<span class="badge badge-gray">Sườn chi tiết</span>'}
    </div>
    <div class="ct-box mb-16"><strong>Nỗi đau khách hàng:</strong> ${esc(t.pain)}</div>
    ${beatsTable(t.beats, ['Giây', 'Nội dung', 'Lời thoại gợi ý (中文)'])}
    <div class="grid-2 mt-16 gap-12">
      <div class="ct-box"><strong>🎥 Hình ảnh:</strong> ${esc(t.visual)}</div>
      <div class="ct-box"><strong>💬 Từ khóa bình luận:</strong> ${esc(t.kw)}<br><strong>📺 Tham khảo:</strong> ${sampleLink(t.sample)}</div>
    </div>
    ${t.full ? '' : '<div class="ct-muted mt-16">Sườn có lời thoại gợi ý; biên tập viết lại thành câu nói tự nhiên của người dẫn, giữ đúng thứ tự và thời lượng.</div>'}
  `, `<button class="btn btn-ghost" onclick="copyTopic(${t.id})">📋 Copy lời thoại</button><button class="btn btn-primary" onclick="closeModal()">Đóng</button>`, true);
}

window.copyTopic = function(id) {
  const t = CONTENT_LIB.topics.find(x => x.id === id);
  if (!t) return;
  const text = `${t.title}\n\n` + t.beats.map(b => `[${b.t}s] ${b.zh}\n(${b.vn})`).join('\n\n');
  navigator.clipboard.writeText(text)
    .then(() => toast('Đã copy lời thoại', 'success'))
    .catch(() => toast('Trình duyệt chặn copy, hãy bôi đen để copy', 'warning'));
};

/* --- Tab 2: Khung kịch bản --- */
function renderFramesTab() {
  return `
    <div class="ct-muted mb-16">Mỗi video chọn đúng 1 khung. Giữ nguyên thứ tự các bước và thời lượng, chỉ thay nội dung.</div>
    <div class="grid-auto">${CONTENT_LIB.frames.map(f => `
      <div class="card ct-topic" data-frame="${f.id}">
        <div class="flex justify-between items-center mb-8">${frameBadge(f.id)}<span class="ct-muted">⏱ ${f.length}</span></div>
        <div class="ct-topic-title">${esc(f.name)}</div>
        <div class="ct-topic-pain">${esc(f.use)}</div>
        <div class="ct-topic-meta"><span>${f.beats.length} bước</span><span>${f.samples.map(s => 'Video ' + s).join(', ')}</span></div>
        <button class="btn btn-ghost btn-sm mt-auto" data-openframe="${f.id}">Xem sườn khung</button>
      </div>`).join('')}
    </div>`;
}

function openFrame(id) {
  const f = CONTENT_LIB.frames.find(x => x.id === id);
  if (!f) return;
  const topics = CONTENT_LIB.topics.filter(t => t.frame === id);
  openModal(`${f.id} – ${f.name}`, `
    <div class="ct-box mb-16"><strong>Dùng khi:</strong> ${esc(f.use)} · <strong>Độ dài:</strong> ${f.length}</div>
    ${beatsTable(f.beats, ['Giây', 'Bước', 'Ý chính', 'Câu mẫu (中文)'])}
    <div class="mt-16"><strong>Video mẫu:</strong> ${f.samples.map(sampleLink).join(' ')}</div>
    <div class="mt-16"><strong>Chủ đề dùng khung này:</strong> ${topics.map(t => esc(t.title)).join(' · ') || '—'}</div>
  `, '<button class="btn btn-primary" onclick="closeModal()">Đóng</button>', true);
}

/* --- Tab 3: Video mẫu --- */
function renderVideosTab() {
  return `
    <div class="ct-muted mb-16">9 video tiếng Trung Đài Loan đã dịch thoại. Bấm link để xem trên Instagram.</div>
    <div class="ct-table-wrap card" style="padding:0">
      <table class="hashtag-table ct-table">
        <thead><tr><th>#</th><th>Chủ đề</th><th>Khung</th><th>Câu mở đầu</th><th>Cách kết</th><th>Điểm học</th></tr></thead>
        <tbody>${CONTENT_LIB.videos.map(v => `
          <tr>
            <td><a class="platform-link ct-link" href="${igLink(v.code)}" target="_blank" rel="noopener">▶ ${v.id}</a><div class="ct-muted">${v.length}</div></td>
            <td><strong>${esc(v.topic)}</strong></td>
            <td>${frameBadge(v.frame)}</td>
            <td class="ct-zh">${esc(v.hook)}</td>
            <td>${esc(v.cta)}</td>
            <td>${esc(v.lesson)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* --- Tab 4: Quy trình & checklist --- */
function renderProcessTab() {
  return `
    <div class="grid-2 gap-16">
      <div class="card">
        <div class="section-title mb-12">🗓️ Quy trình tuần</div>
        <div class="sop-steps">${CONTENT_LIB.process.map((p, i) => `
          <div class="sop-step">
            <div class="sop-step-num">${i + 1}</div>
            <div class="sop-step-content"><div class="sop-step-title">${p.day}</div><div class="sop-step-desc">${esc(p.task)}</div></div>
          </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="section-title mb-12">✅ Checklist duyệt kịch bản</div>
        <div class="checklist">${CONTENT_LIB.checklist.map(c => `
          <label class="checklist-item"><input type="checkbox" onchange="this.parentElement.classList.toggle('checked',this.checked)"><span>${esc(c)}</span></label>`).join('')}
        </div>
        <div class="ct-muted mt-16">Danh sách từ cấm là ví dụ thường gặp theo 化粧品衛生安全管理法, chưa đầy đủ. Video chạy quảng cáo nên nhờ đối tác Đài Loan kiểm tra lại.</div>
      </div>
    </div>`;
}

/* --- Page --- */
function renderContent() {
  const container = $('#pageContainer');
  const tabs = [
    ['topics',  '📂 Kho chủ đề'],
    ['frames',  '🧩 Khung kịch bản'],
    ['videos',  '📺 Video mẫu'],
    ['process', '✅ Quy trình & checklist']
  ];
  const body = {
    topics:  renderTopicsTab,
    frames:  renderFramesTab,
    videos:  renderVideosTab,
    process: renderProcessTab
  }[contentView.tab]();

  container.innerHTML = `
    <div class="page-header">
      <div class="page-title">📝 Content kiến thức</div>
      <div class="page-subtitle">2 video kiến thức mỗi tuần, xen kẽ video bán hàng: chọn chủ đề → mở sườn → viết → duyệt → quay</div>
    </div>
    <div class="tabs">${tabs.map(([id, label]) => `
      <button class="tab-btn ${contentView.tab === id ? 'active' : ''}" data-ctab="${id}">${label}</button>`).join('')}
    </div>
    ${body}`;

  $$('[data-ctab]').forEach(b => b.addEventListener('click', () => { contentView.tab = b.dataset.ctab; renderContent(); }));
  $$('[data-ccat]').forEach(b => b.addEventListener('click', () => { contentView.cat = b.dataset.ccat; renderContent(); }));
  $$('[data-open]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); openTopic(+b.dataset.open); }));
  $$('[data-topic]').forEach(c => c.addEventListener('click', e => {
    if (e.target.closest('select, button')) return;
    openTopic(+c.dataset.topic);
  }));
  $$('[data-openframe], [data-frame]').forEach(el => el.addEventListener('click', e => {
    e.stopPropagation();
    openFrame(el.dataset.openframe || el.dataset.frame);
  }));
  $$('[data-status]').forEach(sel => {
    sel.addEventListener('click', e => e.stopPropagation());
    sel.addEventListener('change', () => {
      contentView.status[sel.dataset.status] = +sel.value;
      persist('lc_content_status', contentView.status);
      toast(`Đã cập nhật: ${CONTENT_LIB.statuses[+sel.value]}`, 'success');
      renderContent();
    });
  });
}
