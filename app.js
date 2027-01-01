/* 중학 영문법 238 — 프로토타입 앱 로직
 * 데이터: window.GRAMMAR_DATA (data.js · 238편 — build_data.py가 생성)
 *         window.STUDY_DATA (study_data.js · 4단계 학습 33편 P01·P02·001~010·S01·011~030)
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
 *           ── 게임화 레이어 (2026-12-27 추가) ──
 *           streak_last   마지막 학습 활동 날짜 (YYYY-MM-DD, 로컬)
 *           streak_days   연속 학습일 수 (정수 문자열)
 *           wrong_quiz_{code}   오답 리벤지용 퀴즈 오답 번호 JSON 배열 (예: [2,5])
 *           wrong_order_{code}  오답 리벤지용 어순 오답 번호 JSON 배열
 *           ta_best_score 1분 어순 타임어택 최고 점수
 *           ta_best_combo 1분 어순 타임어택 최고 콤보
 *           sfx_muted     효과음 끄기 ('1' — 없으면 켜짐)
 *           ── 길(로드맵) 뷰 · 단원 보스 (2026-12-27 추가) ──
 *           curriculum_view  커리큘럼 보기 방식 ('map' | 'list' — 기본값 'map')
 *           boss_{unitId}    단원 보스 최고 기록 JSON { done, best, total, at }
 *           ── 캐릭터 동행 · 꾸미기 옷장 · 보상 (2026-12-28 추가) ──
 *           avatar_id        고른 기본 캐릭터 id (b1~b5 · g1~g5). 없으면 첫 실행 선택 모달
 *           avatar_outfit    입고 있는 의상 id (기본 'base')
 *           avatar_bag       장착한 가방 id (bag_1~bag_6 · 없으면 미장착)
 *           avatar_pet       장착한 펫 id (pet_1~pet_6 · 없으면 미장착)
 *           avatar_unlocked  조건을 채워 해금된 아이템 id 목록 JSON 배열 (예: ["school_v","bag_1"])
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
  /* 길(로드맵) 뷰 상수: 행 높이 · 노드 중심 y · 좌·중·우 지그재그 순서 · 보스 문항 수/합격선 */
  var MAP_ROW_H = 164;
  var MAP_NODE_CY = 72;
  var MAP_POS = ['l', 'c', 'r', 'c'];
  var BOSS_MAX = 15;
  var BOSS_PASS_RATE = 0.8;
  /* 꾸미기 캐릭터 데이터(avatar_data.js) · 자산은 모두 assets/avatar/ 로컬 WebP */
  var AV = window.AVATAR_DATA || { basePath: 'assets/avatar/', defaultChar: 'g1', characters: [], outfits: [], bags: [], pets: [] };
  var AVA_BASE = AV.basePath || 'assets/avatar/';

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
    curView: lsGet('curriculum_view') === 'list' ? 'list' : 'map',
    mapOpen: {},
    playerCode: null,
    step: 'video',
    lockCode: null,
    lastFocus: null,
    wdTab: 'char',
    wdLock: null,
    wdFocus: null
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

  /* ------------------------------------------------------------ 길(로드맵) · 단원 보스 계산 */
  function findUnit(unitNo) {
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i].unit_no === unitNo) return UNITS[i];
    return null;
  }

  function unitLessons(u) {
    if (!u) return [];
    return (u.section === 'preview' || u.unit_no === 0)
      ? PREVIEW
      : MAIN.filter(function (l) { return l.unit_no === u.unit_no; });
  }

  function curriculumLessons() { return PREVIEW.concat(MAIN); }

  /* 완료: done_{code} 또는 별 3개(노트·어순8+·퀴즈8+) */
  function isLessonComplete(l) {
    if (isDone(l.code)) return true;
    var si = starInfo(l.code);
    return !!(si && si.count >= 3);
  }

  /* 지금 여기! = 완료되지 않은 첫 번째 학습 가능(열린) 커리큘럼 강의 */
  function hereLesson() {
    var cur = curriculumLessons();
    for (var i = 0; i < cur.length; i++) {
      if (canAccess(cur[i]) && !isLessonComplete(cur[i])) return cur[i];
    }
    return null;
  }

  function hereCode() { var l = hereLesson(); return l ? l.code : null; }

  function currentUnitNo() {
    var l = hereLesson();
    if (!l) return -1;
    return l.section === 'preview' ? 0 : l.unit_no;
  }

  function lessonNodeState(l) {
    if (isLessonComplete(l)) return 'done';
    if (!canAccess(l)) return 'locked';
    return hereCode() === l.code ? 'here' : 'ahead';
  }

  /* 단원 보스 문제 풀: 해당 유닛의 STUDY_DATA quiz·order 전부 (없으면 빈 배열 → 문제 준비 중) */
  function bossPool(unitNo) {
    var u = findUnit(unitNo);
    if (!u) return [];
    var pool = [];
    unitLessons(u).forEach(function (l) {
      var s = studyFor(l.code);
      if (!s) return;
      s.quiz.forEach(function (q, idx) { pool.push({ kind: 'quiz', code: l.code, idx: idx }); });
      s.order.forEach(function (q, idx) { pool.push({ kind: 'order', code: l.code, idx: idx }); });
    });
    return pool;
  }

  function getBossRec(unitNo) { return readRec('boss_' + unitNo); }
  function isBossDone(unitNo) { var r = getBossRec(unitNo); return !!(r && r.done); }
  function countBossDone() {
    var n = 0;
    UNITS.forEach(function (u) { if (isBossDone(u.unit_no)) n++; });
    return n;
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
    meta += starHTML(l.code);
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
    var streakDays = currentStreakDays();
    var starsNow = computeStars();
    var sfxOn = !isSfxMuted();
    $('heroBlock').innerHTML =
      homeStageHTML() +
      '<div class="hero-banner">' +
        '<div class="hero-copy">' +
          '<div class="hero-topbar">' +
            '<p class="hero-badge">' + icon('spark', 'sm fill') + '<span>' + esc(series) + '</span></p>' +
            '<button type="button" class="sfx-toggle" id="sfxToggle" data-action="sfx-toggle" aria-pressed="' + (sfxOn ? 'true' : 'false') + '" aria-label="' + (sfxOn ? '효과음 끄기' : '효과음 켜기') + '">' + icon(sfxOn ? 'sound-on' : 'sound-off') + '</button>' +
          '</div>' +
          '<h1 class="hero-title">중학 영문법 238</h1>' +
          '<p class="hero-sub" id="homeSub">' + esc(subText) + '</p>' +
          '<div class="hero-stats" aria-label="학습 배지">' +
            '<span class="hero-stat" id="heroStreak">🔥 ' + streakDays + '일 연속</span>' +
            '<span class="hero-stat" id="heroStars">⭐ ' + starsNow.earned + ' / ' + starsNow.total + '</span>' +
          '</div>' +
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

    if ($('hereCard')) {
      var hl = hereLesson();
      if (hl) {
        $('hereCard').innerHTML =
          '<button type="button" class="card here-card" data-action="go-here">' +
            '<span class="here-ic" aria-hidden="true">' + icon('play', 'sm fill') + '</span>' +
            '<span class="continue-main">' +
              '<span class="here-kicker">▶ 지금 여기! · ' + esc(unitLabel(hl)) + '</span>' +
              '<span class="continue-title">' + esc(hl.title) + '</span>' +
              '<span class="continue-meta">' + esc(hl.code) + ' · ' + esc(hl.duration_label) + ' · 길에서 이어서 보기</span>' +
            '</span>' +
            icon('chev-right', 'sm is-chev') +
          '</button>';
      } else {
        $('hereCard').innerHTML =
          '<button type="button" class="card here-card is-empty" data-action="go-here">' +
            '<span class="here-ic" aria-hidden="true">🗺️</span>' +
            '<span class="continue-main">' +
              '<span class="here-kicker">전체 길 보기</span>' +
              '<span class="continue-title">🗺️ 길에서 단원 보스에 도전해 보세요</span>' +
              '<span class="continue-meta">지금 열린 강의를 모두 들었어요</span>' +
            '</span>' +
            icon('chev-right', 'sm is-chev') +
          '</button>';
      }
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

    if ($('homeGame')) {
      $('homeGame').innerHTML = revengeCardHTML() + taCardHTML();
    }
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

    var isList = state.curView === 'list';
    var tMap = $('viewTab-map'), tList = $('viewTab-list');
    if (tMap) {
      tMap.classList.toggle('is-active', !isList);
      tMap.setAttribute('aria-selected', !isList ? 'true' : 'false');
      tMap.tabIndex = !isList ? 0 : -1;
    }
    if (tList) {
      tList.classList.toggle('is-active', isList);
      tList.setAttribute('aria-selected', isList ? 'true' : 'false');
      tList.tabIndex = isList ? 0 : -1;
    }

    var mapWrap = $('curriculumMap'), unitsWrap = $('unitsWrap');
    if (isList) {
      if (mapWrap) { mapWrap.hidden = true; mapWrap.innerHTML = ''; }
      if (unitsWrap) {
        unitsWrap.hidden = false;
        unitsWrap.innerHTML = UNITS.map(unitCardHTML).join('');
      }
    } else {
      if (unitsWrap) { unitsWrap.hidden = true; unitsWrap.innerHTML = ''; }
      if (mapWrap) {
        mapWrap.hidden = false;
        MAP_NODES = Object.create(null);
        mapWrap.innerHTML = UNITS.map(mapUnitHTML).join('');
        if (state.tab === 'curriculum') drawMapPaths();
      }
    }
  }

  /* ------------------------------------------------------------ 길(로드맵) 뷰 */
  var MAP_NODES = Object.create(null);

  function isMapUnitOpen(u) {
    var k = 'u' + u.unit_no;
    if (Object.prototype.hasOwnProperty.call(state.mapOpen, k)) return !!state.mapOpen[k];
    /* Unit 0·1 기본 열림 + 현재 진행 중인 유닛(지금 여기!)은 자동 열림, 나머지는 접힘 */
    return u.unit_no === 0 || u.unit_no === 1 || u.unit_no === currentUnitNo();
  }

  function mapUnitNodes(u) {
    var items = unitLessons(u);
    var nodes = items.map(function (l) {
      return { kind: 'lesson', code: l.code, lesson: l, state: lessonNodeState(l) };
    });
    var pool = bossPool(u.unit_no);
    var rec = getBossRec(u.unit_no);
    var bstate = !pool.length ? 'soon' : ((rec && rec.done) ? 'done' : 'ready');
    nodes.push({ kind: 'boss', unitNo: u.unit_no, state: 'boss-' + bstate, rec: rec, poolCount: pool.length });
    return nodes;
  }

  function mapUnitHeadHTML(u, items, done, open) {
    var isPreview = u.section === 'preview' || u.unit_no === 0;
    var pool = bossPool(u.unit_no);
    var rec = getBossRec(u.unit_no);
    var crown = '';
    if (pool.length || (rec && rec.done)) {
      var earned = !!(rec && rec.done);
      crown = '<span class="unit-crown' + (earned ? ' is-earned' : ' is-ready') + '" role="img" aria-label="' + (earned ? '왕관 배지 획득' : '보스 도전 가능') + '">👑</span>';
    }
    var p = barPct(done, items.length);
    var title = isPreview ? '프리뷰' : u.unit_title;
    var eyebrow = isPreview ? 'Unit 0 · 무료' : ('Unit ' + u.unit_no + ' · ' + items.length + '강');
    var badge = isPreview ? '0' : ((u.unit_no < 10 ? '0' : '') + u.unit_no);
    return '<button type="button" class="map-unit-head" data-action="map-unit" data-unit="' + u.unit_no + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="map-body-' + u.unit_no + '">' +
      '<span class="unit-top map-unit-top">' +
        '<span class="unit-badge" aria-hidden="true">' + badge + '</span>' +
        '<span class="unit-label">' +
          '<span class="unit-no map-unit-eyebrow">' + esc(eyebrow) + '</span>' +
          '<span class="unit-title">' + esc(title) + '</span>' +
        '</span>' +
        crown +
        '<span class="unit-side"><span class="unit-count' + (items.length && done === items.length ? ' is-done' : '') + '">' + done + ' / ' + items.length + '</span>' + icon('chev-down', 'sm chev') + '</span>' +
      '</span>' +
      '<span class="bar unit-bar" aria-hidden="true"><span style="width:' + p + '%"></span></span>' +
    '</button>';
  }

  function mapRowHTML(node, idx) {
    var pos = MAP_POS[idx % MAP_POS.length];
    if (node.kind === 'boss') {
      return '<div class="map-row pos-' + pos + '">' + mapBossItemHTML(node) + '</div>';
    }
    var l = node.lesson;
    var st = node.state;
    var inner;
    if (st === 'done') {
      inner = '<span class="map-node-code">' + esc(l.code) + '</span><span class="node-check" aria-hidden="true">' + icon('check', 'sm') + '</span>';
    } else if (st === 'locked') {
      inner = icon('lock') + '<span class="sr-only">잠김</span>';
    } else {
      inner = '<span class="map-node-code">' + esc(l.code) + '</span>';
    }
    var bubble = st === 'here' ? '<span class="map-bubble">▶ 지금 여기!</span>' : '';
    var stars = '';
    if (st === 'done') {
      stars = starHTML(l.code) || '<span class="map-done-word">완료</span>';
    }
    var stateLabel = st === 'done' ? '수강 완료' : (st === 'here' ? '지금 여기' : (st === 'locked' ? '잠김' : '아직 안 들음'));
    var hereAva = st === 'here' ? mapHereAvaHTML(pos) : '';
    return '<div class="map-row pos-' + pos + (st === 'here' ? ' is-here-row' : '') + '">' +
      '<div class="map-item' + (st === 'here' ? ' is-here-item' : '') + '">' +
        '<div class="map-node-box">' + bubble +
          '<button type="button" class="map-node is-' + st + '" data-action="map-node" data-code="' + esc(l.code) + '" aria-label="' + esc(l.code + ' ' + l.title + ' · ' + stateLabel) + '">' + inner + '</button>' +
          hereAva +
        '</div>' +
        '<div class="map-stars">' + stars + '</div>' +
        '<div class="map-node-title">' + esc(l.title) + '</div>' +
      '</div>' +
    '</div>';
  }

  function mapBossItemHTML(node) {
    var bst = String(node.state || '').replace(/^boss-/, ''); /* done | ready | soon */
    var rec = node.rec || null;
    var cnt = Math.min(BOSS_MAX, node.poolCount);
    var need = Math.ceil(cnt * BOSS_PASS_RATE);
    var inner = '<span class="boss-crown" aria-hidden="true">👑</span>';
    if (bst === 'done') inner += '<span class="node-check is-gold" aria-hidden="true">' + icon('check', 'sm') + '</span>';
    var sub;
    if (bst === 'done') sub = '통과 · 최고 ' + rec.best + ' / ' + rec.total;
    else if (bst === 'ready') sub = cnt + '문제 · ' + need + '/' + cnt + ' 통과';
    else sub = '문제 준비 중';
    if (bst === 'soon') {
      return '<div class="map-item map-boss-item is-soon">' +
        '<div class="map-node-box"><span class="map-node map-boss is-boss-soon" role="img" aria-label="Unit ' + node.unitNo + ' 보스 퀴즈 문제 준비 중">' + inner + '</span></div>' +
        '<div class="map-stars"></div>' +
        '<div class="map-boss-label">단원 마스터 도전</div>' +
        '<div class="map-boss-sub">' + esc(sub) + '</div>' +
      '</div>';
    }
    var stateLabel = bst === 'done' ? '통과 완료' : '도전 가능';
    return '<div class="map-item map-boss-item ' + (bst === 'done' ? 'is-done' : 'is-ready') + '">' +
      '<div class="map-node-box">' +
        '<button type="button" class="map-node map-boss is-boss-' + bst + '" data-action="boss-open" data-unit="' + node.unitNo + '" aria-label="Unit ' + node.unitNo + ' 단원 마스터 도전 · ' + stateLabel + '">' + inner + '</button>' +
      '</div>' +
      '<div class="map-stars"></div>' +
      '<div class="map-boss-label">단원 마스터 도전</div>' +
      '<div class="map-boss-sub">' + esc(sub) + '</div>' +
    '</div>';
  }

  function mapBodyInnerHTML(u) {
    var nodes = mapUnitNodes(u);
    MAP_NODES['u' + u.unit_no] = nodes;
    var rows = '';
    for (var i = 0; i < nodes.length; i++) rows += mapRowHTML(nodes[i], i);
    return '<div class="map-stage"><svg class="map-svg" aria-hidden="true" focusable="false"></svg>' + rows + '</div>';
  }

  function mapUnitHTML(u) {
    var items = unitLessons(u);
    var done = countDone(items);
    var open = isMapUnitOpen(u);
    var isPreview = u.section === 'preview' || u.unit_no === 0;
    return '<section class="map-unit ' + unitGroup(u.unit_no) + (isPreview ? ' unit-preview' : '') + '" data-map-unit="' + u.unit_no + '">' +
      mapUnitHeadHTML(u, items, done, open) +
      '<div class="map-body" id="map-body-' + u.unit_no + '"' + (open ? '' : ' hidden') + '>' + (open ? mapBodyInnerHTML(u) : '') + '</div>' +
    '</section>';
  }

  /* SVG 경로: 실제 픽셀 폭을 viewBox로 삼아 좌·중·우 노드 중심을 S자 베지어 곡선으로 잇는다 */
  function drawMapPaths() {
    if (state.curView !== 'map') return;
    var wrap = $('curriculumMap');
    if (!wrap || wrap.hidden) return;
    var bodies = wrap.querySelectorAll('.map-body');
    for (var k = 0; k < bodies.length; k++) {
      var body = bodies[k];
      if (body.hidden) continue;
      var unitNo = body.id.replace('map-body-', '');
      var nodes = MAP_NODES['u' + unitNo];
      var svg = body.querySelector('.map-svg');
      var stage = body.querySelector('.map-stage');
      if (!nodes || !svg || !stage) continue;
      var W = Math.round(stage.clientWidth);
      if (!W) continue;
      var H = nodes.length * MAP_ROW_H;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.style.width = W + 'px';
      svg.style.height = H + 'px';
      var xs = { l: W / 6, c: W / 2, r: W * 5 / 6 };
      var paths = '';
      for (var i = 0; i < nodes.length - 1; i++) {
        var a = nodes[i], b = nodes[i + 1];
        var x1 = Math.round(xs[MAP_POS[i % MAP_POS.length]]);
        var x2 = Math.round(xs[MAP_POS[(i + 1) % MAP_POS.length]]);
        var y1 = i * MAP_ROW_H + MAP_NODE_CY;
        var y2 = (i + 1) * MAP_ROW_H + MAP_NODE_CY;
        var dy = y2 - y1;
        var solid = a.state === 'done' || a.state === 'boss-done';
        var cls = 'map-path ' + (solid ? 'is-solid' : 'is-dashed') + (b.kind === 'boss' ? ' is-boss-edge' : '');
        paths += '<path class="' + cls + '" d="M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + Math.round(y1 + dy * 0.5) + ' ' + x2 + ' ' + Math.round(y2 - dy * 0.5) + ' ' + x2 + ' ' + y2 + '"/>';
      }
      svg.innerHTML = paths;
    }
  }

  function toggleMapUnit(unitNo) {
    var u = findUnit(unitNo);
    if (!u) return;
    state.mapOpen['u' + unitNo] = !isMapUnitOpen(u);
    renderCurriculum();
    var btn = document.querySelector('.map-unit-head[data-unit="' + unitNo + '"]');
    if (btn) focusEl(btn);
  }

  function setCurriculumView(view) {
    var v = view === 'list' ? 'list' : 'map';
    if (state.curView === v) return;
    state.curView = v;
    lsSet('curriculum_view', v);
    renderCurriculum();
    if (state.tab === 'curriculum' && v === 'map') drawMapPaths();
    try { window.scrollTo(0, 0); } catch (e) {}
    var tb = v === 'list' ? $('viewTab-list') : $('viewTab-map');
    if (tb) focusEl(tb);
  }

  /* 길 노드 탭: 잠긴 강의만 잠금 시트로, 나머지는 (안내만 가볍게 띄우고) 바로 플레이어를 연다 */
  function onMapNode(code) {
    var l = byCode[code];
    if (!l) return;
    var st = lessonNodeState(l);
    if (st === 'locked') { openLock(code); return; }
    openPlayer(code);
    if (st === 'ahead') toast('순서대로 들으면 더 쉬워요!');
  }

  /* 홈 '지금 여기!' 카드 → 커리큘럼 길 뷰의 지금 여기! 노드로 이동 */
  function goHereFromHome() {
    var l = hereLesson();
    if (l && state.curView !== 'map') {
      state.curView = 'map';
      lsSet('curriculum_view', 'map');
    }
    if (l) {
      var un = l.section === 'preview' ? 0 : l.unit_no;
      if (findUnit(un)) state.mapOpen['u' + un] = true;
    }
    renderCurriculum();
    switchTab('curriculum');
    if (!l) return;
    var node = document.querySelector('.map-node[data-code="' + l.code + '"]');
    if (node) {
      try { node.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { try { node.scrollIntoView(); } catch (e2) {} }
      node.classList.add('is-flash');
      setTimeout(function () { node.classList.remove('is-flash'); }, 1600);
    }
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

    if ($('progressGame')) $('progressGame').innerHTML = progressGameHTML();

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
    syncSfxUI();
    syncAvatarChrome();
  }

  /* ------------------------------------------------------------ 토스트 · 포커스 */
  var toastTimer = null;
  function toast(msg, ms) {
    var el = $('toast');
    el.textContent = msg;
    el.classList.toggle('toast-player', !$('playerOverlay').hidden || !$('revengeOverlay').hidden || !$('taOverlay').hidden || !$('bossOverlay').hidden);
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, ms || 2200);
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
  var OVERLAYS = ['playerOverlay', 'revengeOverlay', 'taOverlay', 'bossOverlay', 'lockOverlay', 'resetOverlay'];
  /* 풀 플레이어·게임(60~65) 위에 뜨는 시트: 첫 실행 캐릭터 선택 · 꾸미기 옷장 (80) */
  var TOP_LAYERS = ['avatarPickOverlay', 'wardrobeOverlay'];

  function updateScrollLock() {
    var open = false;
    OVERLAYS.forEach(function (id) { if ($(id) && !$(id).hidden) open = true; });
    TOP_LAYERS.forEach(function (id) { if ($(id) && !$(id).hidden) open = true; });
    document.documentElement.classList.toggle('no-scroll', open);
  }

  function hideOverlayEl(id) {
    var el = $(id);
    if (!el || el.hidden) return;
    if (id === 'playerOverlay') stopVideo();
    if (id === 'taOverlay') { taClearTimer(); taState = null; }
    if (id === 'revengeOverlay') revengeState = null;
    if (id === 'bossOverlay') bossState = null;
    if (id === 'lockOverlay') state.lockCode = null;
    el.hidden = true;
  }

  function showOverlay(id) {
    OVERLAYS.forEach(function (other) {
      if (other === id) return;
      hideOverlayEl(other);
    });
    $(id).hidden = false;
    updateScrollLock();
  }

  function activeOverlay() {
    for (var t = 0; t < TOP_LAYERS.length; t++) {
      if ($(TOP_LAYERS[t]) && !$(TOP_LAYERS[t]).hidden) return $(TOP_LAYERS[t]);
    }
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
    buddyIdle('player', 'video');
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
    buddyIdle('player', step);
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
      buddyReact('player', 'done');
      refreshAvatarUnlocks({});
    } else if (s.wrong) {
      noteSetMsg('wrong', s.wrong + '개 빈칸이 아직 비었거나 달라요. 고쳐서 다시 채점해 보세요.');
      buddyReact('player', 'oops');
    } else {
      noteSetMsg('info', '정답을 확인한 빈칸이 있어요. 다시 풀기를 누르고 직접 써 보면 완료로 기록돼요.');
      buddyReact('player', 'shown');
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
    buddyReact('player', 'shown');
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
    buddyIdle('player', 'note');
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
    return { code: code, idx: 0, view: 'quiz', qs: s.order.map(makeOrderQ), score: 0, newBest: false, combo: 0, maxCombo: 0 };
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

    var orderShake = !!q.shake;
    q.shake = false;
    html += '<div class="card order-card' + (orderShake ? ' is-shake' : '') + '">';
    html += '<div class="order-top"><span class="order-count"><b>' + (o.idx + 1) + '</b> / ' + n + '</span><span class="game-top-right">' + comboBadgeHTML(o.combo, q.status === 'correct', true) + '<span class="order-score">맞힘 ' + o.score + '</span></span></div>';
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
      (o.maxCombo >= 2 ? '<p class="result-combo">🔥 최고 콤보 ' + o.maxCombo + ' COMBO</p>' : '') +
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
      o.combo += 1;
      if (o.combo > o.maxCombo) o.maxCombo = o.combo;
      removeWrong('order', o.code, o.idx);
      sfx(o.combo >= 2 ? 'combo' : 'correct');
      if (o.combo >= 2) buddyReact('player', 'combo', o.combo); else buddyReact('player', 'correct');
    } else {
      q.status = 'wrong';
      q.canReveal = true;
      q.shake = true;
      o.combo = 0;
      addWrong('order', o.code, o.idx);
      sfx('wrong');
      buddyReact('player', 'oops');
    }
    renderOrderPanel(byCode[o.code]);
  }

  function onOrderReveal() {
    var q = curOrderQ();
    if (!q || q.status === 'correct' || q.status === 'shown') return;
    var o = orderState;
    q.placed = q.tokens.map(function (t) { return t.id; });
    q.pool = [];
    q.status = 'shown';
    if (o) {
      o.combo = 0;
      addWrong('order', o.code, o.idx);
    }
    sfx('pass');
    buddyReact('player', 'shown');
    renderOrderPanel(byCode[orderState.code]);
  }

  function onOrderNext() {
    var o = orderState;
    var q = curOrderQ();
    if (!o || !q || (q.status !== 'correct' && q.status !== 'shown')) return;
    if (o.idx >= o.qs.length - 1) { finishOrder(); return; }
    o.idx += 1;
    renderOrderPanel(byCode[o.code]);
    buddyIdle('player', 'order');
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
    sfx('complete');
    recordActivity();
    checkAllStagesDone(code);
    buddyReact('player', 'done');
    renderStepBar();
    renderOrderPanel(byCode[code]);
    scrollPlayerTop();
  }

  function onOrderRestart() {
    if (!orderState) return;
    orderState = buildOrderState(orderState.code);
    buddyIdle('player', 'order');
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
      review: null,
      combo: 0,
      maxCombo: 0,
      shake: false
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

    var quizShake = !!qz.shake;
    qz.shake = false;
    html += '<div class="card quiz-card' + (quizShake ? ' is-shake' : '') + '">';
    if (!inReview) {
      var showCombo = answered && picked === q.answer;
      html += '<div class="quiz-top"><span class="order-count"><b>' + (qz.idx + 1) + '</b> / ' + qs.length + '</span><span class="game-top-right">' + comboBadgeHTML(qz.combo, showCombo, true) + '<span class="order-score">맞힘 ' + quizScore(qz.picked) + '</span></span></div>';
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
      (qz.maxCombo >= 2 ? '<p class="result-combo">🔥 최고 콤보 ' + qz.maxCombo + ' COMBO</p>' : '') +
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
    var s = studyFor(qz.code);
    if (!s) return;
    if (qz.review) {
      var qi = qz.review.list[qz.review.pos];
      if (qz.review.picked[qi] != null) return;
      qz.review.picked[qi] = opt;
      sfx(opt === s.quiz[qi].answer ? 'correct' : 'wrong');
      buddyReact('player', opt === s.quiz[qi].answer ? 'correct' : 'oops');
      renderQuizPanel(byCode[qz.code]);
      return;
    }
    if (qz.picked[qz.idx] >= 0) return;
    qz.picked[qz.idx] = opt;
    var q = s.quiz[qz.idx];
    if (opt === q.answer) {
      qz.combo += 1;
      if (qz.combo > qz.maxCombo) qz.maxCombo = qz.combo;
      qz.shake = false;
      removeWrong('quiz', qz.code, qz.idx);
      sfx(qz.combo >= 2 ? 'combo' : 'correct');
      if (qz.combo >= 2) buddyReact('player', 'combo', qz.combo); else buddyReact('player', 'correct');
    } else {
      qz.combo = 0;
      qz.shake = true;
      addWrong('quiz', qz.code, qz.idx);
      sfx('wrong');
      buddyReact('player', 'oops');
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
      buddyIdle('player', 'quiz');
      renderQuizPanel(byCode[qz.code]);
      scrollPlayerTop();
      return;
    }
    if (qz.picked[qz.idx] < 0) return;
    if (qz.idx >= s.quiz.length - 1) { finishQuiz(); return; }
    qz.idx += 1;
    buddyIdle('player', 'quiz');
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
    setWrongQuiz(code, wrong);
    qz.score = score;
    qz.wrong = wrong;
    qz.newBest = score > prevBest;
    qz.view = 'summary';
    sfx('complete');
    recordActivity();
    checkAllStagesDone(code);
    buddyReact('player', 'done');
    renderStepBar();
    renderQuizPanel(byCode[code]);
    scrollPlayerTop();
  }

  function onQuizReview() {
    var qz = quizState;
    if (!qz || !qz.wrong.length) return;
    qz.review = { list: qz.wrong.slice(), pos: 0, picked: {} };
    qz.view = 'quiz';
    buddyIdle('player', 'quiz');
    renderQuizPanel(byCode[qz.code]);
    scrollPlayerTop();
  }

  function onQuizRestart() {
    if (!quizState) return;
    quizState = buildQuizState(quizState.code);
    buddyIdle('player', 'quiz');
    renderQuizPanel(byCode[quizState.code]);
    scrollPlayerTop();
  }

  /* ============================================================ 게임화 레이어 (스트릭 · 별점 · 콤보 · 오답 리벤지 · 타임어택) */

  /* ---------- 날짜 · 연속 학습일(스트릭) ---------- */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dateKey(d) {
    var t = d || new Date();
    return t.getFullYear() + '-' + pad2(t.getMonth() + 1) + '-' + pad2(t.getDate());
  }
  function yesterdayKey() {
    var t = new Date();
    t.setDate(t.getDate() - 1);
    return dateKey(t);
  }
  function currentStreakDays() {
    var last = lsGet('streak_last') || '';
    if (!last) return 0;
    var today = dateKey();
    if (last !== today && last !== yesterdayKey()) return 0;
    var days = parseInt(lsGet('streak_days') || '0', 10);
    return days > 0 ? days : 0;
  }
  function recordActivity() {
    var today = dateKey();
    var last = lsGet('streak_last') || '';
    var changed = false;
    if (last !== today) {
      var prev = parseInt(lsGet('streak_days') || '0', 10);
      if (!(prev > 0)) prev = 0;
      var days = last === yesterdayKey() ? prev + 1 : 1;
      lsSet('streak_last', today);
      lsSet('streak_days', String(days));
      changed = true;
    }
    /* 스트릭이 이미 오늘 기록됐어도 별점·오답 카드가 바로 갱신되도록 항상 다시 그린다 */
    refreshAvatarUnlocks({});
    renderAll();
    return changed;
  }

  /* ---------- 강별 ⭐⭐⭐ 별점 ---------- */
  function starInfo(code) {
    if (!studyFor(code)) return null;
    var nr = getNoteRec(code);
    var orr = getOrderRec(code);
    var qr = getQuizRec(code);
    var s1 = !!(nr && nr.done);
    var s2 = !!(orr && typeof orr.best === 'number' && orr.best >= 8);
    var s3 = !!(qr && typeof qr.best === 'number' && qr.best >= 8);
    return { note: s1, order: s2, quiz: s3, count: (s1 ? 1 : 0) + (s2 ? 1 : 0) + (s3 ? 1 : 0), total: 3 };
  }
  function computeStars() {
    var codes = studyPilotCodes();
    var earned = 0;
    codes.forEach(function (c) {
      var si = starInfo(c);
      if (si) earned += si.count;
    });
    return { earned: earned, total: codes.length * 3, lessons: codes.length };
  }
  function starHTML(code) {
    var si = starInfo(code);
    if (!si) return '';
    var out = '';
    for (var i = 0; i < 3; i++) {
      out += '<svg class="star-ico' + (i < si.count ? ' is-on' : '') + '" aria-hidden="true"><use href="#i-star"></use></svg>';
    }
    return '<span class="row-stars" role="img" aria-label="별점 ' + si.count + ' / 3">' + out + '</span>';
  }

  /* ---------- 효과음 (Web Audio 합성 · 외부 파일 없음) ---------- */
  var audioCtx = null;
  function isSfxMuted() { return lsGet('sfx_muted') === '1'; }
  function getAudio() {
    if (isSfxMuted()) return null;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended' && audioCtx.resume) {
        try {
          var pr = audioCtx.resume();
          if (pr && pr.catch) pr.catch(function () {});
        } catch (e0) {}
      }
      return audioCtx;
    } catch (e) { return null; }
  }
  function playTone(ctx, freq, startAt, dur, type, vol, endFreq) {
    try {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, startAt);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, startAt + dur);
      g.gain.setValueAtTime(0.0001, startAt);
      g.gain.exponentialRampToValueAtTime(vol, startAt + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + dur + 0.04);
    } catch (e) {}
  }
  function sfx(kind) {
    var ctx = getAudio();
    if (!ctx) return;
    var t = ctx.currentTime + 0.01;
    if (kind === 'correct') {
      playTone(ctx, 880, t, 0.09, 'sine', 0.10);
      playTone(ctx, 1318.5, t + 0.065, 0.14, 'sine', 0.10);
    } else if (kind === 'combo') {
      playTone(ctx, 987.8, t, 0.08, 'triangle', 0.09);
      playTone(ctx, 1318.5, t + 0.06, 0.08, 'triangle', 0.09);
      playTone(ctx, 1760, t + 0.12, 0.16, 'sine', 0.10);
    } else if (kind === 'complete') {
      var notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (f, i) {
        playTone(ctx, f, t + i * 0.09, i === 3 ? 0.34 : 0.12, 'triangle', 0.11);
      });
      playTone(ctx, 1568, t + 0.36, 0.30, 'sine', 0.07);
    } else if (kind === 'wrong') {
      playTone(ctx, 220, t, 0.14, 'sawtooth', 0.055, 140);
    } else if (kind === 'pass') {
      playTone(ctx, 392, t, 0.09, 'sine', 0.07, 294);
    } else if (kind === 'bonus') {
      playTone(ctx, 1568, t, 0.07, 'sine', 0.08);
      playTone(ctx, 2093, t + 0.06, 0.12, 'sine', 0.08);
    }
  }
  function syncSfxUI() {
    var on = !isSfxMuted();
    var hb = $('sfxToggle');
    if (hb) {
      hb.setAttribute('aria-pressed', on ? 'true' : 'false');
      hb.setAttribute('aria-label', on ? '효과음 끄기' : '효과음 켜기');
      hb.innerHTML = icon(on ? 'sound-on' : 'sound-off');
    }
    var sw = $('sfxSwitch');
    if (sw) sw.setAttribute('aria-checked', on ? 'true' : 'false');
  }
  function toggleSfx() {
    var nowMuted = !isSfxMuted();
    if (nowMuted) lsSet('sfx_muted', '1');
    else lsRemove('sfx_muted');
    syncSfxUI();
    if (!nowMuted) sfx('correct');
    toast(nowMuted ? '효과음을 껐어요' : '효과음을 켰어요');
  }

  /* ---------- ⚔️ 오답 리벤지 큐 ---------- */
  function readIdxArr(raw) {
    if (raw == null) return null;
    try {
      var a = JSON.parse(raw);
      if (!Array.isArray(a)) return null;
      var out = [];
      a.forEach(function (v) {
        v = Number(v);
        if (isFinite(v) && v >= 0 && Math.floor(v) === v && out.indexOf(v) === -1) out.push(v);
      });
      return out;
    } catch (e) { return null; }
  }
  function getWrongQuiz(code) {
    var s = studyFor(code);
    if (!s) return [];
    var cur = readIdxArr(lsGet('wrong_quiz_' + code)) || [];
    var rec = getQuizRec(code);
    var legacy = (rec && Array.isArray(rec.wrong)) ? rec.wrong : [];
    var out = cur.slice();
    legacy.forEach(function (v) {
      v = Number(v);
      if (isFinite(v) && v >= 0 && out.indexOf(v) === -1) out.push(v);
    });
    return out.filter(function (v) { return v < s.quiz.length; }).sort(function (a, b) { return a - b; });
  }
  function getWrongOrder(code) {
    var s = studyFor(code);
    if (!s) return [];
    var cur = readIdxArr(lsGet('wrong_order_' + code)) || [];
    return cur.filter(function (v) { return v < s.order.length; }).sort(function (a, b) { return a - b; });
  }
  function setWrongQuiz(code, arr) {
    var u = arr.slice().sort(function (a, b) { return a - b; });
    lsSet('wrong_quiz_' + code, JSON.stringify(u));
  }
  function setWrongOrder(code, arr) {
    var u = arr.slice().sort(function (a, b) { return a - b; });
    lsSet('wrong_order_' + code, JSON.stringify(u));
  }
  function addWrong(kind, code, idx) {
    if (!studyFor(code)) return;
    if (kind === 'quiz') {
      var a = getWrongQuiz(code);
      if (a.indexOf(idx) === -1) a.push(idx);
      setWrongQuiz(code, a);
    } else {
      var b = getWrongOrder(code);
      if (b.indexOf(idx) === -1) b.push(idx);
      setWrongOrder(code, b);
    }
  }
  function removeWrong(kind, code, idx) {
    if (kind === 'quiz') {
      var had = getWrongQuiz(code);
      if (had.indexOf(idx) === -1) return;
      setWrongQuiz(code, had.filter(function (v) { return v !== idx; }));
      var rec = getQuizRec(code);
      if (rec && Array.isArray(rec.wrong)) {
        var nw = rec.wrong.filter(function (v) { return Number(v) !== idx; });
        if (nw.length !== rec.wrong.length) {
          rec.wrong = nw;
          writeRec('study_quiz_' + code, rec);
        }
      }
    } else {
      var b = getWrongOrder(code);
      if (b.indexOf(idx) === -1) return;
      setWrongOrder(code, b.filter(function (v) { return v !== idx; }));
    }
  }
  function getRevengeQueue() {
    var out = [];
    studyPilotCodes().forEach(function (code) {
      getWrongQuiz(code).forEach(function (i) { out.push({ code: code, type: 'quiz', idx: i }); });
      getWrongOrder(code).forEach(function (i) { out.push({ code: code, type: 'order', idx: i }); });
    });
    return out;
  }
  function shuffleArr(a) {
    for (var j = a.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = a[j]; a[j] = a[r]; a[r] = t;
    }
    return a;
  }

  /* ---------- 홈 · 내 진도 게임 카드 ---------- */
  function comboBadgeHTML(combo, show, pop) {
    if (!show || combo < 2) return '';
    var hot = combo >= 5;
    return '<span class="combo-badge' + (hot ? ' is-hot' : '') + (pop ? ' is-pop' : '') + '" role="status">' + combo + ' COMBO!' + (hot ? ' 🔥' : '') + '</span>';
  }
  function taBest() {
    return {
      score: parseInt(lsGet('ta_best_score') || '0', 10) || 0,
      combo: parseInt(lsGet('ta_best_combo') || '0', 10) || 0
    };
  }
  function fmtNum(n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function revengeCardHTML(opts) {
    opts = opts || {};
    var full = opts.full ? ' is-full' : '';
    var n = getRevengeQueue().length;
    if (!n) {
      return '<div class="game-card game-revenge is-empty' + full + '" role="status">' +
        '<span class="game-kicker">오답 정복</span>' +
        '<span class="game-title">⚔️ 오답 리벤지</span>' +
        '<span class="game-meta">틀린 문제가 없어요! 완벽해요</span>' +
      '</div>';
    }
    return '<button type="button" class="game-card game-revenge' + full + '" data-action="revenge-open">' +
      '<span class="game-kicker">오답 정복</span>' +
      '<span class="game-title">⚔️ 오답 리벤지 (' + n + '문제)</span>' +
      '<span class="game-meta">틀린 문제만 골라 다시 풀고, 맞히면 바로 큐에서 지워져요</span>' +
      '<span class="game-go" aria-hidden="true">도전' + icon('chev-right', 'sm') + '</span>' +
    '</button>';
  }
  function taCardHTML() {
    var b = taBest();
    var meta = b.score > 0
      ? '최고 ' + fmtNum(b.score) + '점 · 최고 콤보 ' + b.combo
      : '아직 기록이 없어요 · 지금 도전!';
    return '<button type="button" class="game-card game-ta" data-action="ta-start">' +
      '<span class="game-kicker">60초 타임어택</span>' +
      '<span class="game-title">⏱️ 1분 어순 타임어택</span>' +
      '<span class="game-meta" id="taBestMeta">' + esc(meta) + '</span>' +
      '<span class="game-go" aria-hidden="true">도전' + icon('chev-right', 'sm') + '</span>' +
    '</button>';
  }
  function progressGameHTML() {
    var st = computeStars();
    var b = taBest();
    return '<div class="card game-stats-card">' +
        '<div class="game-stat"><span class="gs-label">🔥 연속 학습</span><strong class="gs-val">' + currentStreakDays() + '일</strong></div>' +
        '<div class="game-stat"><span class="gs-label">⭐ 별점</span><strong class="gs-val">' + st.earned + ' / ' + st.total + '</strong></div>' +
        '<div class="game-stat"><span class="gs-label">⏱️ 타임어택</span><strong class="gs-val">' + (b.score > 0 ? fmtNum(b.score) + '점' : '—') + '</strong></div>' +
      '</div>' +
      revengeCardHTML({ full: true });
  }

  /* ---------- ⚔️ 오답 리벤지 모드 (전체 화면) ---------- */
  var revengeState = null;

  function scrollGameTop(id) {
    var ov = $(id);
    if (!ov) return;
    try { ov.scrollTo(0, 0); } catch (e) { ov.scrollTop = 0; }
  }

  function openRevenge() {
    var q = shuffleArr(getRevengeQueue());
    if (!q.length) { toast('틀린 문제가 없어요! 완벽해요'); return; }
    revengeState = { items: q, pos: 0, view: 'play', solved: 0, total: q.length, cur: null };
    loadRevengeItem();
    state.lastFocus = document.activeElement;
    showOverlay('revengeOverlay');
    renderRevenge();
    buddyIdle('revenge', 'revenge');
    focusEl($('revengeClose'));
  }

  function closeRevenge() {
    hideOverlayEl('revengeOverlay');
    revengeState = null;
    updateScrollLock();
    restoreFocus();
  }

  function loadRevengeItem() {
    var rs = revengeState;
    if (!rs) return;
    rs.cur = null;
    while (rs.pos < rs.items.length && !rs.cur) {
      var it = rs.items[rs.pos];
      var s = studyFor(it.code);
      if (it.type === 'order' && s && s.order[it.idx]) {
        rs.cur = { kind: 'order', item: it, q: makeOrderQ(s.order[it.idx]), status: 'idle' };
      } else if (it.type === 'quiz' && s && s.quiz[it.idx]) {
        rs.cur = { kind: 'quiz', item: it, picked: -1 };
      } else {
        rs.pos += 1;
      }
    }
  }

  function revengeNextBtnHTML(rs) {
    var last = rs.pos >= rs.total - 1;
    return '<div class="order-main"><button type="button" class="btn btn-primary" data-action="revenge-next">' + (last ? '리벤지 결과 보기' : '다음 문제') + icon('chev-right', 'sm') + '</button></div>';
  }

  function revengeOrderHTML(rs, cur) {
    var q = cur.q;
    var done = cur.status === 'correct' || cur.status === 'wrong';
    var html = '<div class="card order-card' + (cur.status === 'wrong' ? ' is-shake' : '') + '">';
    html += '<p class="order-ko">' + esc(q.def.ko) + '</p>';
    html += '<div class="order-answer' + (cur.status === 'correct' ? ' is-correct' : cur.status === 'wrong' ? ' is-wrong' : '') + '" aria-label="정답 영역">';
    if (!q.placed.length) {
      html += '<span class="order-placeholder">아래 단어를 탭해서 순서대로 놓아 보세요</span>';
    } else {
      q.placed.forEach(function (tid) {
        var w = esc(q.tokens[tid].word);
        if (done) html += '<span class="word-chip is-placed' + (cur.status === 'correct' ? ' is-correct' : ' is-wrong') + '">' + w + '</span>';
        else html += '<button type="button" class="word-chip is-placed" data-action="revenge-placed" data-tid="' + tid + '">' + w + '</button>';
      });
    }
    html += '</div>';
    if (!done) {
      if (q.pool.length) {
        html += '<div class="order-pool" aria-label="단어 보관함">';
        q.pool.forEach(function (tid) {
          html += '<button type="button" class="word-chip" data-action="revenge-pool" data-tid="' + tid + '">' + esc(q.tokens[tid].word) + '</button>';
        });
        html += '</div>';
      }
      html += '<div class="order-main"><button type="button" class="btn btn-primary" data-action="revenge-check"' + (q.pool.length ? ' disabled' : '') + '>정답 확인</button></div>';
    } else if (cur.status === 'correct') {
      html += '<div class="study-banner is-correct">' + icon('check', 'sm') + '<span>정답! 이 문제는 오답 큐에서 지워졌어요.</span></div>';
      html += revengeNextBtnHTML(rs);
    } else {
      var ansLine = q.tokens.map(function (t) { return esc(t.word); }).join(' ');
      html += '<div class="explain-card is-wrong" role="status">' +
        '<p class="explain-title">' + icon('x', 'sm') + '아쉬워요! 정답은 이 순서예요</p>' +
        '<p class="revenge-answer-line">' + ansLine + '</p>' +
        '<p class="explain-text">이 문제는 오답 큐에 남아 있어요. 다음에 다시 도전해요!</p>' +
      '</div>';
      html += revengeNextBtnHTML(rs);
    }
    html += '</div>';
    return html;
  }

  function revengeQuizHTML(rs, cur) {
    var s = studyFor(cur.item.code);
    var q = s.quiz[cur.item.idx];
    var picked = cur.picked;
    var answered = picked >= 0;
    var ok = answered && picked === q.answer;
    var html = '<div class="card quiz-card' + (answered && !ok ? ' is-shake' : '') + '">';
    html += '<p class="quiz-q"><span class="q-no">Q' + (cur.item.idx + 1) + '</span><span>' + esc(q.q) + '</span></p>';
    html += '<div class="quiz-options">';
    for (var i = 0; i < q.options.length; i++) {
      var cls = 'quiz-opt';
      var mark = '';
      if (answered) {
        if (i === q.answer) { cls += ' is-correct'; mark = icon('check', 'sm'); }
        else if (i === picked) { cls += ' is-wrong'; mark = icon('x', 'sm'); }
        else cls += ' is-dim';
      }
      html += '<button type="button" class="' + cls + '" data-action="revenge-pick" data-opt="' + i + '"' + (answered ? ' aria-disabled="true"' : '') + '>' +
        '<span class="opt-no">' + OPT_NO[i] + '</span><span class="opt-text">' + esc(q.options[i]) + '</span>' +
        (mark ? '<span class="opt-mark">' + mark + '</span>' : '') +
      '</button>';
    }
    html += '</div>';
    if (answered) {
      html += '<div class="explain-card ' + (ok ? 'is-correct' : 'is-wrong') + '" role="status">' +
        '<p class="explain-title">' + icon(ok ? 'check' : 'x', 'sm') + (ok ? '정답! 이 문제는 오답 큐에서 지워졌어요.' : '아쉬워요! 정답은 ' + OPT_NO[q.answer] + '번이에요. 이 문제는 큐에 남아 있어요.') + '</p>' +
        '<p class="explain-text">' + esc(q.explain) + '</p>' +
      '</div>';
      html += revengeNextBtnHTML(rs);
    }
    html += '</div>';
    return html;
  }

  function revengeClearHTML() {
    var rs = revengeState;
    var remaining = getRevengeQueue().length;
    var html = '<div class="card result-card game-result">' +
      '<p class="result-kicker">⚔️ 오답 리벤지 완료</p>' +
      '<p class="game-result-emoji" aria-hidden="true">' + (remaining ? '🎉' : '🏆') + '</p>' +
      '<p class="result-score"><span class="big">' + rs.solved + '</span><span class="den"> / ' + rs.total + '문제 해결</span></p>' +
      '<p class="result-msg">' + (remaining ? ('아직 ' + remaining + '문제가 큐에 남았어요. 다시 도전해 봐요!') : '틀린 문제가 없어요! 완벽해요') + '</p>' +
    '</div>' +
    '<div class="result-actions">' +
      (remaining ? '<button type="button" class="btn btn-primary" data-action="revenge-restart">남은 ' + remaining + '문제 다시 도전' + icon('chev-right', 'sm') + '</button>' : '') +
      '<button type="button" class="btn ' + (remaining ? 'btn-fill' : 'btn-primary') + '" data-action="revenge-close">닫기</button>' +
    '</div>';
    return html;
  }

  function renderRevenge() {
    var rs = revengeState;
    if (!rs) return;
    var body = $('revengeBody');
    var countEl = $('revengeCount');
    if (rs.view === 'clear') {
      if (countEl) countEl.textContent = '';
      body.innerHTML = revengeClearHTML();
      return;
    }
    var cur = rs.cur;
    if (!cur) { loadRevengeItem(); cur = rs.cur; }
    if (!cur) {
      rs.view = 'clear';
      renderRevenge();
      return;
    }
    var it = cur.item;
    var l = byCode[it.code];
    if (countEl) countEl.textContent = (rs.pos + 1) + ' / ' + rs.total;
    var html = '<div class="study-head">' +
      '<span class="code-chip">' + esc(it.code) + '</span>' +
      '<div class="study-head-main">' +
        '<p class="study-head-kicker">' + (it.type === 'order' ? '어순 10' : '퀴즈 10') + ' · ' + (it.idx + 1) + '번 문항</p>' +
        '<h3 class="study-head-title">' + esc(l ? l.title : it.code) + '</h3>' +
      '</div>' +
      '<span class="study-badge is-revenge">⚔️ 리벤지</span>' +
    '</div>' +
    '<div class="bar game-progress" role="progressbar" aria-label="리벤지 진행" aria-valuemin="0" aria-valuemax="' + rs.total + '" aria-valuenow="' + rs.pos + '"><span style="width:' + Math.round((rs.pos / rs.total) * 100) + '%"></span></div>';
    html += cur.kind === 'order' ? revengeOrderHTML(rs, cur) : revengeQuizHTML(rs, cur);
    body.innerHTML = html;
  }

  function onRevengePool(tid) {
    var rs = revengeState;
    if (!rs || rs.view !== 'play' || !rs.cur || rs.cur.kind !== 'order') return;
    var cur = rs.cur, q = cur.q;
    if (cur.status !== 'idle') return;
    var pos = q.pool.indexOf(tid);
    if (pos === -1) return;
    q.pool.splice(pos, 1);
    q.placed.push(tid);
    renderRevenge();
  }
  function onRevengePlaced(tid) {
    var rs = revengeState;
    if (!rs || rs.view !== 'play' || !rs.cur || rs.cur.kind !== 'order') return;
    var cur = rs.cur, q = cur.q;
    if (cur.status !== 'idle') return;
    var idx = q.placed.indexOf(tid);
    if (idx === -1) return;
    q.placed.splice(idx, 1);
    q.pool.push(tid);
    q.pool.sort(function (a, b) { return q.order0.indexOf(a) - q.order0.indexOf(b); });
    renderRevenge();
  }
  function onRevengeCheck() {
    var rs = revengeState;
    if (!rs || rs.view !== 'play' || !rs.cur || rs.cur.kind !== 'order') return;
    var cur = rs.cur, q = cur.q;
    if (cur.status !== 'idle' || q.pool.length) return;
    if (isCorrectSeq(q, q.placed)) {
      cur.status = 'correct';
      rs.solved += 1;
      removeWrong('order', cur.item.code, cur.item.idx);
      sfx('correct');
      buddyReact('revenge', 'correct');
      renderAll();
    } else {
      cur.status = 'wrong';
      sfx('wrong');
      buddyReact('revenge', 'oops');
    }
    renderRevenge();
  }
  function onRevengePick(opt) {
    var rs = revengeState;
    if (!rs || rs.view !== 'play' || !rs.cur || rs.cur.kind !== 'quiz') return;
    var cur = rs.cur;
    if (cur.picked >= 0) return;
    cur.picked = opt;
    var s = studyFor(cur.item.code);
    var q = s.quiz[cur.item.idx];
    if (opt === q.answer) {
      rs.solved += 1;
      removeWrong('quiz', cur.item.code, cur.item.idx);
      sfx('correct');
      buddyReact('revenge', 'correct');
      renderAll();
    } else {
      sfx('wrong');
      buddyReact('revenge', 'oops');
    }
    renderRevenge();
  }
  function onRevengeNext() {
    var rs = revengeState;
    if (!rs || rs.view !== 'play' || !rs.cur) return;
    var cur = rs.cur;
    var resolved = cur.kind === 'order' ? (cur.status === 'correct' || cur.status === 'wrong') : cur.picked >= 0;
    if (!resolved) return;
    rs.pos += 1;
    if (rs.pos >= rs.items.length) {
      rs.view = 'clear';
      sfx('complete');
      buddyReact('revenge', 'done');
      renderRevenge();
      scrollGameTop('revengeOverlay');
      return;
    }
    loadRevengeItem();
    if (!rs.cur) {
      rs.view = 'clear';
      sfx('complete');
      buddyReact('revenge', 'done');
      renderRevenge();
      scrollGameTop('revengeOverlay');
      return;
    }
    buddyIdle('revenge', 'revenge');
    renderRevenge();
    scrollGameTop('revengeOverlay');
  }
  function onRevengeRestart() {
    var remaining = shuffleArr(getRevengeQueue());
    if (!remaining.length) { toast('틀린 문제가 없어요! 완벽해요'); closeRevenge(); return; }
    revengeState = { items: remaining, pos: 0, view: 'play', solved: 0, total: remaining.length, cur: null };
    loadRevengeItem();
    renderRevenge();
    scrollGameTop('revengeOverlay');
  }

  /* ---------- ⏱️ 1분 어순 타임어택 ---------- */
  var TA_DURATION_MS = 60000;
  var taState = null;
  var taTimerId = null;

  function taClearTimer() {
    if (taTimerId) { clearInterval(taTimerId); taTimerId = null; }
  }
  function taPool() {
    var unlock = isUnlockPreview();
    var pool = [];
    studyPilotCodes().forEach(function (code) {
      var l = byCode[code];
      var s = studyFor(code);
      if (!l || !s) return;
      var allowed = unlock || !!l.free || !!getNoteRec(code) || !!getOrderRec(code) || !!getQuizRec(code);
      if (!allowed) return;
      s.order.forEach(function (def, i) { pool.push({ code: code, idx: i, def: def }); });
    });
    return pool;
  }
  function startTimeattack() {
    var pool = taPool();
    if (!pool.length) { toast('출제할 어순 문제가 없어요'); return; }
    taClearTimer();
    shuffleArr(pool);
    var wasHidden = $('taOverlay').hidden;
    if (wasHidden) state.lastFocus = document.activeElement;
    taState = {
      deck: pool, deckPos: 0, lastDef: null, cur: null,
      score: 0, correct: 0, passed: 0, combo: 0, maxCombo: 0,
      deadline: 0, timeLeft: TA_DURATION_MS, view: 'play',
      flash: null, newBestScore: false, newBestCombo: false
    };
    showOverlay('taOverlay');
    taState.deadline = Date.now() + TA_DURATION_MS;
    taState.timeLeft = TA_DURATION_MS;
    taNextQuestion();
    buddyIdle('ta', 'ta');
    taTimerId = setInterval(taTick, 100);
    focusEl($('taClose'));
  }
  function taDrawDef() {
    var ts = taState;
    if (!ts || !ts.deck.length) return null;
    if (ts.deckPos >= ts.deck.length) { shuffleArr(ts.deck); ts.deckPos = 0; }
    var def = ts.deck[ts.deckPos++].def;
    if (ts.lastDef && ts.deck.length > 1 && def === ts.lastDef) {
      if (ts.deckPos >= ts.deck.length) { shuffleArr(ts.deck); ts.deckPos = 0; }
      def = ts.deck[ts.deckPos++].def;
    }
    ts.lastDef = def;
    return def;
  }
  function taNextQuestion() {
    var ts = taState;
    var def = taDrawDef();
    if (!def) return;
    var q = makeOrderQ(def);
    q.status = 'idle';
    q.shake = false;
    ts.cur = q;
    renderTa();
  }
  function taPlace(tid) {
    var ts = taState;
    if (!ts || ts.view !== 'play' || !ts.cur) return;
    var q = ts.cur;
    if (q.status === 'correct') return;
    var pos = q.pool.indexOf(tid);
    if (pos === -1) return;
    q.pool.splice(pos, 1);
    q.placed.push(tid);
    if (q.status === 'wrong') { q.status = 'idle'; ts.flash = null; }
    if (!q.pool.length) { taCheck(); return; }
    renderTa();
  }
  function taUnplace(tid) {
    var ts = taState;
    if (!ts || ts.view !== 'play' || !ts.cur) return;
    var q = ts.cur;
    if (q.status === 'correct') return;
    var idx = q.placed.indexOf(tid);
    if (idx === -1) return;
    q.placed.splice(idx, 1);
    q.pool.push(tid);
    q.pool.sort(function (a, b) { return q.order0.indexOf(a) - q.order0.indexOf(b); });
    if (q.status === 'wrong') q.status = 'idle';
    renderTa();
  }
  function taCheck() {
    var ts = taState;
    if (!ts || ts.view !== 'play' || !ts.cur) return;
    var q = ts.cur;
    if (isCorrectSeq(q, q.placed)) {
      q.status = 'correct';
      ts.correct += 1;
      ts.combo += 1;
      if (ts.combo > ts.maxCombo) ts.maxCombo = ts.combo;
      var bonus = Math.min(ts.combo - 1, 10) * 20;
      var pts = 100 + bonus;
      ts.score += pts;
      var extraSec = 0;
      if (ts.combo % 3 === 0) {
        extraSec = 2;
        ts.deadline += extraSec * 1000;
        ts.timeLeft += extraSec * 1000;
      }
      ts.flash = { pts: pts, sec: extraSec };
      sfx(ts.combo >= 2 ? 'combo' : 'correct');
      if (extraSec) sfx('bonus');
      if (ts.combo >= 2) buddyReact('ta', 'combo', ts.combo); else buddyReact('ta', 'correct');
      if (Date.now() >= ts.deadline) { finishTimeattack(); return; }
      taNextQuestion();
    } else {
      q.status = 'wrong';
      q.shake = true;
      ts.combo = 0;
      ts.flash = null;
      sfx('wrong');
      buddyReact('ta', 'oops');
      renderTa();
    }
  }
  function taPass() {
    var ts = taState;
    if (!ts || ts.view !== 'play') return;
    ts.passed += 1;
    ts.combo = 0;
    ts.flash = null;
    sfx('pass');
    buddyReact('ta', 'pass');
    if (Date.now() >= ts.deadline) { finishTimeattack(); return; }
    taNextQuestion();
  }
  function taTick() {
    var ts = taState;
    if (!ts || ts.view !== 'play') { taClearTimer(); return; }
    ts.timeLeft = ts.deadline - Date.now();
    if (ts.timeLeft <= 0) {
      ts.timeLeft = 0;
      taUpdateTimerDom(ts);
      finishTimeattack();
      return;
    }
    taUpdateTimerDom(ts);
  }
  function taUpdateTimerDom(ts) {
    var sec = Math.max(0, Math.ceil(ts.timeLeft / 1000));
    var num = $('taTimerNum');
    if (num) num.textContent = String(sec);
    var fill = $('taTimerFill');
    if (fill) fill.style.width = Math.max(0, Math.min(100, (ts.timeLeft / TA_DURATION_MS) * 100)) + '%';
    var box = $('taTimerBox');
    if (box) box.classList.toggle('is-low', ts.timeLeft <= 10000);
    var bar = $('taTimerBar');
    if (bar) bar.classList.toggle('is-low', ts.timeLeft <= 10000);
  }
  function renderTa() {
    var ts = taState;
    if (!ts) return;
    var body = $('taBody');
    if (ts.view === 'result') { body.innerHTML = taResultHTML(ts); return; }
    var q = ts.cur;
    if (!q) { body.innerHTML = ''; return; }
    var flash = ts.flash;
    ts.flash = null;
    var low = ts.timeLeft <= 10000;
    var sec = Math.max(0, Math.ceil(ts.timeLeft / 1000));
    var pctW = Math.max(0, Math.min(100, (ts.timeLeft / TA_DURATION_MS) * 100));
    var shake = !!q.shake;
    q.shake = false;
    var html = '<div class="card ta-card' + (shake ? ' is-shake' : '') + '">';
    html += '<div class="ta-top">' +
      '<div class="ta-timer' + (low ? ' is-low' : '') + '" id="taTimerBox"><span class="ta-timer-ico" aria-hidden="true">⏱️</span><strong id="taTimerNum">' + sec + '</strong><span>초</span></div>' +
      '<div class="ta-score"><span>점수</span><strong id="taScoreNum">' + fmtNum(ts.score) + '</strong></div>' +
    '</div>';
    html += '<div class="bar ta-bar' + (low ? ' is-low' : '') + '" id="taTimerBar" role="progressbar" aria-label="남은 시간" aria-valuemin="0" aria-valuemax="60" aria-valuenow="' + sec + '"><span id="taTimerFill" style="width:' + pctW + '%"></span></div>';
    html += '<div class="ta-meta">' +
      '<span class="ta-count">맞힘 <b>' + ts.correct + '</b></span>' +
      comboBadgeHTML(ts.combo, ts.combo >= 2, !!flash) +
      (flash ? '<span class="ta-float" id="taFloat">+' + flash.pts + (flash.sec ? ' · +' + flash.sec + '초' : '') + '</span>' : '') +
    '</div>';
    html += '<p class="order-ko ta-ko">' + esc(q.def.ko) + '</p>';
    html += '<div class="order-answer' + (q.status === 'wrong' ? ' is-wrong' : '') + '" aria-label="정답 영역">';
    if (!q.placed.length) {
      html += '<span class="order-placeholder">단어를 탭해서 순서대로 놓아 보세요</span>';
    } else {
      q.placed.forEach(function (tid) {
        html += '<button type="button" class="word-chip is-placed' + (q.status === 'wrong' ? ' is-wrong' : '') + '" data-action="ta-placed" data-tid="' + tid + '">' + esc(q.tokens[tid].word) + '</button>';
      });
    }
    html += '</div>';
    html += '<div class="order-pool" aria-label="단어 보관함">';
    q.pool.forEach(function (tid) {
      html += '<button type="button" class="word-chip" data-action="ta-pool" data-tid="' + tid + '">' + esc(q.tokens[tid].word) + '</button>';
    });
    html += '</div>';
    html += '<p class="order-feedback' + (q.status === 'wrong' ? ' is-wrong' : '') + '" role="status" aria-live="polite">' + (q.status === 'wrong' ? '순서가 달라요! 단어를 눌러 고쳐 보세요.' : '단어를 모두 놓으면 자동으로 채점돼요.') + '</p>';
    html += '<div class="order-main"><button type="button" class="btn btn-fill ta-pass" data-action="ta-pass">패스 <span aria-hidden="true">→</span></button></div>';
    html += '<p class="ta-hint">💡 3연속 정답마다 +2초 보너스!</p>';
    html += '</div>';
    body.innerHTML = html;
  }
  function finishTimeattack() {
    var ts = taState;
    if (!ts || ts.view === 'result') return;
    taClearTimer();
    ts.view = 'result';
    var prev = taBest();
    ts.newBestScore = ts.score > prev.score;
    ts.newBestCombo = ts.maxCombo > prev.combo;
    if (ts.newBestScore) lsSet('ta_best_score', String(ts.score));
    if (ts.newBestCombo) lsSet('ta_best_combo', String(ts.maxCombo));
    ts.flash = null;
    sfx('complete');
    buddyReact('ta', 'done');
    if (ts.correct > 0) recordActivity();
    renderTa();
    scrollGameTop('taOverlay');
  }
  function taResultHTML(ts) {
    var best = taBest();
    var html = '<div class="card result-card game-result">' +
      '<p class="result-kicker">⏱️ 타임어택 결과</p>' +
      '<p class="game-result-emoji" aria-hidden="true">' + (ts.newBestScore ? '🏆' : (ts.correct > 0 ? '🎯' : '💪')) + '</p>' +
      '<p class="result-score"><span class="big">' + fmtNum(ts.score) + '</span><span class="den">점</span></p>' +
      '<p class="result-msg">' + (ts.newBestScore ? '🏅 새 최고 기록! ' : '') + '어순 ' + ts.correct + '개를 맞혔어요.' + (ts.newBestCombo && ts.maxCombo > 0 ? ' 최고 콤보 ' + ts.maxCombo + ' 신기록!' : '') + '</p>' +
      '<div class="ta-result-grid">' +
        '<div class="ta-result-tile"><span>맞힌 문제</span><strong>' + ts.correct + '개</strong></div>' +
        '<div class="ta-result-tile"><span>최고 콤보</span><strong>' + ts.maxCombo + '</strong></div>' +
        '<div class="ta-result-tile"><span>건너뛴 문제</span><strong>' + ts.passed + '개</strong></div>' +
        '<div class="ta-result-tile"><span>최고 기록</span><strong>' + fmtNum(best.score) + '점</strong></div>' +
      '</div>' +
    '</div>' +
    '<div class="result-actions">' +
      '<button type="button" class="btn btn-primary" data-action="ta-start">다시 도전' + icon('chev-right', 'sm') + '</button>' +
      '<button type="button" class="btn btn-fill" data-action="ta-close">닫기</button>' +
    '</div>';
    return html;
  }
  function closeTimeattack() {
    taClearTimer();
    hideOverlayEl('taOverlay');
    taState = null;
    updateScrollLock();
    renderAll();
    restoreFocus();
  }

  /* ============================================================ 👑 단원 보스 퀴즈 (전체 화면) */
  var bossState = null;

  function pickBossItems(pool) {
    var copy = shuffleArr(pool.slice());
    return copy.slice(0, Math.min(BOSS_MAX, copy.length));
  }

  function openBoss(unitNo) {
    var u = findUnit(unitNo);
    if (!u) return;
    var pool = bossPool(unitNo);
    if (!pool.length) { toast('이 단원의 보스 퀴즈는 문제 준비 중이에요'); return; }
    startBoss(u, pickBossItems(pool));
  }

  function startBoss(u, items) {
    if ($('bossOverlay').hidden) state.lastFocus = document.activeElement;
    bossState = {
      unitNo: u.unit_no,
      unitTitle: u.unit_no === 0 ? '프리뷰' : u.unit_title,
      items: items, pos: 0, view: 'play',
      score: 0, combo: 0, maxCombo: 0,
      quizPicked: -1, orderQ: null, orderStatus: 'idle', shake: false,
      passed: false, need: Math.ceil(items.length * BOSS_PASS_RATE), best: 0,
      newBest: false, justEarned: false, results: []
    };
    $('bossTopLabel').textContent = '👑 Unit ' + u.unit_no + ' · ' + (u.unit_no === 0 ? '프리뷰' : u.unit_title) + ' 마스터';
    loadBossItem();
    showOverlay('bossOverlay');
    renderBoss();
    buddyIdle('boss', 'boss');
    scrollGameTop('bossOverlay');
    focusEl($('bossClose'));
  }

  function loadBossItem() {
    var bs = bossState;
    if (!bs) return;
    bs.quizPicked = -1;
    bs.orderQ = null;
    bs.orderStatus = 'idle';
    bs.shake = false;
    var it = bs.items[bs.pos];
    if (!it || it.kind !== 'order') return;
    var s = studyFor(it.code);
    if (s && s.order[it.idx]) bs.orderQ = makeOrderQ(s.order[it.idx]);
  }

  function bossQuizHTML(bs, it, s, shake) {
    var q = s.quiz[it.idx];
    var picked = bs.quizPicked;
    var answered = picked >= 0;
    var ok = answered && picked === q.answer;
    var html = '<div class="card quiz-card boss-card' + (shake ? ' is-shake' : '') + '">';
    html += '<p class="quiz-q"><span class="q-no">Q' + (bs.pos + 1) + '</span><span>' + esc(q.q) + '</span></p>';
    html += '<div class="quiz-options">';
    for (var i = 0; i < q.options.length; i++) {
      var cls = 'quiz-opt';
      var mark = '';
      if (answered) {
        if (i === q.answer) { cls += ' is-correct'; mark = icon('check', 'sm'); }
        else if (i === picked) { cls += ' is-wrong'; mark = icon('x', 'sm'); }
        else cls += ' is-dim';
      }
      html += '<button type="button" class="' + cls + '" data-action="boss-pick" data-opt="' + i + '"' + (answered ? ' aria-disabled="true"' : '') + '>' +
        '<span class="opt-no">' + OPT_NO[i] + '</span><span class="opt-text">' + esc(q.options[i]) + '</span>' +
        (mark ? '<span class="opt-mark">' + mark + '</span>' : '') +
      '</button>';
    }
    html += '</div>';
    if (answered) {
      html += '<div class="explain-card ' + (ok ? 'is-correct' : 'is-wrong') + '" role="status">' +
        '<p class="explain-title">' + icon(ok ? 'check' : 'x', 'sm') + (ok ? '정답이에요!' : '아쉬워요! 정답은 ' + OPT_NO[q.answer] + '번이에요.') + '</p>' +
        '<p class="explain-text">' + esc(q.explain) + '</p>' +
      '</div>';
      html += '<div class="order-main"><button type="button" class="btn btn-primary" data-action="boss-next">' + bossNextLabel(bs) + icon('chev-right', 'sm') + '</button></div>';
    }
    html += '</div>';
    return html;
  }

  function bossNextLabel(bs) {
    return bs.pos >= bs.items.length - 1 ? '보스 결과 보기' : '다음 문제';
  }

  function bossOrderHTML(bs, it, s, shake) {
    var q = bs.orderQ;
    if (!q) return '';
    var status = bs.orderStatus;
    var done = status === 'correct' || status === 'wrong';
    var html = '<div class="card order-card boss-card' + (shake ? ' is-shake' : '') + '">';
    html += '<p class="order-ko">' + esc(q.def.ko) + '</p>';
    html += '<div class="order-answer' + (status === 'correct' ? ' is-correct' : status === 'wrong' ? ' is-wrong' : '') + '" aria-label="정답 영역">';
    if (!q.placed.length) {
      html += '<span class="order-placeholder">아래 단어를 탭해서 순서대로 놓아 보세요</span>';
    } else {
      q.placed.forEach(function (tid) {
        var w = esc(q.tokens[tid].word);
        if (done) html += '<span class="word-chip is-placed' + (status === 'correct' ? ' is-correct' : ' is-wrong') + '">' + w + '</span>';
        else html += '<button type="button" class="word-chip is-placed" data-action="boss-placed" data-tid="' + tid + '">' + w + '</button>';
      });
    }
    html += '</div>';
    if (!done) {
      if (q.pool.length) {
        html += '<div class="order-pool" aria-label="단어 보관함">';
        q.pool.forEach(function (tid) {
          html += '<button type="button" class="word-chip" data-action="boss-pool" data-tid="' + tid + '">' + esc(q.tokens[tid].word) + '</button>';
        });
        html += '</div>';
      }
      html += '<p class="order-feedback" role="status" aria-live="polite">단어를 모두 놓고 정답 확인을 눌러요.</p>';
      html += '<div class="order-main"><button type="button" class="btn btn-primary" data-action="boss-check"' + (q.pool.length ? ' disabled' : '') + '>정답 확인</button></div>';
    } else if (status === 'correct') {
      html += '<div class="study-banner is-correct">' + icon('check', 'sm') + '<span>정답이에요! 문장이 완성됐어요.</span></div>';
      html += '<div class="order-main"><button type="button" class="btn btn-primary" data-action="boss-next">' + bossNextLabel(bs) + icon('chev-right', 'sm') + '</button></div>';
    } else {
      var ansLine = q.tokens.map(function (t) { return esc(t.word); }).join(' ');
      html += '<div class="explain-card is-wrong" role="status">' +
        '<p class="explain-title">' + icon('x', 'sm') + '아쉬워요! 정답은 이 순서예요</p>' +
        '<p class="revenge-answer-line">' + ansLine + '</p>' +
        '<p class="explain-text">이 문제는 오답 리벤지 큐에 담겨 있어요.</p>' +
      '</div>';
      html += '<div class="order-main"><button type="button" class="btn btn-primary" data-action="boss-next">' + bossNextLabel(bs) + icon('chev-right', 'sm') + '</button></div>';
    }
    html += '</div>';
    return html;
  }

  function renderBoss() {
    var bs = bossState;
    if (!bs) return;
    var body = $('bossBody');
    var countEl = $('bossCount');
    if (bs.view === 'result') {
      if (countEl) countEl.textContent = '';
      body.innerHTML = bossResultHTML(bs);
      return;
    }
    var total = bs.items.length;
    var it = bs.items[bs.pos];
    if (!it) { finishBoss(); return; }
    if (countEl) countEl.textContent = (bs.pos + 1) + ' / ' + total;
    var l = byCode[it.code];
    var s = studyFor(it.code);
    var shake = bs.shake;
    bs.shake = false;
    var html = '<div class="study-head">' +
      '<span class="code-chip">' + esc(it.code) + '</span>' +
      '<div class="study-head-main">' +
        '<p class="study-head-kicker">단원 보스 · ' + (it.kind === 'order' ? '어순 ' : '퀴즈 ') + (it.idx + 1) + '번</p>' +
        '<h3 class="study-head-title">' + esc(l ? l.title : it.code) + '</h3>' +
      '</div>' +
      '<span class="study-badge is-boss">👑 보스</span>' +
    '</div>' +
    '<div class="boss-progress-row">' +
      '<span class="order-count"><b>' + (bs.pos + 1) + '</b> / ' + total + '</span>' +
      '<span class="game-top-right">' + comboBadgeHTML(bs.combo, bs.combo >= 2, true) + '<span class="order-score">맞힘 ' + bs.score + '</span></span>' +
    '</div>' +
    '<div class="bar game-progress boss-progress" role="progressbar" aria-label="보스 퀴즈 진행" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + (bs.pos + 1) + '"><span style="width:' + Math.round(((bs.pos + 1) / total) * 100) + '%"></span></div>';
    html += it.kind === 'order' ? bossOrderHTML(bs, it, s, shake) : bossQuizHTML(bs, it, s, shake);
    body.innerHTML = html;
  }

  function bossResultHTML(bs) {
    var total = bs.items.length;
    var need = bs.need;
    var dots = '';
    for (var i = 0; i < total; i++) {
      var ok = !!bs.results[i];
      dots += '<span class="result-dot ' + (ok ? 'is-correct' : 'is-wrong') + '">' + (i + 1) + '</span>';
    }
    var msg;
    if (bs.passed) {
      msg = bs.justEarned ? '통과! 👑 왕관 배지를 획득했어요. 유닛 헤더에 표시돼요!' : '통과! 👑 왕관 배지를 지켰어요.';
    } else {
      msg = '아쉬워요! ' + need + ' / ' + total + ' 이상 맞히면 👑 왕관 배지를 받아요.';
    }
    return '<div class="card result-card boss-result' + (bs.passed ? ' is-pass' : '') + '">' +
      '<p class="result-kicker">👑 Unit ' + bs.unitNo + ' · ' + esc(bs.unitTitle) + ' 단원 마스터</p>' +
      '<p class="game-result-emoji" aria-hidden="true">' + (bs.passed ? '👑' : '💪') + '</p>' +
      '<p class="result-score"><span class="big">' + bs.score + '</span><span class="den"> / ' + total + '</span></p>' +
      '<p class="result-msg">' + esc(msg) + '</p>' +
      '<div class="result-dots">' + dots + '</div>' +
      '<p class="result-best">' + esc('최고 점수 ' + bs.best + ' / ' + total + (bs.newBest ? ' · 새 기록!' : '')) + '</p>' +
      (bs.maxCombo >= 2 ? '<p class="result-combo">🔥 최고 콤보 ' + bs.maxCombo + ' COMBO</p>' : '') +
    '</div>' +
    '<div class="result-actions">' +
      '<button type="button" class="btn btn-primary" data-action="boss-restart">다시 도전' + icon('chev-right', 'sm') + '</button>' +
      '<button type="button" class="btn btn-fill" data-action="boss-close">길로 돌아가기</button>' +
    '</div>';
  }

  function onBossPick(opt) {
    var bs = bossState;
    if (!bs || bs.view !== 'play') return;
    var it = bs.items[bs.pos];
    if (!it || it.kind !== 'quiz' || bs.quizPicked >= 0) return;
    var s = studyFor(it.code);
    var q = s.quiz[it.idx];
    bs.quizPicked = opt;
    if (opt === q.answer) {
      bs.score += 1;
      bs.combo += 1;
      if (bs.combo > bs.maxCombo) bs.maxCombo = bs.combo;
      bs.results.push(true);
      removeWrong('quiz', it.code, it.idx);
      sfx(bs.combo >= 2 ? 'combo' : 'correct');
      if (bs.combo >= 2) buddyReact('boss', 'combo', bs.combo); else buddyReact('boss', 'correct');
    } else {
      bs.combo = 0;
      bs.shake = true;
      bs.results.push(false);
      addWrong('quiz', it.code, it.idx);
      sfx('wrong');
      buddyReact('boss', 'oops');
    }
    renderBoss();
  }

  function onBossPool(tid) {
    var bs = bossState;
    if (!bs || bs.view !== 'play') return;
    var q = bs.orderQ;
    if (!q || bs.orderStatus !== 'idle') return;
    var pos = q.pool.indexOf(tid);
    if (pos === -1) return;
    q.pool.splice(pos, 1);
    q.placed.push(tid);
    renderBoss();
  }

  function onBossPlaced(tid) {
    var bs = bossState;
    if (!bs || bs.view !== 'play') return;
    var q = bs.orderQ;
    if (!q || bs.orderStatus !== 'idle') return;
    var idx = q.placed.indexOf(tid);
    if (idx === -1) return;
    q.placed.splice(idx, 1);
    q.pool.push(tid);
    q.pool.sort(function (a, b) { return q.order0.indexOf(a) - q.order0.indexOf(b); });
    renderBoss();
  }

  function onBossCheck() {
    var bs = bossState;
    if (!bs || bs.view !== 'play') return;
    var q = bs.orderQ;
    var it = bs.items[bs.pos];
    if (!q || !it || bs.orderStatus !== 'idle' || q.pool.length) return;
    if (isCorrectSeq(q, q.placed)) {
      bs.orderStatus = 'correct';
      bs.score += 1;
      bs.combo += 1;
      if (bs.combo > bs.maxCombo) bs.maxCombo = bs.combo;
      bs.results.push(true);
      removeWrong('order', it.code, it.idx);
      sfx(bs.combo >= 2 ? 'combo' : 'correct');
      if (bs.combo >= 2) buddyReact('boss', 'combo', bs.combo); else buddyReact('boss', 'correct');
    } else {
      bs.orderStatus = 'wrong';
      bs.combo = 0;
      bs.shake = true;
      bs.results.push(false);
      addWrong('order', it.code, it.idx);
      sfx('wrong');
      buddyReact('boss', 'oops');
    }
    renderBoss();
  }

  function onBossNext() {
    var bs = bossState;
    if (!bs || bs.view !== 'play') return;
    var it = bs.items[bs.pos];
    if (!it) return;
    var resolved = it.kind === 'quiz' ? bs.quizPicked >= 0 : (bs.orderStatus === 'correct' || bs.orderStatus === 'wrong');
    if (!resolved) return;
    if (bs.pos >= bs.items.length - 1) { finishBoss(); return; }
    bs.pos += 1;
    loadBossItem();
    buddyIdle('boss', 'boss');
    renderBoss();
    scrollGameTop('bossOverlay');
  }

  function finishBoss() {
    var bs = bossState;
    if (!bs || bs.view === 'result') return;
    var total = bs.items.length;
    var need = Math.ceil(total * BOSS_PASS_RATE);
    var pass = bs.score >= need;
    var prev = getBossRec(bs.unitNo) || {};
    var prevBest = (typeof prev.best === 'number') ? prev.best : -1;
    var best = Math.max(prevBest, bs.score);
    var nowDone = pass || !!prev.done;
    writeRec('boss_' + bs.unitNo, { done: nowDone, best: best, total: total, at: new Date().toISOString() });
    bs.passed = pass;
    bs.need = need;
    bs.best = best;
    bs.newBest = bs.score > prevBest;
    bs.justEarned = pass && !prev.done;
    bs.view = 'result';
    sfx(pass ? 'complete' : 'pass');
    buddyReact('boss', pass ? 'done' : 'pass');
    if (bs.score > 0) recordActivity(); else renderAll();
    renderBoss();
    scrollGameTop('bossOverlay');
  }

  function restartBoss() {
    var bs = bossState;
    if (!bs) return;
    var u = findUnit(bs.unitNo);
    if (!u) return;
    var pool = bossPool(bs.unitNo);
    if (!pool.length) { closeBoss(); return; }
    startBoss(u, pickBossItems(pool));
  }

  function closeBoss() {
    hideOverlayEl('bossOverlay');
    bossState = null;
    updateScrollLock();
    renderAll();
    restoreFocus();
  }

  /* ============================================================ 꾸미기 캐릭터 · 상시 동행 · 옷장 · 보상 상자 (2026-12-28) */

  /* ---------- 데이터 조회 · 장착 상태 ---------- */
  function avChar(id) {
    for (var i = 0; i < AV.characters.length; i++) if (AV.characters[i].id === id) return AV.characters[i];
    return null;
  }
  function avOutfit(id) {
    for (var i = 0; i < AV.outfits.length; i++) if (AV.outfits[i].id === id) return AV.outfits[i];
    return null;
  }
  function avBag(id) {
    for (var i = 0; i < AV.bags.length; i++) if (AV.bags[i].id === id) return AV.bags[i];
    return null;
  }
  function avPet(id) {
    for (var i = 0; i < AV.pets.length; i++) if (AV.pets[i].id === id) return AV.pets[i];
    return null;
  }
  function avDefaultChar() {
    return avChar(AV.defaultChar) ? AV.defaultChar : (AV.characters[0] ? AV.characters[0].id : 'g1');
  }
  function getAvatarId() {
    var id = lsGet('avatar_id');
    return (id && avChar(id)) ? id : null;
  }
  function hasPickedAvatar() { return !!getAvatarId(); }
  function currentChar() { return avChar(getAvatarId()) || avChar(avDefaultChar()) || { id: 'g1', name: '여1' }; }
  function outfitHasArt(o, charId) { return !!(o && o.art && o.art.indexOf(charId) !== -1); }
  function getEquippedOutfitId(charId) {
    var oid = lsGet('avatar_outfit') || 'base';
    if (oid === 'base') return 'base';
    var o = avOutfit(oid);
    if (!o || !isAvatarUnlocked(oid) || !outfitHasArt(o, charId)) return 'base';
    return oid;
  }
  function getEquippedBagId() {
    var id = lsGet('avatar_bag');
    return (id && avBag(id) && isAvatarUnlocked(id)) ? id : '';
  }
  function getEquippedPetId() {
    var id = lsGet('avatar_pet');
    return (id && avPet(id) && isAvatarUnlocked(id)) ? id : '';
  }
  function charImgFile(charId, outfitId) {
    if (!outfitId || outfitId === 'base') return charId + '_base.webp';
    return charId + '_' + outfitId + '.webp';
  }
  /* 파일 이름 → 실제 src. AV.inline(피클 미니앱용 data URI 모음)이 있으면 그리로, 없으면 로컬 WebP 경로 */
  function avatarUrl(file) { return (AV.inline && AV.inline[file]) ? AV.inline[file] : (AVA_BASE + file); }
  function charImgSrc(charId, outfitId) { return avatarUrl(charImgFile(charId, outfitId)); }
  function itemImgSrc(item) { return (item && item.file) ? avatarUrl(item.file) : ''; }

  /* ---------- 해금 조건 · 보상 상자 ---------- */
  function completedLessonCount() {
    var n = 0;
    LESSONS.forEach(function (l) { if (isLessonComplete(l)) n++; });
    return n;
  }
  function streakDaysStored() {
    var n = parseInt(lsGet('streak_days') || '0', 10);
    return (isFinite(n) && n > 0) ? n : 0;
  }
  function avatarCondValue(type) {
    if (type === 'stars') return computeStars().earned;
    if (type === 'done') return completedLessonCount();
    if (type === 'boss') return countBossDone();
    if (type === 'streak') return streakDaysStored();
    if (type === 'ta') return taBest().score;
    return 0;
  }
  function avatarCondMet(cond) { return !!cond && avatarCondValue(cond.type) >= cond.target; }
  function readAvatarUnlocked() {
    var raw = lsGet('avatar_unlocked');
    if (!raw) return [];
    try {
      var a = JSON.parse(raw);
      if (Array.isArray(a)) return a.filter(function (v) { return typeof v === 'string'; });
    } catch (e) {}
    return [];
  }
  function writeAvatarUnlocked(arr) { lsSet('avatar_unlocked', JSON.stringify(arr)); }
  function avatarAllItems() {
    var out = [];
    AV.outfits.forEach(function (o) {
      if (o.free || !o.cond) return;
      out.push({ id: o.id, kind: 'outfit', name: o.name, emoji: o.emoji || '👗', cond: o.cond });
    });
    AV.bags.forEach(function (b) {
      out.push({ id: b.id, kind: 'bag', name: b.name, emoji: b.emoji || '🎒', cond: b.cond });
    });
    AV.pets.forEach(function (p) {
      out.push({ id: p.id, kind: 'pet', name: p.name, emoji: p.emoji || '🐾', cond: p.cond });
    });
    return out;
  }
  function findAvatarItem(id) {
    var list = avatarAllItems();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function isAvatarUnlocked(id) {
    if (id === 'base') return true;
    var it = findAvatarItem(id);
    if (!it) return false;
    if (avatarCondMet(it.cond)) return true;
    return readAvatarUnlocked().indexOf(id) !== -1;
  }
  /* 조건을 이미 채운 아이템을 avatar_unlocked에 저장하고 새 해금 토스트를 띄운다.
     (기존 진도가 있는 사용자도 처음 열 때 즉시 해금 · 완료 시 보상 루프) */
  function refreshAvatarUnlocks(opts) {
    opts = opts || {};
    var saved = readAvatarUnlocked();
    var added = [];
    avatarAllItems().forEach(function (it) {
      if (saved.indexOf(it.id) === -1 && avatarCondMet(it.cond)) { saved.push(it.id); added.push(it); }
    });
    if (!added.length) return added;
    writeAvatarUnlocked(saved);
    if (opts.toast !== false) {
      var names = added.slice(0, 2).map(function (a) { return a.emoji + ' ' + a.name; }).join(', ');
      var msg = '🎁 새 아이템 ' + added.length + '개 해금! ' + names + (added.length > 2 ? ' 외' : '') + ' — 옷장에서 확인해 보세요';
      if (opts.delay) setTimeout(function () { toast(msg, 3800); }, opts.delay);
      else toast(msg, 3800);
    }
    return added;
  }

  /* ---------- 1) 홈 메인 스테이지 ---------- */
  function stageSpeechText() {
    var hl = hereLesson();
    var streak = currentStreakDays();
    var main = hl ? ('오늘은 <b>' + esc(hl.code) + '</b>강 도전해 볼까?') : '오늘 배운 걸 복습해 볼까?';
    if (streak >= 2) main = '🔥 ' + streak + '일 연속! ' + main;
    return main;
  }
  function homeStageHTML() {
    var c = currentChar();
    var oid = getEquippedOutfitId(c.id);
    var o = avOutfit(oid);
    var bag = avBag(getEquippedBagId());
    var pet = avPet(getEquippedPetId());
    var stars = computeStars();
    var streak = currentStreakDays();
    var gear = [o ? o.name : '', bag ? bag.name : '', pet ? pet.name : ''].filter(Boolean).join(' · ');
    return '<section class="avatar-stage" id="homeStage" aria-label="내 캐릭터 스테이지">' +
      '<div class="stage-left">' +
        '<button type="button" class="stage-char" data-action="wardrobe-open" aria-label="내 캐릭터 ' + esc(c.name) + (o ? ' · ' + esc(o.name) : '') + ' · 꾸미기 옷장 열기">' +
          '<img class="stage-img" src="' + charImgSrc(c.id, oid) + '" alt="내 캐릭터 ' + esc(c.name) + '" width="384" height="384">' +
          (bag ? '<img class="stage-bag" src="' + itemImgSrc(bag) + '" alt="장착한 가방 ' + esc(bag.name) + '" width="256" height="256">' : '') +
          (pet ? '<img class="stage-pet" src="' + itemImgSrc(pet) + '" alt="장착한 펫 ' + esc(pet.name) + '" width="256" height="256">' : '') +
        '</button>' +
      '</div>' +
      '<div class="stage-right">' +
        '<div class="stage-bubble">' +
          '<span class="stage-kicker">' + icon('spark', 'sm fill') + '<span>내 캐릭터 · ' + esc(c.name) + '</span></span>' +
          '<p class="stage-say" id="stageSay">' + stageSpeechText() + '</p>' +
          '<p class="stage-meta"><span>🔥 ' + streak + '일 연속</span><span aria-hidden="true">·</span><span>⭐ ' + stars.earned + ' / ' + stars.total + '</span></p>' +
        '</div>' +
        '<button type="button" class="stage-wardrobe" data-action="wardrobe-open">👗 옷장에서 꾸미기</button>' +
        '<p class="stage-gear">' + esc(gear) + '</p>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 2) 길(맵) 뷰 · 지금 여기! 노드 옆의 내 캐릭터 ---------- */
  function mapHereAvaHTML(pos) {
    var c = currentChar();
    var oid = getEquippedOutfitId(c.id);
    var pet = avPet(getEquippedPetId());
    var side = pos === 'r' ? ' side-l' : ' side-r';
    return '<button type="button" class="map-here-ava' + side + '" data-action="wardrobe-open" aria-label="길 위의 내 캐릭터 ' + esc(c.name) + ' · 꾸미기 옷장 열기">' +
      '<img class="mha-char" src="' + charImgSrc(c.id, oid) + '" alt="" width="384" height="384">' +
      (pet ? '<img class="mha-pet" src="' + itemImgSrc(pet) + '" alt="" width="256" height="256">' : '') +
    '</button>';
  }

  /* ---------- 3) 공부 중 미니 동행 바 (플레이어 · 타임어택 · 보스 · 리벤지 헤더) ---------- */
  var BUDDY_SCOPES = {
    player: { bar: 'playerTopBar', ava: 'playerBuddyAva', text: 'playerBuddyText' },
    ta: { bar: 'taTopBar', ava: 'taBuddyAva', text: 'taBuddyText' },
    boss: { bar: 'bossTopBar', ava: 'bossBuddyAva', text: 'bossBuddyText' },
    revenge: { bar: 'revengeTopBar', ava: 'revengeBuddyAva', text: 'revengeBuddyText' }
  };
  var BUDDY_MOODS = ['idle', 'correct', 'combo', 'oops', 'shown', 'done'];
  var BUDDY_IDLE = {
    video: '영상부터 차근차근 시작해 볼까요?',
    note: '빈칸을 하나씩 채워 보세요. 내가 옆에 있어요!',
    order: '단어를 차례대로 눌러 문장을 만들어 봐요!',
    quiz: '천천히 골라봐요. 정답을 같이 확인해요!',
    ta: '1분 안에 최대한 많이! 준비됐죠?',
    boss: '단원 마스터 도전! 같이 힘내 봐요 👑',
    revenge: '틀린 문제만 다시! 하나씩 정복해 봐요 ⚔️'
  };
  var BUDDY_LINES = {
    correct: ['정답! 정말 잘했어요 ✨', '딩동댕! 최고예요!', '완벽해요, 이 기세로 가요! 💪'],
    combo: ['{n} 콤보! 불꽃이에요 🔥', '{n} 콤보! 멈출 수 없어요 ✨', '{n} 콤보! 대단해요 🎉'],
    oops: ['괜찮아요, 다음엔 맞힐 수 있어요!', '틀려도 괜찮아요! 해설을 봐요 💪', '한 번 더 보면 돼요. 힘내요!'],
    shown: ['정답을 확인했어요. 눈에 익혀 둬요!', '같이 읽어 봐요. 다음엔 혼자서도 돼요!'],
    done: ['완료! 정말 수고했어요 🎉', '끝까지 해냈어요! 멋져요 ✨'],
    pass: ['건너뛰었어요. 다음 문제 가 볼까요?', '괜찮아요! 다음 문제로 가요 →']
  };
  var buddyTurn = 0;
  function buddyAvaHTML() {
    var c = currentChar();
    var oid = getEquippedOutfitId(c.id);
    var pet = avPet(getEquippedPetId());
    return '<span class="buddy-face"><img class="buddy-char" src="' + charImgSrc(c.id, oid) + '" alt="" width="384" height="384"></span>' +
      (pet ? '<img class="buddy-pet" src="' + itemImgSrc(pet) + '" alt="" width="256" height="256">' : '') +
      '<span class="buddy-spark" aria-hidden="true">✨</span>';
  }
  function syncAvatarChrome() {
    Object.keys(BUDDY_SCOPES).forEach(function (k) {
      var el = $(BUDDY_SCOPES[k].ava);
      if (el) el.innerHTML = buddyAvaHTML();
    });
    var fab = $('fabFace');
    if (fab) {
      var c = currentChar();
      fab.innerHTML = '<img src="' + charImgSrc(c.id, getEquippedOutfitId(c.id)) + '" alt="" width="384" height="384">';
    }
  }
  function buddyReactText(kind, n) {
    var arr = BUDDY_LINES[kind] || BUDDY_LINES.correct;
    buddyTurn += 1;
    var t = arr[buddyTurn % arr.length];
    return String(t).replace('{n}', String(n == null ? '' : n));
  }
  /* mood 클래스를 바꾸고 reflow를 강제해 CSS 애니메이션을 매번 처음부터 다시 재생 */
  function setBuddyMood(scope, mood, text) {
    var sc = BUDDY_SCOPES[scope];
    if (!sc) return;
    var bar = $(sc.bar);
    if (!bar) return;
    for (var i = 0; i < BUDDY_MOODS.length; i++) bar.classList.remove('mood-' + BUDDY_MOODS[i]);
    void bar.offsetWidth;
    bar.classList.add('mood-' + (mood || 'idle'));
    if (text != null) {
      var t = $(sc.text);
      if (t) t.textContent = text;
    }
  }
  function buddyIdle(scope, key) { setBuddyMood(scope, 'idle', BUDDY_IDLE[key] || BUDDY_IDLE.quiz); }
  function buddyReact(scope, kind, n) {
    var mood = kind === 'pass' ? 'shown' : kind;
    setBuddyMood(scope, mood, buddyReactText(kind, n));
  }

  /* ---------- 첫 실행 캐릭터 선택 ---------- */
  function renderPicker() {
    var grid = $('pickerGrid');
    if (!grid) return;
    grid.innerHTML = AV.characters.map(function (c) {
      return '<button type="button" class="pick-item" data-action="pick-char" data-char="' + esc(c.id) + '">' +
        '<span class="pick-face"><img src="' + avatarUrl(esc(c.id) + '_base.webp') + '" alt="" width="384" height="384"></span>' +
        '<span class="pick-name">' + esc(c.name) + '</span>' +
      '</button>';
    }).join('');
  }
  function openAvatarPicker() {
    renderPicker();
    $('avatarPickOverlay').hidden = false;
    updateScrollLock();
    var first = $('pickerGrid').querySelector('.pick-item');
    if (first) focusEl(first);
  }
  function pickCharacter(id, opts) {
    opts = opts || {};
    var c = avChar(id);
    if (!c) return;
    lsSet('avatar_id', c.id);
    var ov = $('avatarPickOverlay');
    if (ov && !ov.hidden) { ov.hidden = true; updateScrollLock(); }
    /* 고른 캐릭터에 아직 없는 의상을 입고 있었다면 기본 의상으로 */
    var oid = lsGet('avatar_outfit') || 'base';
    var o = avOutfit(oid);
    if (oid !== 'base' && (!o || !outfitHasArt(o, c.id))) lsSet('avatar_outfit', 'base');
    renderAll();
    toast(opts.later ? (c.name + ' 친구와 함께 시작해요! 옷장에서 언제든 바꿀 수 있어요') : (c.name + ' 친구 선택! 함께 공부해요 🎉'));
  }

  /* ---------- 4) 꾸미기 옷장 (어디서나 1탭) ---------- */
  function wdThumbHTML(cls, imgSrc, emoji, locked, soon) {
    var inner = imgSrc
      ? '<img src="' + imgSrc + '" alt="" width="256" height="256">'
      : '<span class="wd-emoji" aria-hidden="true">' + esc(emoji || '👗') + '</span>';
    var badge = soon
      ? '<span class="wd-badge wd-badge-soon">준비 중</span>'
      : (locked ? '<span class="wd-badge wd-badge-lock" aria-hidden="true">🔒</span>' : '');
    return '<span class="wd-thumb ' + cls + (locked ? ' is-locked' : '') + (soon ? ' is-soon' : '') + '">' + inner + badge + '</span>';
  }
  function wdCharTileHTML(c, on) {
    return '<button type="button" class="wd-item' + (on ? ' is-on' : '') + '" data-action="wd-char" data-id="' + esc(c.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
      wdThumbHTML('wd-thumb-char', avatarUrl(esc(c.id) + '_base.webp'), '', false, false) +
      '<span class="wd-item-name">' + esc(c.name) + '</span>' +
      '<span class="wd-item-state">' + (on ? '함께 공부 중' : '눌러서 선택') + '</span>' +
    '</button>';
  }
  function wdOutfitTileHTML(o, c, oid) {
    var hasArt = outfitHasArt(o, c.id);
    var locked = !o.free && !isAvatarUnlocked(o.id);
    var on = oid === o.id;
    var soon = !hasArt;
    var action = locked ? 'wd-lock' : 'wd-outfit';
    var stateTxt = soon ? '그림 준비 중' : (locked ? o.cond.short : (on ? '입고 있음' : '입어 보기'));
    return '<button type="button" class="wd-item' + (on ? ' is-on' : '') + (locked ? ' is-locked-item' : '') + (soon ? ' is-soon-item' : '') + '" data-action="' + action + '" data-id="' + esc(o.id) + '"' + (locked ? ' aria-label="' + esc(o.name + ' 잠금 · ' + o.cond.label) + '"' : '') + '>' +
      wdThumbHTML('wd-thumb-outfit', hasArt ? charImgSrc(c.id, o.id) : '', o.emoji, locked, soon) +
      '<span class="wd-item-name">' + esc(o.name) + '</span>' +
      '<span class="wd-item-state">' + esc(stateTxt) + '</span>' +
    '</button>';
  }
  function wdGearTileHTML(it, kind, on) {
    var locked = !isAvatarUnlocked(it.id);
    var action = locked ? 'wd-lock' : (kind === 'bag' ? 'wd-bag' : 'wd-pet');
    var stateTxt = locked ? it.cond.short : (on ? '장착 중 · 눌러서 빼기' : '눌러서 장착');
    return '<button type="button" class="wd-item' + (on ? ' is-on' : '') + (locked ? ' is-locked-item' : '') + '" data-action="' + action + '" data-id="' + esc(it.id) + '"' + (locked ? ' aria-label="' + esc(it.name + ' 잠금 · ' + it.cond.label) + '"' : '') + '>' +
      wdThumbHTML('wd-thumb-item', itemImgSrc(it), it.emoji, locked, false) +
      '<span class="wd-item-name">' + esc(it.name) + '</span>' +
      '<span class="wd-item-state">' + esc(stateTxt) + '</span>' +
    '</button>';
  }
  function wdLockInfoHTML(id) {
    var it = findAvatarItem(id);
    if (!it) return '';
    var cur = avatarCondValue(it.cond.type);
    var target = it.cond.target;
    var shown = Math.min(cur, target);
    var p = target ? Math.round((shown / target) * 100) : 0;
    var remain = Math.max(0, target - cur);
    var soonNote = '';
    if (it.kind === 'outfit') {
      var o = avOutfit(id);
      if (o && !outfitHasArt(o, currentChar().id)) {
        soonNote = '<p class="wd-lock-soon">이 캐릭터의 의상 그림은 아직 준비 중이에요. 조건을 채워 두면 그림이 들어오는 대로 바로 입을 수 있어요!</p>';
      }
    }
    return '<div class="wd-lock-info" id="wdLockInfo" role="status">' +
      '<p class="wd-lock-title">🔒 ' + it.emoji + ' ' + esc(it.name) + ' — <b>' + esc(it.cond.label) + ' 시 해금!</b></p>' +
      '<div class="bar wd-lock-bar" role="progressbar" aria-label="' + esc(it.cond.label) + ' 진행도" aria-valuemin="0" aria-valuemax="' + target + '" aria-valuenow="' + shown + '"><span style="width:' + (shown > 0 ? Math.max(p, 4) : 0) + '%"></span></div>' +
      '<p class="wd-lock-progress"><b>' + shown + ' / ' + target + '</b> · ' + (remain > 0 ? remain + '개 더 모으면 해금!' : '조건을 채웠어요!') + '</p>' +
      soonNote +
    '</div>';
  }
  function renderWardrobe() {
    var body = $('wardrobeBody');
    if (!body) return;
    var c = currentChar();
    var oid = getEquippedOutfitId(c.id);
    var o = avOutfit(oid);
    var bag = avBag(getEquippedBagId());
    var pet = avPet(getEquippedPetId());
    var all = avatarAllItems();
    var unlockedN = 0;
    all.forEach(function (it) { if (isAvatarUnlocked(it.id)) unlockedN++; });
    var html = '';

    html += '<div class="wd-preview">' +
      '<div class="wd-stage">' +
        '<img class="wd-char-img" src="' + charImgSrc(c.id, oid) + '" alt="' + esc(c.name) + ' ' + esc(o ? o.name : '기본 의상') + '" width="384" height="384">' +
        (bag ? '<img class="wd-bag-img" src="' + itemImgSrc(bag) + '" alt="' + esc(bag.name) + '" width="256" height="256">' : '') +
        (pet ? '<img class="wd-pet-img" src="' + itemImgSrc(pet) + '" alt="' + esc(pet.name) + '" width="256" height="256">' : '') +
      '</div>' +
      '<div class="wd-who">' +
        '<p class="wd-name">' + esc(c.name) + '</p>' +
        '<p class="wd-gear">👕 ' + esc(o ? o.name : '기본 의상') + '</p>' +
        '<p class="wd-gear">' + (bag ? '🎒 ' + esc(bag.name) : '🎒 가방 없음') + '</p>' +
        '<p class="wd-gear">' + (pet ? '🐾 ' + esc(pet.name) : '🐾 펫 없음') + '</p>' +
        '<p class="wd-reward">🎁 모은 아이템 <b>' + unlockedN + '</b> / ' + all.length + '</p>' +
      '</div>' +
    '</div>';

    /* 다음 보상 상자: 해금 조건에 가장 가까운 아이템 */
    var bestItem = null, bestRatio = -1, bestCur = 0;
    all.forEach(function (it) {
      if (isAvatarUnlocked(it.id)) return;
      var cur = avatarCondValue(it.cond.type);
      var r = Math.min(1, cur / it.cond.target);
      if (r > bestRatio) { bestRatio = r; bestItem = it; bestCur = cur; }
    });
    if (bestItem) {
      html += '<div class="wd-next-reward"><span class="wd-gift" aria-hidden="true">🎁</span><span class="wd-next-main"><b>다음 보상 상자:</b> ' + bestItem.emoji + ' ' + esc(bestItem.name) + ' <span class="wd-next-cond">' + esc(bestItem.cond.label) + ' (' + Math.min(bestCur, bestItem.cond.target) + ' / ' + bestItem.cond.target + ')</span></span></div>';
    } else {
      html += '<div class="wd-next-reward is-all"><span class="wd-gift" aria-hidden="true">🏆</span><span class="wd-next-main"><b>모든 아이템을 모았어요!</b> 최고예요 🎉</span></div>';
    }

    if (state.wdLock) html += wdLockInfoHTML(state.wdLock);

    var tabs = [
      { id: 'char', label: '🧒 캐릭터' },
      { id: 'outfit', label: '👕 의상' },
      { id: 'bag', label: '🎒 가방' },
      { id: 'pet', label: '🐾 펫' }
    ];
    var tab = state.wdTab || 'char';
    html += '<div class="wd-tabs" role="tablist" aria-label="옷장 분류">' + tabs.map(function (t) {
      var on = t.id === tab;
      return '<button type="button" class="wd-tab' + (on ? ' is-active' : '') + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-action="wd-tab" data-tab="' + t.id + '">' + t.label + '</button>';
    }).join('') + '</div>';

    var tiles = '';
    if (tab === 'char') {
      tiles = AV.characters.map(function (ch) { return wdCharTileHTML(ch, ch.id === c.id); }).join('');
    } else if (tab === 'outfit') {
      tiles = AV.outfits.map(function (of) { return wdOutfitTileHTML(of, c, oid); }).join('');
    } else if (tab === 'bag') {
      tiles = AV.bags.map(function (b) { return wdGearTileHTML(b, 'bag', bag && bag.id === b.id); }).join('');
    } else {
      tiles = AV.pets.map(function (p) { return wdGearTileHTML(p, 'pet', pet && pet.id === p.id); }).join('');
    }
    html += '<div class="wd-grid" role="tabpanel">' + tiles + '</div>';
    html += '<p class="wd-tip">잠긴 아이템을 누르면 해금 조건과 진행도를 볼 수 있어요.</p>';
    body.innerHTML = html;
  }
  function openWardrobe(tab) {
    if (!hasPickedAvatar()) { openAvatarPicker(); return; }
    if (tab) state.wdTab = tab;
    if (!state.wdTab) state.wdTab = 'char';
    state.wdLock = null;
    renderWardrobe();
    var ov = $('wardrobeOverlay');
    if (ov.hidden) {
      state.wdFocus = document.activeElement;
      ov.hidden = false;
      updateScrollLock();
    }
    focusEl(ov.querySelector('.icon-btn'));
  }
  function closeWardrobe() {
    var ov = $('wardrobeOverlay');
    if (!ov || ov.hidden) return;
    ov.hidden = true;
    state.wdLock = null;
    updateScrollLock();
    var f = state.wdFocus;
    state.wdFocus = null;
    if (f && document.body.contains(f) && f.offsetParent !== null) focusEl(f);
    else focusEl($('wardrobeFab'));
  }
  function wdPickChar(id) {
    var c = avChar(id);
    if (!c || getAvatarId() === id) return;
    lsSet('avatar_id', id);
    var oid = lsGet('avatar_outfit') || 'base';
    var o = avOutfit(oid);
    if (oid !== 'base' && (!o || !outfitHasArt(o, id))) {
      lsSet('avatar_outfit', 'base');
      toast(c.name + ' 친구 선택! 이 친구는 아직 그 의상이 없어서 기본 의상으로 바꿨어요');
    } else {
      toast(c.name + ' 친구 선택! 오늘도 함께 공부해요 ✨');
    }
    state.wdLock = null;
    renderAll();
    renderWardrobe();
  }
  function wdPickOutfit(id) {
    var c = currentChar();
    var o = avOutfit(id);
    if (!o) return;
    if ((!o.free && !isAvatarUnlocked(id)) || !outfitHasArt(o, c.id)) { state.wdLock = id; renderWardrobe(); return; }
    if (getEquippedOutfitId(c.id) === id) return;
    lsSet('avatar_outfit', id);
    state.wdLock = null;
    toast('👕 ' + o.name + ' 갈아입기 완료!');
    renderAll();
    renderWardrobe();
  }
  function wdToggleGear(id, kind) {
    var isBag = kind === 'bag';
    var item = isBag ? avBag(id) : avPet(id);
    if (!item) return;
    if (!isAvatarUnlocked(id)) { state.wdLock = id; renderWardrobe(); return; }
    var cur = isBag ? getEquippedBagId() : getEquippedPetId();
    if (cur === id) {
      lsRemove(isBag ? 'avatar_bag' : 'avatar_pet');
      toast(item.name + (isBag ? ' 가방을 뺐어요' : ' 펫과 잠시 헤어져요'));
    } else {
      lsSet(isBag ? 'avatar_bag' : 'avatar_pet', id);
      toast((isBag ? '🎒 ' : '🐾 ') + item.name + (isBag ? ' 장착!' : ' 등장!'));
    }
    state.wdLock = null;
    renderAll();
    renderWardrobe();
  }
  function wdShowLock(id) {
    state.wdLock = id;
    renderWardrobe();
    var el = $('wdLockInfo');
    if (el) { try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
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
    var game = getRevengeQueue().length + (lsGet('streak_last') ? 1 : 0) + (lsGet('ta_best_score') ? 1 : 0);
    return { done: done, bm: bm, note: note, study: study, recent: getRecent().length, game: game, crowns: countBossDone() };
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
    studyPilotCodes().forEach(function (code) {
      lsRemove('wrong_quiz_' + code);
      lsRemove('wrong_order_' + code);
    });
    lsRemove('streak_last');
    lsRemove('streak_days');
    lsRemove('ta_best_score');
    lsRemove('ta_best_combo');
    lsRemove('last_lesson');
    lsRemove('recent');
    /* 단원 보스 기록(boss_*)만 지우고 curriculum_view · sfx_muted · unlock_preview는 유지 */
    var bossKeys = [];
    try {
      for (var i = 0; i < window.localStorage.length; i++) {
        var k = window.localStorage.key(i);
        if (k && k.indexOf('boss_') === 0) bossKeys.push(k);
      }
    } catch (e) {}
    bossKeys.forEach(lsRemove);
    UNITS.forEach(function (u) { lsRemove('boss_' + u.unit_no); });
    renderAll();
  }

  function openReset() {
    var c = resetCounts();
    var total = c.done + c.bm + c.note + c.study + c.recent + c.game + c.crowns;
    var box = $('resetSummary');
    if (!total) {
      box.innerHTML = '지울 진도 기록이 없어요.';
      $('resetConfirm').disabled = true;
    } else {
      box.innerHTML = '완료 체크 <strong>' + c.done + '개</strong>, 북마크 <strong>' + c.bm + '개</strong>, 메모 <strong>' + c.note + '개</strong>, 학습 기록(노트·어순·퀴즈) <strong>' + c.study + '개 강</strong>, 단원 보스 왕관 <strong>' + c.crowns + '개</strong>, 게임 기록(연속 학습일·오답 큐·타임어택 최고 기록) <strong>' + c.game + '개</strong>, 최근 시청 기록 <strong>' + c.recent + '개</strong>가 지워져요. 되돌릴 수 없어요.';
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
    if (tab === 'curriculum' && state.curView === 'map') drawMapPaths();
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
      if (!$('avatarPickOverlay').hidden) { pickCharacter(avDefaultChar(), { later: true }); ev.preventDefault(); return; }
      if (!$('wardrobeOverlay').hidden) { closeWardrobe(); ev.preventDefault(); return; }
      if (!$('lockOverlay').hidden) { closeSheetOverlay('lockOverlay'); ev.preventDefault(); return; }
      if (!$('resetOverlay').hidden) { closeSheetOverlay('resetOverlay'); ev.preventDefault(); return; }
      if (!$('revengeOverlay').hidden) { closeRevenge(); ev.preventDefault(); return; }
      if (!$('taOverlay').hidden) { closeTimeattack(); ev.preventDefault(); return; }
      if (!$('bossOverlay').hidden) { closeBoss(); ev.preventDefault(); return; }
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
      } else if (action === 'curview') {
        setCurriculumView(t.getAttribute('data-view'));
      } else if (action === 'unit') {
        toggleUnit(Number(t.getAttribute('data-unit')));
      } else if (action === 'map-unit') {
        toggleMapUnit(Number(t.getAttribute('data-unit')));
      } else if (action === 'map-node') {
        onMapNode(code);
      } else if (action === 'go-here') {
        goHereFromHome();
      } else if (action === 'boss-open') {
        openBoss(Number(t.getAttribute('data-unit')));
      } else if (action === 'boss-close') {
        closeBoss();
      } else if (action === 'boss-restart') {
        restartBoss();
      } else if (action === 'boss-pick') {
        onBossPick(Number(t.getAttribute('data-opt')));
      } else if (action === 'boss-pool') {
        onBossPool(Number(t.getAttribute('data-tid')));
      } else if (action === 'boss-placed') {
        onBossPlaced(Number(t.getAttribute('data-tid')));
      } else if (action === 'boss-check') {
        onBossCheck();
      } else if (action === 'boss-next') {
        onBossNext();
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
      } else if (action === 'sfx-toggle') {
        toggleSfx();
      } else if (action === 'revenge-open') {
        openRevenge();
      } else if (action === 'revenge-placed') {
        onRevengePlaced(Number(t.getAttribute('data-tid')));
      } else if (action === 'revenge-pool') {
        onRevengePool(Number(t.getAttribute('data-tid')));
      } else if (action === 'revenge-check') {
        onRevengeCheck();
      } else if (action === 'revenge-pick') {
        onRevengePick(Number(t.getAttribute('data-opt')));
      } else if (action === 'revenge-next') {
        onRevengeNext();
      } else if (action === 'revenge-restart') {
        onRevengeRestart();
      } else if (action === 'revenge-close') {
        closeRevenge();
      } else if (action === 'ta-start') {
        startTimeattack();
      } else if (action === 'ta-close') {
        closeTimeattack();
      } else if (action === 'ta-pass') {
        taPass();
      } else if (action === 'ta-pool') {
        taPlace(Number(t.getAttribute('data-tid')));
      } else if (action === 'ta-placed') {
        taUnplace(Number(t.getAttribute('data-tid')));
      } else if (action === 'wardrobe-open') {
        openWardrobe();
      } else if (action === 'wardrobe-close') {
        closeWardrobe();
      } else if (action === 'wd-tab') {
        state.wdTab = t.getAttribute('data-tab') || 'char';
        state.wdLock = null;
        renderWardrobe();
      } else if (action === 'wd-char') {
        wdPickChar(t.getAttribute('data-id'));
      } else if (action === 'wd-outfit') {
        wdPickOutfit(t.getAttribute('data-id'));
      } else if (action === 'wd-bag') {
        wdToggleGear(t.getAttribute('data-id'), 'bag');
      } else if (action === 'wd-pet') {
        wdToggleGear(t.getAttribute('data-id'), 'pet');
      } else if (action === 'wd-lock') {
        wdShowLock(t.getAttribute('data-id'));
      } else if (action === 'pick-char') {
        pickCharacter(t.getAttribute('data-char'));
      } else if (action === 'pick-later') {
        pickCharacter(avDefaultChar(), { later: true });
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
    $('wardrobeOverlay').addEventListener('click', function (ev) {
      if (ev.target === this) closeWardrobe();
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
      refreshAvatarUnlocks({});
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

    // 오답 리벤지 · 타임어택 · 효과음
    $('revengeClose').addEventListener('click', closeRevenge);
    $('taClose').addEventListener('click', closeTimeattack);
    $('bossClose').addEventListener('click', closeBoss);
    $('sfxSwitch').addEventListener('click', toggleSfx);

    // 길 뷰 경로 다시 그리기 (창 폭 변경 시)
    var mapResizeTimer = null;
    window.addEventListener('resize', function () {
      if (state.curView !== 'map' || state.tab !== 'curriculum') return;
      clearTimeout(mapResizeTimer);
      mapResizeTimer = setTimeout(drawMapPaths, 120);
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
    /* 이미 진도가 있는 사용자: 조건을 채운 아이템 즉시 해금 + 새 해금 토스트 */
    refreshAvatarUnlocks({ delay: 700 });
    if (!hasPickedAvatar()) openAvatarPicker();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* 테스트·확장용 공개 API (화면에는 쓰이지 않음) */
  window.Grammar238 = {
    version: '0.7.0-study-011-030',
    data: DATA,
    study: STUDY,
    open: attemptOpen,
    setStep: setStep,
    search: searchLessons,
    stats: computeStats,
    stars: computeStars,
    starInfo: starInfo,
    streak: currentStreakDays,
    revengeQueue: getRevengeQueue,
    openRevenge: openRevenge,
    taStart: startTimeattack,
    taFinish: finishTimeattack,
    taState: function () { return taState; },
    resetProgress: resetProgressData,
    curriculumView: function () { return state.curView; },
    setCurriculumView: setCurriculumView,
    here: hereLesson,
    bossPool: bossPool,
    openBoss: openBoss,
    bossState: function () { return bossState; },
    drawMapPaths: drawMapPaths,
    avatar: {
      char: currentChar,
      equipped: function () {
        var c = currentChar();
        return { charId: c.id, outfitId: getEquippedOutfitId(c.id), bagId: getEquippedBagId(), petId: getEquippedPetId() };
      },
      unlocked: readAvatarUnlocked,
      isUnlocked: isAvatarUnlocked,
      condValue: avatarCondValue,
      items: avatarAllItems,
      refresh: refreshAvatarUnlocks,
      openWardrobe: openWardrobe,
      closeWardrobe: closeWardrobe,
      pick: pickCharacter,
      state: function () {
        return { tab: state.wdTab, lock: state.wdLock, pickerOpen: !$('avatarPickOverlay').hidden, wardrobeOpen: !$('wardrobeOverlay').hidden };
      }
    }
  };
})();
