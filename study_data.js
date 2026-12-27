/* 중학 영문법 238 — 4단계 학습 데이터 (파일럿 4편: P01 · 001 · 002 · S01)
 * 강의 대본(work/grammar_app_videos/lessons/{code}/script/)의 내용·예문·설명을 바탕으로 제작.
 * - notes : 노트 빈칸 채우기 (6~8줄 · 빈칸 8~12개). text의 {0} {1} … 자리에 blanks[i]가 들어감.
 *           각 빈칸 = { blank: 정답, hint: 초성·짧은 힌트, accept?: 함께 인정할 답(선택) }
 * - order : 어순 배열 정확히 10문제. { ko: 한국어 뜻, words: 올바른 순서의 단어 토큰, hint: 힌트 }
 * - quiz  : 4지선다 정확히 10문제. { q, options: [보기 4개], answer: 0..3, explain: 해설 }
 * 규칙: 학생용 영어 예문에 사람 이름 금지(가족·역할·대명사만) · 3연속 동일 정답 금지 · 독립 문항.
 * 나머지 234편은 준비 중이며 가짜 문제를 넣지 않는다. */
window.STUDY_DATA = {
  "P01": {
    "notes": [
      {
        "text": "영어 단어는 모두 8가지 {0} 중 하나예요. 이름표·동작·꾸밈·연결 역할을 해요.",
        "blanks": [{ "blank": "품사", "hint": "ㅍㅅ · 단어의 8가지 직업" }]
      },
      {
        "text": "명사는 사람, 사물, {0}의 이름표예요. Pizza is my favorite food!",
        "blanks": [{ "blank": "장소", "hint": "ㅈㅅ · 어디인지 나타내는 말" }]
      },
      {
        "text": "이름이 귀찮을 때 명사를 대신 부르는 말은 {0}예요. She loves pizza!의 She가 그래요.",
        "blanks": [{ "blank": "대명사", "hint": "ㄷㅁㅅ · 명사를 대신 불러요" }]
      },
      {
        "text": "동사는 문장의 {0}이에요. I love chicken!의 love처럼 동작·마음을 나타내요.",
        "blanks": [{ "blank": "심장", "hint": "ㅅㅈ · 문장을 살아 움직이게 해요" }]
      },
      {
        "text": "형용사는 명사에 붙는 꾸밈 {0}예요. This is a spicy pizza!의 spicy가 그래요.",
        "blanks": [{ "blank": "스티커", "hint": "ㅅㅌㅋ · 명사를 꾸며 주는 말" }]
      },
      {
        "text": "부사는 동사를 {0}해요. She sings very loudly!에서 very는 얼마나, loudly는 어떻게예요.",
        "blanks": [{ "blank": "양념", "hint": "ㅇㄴ · 동사의 맛을 더해 줘요" }]
      },
      {
        "text": "전치사는 위치와 시간 {0}예요. The cat is under the desk!의 under가 그래요. 접속사는 문장과 문장을 잇는 {1}이에요. and, but이 그래요.",
        "blanks": [
          { "blank": "안내원", "hint": "ㅇㄴㅇ · 위치·시간을 알려 줘요" },
          { "blank": "다리", "hint": "ㄷㄹ · 문장과 문장을 이어요" }
        ]
      },
      {
        "text": "감탄사는 놀람을 터뜨리는 {0}이에요. Wow! Oops!처럼 감탄할 때 외쳐요.",
        "blanks": [{ "blank": "외침", "hint": "ㅇㅊ · 놀랄 때 터뜨려요" }]
      }
    ],
    "order": [
      { "ko": "피자는 내가 가장 좋아하는 음식이야.", "words": ["Pizza", "is", "my", "favorite", "food."], "hint": "Pizza 다음에 is, 그다음에 my favorite food!" },
      { "ko": "그녀는 피자를 좋아해.", "words": ["She", "loves", "pizza."], "hint": "She 다음에는 동사 loves, 마지막에 pizza!" },
      { "ko": "나는 치킨을 좋아해.", "words": ["I", "love", "chicken."], "hint": "I 다음에 동사 love, 그다음에 chicken!" },
      { "ko": "이것은 매운 피자야.", "words": ["This", "is", "a", "spicy", "pizza."], "hint": "형용사 spicy는 명사 pizza 바로 앞에 와요." },
      { "ko": "그녀는 매우 큰 소리로 노래해.", "words": ["She", "sings", "very", "loudly."], "hint": "very(얼마나)는 loudly(어떻게) 앞에 와요." },
      { "ko": "고양이는 책상 아래에 있어.", "words": ["The", "cat", "is", "under", "the", "desk."], "hint": "전치사 under가 위치를 알려 줘요." },
      { "ko": "나는 배고프고, 나는 졸려.", "words": ["I", "am", "hungry,", "and", "I", "am", "sleepy."], "hint": "접속사 and가 두 문장을 이어요." },
      { "ko": "내 강아지가 내 샌드위치를 훔쳤어!", "words": ["My", "dog", "stole", "my", "sandwich!"], "hint": "My dog 다음에 동사 stole, 그다음에 my sandwich!" },
      { "ko": "나는 나가고 싶은데, 비가 오고 있어.", "words": ["I", "want", "to", "go", "out,", "but", "it", "is", "raining."], "hint": "but이 두 문장을 이어요. 뒤에는 it is raining!" },
      { "ko": "앗! 나는 내 휴대폰을 떨어뜨렸어!", "words": ["Oops!", "I", "dropped", "my", "phone!"], "hint": "감탄사 Oops!가 맨 앞에 와요." }
    ],
    "quiz": [
      {
        "q": "'I love chicken!'에서 love의 품사는 무엇일까요?",
        "options": ["명사", "동사", "형용사", "감탄사"],
        "answer": 1,
        "explain": "love는 '좋아하다'라는 마음·동작을 나타내는 동사예요. 명사는 이름표, 형용사는 명사를 꾸미는 말이에요."
      },
      {
        "q": "'This is a spicy pizza!'에서 spicy의 품사는 무엇일까요?",
        "options": ["부사", "전치사", "형용사", "접속사"],
        "answer": 2,
        "explain": "spicy는 피자가 '매운'지를 꾸며 주는 형용사예요. 부사는 동사나 형용사를 꾸며 줘요."
      },
      {
        "q": "'The cat is under the desk!'에서 under의 품사는 무엇일까요?",
        "options": ["전치사", "접속사", "감탄사", "부사"],
        "answer": 0,
        "explain": "under는 '아래에'라는 위치를 알려 주는 전치사예요."
      },
      {
        "q": "두 문장을 이어 주는 접속사 and가 들어 있는 문장은 무엇일까요?",
        "options": ["Oops! I dropped my phone!", "Wow! This pizza is amazing!", "The cat is under the desk.", "I am hungry, and I am sleepy."],
        "answer": 3,
        "explain": "and는 '배고프다'와 '졸리다' 두 문장을 이어 주는 접속사예요. Oops와 Wow는 감탄사, under는 전치사예요."
      },
      {
        "q": "'Wow!', 'Oops!'처럼 놀람을 터뜨리는 말의 품사는 무엇일까요?",
        "options": ["부사", "감탄사", "접속사", "대명사"],
        "answer": 1,
        "explain": "놀람이나 느낌을 터뜨리는 외침은 감탄사예요. 부사는 동사를 양념하고, 대명사는 명사를 대신 불러요."
      },
      {
        "q": "이름이 귀찮을 때 명사를 대신 부르는 말은 무엇일까요?",
        "options": ["대명사", "형용사", "전치사", "감탄사"],
        "answer": 0,
        "explain": "She, it처럼 명사를 대신 부르는 말은 대명사예요."
      },
      {
        "q": "'어떻게, 얼마나'를 알려 주며 동사를 꾸미는 품사는 무엇일까요?",
        "options": ["명사", "형용사", "접속사", "부사"],
        "answer": 3,
        "explain": "부사는 동사를 양념해요. loudly(어떻게), very(얼마나)가 부사예요."
      },
      {
        "q": "'Pizza is my favorite food.'에서 문장의 심장인 동사는 무엇일까요?",
        "options": ["is", "Pizza", "favorite", "food"],
        "answer": 0,
        "explain": "is는 be동사로 문장의 심장 역할을 해요. Pizza와 food는 명사, favorite는 형용사예요."
      },
      {
        "q": "'My dog stole my sandwich!'에서 이름표(명사)인 단어를 모두 고르면 무엇일까요?",
        "options": ["stole, dog", "my, stole", "dog, stole", "dog, sandwich"],
        "answer": 3,
        "explain": "dog(강아지)와 sandwich(샌드위치)는 이름표인 명사예요. stole은 동사, my는 꾸밈말이에요."
      },
      {
        "q": "다음 중 8품사에 들어가지 않는 것은 무엇일까요?",
        "options": ["명사", "동사", "숫자", "감탄사"],
        "answer": 2,
        "explain": "8품사는 명사·대명사·동사·형용사·부사·전치사·접속사·감탄사예요. 숫자는 품사 이름이 아니에요."
      }
    ]
  },
  "001": {
    "notes": [
      {
        "text": "be동사는 '이다, 있다'라는 뜻으로 주어의 {0}나 존재를 알려 주는 동사예요.",
        "blanks": [{ "blank": "상태", "hint": "ㅅㅌ · 주어가 어떤지" }]
      },
      {
        "text": "인칭: 1인칭은 I·we, 2인칭은 {0}, 3인칭은 he·she·it·they예요.",
        "blanks": [{ "blank": "you", "hint": "ㅇㅠ · 한 명이어도 똑같아요" }]
      },
      {
        "text": "he, she, it처럼 '하나'면 3인칭 {0}예요.",
        "blanks": [{ "blank": "단수", "hint": "ㄷㅅ · 하나면 단수, 여럿이면 복수" }]
      },
      {
        "text": "핵심 공식! I는 {0}, 3인칭 단수는 {1}, you·we·they와 복수는 {2}예요.",
        "blanks": [
          { "blank": "am", "hint": "ㅇㅁ · I가 나오면 무조건!" },
          { "blank": "is", "hint": "ㅇㅅ · 하나 뒤에" },
          { "blank": "are", "hint": "ㅇㅏ · you·복수 뒤에" }
        ]
      },
      {
        "text": "My dog {0} cute.처럼 '하나'인 주어 뒤에 들어가는 be동사예요.",
        "blanks": [{ "blank": "is", "hint": "ㅇㅅ · 하나(3인칭 단수) 뒤" }]
      },
      {
        "text": "You {0} my best friend.처럼 you·복수 주어 뒤에 들어가는 be동사예요.",
        "blanks": [{ "blank": "are", "hint": "ㅇㅏ · you·복수 뒤" }]
      },
      {
        "text": "{0} is here.처럼 여러 명 같아도 하나로 보는 단수라서 is를 써요.",
        "blanks": [{ "blank": "Everyone", "hint": "E로 시작 · '모두'라는 뜻" }]
      },
      {
        "text": "황금 규칙! I는 am, 하나는 {0}, 여럿은 {1}!",
        "blanks": [
          { "blank": "is", "hint": "ㅇㅅ · 하나(3인칭 단수) 뒤" },
          { "blank": "are", "hint": "ㅇㅏ · you·복수 뒤" }
        ]
      }
    ],
    "order": [
      { "ko": "나는 학생이야.", "words": ["I", "am", "a", "student."], "hint": "I 다음에는 언제나 am!" },
      { "ko": "나는 배고파.", "words": ["I", "am", "hungry."], "hint": "I 다음에는 언제나 am!" },
      { "ko": "나는 한국에서 왔어.", "words": ["I", "am", "from", "Korea."], "hint": "from Korea가 '한국에서'라는 뜻이에요." },
      { "ko": "그는 내 남동생이야.", "words": ["He", "is", "my", "brother."], "hint": "He는 하나(3인칭 단수)라서 is!" },
      { "ko": "내 강아지는 귀여워.", "words": ["My", "dog", "is", "cute."], "hint": "강아지 한 마리니까 is!" },
      { "ko": "이 피자는 정말 맛있어.", "words": ["This", "pizza", "is", "delicious."], "hint": "This pizza도 하나라서 is!" },
      { "ko": "너는 내 가장 친한 친구야.", "words": ["You", "are", "my", "best", "friend."], "hint": "You는 한 명이어도 are!" },
      { "ko": "이 신발은 새것이야.", "words": ["These", "shoes", "are", "new."], "hint": "여러 켤레(These shoes)니까 are!" },
      { "ko": "모두 여기 있어.", "words": ["Everyone", "is", "here."], "hint": "Everyone은 하나로 보는 단수라서 is!" },
      { "ko": "너와 나는 친구야.", "words": ["You", "and", "I", "are", "friends."], "hint": "You and I는 둘이니까 are!" }
    ],
    "quiz": [
      {
        "q": "My dog, ______ very cute. 빈칸에 알맞은 be동사는 무엇일까요?",
        "options": ["am", "is", "are", "be"],
        "answer": 1,
        "explain": "My dog는 3인칭 단수(하나)라서 is가 정답이에요. I 뒤에는 am, you와 복수 뒤에는 are를 써요."
      },
      {
        "q": "You and I, ______ good friends. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["is", "am", "are", "be"],
        "answer": 2,
        "explain": "You and I는 둘(복수)이라서 are를 써요. 하나면 is, I면 am이에요."
      },
      {
        "q": "다음 중 be동사 사용이 알맞은 문장은 무엇일까요?",
        "options": ["I am a student.", "I is a student.", "He are my brother.", "My dog are cute."],
        "answer": 0,
        "explain": "I 뒤에는 am, He와 My dog(하나) 뒤에는 is, You와 복수 뒤에는 are를 써요."
      },
      {
        "q": "Everyone, ______ here. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["am", "are", "be", "is"],
        "answer": 3,
        "explain": "Everyone은 여러 명 같아도 하나로 보는 단수라서 is예요."
      },
      {
        "q": "This pizza, ______ delicious. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["are", "is", "am", "be"],
        "answer": 1,
        "explain": "This pizza는 하나라서 is예요. These pizzas라면 are를 써요."
      },
      {
        "q": "These shoes, ______ new. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["is", "am", "are", "be"],
        "answer": 2,
        "explain": "These shoes는 여러 켤레(복수)라서 are를 써요."
      },
      {
        "q": "다음 중 be동사를 잘못 쓴 문장은 무엇일까요?",
        "options": ["My family is big.", "They is funny.", "He is my brother.", "You are my friend."],
        "answer": 1,
        "explain": "They는 여럿(복수)이라서 They are funny.가 맞아요. 나머지 문장은 모두 알맞아요."
      },
      {
        "q": "My family, ______ big. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["is", "am", "are", "be"],
        "answer": 0,
        "explain": "My family는 가족 전체를 하나로 보면 단수라서 is예요."
      },
      {
        "q": "I, ______ from Korea. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["is", "are", "am", "be"],
        "answer": 2,
        "explain": "I가 나오면 무조건 am이에요."
      },
      {
        "q": "다음 중 주어와 be동사의 짝이 바르게 연결된 것은 무엇일까요?",
        "options": ["he - are", "you - is", "it - am", "we - are"],
        "answer": 3,
        "explain": "we는 여럿(복수)이라서 are가 맞아요. he와 it은 is, you는 한 명이어도 are를 써요."
      }
    ]
  },
  "002": {
    "notes": [
      {
        "text": "be동사 과거형! am과 is의 과거형은 {0}, are의 과거형은 {1}예요.",
        "blanks": [
          { "blank": "was", "hint": "ㅇㅅ · am·is의 과거형" },
          { "blank": "were", "hint": "ㅇㅇ · are의 과거형" }
        ]
      },
      {
        "text": "I·he·she·it은 was, you·we·they와 복수는 {0}예요. you는 한 명이어도 같은 모양이에요.",
        "blanks": [{ "blank": "were", "hint": "ㅇㅇ · you·복수 뒤" }]
      },
      {
        "text": "I {0} at home yesterday.처럼 I 뒤에 쓰는 be동사는 현재형 am, 과거형은 이 모양이에요.",
        "blanks": [{ "blank": "was", "hint": "ㅇㅅ · am의 과거형" }]
      },
      {
        "text": "You {0} right.처럼 you 뒤에 쓰는 과거형 be동사예요.",
        "blanks": [{ "blank": "were", "hint": "ㅇㅇ · you 뒤" }]
      },
      {
        "text": "Everyone {0} excited for the trip.처럼 Everyone은 '모두'여도 하나로 보는 {1}예요.",
        "blanks": [
          { "blank": "was", "hint": "ㅇㅅ · 하나로 보는 주어 뒤" },
          { "blank": "단수", "hint": "ㄷㅅ · 하나면 단수, 여럿이면 복수" }
        ]
      },
      {
        "text": "The news {0} so exciting.처럼 news는 복수처럼 보여도 하나로 보는 {1}예요.",
        "blanks": [
          { "blank": "was", "hint": "ㅇㅅ · 하나로 보는 주어 뒤" },
          { "blank": "단수", "hint": "ㄷㅅ · 하나면 단수, 여럿이면 복수" }
        ]
      },
      {
        "text": "My family {0} very busy last weekend.처럼 가족 전체를 하나로 볼 때도 단수예요.",
        "blanks": [{ "blank": "was", "hint": "ㅇㅅ · 가족 전체를 하나로" }]
      },
      {
        "text": "황금 규칙! 하나(단수)면 {0}, 여럿(복수)이면 {1}예요.",
        "blanks": [
          { "blank": "was", "hint": "ㅇㅅ · 하나(단수) 뒤" },
          { "blank": "were", "hint": "ㅇㅇ · 여럿(복수) 뒤" }
        ]
      }
    ],
    "order": [
      { "ko": "나는 어제 집에 있었어.", "words": ["I", "was", "at", "home", "yesterday."], "hint": "I 뒤에는 was!" },
      { "ko": "그는 어젯밤 아주 바빴어.", "words": ["He", "was", "very", "busy", "last", "night."], "hint": "he는 하나(3인칭 단수)라서 was!" },
      { "ko": "내 강아지는 졸렸어.", "words": ["My", "dog", "was", "very", "sleepy."], "hint": "강아지 한 마리니까 was!" },
      { "ko": "그 영화는 정말 웃겼어.", "words": ["The", "movie", "was", "so", "funny."], "hint": "영화 하나니까 was!" },
      { "ko": "어제 시험은 쉬웠어.", "words": ["Yesterday's", "test", "was", "easy."], "hint": "시험 하나니까 was!" },
      { "ko": "네 말이 맞았어.", "words": ["You", "were", "right."], "hint": "you는 한 명이어도 were!" },
      { "ko": "쿠키는 사라졌어.", "words": ["The", "cookies", "were", "gone."], "hint": "쿠키가 여러 개(복수)니까 were!" },
      { "ko": "모두 소풍에 신이 났어.", "words": ["Everyone", "was", "excited", "for", "the", "trip."], "hint": "Everyone은 하나로 보는 단수라서 was!" },
      { "ko": "우리 가족은 지난 주말 바빴어.", "words": ["My", "family", "was", "very", "busy", "last", "weekend."], "hint": "가족 전체를 하나로 보면 was!" },
      { "ko": "그 소식은 정말 신났어.", "words": ["The", "news", "was", "so", "exciting."], "hint": "news는 복수처럼 보여도 단수라서 was!" }
    ],
    "quiz": [
      {
        "q": "My dog, ______ very hungry yesterday. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["was", "were", "am", "are"],
        "answer": 0,
        "explain": "My dog는 하나(3인칭 단수)라서 과거형 was가 정답이에요. 여럿이면 were를 써요."
      },
      {
        "q": "My friends, ______ very kind. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["was", "am", "were", "is"],
        "answer": 2,
        "explain": "My friends는 여럿(복수)이라서 were가 정답이에요."
      },
      {
        "q": "Everyone, ______ tired after the trip. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["were", "was", "are", "am"],
        "answer": 1,
        "explain": "Everyone은 여러 명 같아도 하나로 보는 단수라서 was를 써요."
      },
      {
        "q": "The news, ______ surprising. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["were", "am", "are", "was"],
        "answer": 3,
        "explain": "news는 복수처럼 보이지만 단수로 보는 명사라서 was가 정답이에요."
      },
      {
        "q": "You and I, ______ in the same class. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["was", "were", "am", "is"],
        "answer": 1,
        "explain": "You and I는 둘(복수)이라서 were를 써요."
      },
      {
        "q": "다음 중 be동사 과거형 사용이 알맞은 문장은 무엇일까요?",
        "options": ["I were at home yesterday.", "They was late for the movie.", "My dog were very sleepy.", "He was very busy last night."],
        "answer": 3,
        "explain": "He는 하나(3인칭 단수)라서 was가 맞아요. I는 was, They(여럿)는 were, My dog(하나)는 was를 써야 해요."
      },
      {
        "q": "We, ______ late for the movie. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["was", "am", "were", "is"],
        "answer": 2,
        "explain": "We는 여럿(복수)이라서 were를 써요."
      },
      {
        "q": "다음 중 be동사 과거형을 잘못 쓴 문장은 무엇일까요?",
        "options": ["You were right.", "It was very cold.", "The cookies was gone.", "My family was busy."],
        "answer": 2,
        "explain": "The cookies는 여럿(복수)이라서 The cookies were gone.이 맞아요. 나머지는 모두 알맞은 과거형 문장이에요."
      },
      {
        "q": "My family, ______ very busy last weekend. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["were", "was", "are", "am"],
        "answer": 1,
        "explain": "My family는 가족 전체를 하나로 보면 단수라서 was를 써요."
      },
      {
        "q": "다음 중 과거형 be동사의 짝이 바르게 연결된 것은 무엇일까요?",
        "options": ["we - were", "he - were", "you - was", "they - was"],
        "answer": 0,
        "explain": "we는 여럿이라 were가 맞아요. he는 was, you와 they는 were를 써요."
      }
    ]
  },
  "S01": {
    "notes": [
      {
        "text": "would는 의지·마음·{0}이에요. Would you marry me?는 '나랑 결혼해 줄래?'라는 뜻이에요.",
        "blanks": [{ "blank": "의향", "hint": "ㅇㅎ · 마음이 어느 쪽인지" }]
      },
      {
        "text": "could는 능력·가능·{0}이에요. Could you help me?는 '도와줄 수 있어?'라는 뜻이에요.",
        "blanks": [{ "blank": "여건", "hint": "ㅇㄱ · 할 수 있는 형편" }]
      },
      {
        "text": "should는 당위·충고·{0}이에요. You should try it.은 '해 보는 게 좋아'라는 뜻이에요.",
        "blanks": [{ "blank": "어울림", "hint": "ㅇㅇㄹ · ~하는 게 맞아" }]
      },
      {
        "text": "정중한 부탁 '문 좀 열어 줄래?'는 Would you open the door?이고, '문 좀 열어 줄 수 있어?'는 {0} you open the door?예요.",
        "blanks": [{ "blank": "Could", "hint": "C로 시작 · 가능·여건" }]
      },
      {
        "text": "I {0} go.는 '나는 갈 거야'(의향), I {1} go.는 '나는 갈 수도 있어'(가능·여건), I should go.는 '나는 가는 게 좋아'(당위)예요.",
        "blanks": [
          { "blank": "would", "hint": "ㅇㅇㄷ · 의향" },
          { "blank": "could", "hint": "ㅋㄷ · 가능·여건" }
        ]
      },
      {
        "text": "조언·권유: You {0} buy it.('사는 게 좋아!') / 가능: I could buy it.('살 수도 있어!') / 의향: I would tell her.('나라면 말할 거야!')",
        "blanks": [{ "blank": "should", "hint": "ㅅㅇㄷ · 충고·당위" }]
      },
      {
        "text": "would·could·should 뒤에 have p.p.를 붙이면 {0} 뉘앙스가 돼요. would have는 의향, could have는 가능, should have는 {1}예요.",
        "blanks": [
          { "blank": "과거", "hint": "ㄱㄱ · 지난 일" },
          { "blank": "후회", "hint": "ㅎㅎ · '했어야 했는데'" }
        ]
      },
      {
        "text": "핵심 함정! '나랑 결혼해 줄래?'는 {0} you marry me?이고, '결혼할 수 있어?'는 Could you marry me?예요.",
        "blanks": [{ "blank": "Would", "hint": "W로 시작 · 마음·의향" }]
      }
    ],
    "order": [
      { "ko": "기꺼이 도와줄래?", "words": ["Would", "you", "help", "me?"], "hint": "would = 마음·의향" },
      { "ko": "도와줄 수 있어?", "words": ["Could", "you", "help", "me?"], "hint": "could = 능력·가능·여건" },
      { "ko": "문 좀 열어 줄래?", "words": ["Would", "you", "open", "the", "door?"], "hint": "문을 여는 건 '의향'을 묻는 말이에요." },
      { "ko": "나는 갈 거야.", "words": ["I", "would", "go."], "hint": "would = 의향" },
      { "ko": "내일 갈 수도 있어.", "words": ["I", "could", "go", "tomorrow."], "hint": "could = 가능·여건" },
      { "ko": "그녀에게 말하는 게 좋아.", "words": ["I", "should", "tell", "her."], "hint": "should = 충고·당위" },
      { "ko": "사는 게 좋아.", "words": ["You", "should", "buy", "it."], "hint": "should = 조언·권유" },
      { "ko": "기꺼이 도와줬을 텐데.", "words": ["I", "would", "have", "helped", "you."], "hint": "would have p.p. = 과거 의향" },
      { "ko": "합격할 수도 있었는데.", "words": ["I", "could", "have", "passed."], "hint": "could have p.p. = 과거 가능" },
      { "ko": "공부했어야 했는데.", "words": ["I", "should", "have", "studied", "harder."], "hint": "should have p.p. = 후회" }
    ],
    "quiz": [
      {
        "q": "______ you help me? (기꺼이 도와줄래?) 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["Would", "Could", "Should", "Did"],
        "answer": 0,
        "explain": "마음·의향을 묻는 '기꺼이 도와줄래?'는 Would가 정답이에요. Could는 능력·가능, Should는 당위·충고예요."
      },
      {
        "q": "'Should you marry me?'의 뉘앙스로 알맞은 것은 무엇일까요?",
        "options": ["나랑 결혼해 줄래?", "나랑 결혼할 수 있어?", "나랑 결혼하는 게 맞을까?", "나랑 꼭 결혼해!"],
        "answer": 2,
        "explain": "Should는 당위·충고·어울림이라서 '결혼하는 게 맞을까?'라는 뉘앙스가 돼요. '결혼해 줄래?'는 Would, '결혼할 수 있어?'는 Could예요."
      },
      {
        "q": "'문 좀 열어 줄 수 있어?'를 영어로 바르게 표현한 것은 무엇일까요?",
        "options": ["Would you open the door?", "Could you open the door?", "Should you open the door?", "Did you open the door?"],
        "answer": 1,
        "explain": "능력·가능·여건을 묻는 '~할 수 있어?'는 Could예요. '~해 줄래?'는 Would, '~하는 게 맞을까?'는 Should예요."
      },
      {
        "q": "'I could go tomorrow.'의 뉘앙스로 알맞은 것은 무엇일까요?",
        "options": ["나는 내일 갈 거야.", "나는 내일 가는 게 좋아.", "나는 내일 갔어.", "나는 내일 갈 수도 있어."],
        "answer": 3,
        "explain": "could는 능력·가능·여건이라서 '갈 수도 있어'라는 뉘앙스예요. '갈 거야'는 would, '가는 게 좋아'는 should예요."
      },
      {
        "q": "'You should try it.'의 뉘앙스로 가장 알맞은 것은 무엇일까요?",
        "options": ["해 보는 게 좋아!", "해 봐야 해!", "해 볼 수도 있어!", "해 줄래?"],
        "answer": 0,
        "explain": "should는 당위·충고·어울림이라서 '해 보는 게 좋아!'처럼 조언하는 느낌이에요."
      },
      {
        "q": "'I should have studied harder.'에 담긴 감정은 무엇일까요?",
        "options": ["의향", "후회", "가능", "칭찬"],
        "answer": 1,
        "explain": "should have p.p.는 '했어야 했는데'라는 후회를 담아요. would have는 의향, could have는 가능이에요."
      },
      {
        "q": "'기꺼이 도와줬을 텐데.'를 영어로 알맞게 표현한 것은 무엇일까요?",
        "options": ["I would have helped you.", "I should have helped you.", "I could have passed it.", "I would help her now."],
        "answer": 0,
        "explain": "'기꺼이 도와줬을 텐데'는 would have p.p.로 표현해요. should have helped you는 '도와줬어야 했는데'라는 후회예요."
      },
      {
        "q": "'I could have passed.'의 뜻으로 알맞은 것은 무엇일까요?",
        "options": ["합격했어야 했는데.", "합격할 수도 있어.", "합격할 수도 있었는데.", "합격하고 싶었어."],
        "answer": 2,
        "explain": "could have p.p.는 '~할 수도 있었는데'라는 과거 가능의 뉘앙스예요. '했어야 했는데'는 should have p.p.예요."
      },
      {
        "q": "조언·권유 '사는 게 좋아!'에 알맞은 표현은 무엇일까요?",
        "options": ["You could buy it.", "Would you buy it?", "You should buy it.", "You did buy it."],
        "answer": 2,
        "explain": "조언·권유의 should는 '하는 게 좋아'라는 뜻이에요. could는 '살 수도 있어', Would you는 '사 줄래?'예요."
      },
      {
        "q": "다음 중 뉘앙스 연결이 바르게 된 것은 무엇일까요?",
        "options": ["would - 능력·가능", "could - 당위·충고", "should - 의지·의향", "would - 의지·의향"],
        "answer": 3,
        "explain": "would는 의지·의향, could는 능력·가능·여건, should는 당위·충고·어울림이에요."
      }
    ]
  }
};
