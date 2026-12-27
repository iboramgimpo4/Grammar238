/* 중학 영문법 238 — 프로토타입 앱 로직
 * 데이터: window.GRAMMAR_DATA (data.js · 238편 — build_data.py가 생성)
 *         window.STUDY_DATA (study_data.js · 4단계 학습 파일럿 P01·001·002·S01)
 * 설정  : index.html의 window.APP_CONFIG.r2BaseUrl (비어 있으면 "영상 연결 준비 중" 카드)
 * 저장  : localStorage 항목별 개별 키
 *           done_{code}   수강 완료 체크 ('1')
 *           bm_{code}     북마크 ('1')
 *           note_{code}   한 줄 메모 (문자열)
 *           study_note_{code}   노트 빈칸 완료 JSON { done, correct, total, at }
 *           study_order_{code}  어순 10 완료·최고 점수 JSON { done, best, last, total, at }
 *           study_quiz_{code}   퀴즈 10 완료·최고 점수·틀린 문항 JSON { done, best, last, total, wrong, at }
 *           last_lesson   마지막으로 연 강의 코드
 *           recent        최근 시청 코드 목록 (쉼표 구분, 최대 8편)
 *           unlock_preview 프로토타입 "체험 잠금 해제 미리보기" ('1')
 *         페이지를 열 때 저장값을 덮어쓰지 않는다(쓰기는 사용자가 누르거나 입력할 때만).
 *         브라우저 기본 대화상자(경고·확인·입력창)는 쓰지 않고, 확인이 필요한 단계는 모두 페이지 안 시트로 처리한다. */
(function () {
  'use strict';

  var DATA = window.GRAMMAR_DATA || { meta: {}, units: [], lessons: [] };
  var META = DATA.meta || {};
  var LESSONS = Array.isArray(DATA.lessons) ? DATA.lessons : [];
  var UNITS = Array.isArray(DATA.units) ? DATA.units : [];
  var CFG = window.APP_CONFIG || {};
  var R2_BASE = String(CFG.r2BaseUrl || '').trim().replace(/\/+$/, '');
  var STUDY = (window.STUDY_DATA && typeof window.STUDY_DATA === 'object') ? window.STUDY_DATA : {};
  var STEPS = ['video', 'note', 'order', 'quiz'];
  var OPT_NO = ['①', '②', '③', '④'];

  var RECENT_MAX = 8;
  var NOTE_MAX = 100;
  var HOME_SPECIALS = ['S01', 'S11', 'S15'];
  var FREE_QUICK = ['P01', '001'];
  var TAB_NAMES = ['home', 'curriculum', 'special', 'progress'];

  var byCode = Object.create(null);
  var orderIndex = Object.create(null);
  LESSONS.forEach(function (l, i) {
    byCode[l.code] = l;
    orderIndex[l.code] = i;
  });
  var PREVIEW = LESSONS.filter(function (l) { return l.section === 'preview'; });
  var MAIN = LESSONS.filter(function (l) { return l.section === 'main'; });
  var SPECIAL = LESSONS.filter(function (l) { return l.section === 'special'; });

  var state = {
    tab: 'home',
    query: '',
    openUnits: { 0: true },
    playerCode: null,
    step: 'video',
    lockCode: null,
    lastFocus: null
  };

  /* ------------------------------------------------------------ 유틸 */
  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }

  /* ------------------------------------------------------------ 저장 */
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function lsRemove(k) { try { window.localStorage.removeItem(k); } catch (e) {} }

  function isDone(code) { return lsGet('done_' + code) === '1'; }
  function isBookmarked(code) { return lsGet('bm_' + code) === '1'; }
  function getNote(code) { return lsGet('note_' + code) || ''; }
  function hasNote(code) { return getNote(code).trim() !== ''; }
  function isUnlockPreview() { return lsGet('unlock_preview') === '1'; }
  function canAccess(l) { return !!l.free || isUnlockPreview(); }

  function getLastCode() {
    var c = lsGet('last_lesson');
    return c && byCode[c] ? c : null;
  }

  function getRecent() {
    var raw = lsGet('recent') || '';
    var out = [];
    raw.split(',').forEach(function (c) {
      c = c.replace(/^\s+|\s+$/g, '');
      if (c && byCode[c] && out.indexOf(c) === -1) out.push(c);
    });
    return out.slice(0, RECENT_MAX);
  }

  function pushRecent(code) {
    var list = getRecent().filter(function (c) { return c !== code; });
    list.unshift(code);
    lsSet('recent', list.slice(0, RECENT_MAX).join(','));
    lsSet('last_lesson', code);
  }

  /* ------------------------------------------------------------ 계산 */
  function countDone(list) {
    var n = 0;
    list.forEach(function (l) { if (isDone(l.code)) n++; });
    return n;
  }
  function pct(n, total) { return total ? Math.round((n / total) * 100) : 0; }
  function pctLabel(n, total) {
    if (!total || !n) return '0%';
    var raw = (n / total) * 100;
    if (raw < 1) return '<1%';
    return Math.round(raw) + '%';
  }
  function barPct(n, total) {
    if (!total || !n) return 0;
    return Math.max(pct(n, total), 2);
  }

  function computeStats() {
    var done = countDone(LESSONS);
    var pd = countDone(PREVIEW), md = countDone(MAIN), sd = countDone(SPECIAL);
    return {
      total: LESSONS.length,
      done: done,
      percent: pct(done, LESSONS.length),
      percentLabel: pctLabel(done, LESSONS.length),
      preview: { done: pd, total: PREVIEW.length, percent: pct(pd, PREVIEW.length), percentLabel: pctLabel(pd, PREVIEW.length) },
      main: { done: md, total: MAIN.length, percent: pct(md, MAIN.length), percentLabel: pctLabel(md, MAIN.length) },
      special: { done: sd, total: SPECIAL.length, percent: pct(sd, SPECIAL.length), percentLabel: pctLabel(sd, SPECIAL.length) },
      free: LESSONS.filter(function (l) { return !!l.free; }).length
    };
  }

  function fmtLong(sec) {
    var minutes = Math.round(Number(sec || 0) / 60);
    var h = Math.floor(minutes / 60);
    var m = minutes % 60;
    if (h && m) return h + '시간 ' + m + '분';
    if (h) return h + '시간';
    return m + '분';
  }

  function totalDurationLabel() {
    if (META.totalDurationLabel) return META.totalDurationLabel;
    var sec = 0;
    LESSONS.forEach(function (l) { sec += l.duration_sec || 0; });
    return fmtLong(sec);
  }

  function totalSizeMb() {
    if (typeof META.totalSizeMb === 'number') return META.totalSizeMb;
    var mb = 0;
    LESSONS.forEach(function (l) { mb += l.size_mb || 0; });
    return Math.round(mb * 10) / 10;
  }

  function fmtSize(mb) { return (Math.round(Number(mb) * 10) / 10).toFixed(1) + ' MB'; }
  function fmtGb(mb) { return (Number(mb) / 1024).toFixed(1) + ' GB'; }

  function unitLabel(l) {
    if (l.section === 'preview') return 'Unit 0 · 프리뷰';
    if (l.section === 'special') return '특강';
    return 'Unit ' + l.unit_no + ' · ' + l.unit_title;
  }

  function sectionInfo(l) {
    var list = l.section === 'preview' ? PREVIEW : (l.section === 'special' ? SPECIAL : MAIN);
    var label = l.section === 'preview' ? '프리뷰' : (l.section === 'special' ? '특강' : '본편');
    var i = list.indexOf(l);
    return { list: list, index: i, label: label, text: label + ' ' + (i + 1) + ' / ' + list.length };
  }

  /* ------------------------------------------------------------ 검색 */
  function searchLessons(raw) {
    var q = String(raw || '').replace(/^\s+|\s+$/g, '').toLowerCase();
    if (!q) return [];
    var qs = q.replace(/\s+/g, '');
    var numMatch = q.match(/^(\d{1,3})\s*강?$/);
    var qCode = numMatch ? ('000' + numMatch[1]).slice(-3) : null;
    var scored = [];
    LESSONS.forEach(function (l, i) {
      var code = l.code.toLowerCase();
      var title = l.title.toLowerCase();
      var titleNorm = title.replace(/\s+/g, '');
      var unitNorm = (unitLabel(l) + ' unit ' + (l.unit_no == null ? '' : l.unit_no)).toLowerCase();
      var score = -1;
      if (code === q || (qCode && code === qCode)) score = 0;
      else if (!numMatch && code.indexOf(q) === 0) score = 1;
      else if (qCode && code.indexOf(qCode) === 0) score = 1;
      else if (titleNorm.indexOf(qs) !== -1) score = 2;
      else if (unitNorm.indexOf(q) !== -1) score = 3;
      else if (!qCode && code.indexOf(q) !== -1) score = 4;
      if (score >= 0) scored.push({ l: l, s: score, i: i });
    });
    scored.sort(function (a, b) { return a.s - b.s || a.i - b.i; });
    return scored.map(function (x) { return x.l; });
  }

  /* ------------------------------------------------------------ HTML 조각 */
  function lessonRowHTML(l, opts) {
    opts = opts || {};
    if (!l) return '';
    var locked = !canAccess(l);
    var done = isDone(l.code);
    var bm = isBookmarked(l.code);
    var meta = '';
    if (opts.showUnit) {
      meta += '<span>' + esc(unitLabel(l)) + '</span><span class="meta-sep" aria-hidden="true">·</span>';
    }
    meta += '<span>' + esc(l.duration_label) + '</span>';
    if (l.free) meta += '<span class="chip chip-free">무료</span>';
    else if (locked) meta += '<span class="chip chip-lock">잠금</span>';
    if (bm && !opts.hideBm) {
      meta += '<span class="row-mark">' + icon('bookmark', 'sm is-bm') + '<span class="sr-only">북마크됨</span></span>';
    }
    var end = '';
    if (done) end += icon('check', 'sm is-done') + '<span class="sr-only">수강 완료</span>';
    if (locked) end += icon('lock', 'sm is-lock') + '<span class="sr-only">잠김</span>';
    else end += icon('chev-right', 'sm is-chev');
    return '<button type="button" class="lesson-row" data-action="open" data-code="' + esc(l.code) + '">' +
      '<span class="code-chip">' + esc(l.code) + '</span>' +
      '<span class="row-body">' +
        '<span class="row-title">' + esc(l.title) + '</span>' +
        '<span class="row-meta">' + meta + '</span>' +
      '</span>' +
      '<span class="row-end">' + end + '</span>' +
    '</button>';
  }

  function bookmarkRowHTML(l) {
    return '<div class="lesson-row-wrap">' +
      lessonRowHTML(l, { hideBm: true }) +
      '<button type="button" class="icon-btn bm-remove" data-action="unbookmark" data-code="' + esc(l.code) + '" aria-label="' + esc(l.code + ' ' + l.title) + ' 북마크 해제">' +
        icon('bookmark', 'sm is-bm') +
      '</button>' +
    '</div>';
  }

  /* ------------------------------------------------------------ 홈 */
  function renderHome() {
    if (!LESSONS.length) {
      $('heroBlock').innerHTML = '<div class="card empty-card"><p class="empty-title">강의 데이터를 불러오지 못했어요</p><p>data.js 파일이 이 폴더에 있는지 확인해 주세요.</p></div>';
      return;
    }
    var subText = '프리뷰 ' + PREVIEW.length + '편 · 본편 ' + MAIN.length + '강 · 뉘앙스 특강 ' + SPECIAL.length + '편';

    var s = computeStats();
    var freeFirst = LESSONS.filter(function (l) { return !!l.free; })[0];
    var freeCode = freeFirst ? freeFirst.code : 'P01';
    var series = META.series ? String(META.series).replace(/\s*\(.*$/, '') : '신나는 영문법 탐험';
    $('heroBlock').innerHTML =
      '<div class="hero-banner">' +
        '<div class="hero-copy">' +
          '<p class="hero-badge">' + icon('spark', 'sm fill') + '<span>' + esc(series) + '</span></p>' +
          '<h1 class="hero-title">중학 영문법 238</h1>' +
          '<p class="hero-sub" id="homeSub">' + esc(subText) + '</p>' +
          '<div class="hero-progress">' +
            '<div class="hero-progress-top"><span>전체 진도</span><strong>' + pctLabel(s.done, s.total) + ' · ' + s.done + ' / ' + s.total + '강</strong></div>' +
            '<div class="bar hero-bar" role="progressbar" aria-label="전체 진도" aria-valuemin="0" aria-valuemax="' + s.total + '" aria-valuenow="' + s.done + '"><span style="width:' + barPct(s.done, s.total) + '%"></span></div>' +
            '<p class="hero-meta">총 재생 ' + esc(totalDurationLabel()) + ' · 전체 ' + fmtGb(totalSizeMb()) + '</p>' +
          '</div>' +
          '<button type="button" class="hero-cta" data-action="open" data-code="' + esc(freeCode) + '">' +
            icon('play', 'sm fill') + '<span>무료 체험 ' + s.free + '강 바로 보기</span>' +
          '</button>' +
        '</div>' +
        '<figure class="hero-art"><img src="assets/hero-grammar.png" alt="" width="1120" height="630" decoding="async"></figure>' +
      '</div>';

    var lastCode = getLastCode();
    if (lastCode) {
      var l = byCode[lastCode];
      $('continueCard').innerHTML =
        '<button type="button" class="card continue-card" data-action="open" data-code="' + esc(l.code) + '">' +
          '<span class="code-chip">' + esc(l.code) + '</span>' +
          '<span class="continue-main">' +
            '<span class="continue-title">' + esc(l.title) + '</span>' +
            '<span class="continue-meta">' + esc(unitLabel(l)) + ' · ' + esc(l.duration_label) + (isDone(l.code) ? ' · 수강 완료' : '') + '</span>' +
          '</span>' +
          icon('chev-right', 'sm is-chev') +
        '</button>';
    } else {
      $('continueCard').innerHTML = '<div class="card empty-card"><p>아직 열어 본 강의가 없어요. 아래 무료 체험부터 가볍게 시작해 보세요.</p></div>';
    }

    $('freeQuick').innerHTML = FREE_QUICK.map(function (code, i) {
      var f = byCode[code];
      if (!f) return '';
      return '<button type="button" class="quick-tile ' + (i === 0 ? 'qt-indigo' : 'qt-mint') + '" data-action="open" data-code="' + esc(f.code) + '">' +
        '<span class="quick-top"><span class="code-chip">' + esc(f.code) + '</span><span class="quick-play" aria-hidden="true">' + icon('play', 'sm fill') + '</span></span>' +
        '<span class="quick-title">' + esc(f.title) + '</span>' +
        '<span class="quick-meta">' + esc(f.duration_label) + ' · 무료</span>' +
      '</button>';
    }).join('');

    $('homeSpecials').innerHTML = HOME_SPECIALS.map(function (code) {
      return lessonRowHTML(byCode[code], {});
    }).join('');
  }

  function renderSearch() {
    var q = state.query.replace(/^\s+|\s+$/g, '');
    var hasQ = q.length > 0;
    $('homeBody').hidden = hasQ;
    $('searchResults').hidden = !hasQ;
    $('searchClear').hidden = state.query.length === 0;
    if (!hasQ) {
      $('searchList').innerHTML = '';
      return;
    }
    var hits = searchLessons(q);
    $('searchCount').textContent = hits.length ? '검색 결과 ' + hits.length + '개' : '';
    $('searchCount').hidden = !hits.length;
    $('searchList').hidden = !hits.length;
    $('searchList').innerHTML = hits.map(function (l) { return lessonRowHTML(l, { showUnit: true }); }).join('');
    $('searchEmpty').hidden = hits.length > 0;
    if (!hits.length) $('searchEmptyTitle').textContent = '‘' + q + '’에 맞는 강의가 없어요';
  }

  /* ------------------------------------------------------------ 커리큘럼 */
  function renderUnlockNotice(el, unlocked) {
    if (!unlocked) {
      el.hidden = true;
      el.innerHTML = '';
      return;
    }
    el.hidden = false;
    el.innerHTML = icon('unlock') +
      '<p>체험 잠금 해제 미리보기가 켜져 있어요. 모든 강의를 열어 볼 수 있어요.</p>' +
      '<button type="button" class="btn-s" data-action="relock">다시 잠그기</button>';
  }

  function unitGroup(unitNo) {
    if (!unitNo) return 'g0';
    return 'g' + (Math.floor((unitNo - 1) / 5) % 4);
  }

  function unitCardHTML(u) {
    var items = u.section === 'preview'
      ? PREVIEW
      : MAIN.filter(function (l) { return l.unit_no === u.unit_no; });
    var done = countDone(items);
    var p = barPct(done, items.length);
    var open = !!state.openUnits[u.unit_no];
    var rows = items.map(function (l) { return lessonRowHTML(l, {}); }).join('');
    var grp = unitGroup(u.unit_no);
    var isPreview = u.section === 'preview' || u.unit_no === 0;
    var no = (u.unit_no < 10 ? '0' : '') + u.unit_no;
    var side = '<span class="unit-side"><span class="unit-count' + (items.length && done === items.length ? ' is-done' : '') + '">' + done + ' / ' + items.length + '</span>' + icon('chev-down', 'sm chev') + '</span>';
    var head = isPreview
      ? '<button type="button" class="unit-head unit-head-preview" data-action="unit" data-unit="' + u.unit_no + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="unit-body-' + u.unit_no + '">' +
          '<span class="unit-top">' +
            '<span class="unit-preview-art"><img src="assets/card-preview.png" alt="" width="560" height="560" decoding="async"></span>' +
            '<span class="unit-label"><span class="unit-no">Unit 0 · 무료</span><span class="unit-title">프리뷰</span><span class="unit-desc">8품사와 문장성분 먼저 맛보기</span></span>' +
            side +
          '</span>' +
          '<span class="bar unit-bar" aria-hidden="true"><span style="width:' + p + '%"></span></span>' +
        '</button>'
      : '<button type="button" class="unit-head" data-action="unit" data-unit="' + u.unit_no + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="unit-body-' + u.unit_no + '">' +
          '<span class="unit-top">' +
            '<span class="unit-badge" aria-hidden="true">' + no + '</span>' +
            '<span class="unit-label"><span class="unit-title">' + esc(u.unit_title) + '</span><span class="unit-no">Unit ' + u.unit_no + ' · ' + items.length + '강</span></span>' +
            side +
          '</span>' +
          '<span class="bar unit-bar" aria-hidden="true"><span style="width:' + p + '%"></span></span>' +
        '</button>';
    return '<div class="unit-card ' + grp + (isPreview ? ' unit-preview' : '') + '">' +
      head +
      '<div class="unit-body" id="unit-body-' + u.unit_no + '"' + (open ? '' : ' hidden') + '>' + rows + '</div>' +
    '</div>';
  }

  function renderCurriculum() {
    var mainUnits = UNITS.filter(function (u) { return u.section === 'main'; });
    var lastNo = mainUnits.length ? mainUnits[mainUnits.length - 1].unit_no : 0;
    $('curriculumSub').textContent = 'Unit 0 프리뷰 ' + PREVIEW.length + '편 + Unit 1~' + lastNo + ' 본편 ' + MAIN.length + '강';
    renderUnlockNotice($('unlockNoticeCurriculum'), isUnlockPreview());
    $('unitsWrap').innerHTML = UNITS.map(unitCardHTML).join('');
  }

  function toggleUnit(unitNo) {
    if (state.openUnits[unitNo]) delete state.openUnits[unitNo];
    else state.openUnits[unitNo] = true;
    renderCurriculum();
    var btn = document.querySelector('.unit-head[data-unit="' + unitNo + '"]');
    if (btn) focusEl(btn);
  }

  /* ------------------------------------------------------------ 특강 */
  function renderSpecial() {
    var done = countDone(SPECIAL);
    var sec = 0;
    SPECIAL.forEach(function (l) { sec += l.duration_sec || 0; });
    $('specialSub').textContent = 'S01~S15 · ' + SPECIAL.length + '편 · 완료 ' + done + ' / ' + SPECIAL.length + ' · 총 ' + fmtLong(sec);
    renderUnlockNotice($('unlockNoticeSpecial'), isUnlockPreview());
    $('specialList').innerHTML = SPECIAL.map(function (l) { return lessonRowHTML(l, {}); }).join('');
  }

  /* ------------------------------------------------------------ 내 진도 */
  function renderProgress() {
    var s = computeStats();
    var parts = [
      { name: '프리뷰', d: s.preview },
      { name: '본편', d: s.main },
      { name: '특강', d: s.special }
    ];
    var splitHtml = parts.map(function (part) {
      return '<div class="split-row">' +
        '<span class="split-name">' + part.name + '</span>' +
        '<span class="bar split-bar" role="progressbar" aria-label="' + part.name + ' 진도" aria-valuemin="0" aria-valuemax="' + part.d.total + '" aria-valuenow="' + part.d.done + '"><span style="width:' + barPct(part.d.done, part.d.total) + '%"></span></span>' +
        '<span class="split-count">' + part.d.done + ' / ' + part.d.total + ' · ' + pctLabel(part.d.done, part.d.total) + '</span>' +
      '</div>';
    }).join('');

    $('summaryBlock').innerHTML =
      '<div class="card hero-card">' +
        '<div class="hero-top"><p class="hero-label">전체 진도</p><p class="hero-pct">' + pctLabel(s.done, s.total) + '</p></div>' +
        '<p class="hero-num"><span class="big">' + s.done + '</span><span class="den"> / ' + s.total + '강</span></p>' +
        '<div class="bar" role="progressbar" aria-label="전체 진도" aria-valuemin="0" aria-valuemax="' + s.total + '" aria-valuenow="' + s.done + '"><span style="width:' + barPct(s.done, s.total) + '%"></span></div>' +
        '<div class="split-list">' + splitHtml + '</div>' +
      '</div>';

    var bmLessons = LESSONS.filter(function (l) { return isBookmarked(l.code); });
    $('bmCount').textContent = bmLessons.length ? bmLessons.length + '편' : '';
    $('bmList').innerHTML = bmLessons.length
      ? '<div class="card list-card">' + bmLessons.map(bookmarkRowHTML).join('') + '</div>'
      : '<div class="card empty-card"><p>아직 북마크한 강의가 없어요. 강의 화면에서 북마크를 누르면 여기에 모여요.</p></div>';

    var recent = getRecent();
    $('recentCount').textContent = recent.length ? recent.length + '편' : '';
    $('recentList').innerHTML = recent.length
      ? '<div class="card list-card">' + recent.map(function (c) { return lessonRowHTML(byCode[c], {}); }).join('') + '</div>'
      : '<div class="card empty-card"><p>아직 시청 기록이 없어요. 강의를 열면 최근 본 순서대로 여기에 남아요.</p></div>';

    syncUnlockUI();
  }

  function syncUnlockUI() {
    var on = isUnlockPreview() ? 'true' : 'false';
    if ($('unlockSwitch')) $('unlockSwitch').setAttribute('aria-checked', on);
    if ($('lockSwitch')) $('lockSwitch').setAttribute('aria-checked', on);
  }

  function renderAll() {
    if (!LESSONS.length) { renderHome(); return; }
    renderHome();
    renderSearch();
    renderCurriculum();
    renderSpecial();
    renderProgress();
    syncUnlockUI();
  }

  /* ------------------------------------------------------------ 토스트 · 포커스 */
  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.classList.toggle('toast-player', !$('playerOverlay').hidden);
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  function focusEl(el) {
    if (!el) return;
    try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) {} }
  }

  function restoreFocus() {
    var el = state.lastFocus;
    state.lastFocus = null;
    if (el && document.body.contains(el) && !el.disabled && el.offsetParent !== null) {
      focusEl(el);
      return;
    }
    focusEl($('tab-' + state.tab));
  }

  /* ------------------------------------------------------------ 오버레이 관리 */
  var OVERLAYS = ['playerOverlay', 'lockOverlay', 'resetOverlay'];

  function updateScrollLock() {
    var open = false;
    OVERLAYS.forEach(function (id) { if (!$(id).hidden) open = true; });
    document.documentElement.classList.toggle('no-scroll', open);
  }

  function showOverlay(id) {
    OVERLAYS.forEach(function (other) {
      if (other === id) return;
      var el = $(other);
      if (!el.hidden) {
        if (other === 'playerOverlay') stopVideo();
        el.hidden = true;
      }
    });
    $(id).hidden = false;
    updateScrollLock();
  }

  function activeOverlay() {
    for (var i = 0; i < OVERLAYS.length; i++) {
      if (!$(OVERLAYS[i]).hidden) return $(OVERLAYS[i]);
    }
    return null;
  }

  /* ------------------------------------------------------------ 플레이어 */
  function stopVideo() {
    var v = $('playerVideo');
    try { v.pause(); } catch (e) {}
    if (v.getAttribute('src')) {
      v.removeAttribute('src');
      try { v.load(); } catch (e2) {}
    }
    v.hidden = true;
  }

  function fillPlayer(l) {
    var pos = sectionInfo(l);
    $('playerTop').textContent = l.code + ' · ' + unitLabel(l);
    $('playerUnit').textContent = unitLabel(l);
    $('playerTitle').textContent = l.title;

    var tags = '';
    if (l.section === 'preview') tags += '<span class="chip chip-neutral">프리뷰</span>';
    if (l.section === 'special') tags += '<span class="chip chip-neutral">뉘앙스 비교 특강</span>';
    if (l.free) tags += '<span class="chip chip-free">무료 체험</span>';
    if (!l.free && isUnlockPreview()) tags += '<span class="chip chip-amber">잠금 해제 미리보기</span>';
    $('playerTags').innerHTML = tags;
    $('playerTags').hidden = !tags;

    $('metaDur').textContent = l.duration_label;
    $('metaSize').textContent = fmtSize(l.size_mb);
    $('metaFile').textContent = l.file;
    $('metaUnit').textContent = unitLabel(l) + ' · ' + pos.text;

    $('noteInput').value = getNote(l.code);
    $('noteStatus').textContent = hasNote(l.code) ? '저장됨' : '';

    $('prevBtn').disabled = orderIndex[l.code] <= 0;
    $('nextBtn').disabled = orderIndex[l.code] >= LESSONS.length - 1;
    $('navPos').textContent = pos.text;

    if (R2_BASE) {
      $('videoPlaceholder').hidden = true;
      var v = $('playerVideo');
      v.hidden = false;
      v.src = R2_BASE + '/' + encodeURIComponent(l.file);
      try { v.load(); } catch (e) {}
    } else {
      stopVideo();
      $('videoPlaceholder').hidden = false;
    }
    syncPlayerButtons();
  }

  function syncPlayerButtons() {
    var code = state.playerCode;
    if (!code) return;
    var done = isDone(code);
    var bm = isBookmarked(code);

    var db = $('doneBtn');
    db.classList.toggle('is-done', done);
    db.setAttribute('aria-pressed', done ? 'true' : 'false');
    $('doneBtnText').textContent = done ? '수강 완료됨' : '수강 완료로 표시';

    var bb = $('bmBtn');
    bb.classList.toggle('is-on', bm);
    bb.setAttribute('aria-pressed', bm ? 'true' : 'false');
    $('bmBtnText').textContent = bm ? '북마크됨' : '북마크';

    var tb = $('playerBmTop');
    tb.classList.toggle('is-on', bm);
    tb.setAttribute('aria-pressed', bm ? 'true' : 'false');
    tb.setAttribute('aria-label', bm ? '북마크 해제' : '북마크');
  }

  function openPlayer(code) {
    var l = byCode[code];
    if (!l) return;
    if (!canAccess(l)) { openLock(code); return; }

    flushNote();
    var otherOpen = !$('lockOverlay').hidden || !$('resetOverlay').hidden;
    if ($('playerOverlay').hidden && !otherOpen) state.lastFocus = document.activeElement;

    state.playerCode = code;
    state.lockCode = null;
    state.step = 'video';
    noteState = null; orderState = null; quizState = null;
    pushRecent(code);
    showOverlay('playerOverlay');
    fillPlayer(l);
    renderStepBar();
    renderStepPanels();
    renderAll();
    focusEl($('playerClose'));
  }

  function closePlayer() {
    flushNote();
    stopVideo();
    $('playerOverlay').hidden = true;
    state.playerCode = null;
    state.step = 'video';
    noteState = null; orderState = null; quizState = null;
    updateScrollLock();
    restoreFocus();
  }

  function goRelative(dir) {
    var code = state.playerCode;
    if (!code) return;
    var idx = orderIndex[code] + dir;
    if (idx < 0 || idx >= LESSONS.length) return;
    var next = LESSONS[idx];
    if (!canAccess(next)) {
      closePlayer();
      openLock(next.code);
      return;
    }
    openPlayer(next.code);
  }

  /* ------------------------------------------------------------ 잠금 시트 */
  function openLock(code) {
    var l = byCode[code];
    if (!l) return;
    state.lockCode = code;
    state.lastFocus = document.activeElement;
    $('lockCode').textContent = l.code;
    $('lockLessonTitle').textContent = l.title;
    $('lockSwitch').setAttribute('aria-checked', isUnlockPreview() ? 'true' : 'false');
    showOverlay('lockOverlay');
    focusEl($('lockOverlay').querySelector('.icon-btn'));
  }

  function closeSheetOverlay(id) {
    var el = $(id);
    if (!el || el.hidden) return;
    el.hidden = true;
    if (id === 'lockOverlay') state.lockCode = null;
    updateScrollLock();
    restoreFocus();
  }

  function closeTopSheet() {
    if (!$('lockOverlay').hidden) { closeSheetOverlay('lockOverlay'); return; }
    if (!$('resetOverlay').hidden) { closeSheetOverlay('resetOverlay'); }
  }

  function attemptOpen(code) {
    var l = byCode[code];
    if (!l) return;
    if (!canAccess(l)) { openLock(code); return; }
    openPlayer(code);
  }

  function setUnlock(on, opts) {
    opts = opts || {};
    if (on) lsSet('unlock_preview', '1');
    else lsRemove('unlock_preview');
    renderAll();
    if (!opts.silent) toast(on ? '체험 잠금 해제 미리보기를 켰어요' : '체험 잠금 해제 미리보기를 껐어요');
  }

  /* ------------------------------------------------------------ 메모 */
  var noteTimer = null;
  var notePending = null;

  function onNoteInput() {
    var code = state.playerCode;
    if (!code) return;
    notePending = { code: code, value: $('noteInput').value };
    $('noteStatus').textContent = '';
    clearTimeout(noteTimer);
    noteTimer = setTimeout(flushNote, 400);
  }

  function flushNote() {
    if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; }
    if (!notePending) return;
    var p = notePending;
    notePending = null;
    var v = String(p.value == null ? '' : p.value).slice(0, NOTE_MAX);
    if (v.replace(/^\s+|\s+$/g, '')) lsSet('note_' + p.code, v);
    else lsRemove('note_' + p.code);
    if (state.playerCode === p.code) {
      $('noteStatus').textContent = v.replace(/^\s+|\s+$/g, '') ? '저장됨' : '';
    }
  }

  /* ============================================================ 4단계 학습 (영상 · 노트 빈칸 · 어순 10 · 퀴즈 10) */
  var noteState = null;
  var orderState = null;
  var quizState = null;

  function studyFor(code) {
    var s = STUDY[code];
    if (!s || !Array.isArray(s.notes) || !Array.isArray(s.order) || !Array.isArray(s.quiz)) return null;
    if (!s.notes.length || !s.order.length || !s.quiz.length) return null;
    return s;
  }

  function studyPilotCodes() {
    return Object.keys(STUDY).filter(function (c) { return !!byCode[c] && !!studyFor(c); });
  }

  function readRec(key) {
    var raw = lsGet(key);
    if (!raw) return null;
    try { var o = JSON.parse(raw); return (o && typeof o === 'object') ? o : null; } catch (e) { return null; }
  }
  function writeRec(key, o) { lsSet(key, JSON.stringify(o)); }
  function getNoteRec(code) { return readRec('study_note_' + code); }
  function getOrderRec(code) { return readRec('study_order_' + code); }
  function getQuizRec(code) { return readRec('study_quiz_' + code); }

  function isStageDone(code, step) {
    if (step === 'video') return isDone(code);
    if (!studyFor(code)) return false;
    var r = step === 'note' ? getNoteRec(code) : (step === 'order' ? getOrderRec(code) : getQuizRec(code));
    return !!(r && r.done);
  }

  /* 노트·어순·퀴즈 세 단계를 모두 마치면 수강 완료 배지를 자동으로 켠다 */
  function checkAllStagesDone(code) {
    if (!studyFor(code) || isDone(code)) return false;
    if (isStageDone(code, 'note') && isStageDone(code, 'order') && isStageDone(code, 'quiz')) {
      lsSet('done_' + code, '1');
      syncPlayerButtons();
      renderAll();
      toast('4단계 학습 완료! 수강 완료 배지가 켜졌어요');
      return true;
    }
    return false;
  }

  function scrollPlayerTop() {
    var ov = $('playerOverlay');
    if (!ov) return;
    try { ov.scrollTo(0, 0); } catch (e) { ov.scrollTop = 0; }
  }

  function syncVideoMedia() {
    var code = state.playerCode;
    if (!code) return;
    var l = byCode[code];
    var v = $('playerVideo');
    if (R2_BASE) {
      $('videoPlaceholder').hidden = true;
      v.hidden = false;
      var src = R2_BASE + '/' + encodeURIComponent(l.file);
      if (v.getAttribute('src') !== src) {
        v.src = src;
        try { v.load(); } catch (e) {}
      }
    } else {
      stopVideo();
      $('videoPlaceholder').hidden = false;
    }
  }

  function renderStepBar() {
    var code = state.playerCode;
    STEPS.forEach(function (step, i) {
      var btn = $('stepTab-' + step);
      if (!btn) return;
      var active = step === state.step;
      var done = code ? isStageDone(code, step) : false;
      btn.classList.toggle('is-active', active);
      btn.classList.toggle('is-done', done);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.tabIndex = active ? 0 : -1;
      var mark = btn.querySelector('.step-mark');
      if (mark) mark.innerHTML = done ? icon('check', 'sm') : String(i + 1);
    });
  }

  function renderStepPanels() {
    var code = state.playerCode;
    if (!code) return;
    var l = byCode[code];
    STEPS.forEach(function (step) {
      var p = $('stepPanel-' + step);
      if (p) p.hidden = step !== state.step;
    });
    if (state.step === 'note') renderNotePanel(l);
    else if (state.step === 'order') renderOrderPanel(l);
    else if (state.step === 'quiz') renderQuizPanel(l);
  }

  function setStep(step, opts) {
    if (STEPS.indexOf(step) === -1 || !state.playerCode) return;
    opts = opts || {};
    if (state.step === step && !opts.force) return;
    var prev = state.step;
    state.step = step;
    if (step === 'video') syncVideoMedia();
    else if (prev === 'video') stopVideo();
    renderStepBar();
    renderStepPanels();
    if (!opts.keepScroll) scrollPlayerTop();
  }

  function studyHeadHTML(l, kicker, badgeText) {
    var badge = badgeText ? '<span class="study-badge">' + icon('check', 'sm') + esc(badgeText) + '</span>' : '';
    return '<div class="study-head">' +
      '<span class="code-chip">' + esc(l.code) + '</span>' +
      '<div class="study-head-main"><p class="study-head-kicker">' + esc(kicker) + '</p><h3 class="study-head-title">' + esc(l.title) + '</h3></div>' +
      badge +
    '</div>';
  }

  function bannerInner(kind, msg) {
    return icon(kind === 'wrong' ? 'x' : (kind === 'info' ? 'spark' : 'check'), 'sm') + '<span>' + esc(msg) + '</span>';
  }

  function resultMsg(score, total) {
    if (score === total) return '완벽해요! ' + total + '문제를 모두 맞혔어요.';
    if (score >= total * 0.8) return '아주 잘했어요! 거의 다 맞혔어요.';
    if (score >= total * 0.5) return '좋아요! 틀린 문제는 다시 한번 익혀 봐요.';
    return '괜찮아요! 다시 풀면서 감각을 익혀 봐요.';
  }

  function bestLine(best, total, isNew) {
    return '최고 점수 ' + best + ' / ' + total + (isNew ? ' · 새 기록!' : '');
  }

  function prepPanelHTML(l, stepName) {
    var pilots = studyPilotCodes();
    var html = studyHeadHTML(l, stepName + ' · 준비 중', '');
    html += '<div class="card prep-card">' +
      '<svg class="icon lg prep-icon" aria-hidden="true"><use href="#i-spark"></use></svg>' +
      '<p class="prep-title">이 강의의 노트·어순·퀴즈는 준비 중이에요</p>' +
      '<p class="prep-text">지금은 아래 체험 강의에서 노트 빈칸·어순 10·퀴즈 10을 먼저 써 볼 수 있어요. 영상은 이 강의도 바로 볼 수 있어요.</p>' +
      '<div class="prep-chips">';
    pilots.forEach(function (code) {
      var p = byCode[code];
      if (!p) return;
      var locked = !canAccess(p);
      html += '<button type="button" class="prep-chip" data-action="open" data-code="' + esc(code) + '">' +
        '<span class="code-chip">' + esc(code) + '</span>' +
        '<span class="prep-chip-title">' + esc(p.title) + '</span>' +
        (locked ? '<span class="chip chip-lock">잠금</span>' : '<span class="chip chip-free">무료</span>') +
      '</button>';
    });
    html += '</div></div>';
    html += '<div class="study-foot"><button type="button" class="btn btn-fill study-next-btn" data-action="step" data-step="video">영상 보러 가기</button></div>';
    return html;
  }

  /* ------------------------------------------------------------ 노트 빈칸 채우기 */
  function normalizeAns(s) {
    return String(s == null ? '' : s).replace(/\u00a0/g, ' ').trim().replace(/\s+/g, ' ').toLowerCase().replace(/^[\s"'\u201c\u201d\u2018\u2019]+|[\s"'\u201c\u201d\u2018\u2019.!?]+$/g, '');
  }
  function ansMatch(value, item) {
    var v = normalizeAns(value).replace(/\s+/g, '');
    if (!v) return false;
    var list = [item.answer].concat(item.accept || []);
    for (var i = 0; i < list.length; i++) {
      if (v === normalizeAns(list[i]).replace(/\s+/g, '')) return true;
    }
    return false;
  }
  function blankWidth(ans) {
    var s = String(ans || '');
    var kr = /[^\x00-\x7F]/.test(s);
    var w = kr ? Math.max(3.3, s.length * 1.06 + 1.9) : Math.max(3.6, s.length * 0.74 + 2.4);
    return (Math.round(w * 100) / 100) + 'em';
  }
  function buildNoteState(code) {
    var s = studyFor(code);
    var items = [];
    s.notes.forEach(function (line) {
      (line.blanks || []).forEach(function (b) {
        items.push({ num: items.length + 1, answer: String(b.blank), accept: b.accept || [], hint: b.hint || '', value: '', status: '', readOnly: false });
      });
    });
    return { code: code, items: items, hintOn: false, msg: '', msgKind: '' };
  }
  function noteInputCls(status) {
    return status === 'correct' ? ' is-correct' : status === 'wrong' ? ' is-wrong' : status === 'shown' ? ' is-shown' : '';
  }
  function noteBlankHTML(item, st) {
    var cls = noteInputCls(item.status);
    var hint = item.hint
      ? '<span class="blank-hint" data-ni="' + (item.num - 1) + '"' + ((st.hintOn && item.status !== 'correct' && item.status !== 'shown') ? '' : ' hidden') + '>' + esc(item.hint) + '</span>'
      : '';
    return '<span class="blank-wrap">' +
      '<input class="blank-input' + cls + '" type="text" data-ni="' + (item.num - 1) + '" value="' + esc(item.value) + '" style="width:' + blankWidth(item.answer) + '" aria-label="빈칸 ' + item.num + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"' + (item.readOnly ? ' readonly' : '') + '>' +
      hint +
    '</span>';
  }
  function noteStats(st) {
    var total = st.items.length, correct = 0, wrong = 0, shown = 0;
    st.items.forEach(function (it) {
      if (it.status === 'correct') correct++;
      else if (it.status === 'wrong') wrong++;
      else if (it.status === 'shown') shown++;
    });
    return { total: total, correct: correct, wrong: wrong, shown: shown };
  }
  function noteMetaText(st) {
    var s = noteStats(st);
    var t = '빈칸 ' + s.total + '개 · 맞힌 ' + s.correct + '개';
    if (s.wrong) t += ' · 다시 볼 빈칸 ' + s.wrong + '개';
    if (s.shown) t += ' · 정답 확인 ' + s.shown + '개';
    return t;
  }

  function renderNotePanel(l) {
    var host = $('stepPanel-note');
    var code = l.code;
    var s = studyFor(code);
    if (!s) { host.innerHTML = prepPanelHTML(l, '노트 빈칸'); return; }
    if (!noteState || noteState.code !== code) noteState = buildNoteState(code);
    var st = noteState;
    var rec = getNoteRec(code);
    var html = studyHeadHTML(l, '노트 빈칸 채우기 · 빈칸을 눌러 직접 써 보세요', rec && rec.done ? '완료' : '');

    html += '<div class="card note-card"><div class="note-lines">';
    var gi = 0;
    s.notes.forEach(function (line, li) {
      var parts = String(line.text).split(/\{(\d+)\}/);
      html += '<p class="note-line"><span class="note-no" aria-hidden="true">' + (li + 1) + '</span><span class="note-text">';
      for (var k = 0; k < parts.length; k++) {
        if (k % 2 === 0) html += esc(parts[k]);
        else {
          var item = st.items[gi + Number(parts[k])];
          if (item) html += noteBlankHTML(item, st);
        }
      }
      html += '</span></p>';
      gi += (line.blanks || []).length;
    });
    html += '</div></div>';

    html += '<div class="study-banner' + (st.msgKind ? ' is-' + st.msgKind : '') + '" id="noteBanner" role="status" aria-live="polite"' + (st.msg ? '' : ' hidden') + '>' + (st.msg ? bannerInner(st.msgKind, st.msg) : '') + '</div>';

    html += '<div class="card study-toolbar">' +
      '<div class="tool-grid">' +
        '<button type="button" class="tool-btn" id="noteHintBtn" data-action="note-hint" aria-pressed="' + (st.hintOn ? 'true' : 'false') + '">힌트</button>' +
        '<button type="button" class="tool-btn" data-action="note-reveal">정답 보기</button>' +
        '<button type="button" class="tool-btn tool-primary" data-action="note-check">채점하기</button>' +
        '<button type="button" class="tool-btn" data-action="note-reset">다시 풀기</button>' +
      '</div>' +
      '<p class="tool-meta" id="noteMeta">' + esc(noteMetaText(st)) + '</p>' +
    '</div>';

    html += '<div class="study-foot"><button type="button" class="btn btn-primary study-next-btn" data-action="step" data-step="order">다음: 어순 10' + icon('chev-right', 'sm') + '</button></div>';
    host.innerHTML = html;
  }

  function syncNoteDom() {
    var host = $('stepPanel-note');
    if (!host || !noteState) return;
    var st = noteState;
    var inputs = host.querySelectorAll('.blank-input');
    for (var k = 0; k < inputs.length; k++) {
      var el = inputs[k];
      var it = st.items[Number(el.getAttribute('data-ni'))];
      if (!it) continue;
      if (el.value !== it.value) el.value = it.value;
      el.className = 'blank-input' + noteInputCls(it.status);
      el.readOnly = !!it.readOnly;
    }
    var hints = host.querySelectorAll('.blank-hint');
    for (var j = 0; j < hints.length; j++) {
      var he = hints[j];
      var hi = st.items[Number(he.getAttribute('data-ni'))];
      if (!hi) continue;
      he.hidden = !(st.hintOn && hi.status !== 'correct' && hi.status !== 'shown');
    }
    var hb = $('noteHintBtn');
    if (hb) hb.setAttribute('aria-pressed', st.hintOn ? 'true' : 'false');
    var meta = $('noteMeta');
    if (meta) meta.textContent = noteMetaText(st);
  }

  function syncNoteBanner() {
    var host = $('stepPanel-note');
    var el = $('noteBanner');
    if (!host || !el || !noteState) return;
    var st = noteState;
    el.hidden = !st.msg;
    el.className = 'study-banner' + (st.msgKind ? ' is-' + st.msgKind : '');
    el.innerHTML = st.msg ? bannerInner(st.msgKind, st.msg) : '';
  }

  function noteSetMsg(kind, msg) {
    if (!noteState) return;
    noteState.msgKind = kind;
    noteState.msg = msg;
    syncNoteBanner();
  }

  function noteToggleHint() {
    if (!noteState) return;
    noteState.hintOn = !noteState.hintOn;
    syncNoteDom();
  }

  function onBlankInput(el) {
    if (!noteState) return;
    var it = noteState.items[Number(el.getAttribute('data-ni'))];
    if (!it || it.readOnly) return;
    it.value = el.value;
    if (it.status === 'wrong') {
      it.status = '';
      el.classList.remove('is-wrong');
      noteState.msg = '';
      noteState.msgKind = '';
      syncNoteBanner();
    }
    var meta = $('noteMeta');
    if (meta) meta.textContent = noteMetaText(noteState);
  }

  function noteCheck() {
    var st = noteState;
    if (!st) return;
    var code = st.code;
    var total = st.items.length;
    st.items.forEach(function (it) {
      if (it.status === 'correct' || it.status === 'shown') return;
      var v = String(it.value || '').trim();
      if (!v) it.status = 'wrong';
      else if (ansMatch(it.value, it)) { it.status = 'correct'; it.readOnly = true; }
      else it.status = 'wrong';
    });
    syncNoteDom();
    var s = noteStats(st);
    if (s.correct === total) {
      var rec = getNoteRec(code);
      if (!rec || !rec.done) writeRec('study_note_' + code, { done: true, correct: total, total: total, at: new Date().toISOString() });
      noteSetMsg('correct', '모든 빈칸을 맞혔어요! 노트 학습을 마쳤어요.');
      checkAllStagesDone(code);
      renderStepBar();
    } else if (s.wrong) {
      noteSetMsg('wrong', s.wrong + '개 빈칸이 아직 비었거나 달라요. 고쳐서 다시 채점해 보세요.');
    } else {
      noteSetMsg('info', '정답을 확인한 빈칸이 있어요. 다시 풀기를 누르고 직접 써 보면 완료로 기록돼요.');
    }
  }

  function noteReveal() {
    var st = noteState;
    if (!st) return;
    var any = false;
    st.items.forEach(function (it) {
      if (it.status === 'correct') return;
      it.value = it.answer;
      it.status = 'shown';
      it.readOnly = true;
      any = true;
    });
    if (!any) return;
    syncNoteDom();
    noteSetMsg('info', '정답을 빈칸에 채워 넣었어요. 직접 써 보려면 다시 풀기를 눌러 주세요.');
  }

  function noteReset() {
    var st = noteState;
    if (!st) return;
    st.items.forEach(function (it) { it.value = ''; it.status = ''; it.readOnly = false; });
    st.hintOn = false;
    st.msg = '';
    st.msgKind = '';
    syncNoteDom();
    syncNoteBanner();
  }

  /* ------------------------------------------------------------ 어순 10 (터치 배열) */
  function shuffleIds(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = a[j]; a[j] = a[r]; a[r] = t;
    }
    return a;
  }
  function isCorrectSeq(q, ids) {
    if (ids.length !== q.tokens.length) return false;
    for (var i = 0; i < ids.length; i++) {
      if (q.tokens[ids[i]].word !== q.tokens[i].word) return false;
    }
    return true;
  }
  function makeOrderQ(def) {
    var tokens = def.words.map(function (w, i) { return { id: i, word: String(w) }; });
    var n = tokens.length;
    var pool = shuffleIds(n);
    var tries = 0;
    while (isCorrectSeq({ tokens: tokens }, pool) && tries++ < 12) pool = shuffleIds(n);
    return { def: def, tokens: tokens, order0: pool.slice(), pool: pool.slice(), placed: [], status: 'idle', hint: false, canReveal: false };
  }
  function buildOrderState(code) {
    var s = studyFor(code);
    return { code: code, idx: 0, view: 'quiz', qs: s.order.map(makeOrderQ), score: 0, newBest: false };
  }
  function curOrderQ() {
    if (!orderState || orderState.view !== 'quiz') return null;
    return orderState.qs[orderState.idx] || null;
  }
  function orderFeedbackText(q) {
    if (q.status === 'wrong') return '순서가 조금 달라요. 단어를 눌러 다시 배치하거나 정답 보기를 눌러 보세요.';
    if (q.status === 'correct') return '정답이에요! 문장이 완성됐어요.';
    if (q.status === 'shown') return '정답을 확인했어요. 이 문장을 눈에 익혀 두세요.';
    return '';
  }

  function orderPanelHTML(l) {
    var o = orderState;
    var rec = getOrderRec(l.code);
    if (o.view === 'summary') return orderSummaryHTML(l, rec);
    var q = curOrderQ();
    var n = o.qs.length;
    var done = q.status === 'correct' || q.status === 'shown';
    var badge = rec && rec.done ? '최고 ' + rec.best + '/10' : '';
    var html = studyHeadHTML(l, '어순 10 · 단어를 탭해 순서대로 놓아 보세요', badge);

    html += '<div class="card order-card">';
    html += '<div class="order-top"><span class="order-count"><b>' + (o.idx + 1) + '</b> / ' + n + '</span><span class="order-score">맞힘 ' + o.score + '</span></div>';
    html += '<div class="bar order-bar" role="progressbar" aria-label="어순 진행" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + (o.idx + 1) + '"><span style="width:' + Math.round(((o.idx + 1) / n) * 100) + '%"></span></div>';
    html += '<p class="order-ko">' + esc(q.def.ko) + '</p>';
    if (q.hint) html += '<p class="order-hint">' + icon('spark', 'sm') + '<span>힌트: ' + esc(q.def.hint || '') + '</span></p>';
    html += '<div class="order-answer' + (q.status === 'correct' ? ' is-correct' : q.status === 'wrong' ? ' is-wrong' : q.status === 'shown' ? ' is-shown' : '') + '" aria-label="정답 영역">';
    if (!q.placed.length) {
      html += '<span class="order-placeholder">아래 단어를 탭해서 순서대로 놓아 보세요</span>';
    } else {
      q.placed.forEach(function (tid) {
        var w = esc(q.tokens[tid].word);
        if (done) {
          html += '<span class="word-chip is-placed' + (q.status === 'correct' ? ' is-correct' : ' is-shown') + '">' + w + '</span>';
        } else {
          html += '<button type="button" class="word-chip is-placed' + (q.status === 'wrong' ? ' is-wrong' : '') + '" data-action="order-placed" data-tid="' + tid + '">' + w + '</button>';
        }
      });
    }
    html += '</div>';

    if (!done && q.pool.length) {
      html += '<div class="order-pool" aria-label="단어 보관함">';
      q.pool.forEach(function (tid) {
        html += '<button type="button" class="word-chip" data-action="order-pool" data-tid="' + tid + '">' + esc(q.tokens[tid].word) + '</button>';
      });
      html += '</div>';
    }

    html += '<p class="order-feedback' + (q.status === 'wrong' ? ' is-wrong' : q.status === 'correct' ? ' is-correct' : q.status === 'shown' ? ' is-shown' : '') + '" role="status" aria-live="polite">' + orderFeedbackText(q) + '</p>';

    if (!done) {
      html += '<div class="order-tools">' +
        '<button type="button" class="tool-btn' + (q.hint ? ' is-on' : '') + '" data-action="order-hint" aria-pressed="' + (q.hint ? 'true' : 'false') + '">' + (q.hint ? '힌트 숨기기' : '힌트') + '</button>' +
        '<button type="button" class="tool-btn" data-action="order-shuffle">다시 섞기</button>' +
      '</div>';
      html += '<div class="order-main">';
      if (!q.canReveal) {
        html += '<button type="button" class="btn btn-primary" data-action="order-check"' + (q.pool.length ? ' disabled' : '') + '>정답 확인</button>';
      } else {
        html += '<button type="button" class="btn btn-fill" data-action="order-reveal">정답 보기</button>';
        html += '<button type="button" class="btn btn-primary" data-action="order-check"' + (q.pool.length ? ' disabled' : '') + '>다시 확인</button>';
      }
      html += '</div>';
    } else {
      html += '<div class="order-main"><button type="button" class="btn btn-primary" data-action="order-next">' + (o.idx === n - 1 ? '결과 보기' : '다음 문제') + icon('chev-right', 'sm') + '</button></div>';
    }
    html += '</div>';
    return html;
  }

  function orderSummaryHTML(l, rec) {
    var o = orderState;
    var n = o.qs.length;
    var dots = '';
    var score = 0;
    for (var i = 0; i < n; i++) {
      var st = o.qs[i].status;
      if (st === 'correct') score++;
      dots += '<span class="result-dot ' + (st === 'correct' ? 'is-correct' : st === 'shown' ? 'is-shown' : 'is-wrong') + '">' + (i + 1) + '</span>';
    }
    var best = (rec && typeof rec.best === 'number') ? rec.best : score;
    var html = studyHeadHTML(l, '어순 10 완료', '완료');
    html += '<div class="card result-card">' +
      '<p class="result-kicker">어순 10 완료!</p>' +
      '<p class="result-score"><span class="big">' + score + '</span><span class="den"> / ' + n + '</span></p>' +
      '<p class="result-msg">' + esc(resultMsg(score, n)) + '</p>' +
      '<div class="result-dots">' + dots + '</div>' +
      '<p class="result-best">' + esc(bestLine(best, n, !!o.newBest)) + '</p>' +
    '</div>';
    html += '<div class="result-actions">' +
      '<button type="button" class="btn btn-primary" data-action="step" data-step="quiz">다음: 퀴즈 10' + icon('chev-right', 'sm') + '</button>' +
      '<button type="button" class="btn btn-fill" data-action="order-restart">같은 10문제 다시 풀기</button>' +
    '</div>';
    return html;
  }

  function renderOrderPanel(l) {
    var host = $('stepPanel-order');
    var code = l.code;
    var s = studyFor(code);
    if (!s) { host.innerHTML = prepPanelHTML(l, '어순 10'); return; }
    if (!orderState || orderState.code !== code) orderState = buildOrderState(code);
    host.innerHTML = orderPanelHTML(l);
  }

  function onOrderPool(tid) {
    var q = curOrderQ();
    if (!q || q.status === 'correct' || q.status === 'shown') return;
    var pos = q.pool.indexOf(tid);
    if (pos === -1) return;
    q.pool.splice(pos, 1);
    q.placed.push(tid);
    if (q.status === 'wrong') q.status = 'idle';
    renderOrderPanel(byCode[orderState.code]);
  }

  function onOrderPlaced(tid) {
    var q = curOrderQ();
    if (!q || q.status === 'correct' || q.status === 'shown') return;
    var idx = q.placed.indexOf(tid);
    if (idx === -1) return;
    q.placed.splice(idx, 1);
    q.pool.push(tid);
    q.pool.sort(function (a, b) { return q.order0.indexOf(a) - q.order0.indexOf(b); });
    if (q.status === 'wrong') q.status = 'idle';
    renderOrderPanel(byCode[orderState.code]);
  }

  function onOrderHint() {
    var q = curOrderQ();
    if (!q) return;
    q.hint = !q.hint;
    renderOrderPanel(byCode[orderState.code]);
  }

  function onOrderShuffle() {
    var q = curOrderQ();
    if (!q || q.status === 'correct' || q.status === 'shown') return;
    var n = q.tokens.length;
    var pool = shuffleIds(n);
    var tries = 0;
    while (isCorrectSeq(q, pool) && tries++ < 12) pool = shuffleIds(n);
    q.order0 = pool.slice();
    q.pool = pool.slice();
    q.placed = [];
    q.status = 'idle';
    renderOrderPanel(byCode[orderState.code]);
  }

  function onOrderCheck() {
    var o = orderState;
    var q = curOrderQ();
    if (!o || !q || q.status === 'correct' || q.status === 'shown') return;
    if (q.pool.length) return;
    if (isCorrectSeq(q, q.placed)) {
      q.status = 'correct';
      o.score += 1;
    } else {
      q.status = 'wrong';
      q.canReveal = true;
    }
    renderOrderPanel(byCode[o.code]);
  }

  function onOrderReveal() {
    var q = curOrderQ();
    if (!q || q.status === 'correct' || q.status === 'shown') return;
    q.placed = q.tokens.map(function (t) { return t.id; });
    q.pool = [];
    q.status = 'shown';
    renderOrderPanel(byCode[orderState.code]);
  }

  function onOrderNext() {
    var o = orderState;
    var q = curOrderQ();
    if (!o || !q || (q.status !== 'correct' && q.status !== 'shown')) return;
    if (o.idx >= o.qs.length - 1) { finishOrder(); return; }
    o.idx += 1;
    renderOrderPanel(byCode[o.code]);
    scrollPlayerTop();
  }

  function finishOrder() {
    var o = orderState;
    if (!o) return;
    var code = o.code;
    var n = o.qs.length;
    var score = 0;
    o.qs.forEach(function (q) { if (q.status === 'correct') score++; });
    o.score = score;
    var rec = getOrderRec(code);
    var prevBest = (rec && typeof rec.best === 'number') ? rec.best : -1;
    var best = Math.max(prevBest, score);
    writeRec('study_order_' + code, { done: true, best: best, last: score, total: n, at: new Date().toISOString() });
    o.newBest = score > prevBest;
    o.view = 'summary';
    checkAllStagesDone(code);
    renderStepBar();
    renderOrderPanel(byCode[code]);
    scrollPlayerTop();
  }

  function onOrderRestart() {
    if (!orderState) return;
    orderState = buildOrderState(orderState.code);
    renderOrderPanel(byCode[orderState.code]);
    scrollPlayerTop();
  }

  /* ------------------------------------------------------------ 퀴즈 10 (4지선다) */
  function buildQuizState(code) {
    var s = studyFor(code);
    return {
      code: code,
      idx: 0,
      picked: s.quiz.map(function () { return -1; }),
      view: 'quiz',
      score: 0,
      wrong: [],
      newBest: false,
      review: null
    };
  }

  function quizScore(picked) {
    if (!quizState) return 0;
    var s = studyFor(quizState.code);
    if (!s) return 0;
    var n = 0;
    for (var i = 0; i < s.quiz.length; i++) if (picked[i] === s.quiz[i].answer) n++;
    return n;
  }

  function renderQuizPanel(l) {
    var host = $('stepPanel-quiz');
    var code = l.code;
    var s = studyFor(code);
    if (!s) { host.innerHTML = prepPanelHTML(l, '퀴즈 10'); return; }
    if (!quizState || quizState.code !== code) quizState = buildQuizState(code);
    var qz = quizState;
    var rec = getQuizRec(code);
    if (qz.view === 'summary') { host.innerHTML = quizSummaryHTML(l, rec); return; }

    var qs = s.quiz;
    var inReview = !!qz.review;
    var qi = inReview ? qz.review.list[qz.review.pos] : qz.idx;
    var picked = inReview ? (qz.review.picked[qi] == null ? -1 : qz.review.picked[qi]) : qz.picked[qi];
    var q = qs[qi];
    var answered = picked >= 0;
    var kicker = inReview ? ('틀린 문제 다시 보기 · ' + (qz.review.pos + 1) + ' / ' + qz.review.list.length) : '퀴즈 10문제 · 고르면 바로 정답과 해설';
    var badge = (!inReview && rec && rec.done) ? '최고 ' + rec.best + '/10' : '';
    var html = studyHeadHTML(l, kicker, badge);

    html += '<div class="card quiz-card">';
    if (!inReview) {
      html += '<div class="quiz-top"><span class="order-count"><b>' + (qz.idx + 1) + '</b> / ' + qs.length + '</span><span class="order-score">맞힘 ' + quizScore(qz.picked) + '</span></div>';
      html += '<div class="bar quiz-bar" role="progressbar" aria-label="퀴즈 진행" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-valuenow="' + (qz.idx + 1) + '"><span style="width:' + Math.round(((qz.idx + 1) / qs.length) * 100) + '%"></span></div>';
    }
    html += '<p class="quiz-q"><span class="q-no">Q' + (qi + 1) + '</span><span>' + esc(q.q) + '</span></p>';
    html += '<div class="quiz-options">';
    for (var i = 0; i < q.options.length; i++) {
      var cls = 'quiz-opt';
      var mark = '';
      if (answered) {
        if (i === q.answer) { cls += ' is-correct'; mark = icon('check', 'sm'); }
        else if (i === picked) { cls += ' is-wrong'; mark = icon('x', 'sm'); }
        else cls += ' is-dim';
      }
      html += '<button type="button" class="' + cls + '" data-action="quiz-pick" data-opt="' + i + '"' + (answered ? ' aria-disabled="true"' : '') + '>' +
        '<span class="opt-no">' + OPT_NO[i] + '</span><span class="opt-text">' + esc(q.options[i]) + '</span>' +
        (mark ? '<span class="opt-mark">' + mark + '</span>' : '') +
      '</button>';
    }
    html += '</div>';

    if (answered) {
      var ok = picked === q.answer;
      html += '<div class="explain-card ' + (ok ? 'is-correct' : 'is-wrong') + '" role="status">' +
        '<p class="explain-title">' + icon(ok ? 'check' : 'x', 'sm') + (ok ? '정답이에요!' : '아쉬워요! 정답은 ' + OPT_NO[q.answer] + '번이에요.') + '</p>' +
        '<p class="explain-text">' + esc(q.explain) + '</p>' +
      '</div>';
      var last = inReview ? (qz.review.pos === qz.review.list.length - 1) : (qz.idx === qs.length - 1);
      var label = inReview ? (last ? '복습 끝내기' : '다음 복습 문제') : (last ? '결과 보기' : '다음 문제');
      html += '<div class="order-main"><button type="button" class="btn btn-primary" data-action="quiz-next">' + label + icon('chev-right', 'sm') + '</button></div>';
    }
    html += '</div>';
    host.innerHTML = html;
  }

  function quizSummaryHTML(l, rec) {
    var qz = quizState;
    var s = studyFor(l.code);
    var n = s.quiz.length;
    var dots = '';
    for (var i = 0; i < n; i++) {
      var ok = qz.picked[i] === s.quiz[i].answer;
      dots += '<span class="result-dot ' + (ok ? 'is-correct' : 'is-wrong') + '">' + (i + 1) + '</span>';
    }
    var best = (rec && typeof rec.best === 'number') ? rec.best : qz.score;
    var html = studyHeadHTML(l, '퀴즈 10 완료', '완료');
    html += '<div class="card result-card">' +
      '<p class="result-kicker">퀴즈 10 완료!</p>' +
      '<p class="result-score"><span class="big">' + qz.score + '</span><span class="den"> / ' + n + '</span></p>' +
      '<p class="result-msg">' + esc(resultMsg(qz.score, n)) + '</p>' +
      '<div class="result-dots">' + dots + '</div>' +
      '<p class="result-best">' + esc(bestLine(best, n, !!qz.newBest)) + '</p>' +
    '</div>';
    html += '<div class="result-actions">';
    if (qz.wrong.length) html += '<button type="button" class="btn btn-primary" data-action="quiz-review">틀린 문제 다시 보기 (' + qz.wrong.length + ')' + icon('chev-right', 'sm') + '</button>';
    html += '<button type="button" class="btn btn-fill" data-action="quiz-restart">10문제 다시 풀기</button>';
    html += '</div>';
    html += '<div class="result-nav">' +
      '<button type="button" class="btn btn-fill" data-action="step" data-step="video">영상으로</button>' +
      '<button type="button" class="btn btn-fill" data-action="quiz-next-lesson"' + (orderIndex[l.code] >= LESSONS.length - 1 ? ' disabled' : '') + '>다음 강' + icon('chev-right', 'sm') + '</button>' +
    '</div>';
    return html;
  }

  function onQuizPick(opt) {
    var qz = quizState;
    if (!qz) return;
    if (qz.review) {
      var qi = qz.review.list[qz.review.pos];
      if (qz.review.picked[qi] != null) return;
      qz.review.picked[qi] = opt;
    } else {
      if (qz.picked[qz.idx] >= 0) return;
      qz.picked[qz.idx] = opt;
    }
    renderQuizPanel(byCode[qz.code]);
  }

  function onQuizNext() {
    var qz = quizState;
    if (!qz) return;
    var s = studyFor(qz.code);
    if (qz.review) {
      if (qz.review.pos >= qz.review.list.length - 1) { qz.review = null; qz.view = 'summary'; }
      else qz.review.pos += 1;
      renderQuizPanel(byCode[qz.code]);
      scrollPlayerTop();
      return;
    }
    if (qz.picked[qz.idx] < 0) return;
    if (qz.idx >= s.quiz.length - 1) { finishQuiz(); return; }
    qz.idx += 1;
    renderQuizPanel(byCode[qz.code]);
    scrollPlayerTop();
  }

  function finishQuiz() {
    var qz = quizState;
    if (!qz) return;
    var code = qz.code;
    var s = studyFor(code);
    var qs = s.quiz;
    var wrong = [];
    var score = 0;
    qs.forEach(function (q, i) {
      if (qz.picked[i] === q.answer) score++;
      else wrong.push(i);
    });
    var rec = getQuizRec(code);
    var prevBest = (rec && typeof rec.best === 'number') ? rec.best : -1;
    var best = Math.max(prevBest, score);
    writeRec('study_quiz_' + code, { done: true, best: best, last: score, total: qs.length, wrong: wrong, at: new Date().toISOString() });
    qz.score = score;
    qz.wrong = wrong;
    qz.newBest = score > prevBest;
    qz.view = 'summary';
    checkAllStagesDone(code);
    renderStepBar();
    renderQuizPanel(byCode[code]);
    scrollPlayerTop();
  }

  function onQuizReview() {
    var qz = quizState;
    if (!qz || !qz.wrong.length) return;
    qz.review = { list: qz.wrong.slice(), pos: 0, picked: {} };
    qz.view = 'quiz';
    renderQuizPanel(byCode[qz.code]);
    scrollPlayerTop();
  }

  function onQuizRestart() {
    if (!quizState) return;
    quizState = buildQuizState(quizState.code);
    renderQuizPanel(byCode[quizState.code]);
    scrollPlayerTop();
  }

  /* ------------------------------------------------------------ 진도 초기화 */
  function resetCounts() {
    var done = 0, bm = 0, note = 0, study = 0;
    LESSONS.forEach(function (l) {
      if (isDone(l.code)) done++;
      if (isBookmarked(l.code)) bm++;
      if (hasNote(l.code)) note++;
      if (getNoteRec(l.code) || getOrderRec(l.code) || getQuizRec(l.code)) study++;
    });
    return { done: done, bm: bm, note: note, study: study, recent: getRecent().length };
  }

  function resetProgressData() {
    LESSONS.forEach(function (l) {
      lsRemove('done_' + l.code);
      lsRemove('bm_' + l.code);
      lsRemove('note_' + l.code);
      lsRemove('study_note_' + l.code);
      lsRemove('study_order_' + l.code);
      lsRemove('study_quiz_' + l.code);
    });
    lsRemove('last_lesson');
    lsRemove('recent');
    renderAll();
  }

  function openReset() {
    var c = resetCounts();
    var total = c.done + c.bm + c.note + c.study + c.recent;
    var box = $('resetSummary');
    if (!total) {
      box.innerHTML = '지울 진도 기록이 없어요.';
      $('resetConfirm').disabled = true;
    } else {
      box.innerHTML = '완료 체크 <strong>' + c.done + '개</strong>, 북마크 <strong>' + c.bm + '개</strong>, 메모 <strong>' + c.note + '개</strong>, 학습 기록(노트·어순·퀴즈) <strong>' + c.study + '개 강</strong>, 최근 시청 기록 <strong>' + c.recent + '개</strong>가 지워져요. 되돌릴 수 없어요.';
      $('resetConfirm').disabled = false;
    }
    state.lastFocus = document.activeElement;
    showOverlay('resetOverlay');
    focusEl($('resetOverlay').querySelector('.icon-btn'));
  }

  /* ------------------------------------------------------------ 탭 */
  function switchTab(tab) {
    if (TAB_NAMES.indexOf(tab) === -1) return;
    state.tab = tab;
    var panels = { home: 'panel-home', curriculum: 'panel-curriculum', special: 'panel-special', progress: 'panel-progress' };
    TAB_NAMES.forEach(function (name) {
      var panel = $(panels[name]);
      if (panel) panel.hidden = name !== tab;
      var btn = $('tab-' + name);
      if (!btn) return;
      var on = name === tab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
    });
    if (tab === 'home') renderSearch();
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  /* ------------------------------------------------------------ 포커스 가두기 · 키보드 */
  function trapFocus(ev) {
    var root = activeOverlay();
    if (!root) return;
    var nodes = root.querySelectorAll('button:not([disabled]), input, textarea, select, a[href], video[controls], [tabindex]:not([tabindex="-1"])');
    var list = [];
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].offsetParent !== null) list.push(nodes[i]);
    }
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    var active = document.activeElement;
    if (ev.shiftKey) {
      if (active === first || !root.contains(active)) { last.focus(); ev.preventDefault(); }
    } else if (active === last || !root.contains(active)) {
      first.focus();
      ev.preventDefault();
    }
  }

  function onKeydown(ev) {
    if (ev.key === 'Escape' || ev.key === 'Esc') {
      if (!$('lockOverlay').hidden) { closeSheetOverlay('lockOverlay'); ev.preventDefault(); return; }
      if (!$('resetOverlay').hidden) { closeSheetOverlay('resetOverlay'); ev.preventDefault(); return; }
      if (!$('playerOverlay').hidden) { closePlayer(); ev.preventDefault(); return; }
      return;
    }
    if (ev.key === 'Tab') trapFocus(ev);
  }

  /* ------------------------------------------------------------ 이벤트 연결 */
  function bindEvents() {
    // 동적 목록·탭 등 data-action 위임
    document.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-action]') : null;
      if (!t) return;
      var action = t.getAttribute('data-action');
      var code = t.getAttribute('data-code');
      if (action === 'tab') {
        switchTab(t.getAttribute('data-tab'));
      } else if (action === 'unit') {
        toggleUnit(Number(t.getAttribute('data-unit')));
      } else if (action === 'open') {
        attemptOpen(code);
      } else if (action === 'unbookmark') {
        lsRemove('bm_' + code);
        renderAll();
        toast('북마크를 해제했어요');
      } else if (action === 'relock') {
        setUnlock(false);
      } else if (action === 'close-sheet') {
        closeTopSheet();
      } else if (action === 'step') {
        if (state.playerCode && !$('playerOverlay').hidden) setStep(t.getAttribute('data-step'));
      } else if (action === 'note-hint') {
        noteToggleHint();
      } else if (action === 'note-reveal') {
        noteReveal();
      } else if (action === 'note-check') {
        noteCheck();
      } else if (action === 'note-reset') {
        noteReset();
      } else if (action === 'order-pool') {
        onOrderPool(Number(t.getAttribute('data-tid')));
      } else if (action === 'order-placed') {
        onOrderPlaced(Number(t.getAttribute('data-tid')));
      } else if (action === 'order-hint') {
        onOrderHint();
      } else if (action === 'order-shuffle') {
        onOrderShuffle();
      } else if (action === 'order-check') {
        onOrderCheck();
      } else if (action === 'order-reveal') {
        onOrderReveal();
      } else if (action === 'order-next') {
        onOrderNext();
      } else if (action === 'order-restart') {
        onOrderRestart();
      } else if (action === 'quiz-pick') {
        onQuizPick(Number(t.getAttribute('data-opt')));
      } else if (action === 'quiz-next') {
        onQuizNext();
      } else if (action === 'quiz-review') {
        onQuizReview();
      } else if (action === 'quiz-restart') {
        onQuizRestart();
      } else if (action === 'quiz-next-lesson') {
        goRelative(1);
      }
    });

    // 노트 빈칸 입력 · Enter로 다음 빈칸 이동(마지막이면 채점)
    document.addEventListener('input', function (ev) {
      var el = ev.target;
      if (el && el.classList && el.classList.contains('blank-input')) onBlankInput(el);
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter') return;
      var el = ev.target;
      if (!el || !el.classList || !el.classList.contains('blank-input')) return;
      ev.preventDefault();
      var host = $('stepPanel-note');
      if (!host) return;
      var inputs = host.querySelectorAll('.blank-input');
      var idx = -1;
      for (var i = 0; i < inputs.length; i++) if (inputs[i] === el) idx = i;
      var next = null;
      for (var j = idx + 1; j < inputs.length; j++) {
        if (!inputs[j].readOnly) { next = inputs[j]; break; }
      }
      if (next) {
        focusEl(next);
        try { next.select(); } catch (e) {}
      } else {
        try { el.blur(); } catch (e2) {}
        noteCheck();
      }
    });

    // 4단계 스텝 바 키보드 이동 (좌우 화살표)
    var stepBar = $('stepBar');
    if (stepBar) {
      stepBar.addEventListener('keydown', function (ev) {
        if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;
        var i = STEPS.indexOf(state.step);
        var next = STEPS[(i + (ev.key === 'ArrowRight' ? 1 : -1) + STEPS.length) % STEPS.length];
        setStep(next);
        focusEl($('stepTab-' + next));
        ev.preventDefault();
      });
    }

    // 검색
    $('searchInput').addEventListener('input', function () {
      state.query = this.value;
      renderSearch();
    });
    $('searchInput').addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && this.value) {
        ev.stopPropagation();
        this.value = '';
        state.query = '';
        renderSearch();
      }
    });
    $('searchClear').addEventListener('click', function () {
      $('searchInput').value = '';
      state.query = '';
      renderSearch();
      focusEl($('searchInput'));
    });

    // 탭 키보드 이동 (좌우 화살표)
    var tabInner = document.querySelector('.tabbar-inner');
    if (tabInner) {
      tabInner.addEventListener('keydown', function (ev) {
        if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;
        var i = TAB_NAMES.indexOf(state.tab);
        var next = TAB_NAMES[(i + (ev.key === 'ArrowRight' ? 1 : -1) + TAB_NAMES.length) % TAB_NAMES.length];
        switchTab(next);
        focusEl($('tab-' + next));
        ev.preventDefault();
      });
    }

    // 시트 바깥(어두운 배경) 누르면 닫기
    ['lockOverlay', 'resetOverlay'].forEach(function (id) {
      $(id).addEventListener('click', function (ev) {
        if (ev.target === this) closeSheetOverlay(id);
      });
    });

    // 플레이어
    $('playerClose').addEventListener('click', closePlayer);
    $('prevBtn').addEventListener('click', function () { goRelative(-1); });
    $('nextBtn').addEventListener('click', function () { goRelative(1); });
    $('doneBtn').addEventListener('click', function () {
      var code = state.playerCode;
      if (!code) return;
      if (isDone(code)) lsRemove('done_' + code);
      else lsSet('done_' + code, '1');
      syncPlayerButtons();
      renderStepBar();
      renderAll();
    });
    function toggleBookmark() {
      var code = state.playerCode;
      if (!code) return;
      if (isBookmarked(code)) lsRemove('bm_' + code);
      else lsSet('bm_' + code, '1');
      syncPlayerButtons();
      renderAll();
    }
    $('bmBtn').addEventListener('click', toggleBookmark);
    $('playerBmTop').addEventListener('click', toggleBookmark);

    // 한 줄 메모
    $('noteInput').addEventListener('input', onNoteInput);
    $('noteInput').addEventListener('blur', flushNote);
    $('noteInput').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { flushNote(); this.blur(); }
    });
    window.addEventListener('pagehide', flushNote);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) flushNote();
    });

    // 잠금 시트 스위치: 켜면 바로 그 강의를 연다
    $('lockSwitch').addEventListener('click', function () {
      if (isUnlockPreview()) {
        setUnlock(false);
        return;
      }
      var code = state.lockCode;
      setUnlock(true, { silent: true });
      if (code) {
        state.lastFocus = null;
        openPlayer(code);
        toast('체험 잠금을 해제하고 강의를 열었어요');
      }
    });

    // 내 진도 설정 스위치
    $('unlockSwitch').addEventListener('click', function () {
      setUnlock(!isUnlockPreview());
    });

    // 진도 초기화
    $('resetBtn').addEventListener('click', openReset);
    $('resetConfirm').addEventListener('click', function () {
      resetProgressData();
      closeSheetOverlay('resetOverlay');
      toast('진도를 초기화했어요');
    });

    document.addEventListener('keydown', onKeydown);
  }

  /* ------------------------------------------------------------ PWA (http/https 배포에서만) */
  function registerPwa() {
    // 미니앱(file:, pickle: 등)과 로컬 파일 열기에서는 아무것도 요청하지 않는다.
    if (!(location.protocol === 'http:' || location.protocol === 'https:')) return;

    if (!document.querySelector('link[rel="manifest"]')) {
      var link = document.createElement('link');
      link.rel = 'manifest';
      link.href = 'manifest.json';
      document.head.appendChild(link);
    }
    function registerSW() {
      if (!('serviceWorker' in navigator)) return;
      try {
        navigator.serviceWorker.register('sw.js').catch(function () { /* 등록 실패는 조용히 넘어감 */ });
      } catch (e) {}
    }
    if (document.readyState === 'complete') registerSW();
    else window.addEventListener('load', registerSW);
  }

  /* ------------------------------------------------------------ 시작 */
  function init() {
    bindEvents();
    renderAll();
    switchTab('home');
    registerPwa();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* 테스트·확장용 공개 API (화면에는 쓰이지 않음) */
  window.Grammar238 = {
    version: '0.2.0-study',
    data: DATA,
    study: STUDY,
    open: attemptOpen,
    setStep: setStep,
    search: searchLessons,
    stats: computeStats,
    resetProgress: resetProgressData
  };
})();
