/* 중학 영문법 238 — 꾸미기 캐릭터 · 의상 · 가방 · 펫 데이터 (2026-12-28 추가)
 *
 * 자산 폴더: assets/avatar/   (모두 로컬 WebP · 외부 요청 없음)
 *   - 캐릭터 기본 그림   {charId}_base.webp                (384×384)
 *   - 의상 그림          {charId}_{outfitId}.webp          (384×384)
 *   - 가방 · 펫          bag_{n}.webp · pet_{n}.webp       (256×256 투명 WebP · 모든 캐릭터 공용)
 *
 * ▶ 새 의상을 열 때 (코드 수정 필요 없음)
 *   1) 완성된 WebP를 assets/avatar/ 에 `{charId}_{outfitId}.webp` 이름으로 넣는다.
 *   2) 아래 outfits 항목의 `art` 배열에 그 캐릭터 id를 추가한다. (예: art: ['b1','g1','b2','b3'])
 *   → 옷장 의상 탭에서 그 캐릭터가 "그림 준비 중" 대신 실제 의상으로 바로 입을 수 있다.
 *   ※ 새 의상 종류를 더 늘릴 때는 outfits 배열에 항목(id · name · emoji · cond · art)을 추가한다.
 *
 * ▶ 해금 조건 (cond)
 *   type: 'done'   완료한 강의 수 (수강 완료 또는 별 3개)
 *         'stars'  모은 별점 수 (노트 · 어순 8+ · 퀴즈 8+ = 별 1개씩, 체험 13편 × 3 = 39개)
 *         'boss'   통과한 단원 보스 수
 *         'streak' 연속 학습일
 *         'ta'     1분 어순 타임어택 최고 점수
 *   target: 목표 수치 · label: 해금 안내 문장 · short: 타일 짧은 표시
 *   기본 캐릭터 10종과 기본 의상(base)은 처음부터 무료다. */
window.AVATAR_DATA = {
  basePath: 'assets/avatar/',
  defaultChar: 'g1',
  characters: [
    { id: 'b1', name: '남1', group: 'boy' },
    { id: 'b2', name: '남2', group: 'boy' },
    { id: 'b3', name: '남3', group: 'boy' },
    { id: 'b4', name: '남4', group: 'boy' },
    { id: 'b5', name: '남5', group: 'boy' },
    { id: 'g1', name: '여1', group: 'girl' },
    { id: 'g2', name: '여2', group: 'girl' },
    { id: 'g3', name: '여3', group: 'girl' },
    { id: 'g4', name: '여4', group: 'girl' },
    { id: 'g5', name: '여5', group: 'girl' }
  ],
  outfits: [
    { id: 'base', name: '기본 의상', emoji: '👕', free: true, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'school_v', name: '로열 교복', emoji: '🎓', cond: { type: 'stars', target: 3, label: '별 3개 모으기', short: '⭐ 별 3개' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'hero_v', name: '에메랄드 망토', emoji: '🦸', cond: { type: 'boss', target: 1, label: '단원 보스 1개 클리어', short: '👑 보스 1개' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'galaxy_v', name: '갤럭시 파티룩', emoji: '🌌', cond: { type: 'streak', target: 3, label: '3일 연속 학습', short: '🔥 3일 연속' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'street', name: '체리 레드 스트릿', emoji: '🧥', cond: { type: 'stars', target: 9, label: '별 9개 모으기', short: '⭐ 별 9개' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'marine', name: '선샤인 마린', emoji: '⛵', cond: { type: 'done', target: 5, label: '5강 완료', short: '📘 5강 완료' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'neon_hood', name: '네온 팝 후드', emoji: '🧢', cond: { type: 'ta', target: 500, label: '타임어택 500점', short: '⏱️ 500점' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'royal_rose', name: '로즈골드 예복', emoji: '🌹', cond: { type: 'boss', target: 2, label: '단원 보스 2개 클리어', short: '👑 보스 2개' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'angel_gold', name: '화이트·골드 엔젤', emoji: '👼', cond: { type: 'stars', target: 18, label: '별 18개 모으기', short: '⭐ 별 18개' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] },
    { id: 'wizard', name: '선셋 페어리 마법사', emoji: '🪄', cond: { type: 'streak', target: 7, label: '7일 연속 학습', short: '🔥 7일 연속' }, art: ['b1', 'b2', 'b3', 'b4', 'b5', 'g1', 'g2', 'g3', 'g4', 'g5'] }
  ],
  bags: [
    { id: 'bag_1', name: '클래식 네이비 스쿨 백팩', emoji: '🎒', file: 'bag_1.webp', cond: { type: 'done', target: 1, label: '1강 완료', short: '📘 1강 완료' } },
    { id: 'bag_2', name: '핑크 고양이 귀 백팩', emoji: '🐱', file: 'bag_2.webp', cond: { type: 'stars', target: 2, label: '별 2개 모으기', short: '⭐ 별 2개' } },
    { id: 'bag_3', name: '민트 탐험가 등산 배낭', emoji: '🏕️', file: 'bag_3.webp', cond: { type: 'stars', target: 6, label: '별 6개 모으기', short: '⭐ 별 6개' } },
    { id: 'bag_4', name: '천사 날개 미니 백팩', emoji: '🪽', file: 'bag_4.webp', cond: { type: 'boss', target: 1, label: '단원 보스 1개 클리어', short: '👑 보스 1개' } },
    { id: 'bag_5', name: '레몬 크로스백', emoji: '🍋', file: 'bag_5.webp', cond: { type: 'ta', target: 300, label: '타임어택 300점', short: '⏱️ 300점' } },
    { id: 'bag_6', name: '골드 마법 사첼백', emoji: '✨', file: 'bag_6.webp', cond: { type: 'stars', target: 15, label: '별 15개 모으기', short: '⭐ 별 15개' } }
  ],
  pets: [
    { id: 'pet_1', name: '아기 시바 강아지', emoji: '🐶', file: 'pet_1.webp', cond: { type: 'done', target: 2, label: '2강 완료', short: '📘 2강 완료' } },
    { id: 'pet_2', name: '치즈 태비 아기 고양이', emoji: '🐈', file: 'pet_2.webp', cond: { type: 'stars', target: 4, label: '별 4개 모으기', short: '⭐ 별 4개' } },
    { id: 'pet_3', name: '아기 부엉이', emoji: '🦉', file: 'pet_3.webp', cond: { type: 'stars', target: 9, label: '별 9개 모으기', short: '⭐ 별 9개' } },
    { id: 'pet_4', name: '민트 목도리 아기 펭귄', emoji: '🐧', file: 'pet_4.webp', cond: { type: 'streak', target: 3, label: '3일 연속 학습', short: '🔥 3일 연속' } },
    { id: 'pet_5', name: '민트 아기 용', emoji: '🐲', file: 'pet_5.webp', cond: { type: 'boss', target: 2, label: '단원 보스 2개 클리어', short: '👑 보스 2개' } },
    { id: 'pet_6', name: '크림 구름 요정', emoji: '☁️', file: 'pet_6.webp', cond: { type: 'ta', target: 800, label: '타임어택 800점', short: '⏱️ 800점' } }
  ]
};
