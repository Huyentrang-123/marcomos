/* ============================================================
   MediaOS — Content kiến thức
   Một trang, 3 nhóm chủ đề; mỗi nhóm có kịch bản và video mẫu.
   Bấm để xem, sửa trực tiếp; lưu trong trình duyệt (localStorage).
   Dữ liệu mặc định: assets/js/content-data.js
   ============================================================ */

'use strict';

const CT_KEY = 'lc_content_v2';

const ctStore = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(CT_KEY) || 'null');
    if (saved && Array.isArray(saved.topics) && Array.isArray(saved.videos)) return saved;
  } catch (e) {}
  return { topics: structuredClone(CONTENT_LIB.topics), videos: structuredClone(CONTENT_LIB.videos) };
})();

function ctSave() { persist(CT_KEY, ctStore); }

function ctCat(id) {
  return CONTENT_LIB.categories.find(c => c.id === id) || CONTENT_LIB.categories[1];
}

/* --- Tự động phân loại theo từ khóa --- */
function ctClassify(text) {
  const t = ' ' + String(text || '').toLowerCase() + ' ';
  const order = ['niem-tin', 'hoat-chat', 'kien-thuc-da'];
  let best = null, bestScore = 0;
  order.forEach(cat => {
    const score = CONTENT_LIB.keywords[cat].reduce((n, kw) => {
      const k = kw.toLowerCase();
      if (/[\u3400-\u9fff]/.test(k)) return n + (t.includes(k) ? 1 : 0);
      const re = new RegExp('(^|[^\\p{L}])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=[^\\p{L}]|$)', 'u');
      return n + (re.test(t) ? 1 : 0);
    }, 0);
    if (score > bestScore) { best = cat; bestScore = score; }
  });
  return best;
}

/* --- Kịch bản dạng văn bản: dòng "# " là tiêu đề đoạn --- */
function ctDocHTML(script) {
  return String(script || '').split('\n').map(line => {
    if (line.startsWith('# ')) return `<h3>${esc(line.slice(2))}</h3>`;
    if (!line.trim()) return '';
    return `<p>${esc(line)}</p>`;
  }).join('');
}

function ctWordDownload(topics, filename) {
  const body = topics.map(t => `<h1>${esc(t.title)}</h1>${ctDocHTML(t.script).replace(/<h3>/g, '<h2>').replace(/<\/h3>/g, '</h2>')}`)
    .join('<br style="page-break-before:always">');
  const html = `<html><head><meta charset="utf-8"><title>${esc(filename)}</title>
    <style>body{font-family:Calibri,Arial,sans-serif;font-size:12pt;line-height:1.5}h1{font-size:18pt}h2{font-size:13pt;margin-top:14pt}</style>
    </head><body>${body}</body></html>`;
  try {
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename.replace(/[\\/:*?"<>|]/g, '') + '.doc';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  } catch (e) {
    toast('Trình duyệt không cho tải file, hãy dùng nút Copy', 'warning');
  }
}

/* --- Trang chính --- */
function renderContent() {
  const L = CONTENT_LIB;
  const container = $('#pageContainer');

  const cols = L.categories.map(c => {
    const topics = ctStore.topics.filter(t => t.cat === c.id);
    const videos = ctStore.videos.filter(v => v.cat === c.id);
    return `
      <section class="card ct-col ct-col-${c.id}">
        <div class="ct-col-head">
          <div class="ct-col-title">${c.icon} ${esc(c.label)}</div>
          <div class="ct-col-desc">${esc(c.desc)}</div>
        </div>

        <div class="ct-sub">Kịch bản <span class="ct-count">${topics.length}</span></div>
        <div class="ct-list">
          ${topics.map(t => `
            <button class="ct-item" data-topic="${esc(t.id)}">
              <span class="ct-dot ct-dot-${t.status || 0}" title="${esc(L.statuses[t.status || 0])}"></span>
              <span class="ct-item-title">${esc(t.title)}</span>
              <span class="ct-item-st">${esc(L.statuses[t.status || 0])}</span>
            </button>`).join('') || '<div class="ct-empty">Chưa có kịch bản</div>'}
        </div>
        <button class="ct-add" data-newtopic="${c.id}">+ Thêm kịch bản</button>

        <div class="ct-sub">Video mẫu <span class="ct-count">${videos.length}</span></div>
        <div class="ct-list">
          ${videos.map(v => `
            <div class="ct-video" data-video="${esc(v.id)}">
              <a class="ct-video-link" href="${esc(v.url)}" target="_blank" rel="noopener">▶ ${esc(v.title || v.url)}</a>
              ${v.note ? `<div class="ct-video-note">${esc(v.note)}</div>` : ''}
            </div>`).join('') || '<div class="ct-empty">Chưa có video mẫu</div>'}
        </div>
        <button class="ct-add" data-newvideo="${c.id}">+ Thêm video mẫu</button>
      </section>`;
  }).join('');

  container.innerHTML = `
    <div class="page-header ct-header">
      <div>
        <div class="page-title">📝 Content kiến thức</div>
        <div class="page-subtitle">2 video kiến thức mỗi tuần, xen kẽ video bán hàng. Bấm vào kịch bản để xem và sửa; dán link video mẫu để tự xếp vào đúng nhóm.</div>
      </div>
      <div class="flex gap-8" style="flex-wrap:wrap">
        <button class="btn btn-primary" id="ctAddVideo">+ Video mẫu</button>
        <button class="btn btn-ghost" id="ctAddTopic">+ Kịch bản</button>
        <button class="btn btn-ghost" id="ctWordAll">⬇ Tải tất cả (Word)</button>
      </div>
    </div>

    <div class="ct-cols">${cols}</div>

    <details class="card ct-more">
      <summary>Quy trình tuần và checklist duyệt</summary>
      <div class="grid-2 gap-16 mt-16">
        <div>
          <div class="ct-sub">Quy trình tuần</div>
          <ol class="ct-ol">${L.process.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
        </div>
        <div>
          <div class="ct-sub">Checklist duyệt kịch bản</div>
          <div class="checklist">${L.checklist.map(c => `
            <label class="checklist-item"><input type="checkbox" onchange="this.parentElement.classList.toggle('checked',this.checked)"><span>${esc(c)}</span></label>`).join('')}
          </div>
        </div>
      </div>
      <div class="ct-muted mt-16">Nội dung sửa trên trang được lưu trong trình duyệt của máy đang dùng. Danh sách từ cấm là ví dụ thường gặp theo 化粧品衛生安全管理法, chưa đầy đủ.
        <button class="btn btn-ghost btn-sm" id="ctReset" style="margin-left:8px">Khôi phục nội dung mặc định</button></div>
    </details>`;

  $$('[data-topic]').forEach(b => b.addEventListener('click', () => ctOpenTopic(b.dataset.topic)));
  $$('[data-newtopic]').forEach(b => b.addEventListener('click', () => ctEditTopic(null, b.dataset.newtopic)));
  $$('[data-newvideo]').forEach(b => b.addEventListener('click', () => ctEditVideo(null, b.dataset.newvideo)));
  $$('[data-video]').forEach(el => el.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    ctEditVideo(el.dataset.video);
  }));
  $('#ctAddVideo').addEventListener('click', () => ctEditVideo(null));
  $('#ctAddTopic').addEventListener('click', () => ctEditTopic(null, 'kien-thuc-da'));
  $('#ctWordAll').addEventListener('click', () => ctWordDownload(
    CONTENT_LIB.categories.flatMap(c => ctStore.topics.filter(t => t.cat === c.id)), 'Kich ban video kien thuc'));
  $('#ctReset').addEventListener('click', () => {
    openModal('Khôi phục nội dung mặc định?',
      '<p>Mọi kịch bản, video mẫu và trạng thái đã sửa trên máy này sẽ quay về bản ban đầu.</p>',
      '<button class="btn btn-ghost" onclick="closeModal()">Hủy</button><button class="btn btn-danger" id="ctResetOk">Khôi phục</button>');
    $('#ctResetOk').addEventListener('click', () => {
      ctStore.topics = structuredClone(CONTENT_LIB.topics);
      ctStore.videos = structuredClone(CONTENT_LIB.videos);
      ctSave(); closeModal(); renderContent(); toast('Đã khôi phục', 'success');
    });
  });
}

/* --- Xem kịch bản --- */
function ctOpenTopic(id) {
  const t = ctStore.topics.find(x => x.id === id);
  if (!t) return;
  const c = ctCat(t.cat);
  openModal(t.title, `
    <div class="flex items-center gap-8 mb-16" style="flex-wrap:wrap">
      <span class="tag">${c.icon} ${esc(c.label)}</span>
      <span class="ct-dot ct-dot-${t.status || 0}"></span><span class="ct-muted">${esc(CONTENT_LIB.statuses[t.status || 0])}</span>
    </div>
    <article class="ct-doc">${ctDocHTML(t.script)}</article>
  `, `<button class="btn btn-ghost" id="ctCopy">📋 Copy</button>
      <button class="btn btn-ghost" id="ctWord">⬇ Tải Word</button>
      <button class="btn btn-primary" id="ctEdit">✏️ Sửa</button>`, true);
  $('#ctEdit').addEventListener('click', () => ctEditTopic(t.id));
  $('#ctWord').addEventListener('click', () => ctWordDownload([t], t.title));
  $('#ctCopy').addEventListener('click', () => {
    navigator.clipboard.writeText(`${t.title}\n\n${t.script.replace(/^# /gm, '')}`)
      .then(() => toast('Đã copy kịch bản', 'success'))
      .catch(() => toast('Trình duyệt chặn copy, hãy bôi đen để copy', 'warning'));
  });
}

/* --- Sửa / thêm kịch bản --- */
const CT_NEW_SCRIPT =
`Khung: · Độ dài: khoảng … giây · Từ khóa bình luận:
Nỗi đau khách hàng:

# Mở đầu (0–3 giây)
""

# Nội dung chính
"Thứ nhất, …"
"Thứ hai, …"
"Thứ ba, …"

# Chốt
""

# Kêu gọi hành động
""

# Hình ảnh
`;

function ctEditTopic(id, cat) {
  const t = id ? ctStore.topics.find(x => x.id === id) : { title: '', cat: cat || 'kien-thuc-da', status: 0, script: CT_NEW_SCRIPT };
  if (!t) return;
  openModal(id ? 'Sửa kịch bản' : 'Thêm kịch bản', `
    <div class="form-group"><label class="form-label" for="ctT">Tên kịch bản</label>
      <input class="form-control" id="ctT" value="${esc(t.title)}" placeholder="Ví dụ: 3 sai lầm khi dùng kem chống nắng"></div>
    <div class="grid-2 gap-12">
      <div class="form-group"><label class="form-label" for="ctC">Nhóm chủ đề</label>
        <select class="form-control" id="ctC">${CONTENT_LIB.categories.map(c => `<option value="${c.id}" ${c.id === t.cat ? 'selected' : ''}>${c.icon} ${esc(c.label)}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label" for="ctS">Trạng thái</label>
        <select class="form-control" id="ctS">${CONTENT_LIB.statuses.map((s, i) => `<option value="${i}" ${i === (t.status || 0) ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
    </div>
    <div class="form-group"><label class="form-label" for="ctB">Nội dung kịch bản <span class="ct-muted">(dòng bắt đầu bằng "# " là tiêu đề đoạn)</span></label>
      <textarea class="form-control ct-editor" id="ctB">${esc(t.script)}</textarea></div>
  `, `${id ? '<button class="btn btn-danger" id="ctDel" style="margin-right:auto">Xóa</button>' : ''}
      <button class="btn btn-ghost" id="ctCancel">Hủy</button>
      <button class="btn btn-primary" id="ctOk">Lưu</button>`, true);

  $('#ctCancel').addEventListener('click', () => id ? ctOpenTopic(id) : closeModal());
  $('#ctOk').addEventListener('click', () => {
    const title = $('#ctT').value.trim();
    if (!title) { toast('Nhập tên kịch bản', 'warning'); $('#ctT').focus(); return; }
    const data = { title, cat: $('#ctC').value, status: +$('#ctS').value, script: $('#ctB').value };
    if (id) Object.assign(t, data);
    else ctStore.topics.push({ id: 't' + genId(), ...data });
    ctSave(); renderContent(); toast('Đã lưu kịch bản', 'success');
    ctOpenTopic(id || ctStore.topics[ctStore.topics.length - 1].id);
  });
  if (id) $('#ctDel').addEventListener('click', () => {
    if ($('#ctDel').dataset.confirm !== '1') {
      $('#ctDel').dataset.confirm = '1';
      $('#ctDel').textContent = 'Bấm lần nữa để xóa';
      return;
    }
    ctStore.topics = ctStore.topics.filter(x => x.id !== id);
    ctSave(); closeModal(); renderContent(); toast('Đã xóa kịch bản', 'success');
  });
}

/* --- Thêm / sửa video mẫu (tự động phân loại) --- */
function ctEditVideo(id, presetCat) {
  const v = id ? ctStore.videos.find(x => x.id === id) : { url: '', title: '', note: '', cat: presetCat || '' };
  if (!v) return;
  let manual = !!id || !!presetCat;

  openModal(id ? 'Sửa video mẫu' : 'Thêm video mẫu', `
    <div class="form-group"><label class="form-label" for="ctVU">Link video</label>
      <input class="form-control" id="ctVU" value="${esc(v.url)}" placeholder="https://www.instagram.com/p/…"></div>
    <div class="form-group"><label class="form-label" for="ctVT">Chủ đề video (tiếng Việt hoặc tiếng Trung)</label>
      <input class="form-control" id="ctVT" value="${esc(v.title)}" placeholder="Ví dụ: 3 sai lầm khi dùng retinol"></div>
    <div class="form-group"><label class="form-label" for="ctVN">Điểm học / tóm tắt nội dung</label>
      <textarea class="form-control" id="ctVN" rows="3" placeholder="Video nói gì, cách mở đầu, cách kết…">${esc(v.note)}</textarea></div>
    <div class="form-group"><label class="form-label" for="ctVC">Nhóm chủ đề</label>
      <select class="form-control" id="ctVC">${CONTENT_LIB.categories.map(c => `<option value="${c.id}" ${c.id === v.cat ? 'selected' : ''}>${c.icon} ${esc(c.label)}</option>`).join('')}</select>
      <div class="ct-auto" id="ctVA"></div></div>
  `, `${id ? '<button class="btn btn-danger" id="ctVDel" style="margin-right:auto">Xóa</button>' : ''}
      <button class="btn btn-ghost" onclick="closeModal()">Hủy</button>
      <button class="btn btn-primary" id="ctVOk">Lưu</button>`);

  const auto = () => {
    const guess = ctClassify($('#ctVT').value + ' ' + $('#ctVN').value);
    if (!guess) { $('#ctVA').textContent = 'Tự động phân loại: chưa đủ từ khóa, hãy chọn nhóm bằng tay.'; return; }
    $('#ctVA').textContent = `Tự động phân loại: ${ctCat(guess).label}${manual ? ' (đang giữ nhóm bạn chọn)' : ''}`;
    if (!manual) $('#ctVC').value = guess;
  };
  if (!v.cat) $('#ctVC').value = 'kien-thuc-da';
  $('#ctVT').addEventListener('input', auto);
  $('#ctVN').addEventListener('input', auto);
  $('#ctVC').addEventListener('change', () => { manual = true; auto(); });
  if (id) auto(); else if (!presetCat) manual = false;

  $('#ctVOk').addEventListener('click', () => {
    const url = $('#ctVU').value.trim();
    if (!/^https?:\/\//i.test(url)) { toast('Dán link video bắt đầu bằng https://', 'warning'); $('#ctVU').focus(); return; }
    const data = { url, title: $('#ctVT').value.trim(), note: $('#ctVN').value.trim(), cat: $('#ctVC').value };
    if (id) Object.assign(v, data);
    else ctStore.videos.push({ id: 'v' + genId(), ...data });
    ctSave(); closeModal(); renderContent();
    toast(`Đã lưu vào nhóm "${ctCat(data.cat).label}"`, 'success');
  });
  if (id) $('#ctVDel').addEventListener('click', () => {
    if ($('#ctVDel').dataset.confirm !== '1') {
      $('#ctVDel').dataset.confirm = '1';
      $('#ctVDel').textContent = 'Bấm lần nữa để xóa';
      return;
    }
    ctStore.videos = ctStore.videos.filter(x => x.id !== id);
    ctSave(); closeModal(); renderContent(); toast('Đã xóa video mẫu', 'success');
  });
}
