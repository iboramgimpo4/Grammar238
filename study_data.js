/* 중학 영문법 238 — 4단계 학습 데이터 (33편: 무료 체험 13편 P01 · P02 · 001~010 · S01 + 본편 011~030)
 * 강의 대본(work/grammar_app_videos/lessons/{code}/script/)의 내용·예문·설명을 바탕으로 제작.
 * - notes : 노트 빈칸 채우기 (6~8줄 · 빈칸 8~12개). text의 {0} {1} … 자리에 blanks[i]가 들어감.
 *           각 빈칸 = { blank: 정답, hint: 초성·짧은 힌트, accept?: 함께 인정할 답(선택) }
 * - order : 어순 배열 정확히 10문제. { ko: 한국어 뜻, words: 올바른 순서의 단어 토큰, hint: 힌트 }
 * - quiz  : 4지선다 정확히 10문제. { q, options: [보기 4개], answer: 0..3, explain: 해설 }
 * 규칙: 학생용 영어 예문에 사람 이름 금지(가족·역할·대명사만) · 3연속 동일 정답 금지 · 독립 문항.
 * 검증: python3 work/grammar_app_study_tools/validate_study.py --all
 * 나머지 205편은 준비 중이며 가짜 문제를 넣지 않는다. */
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
  "P02": {
    "notes": [
      {
        "text": "품사는 단어의 {0}, 명사·동사·형용사예요. 문장성분은 문장 속에서 맡는 {1}, 주어·목적어·보어예요.",
        "blanks": [
          { "blank": "재료", "hint": "ㅈㄹ · 레고 블록 같은 단어의 종류" },
          { "blank": "자리", "hint": "ㅈㄹ · 문장 속에서 맡는 역할" }
        ]
      },
      {
        "text": "문장의 네 기둥! 주어 S는 주인공, '누가, 무엇이', 동사 V는 {0}이나 상태예요.",
        "blanks": [{ "blank": "동작", "hint": "ㄷㅈ · 주인공이 하는 일" }]
      },
      {
        "text": "목적어 O는 동작의 {0}이에요. '무엇을, 누구를?' 질문에 답해요.",
        "blanks": [{ "blank": "대상", "hint": "ㄷㅅ · 동작이 향하는 것" }]
      },
      {
        "text": "보어 C는 주어를 {0} 설명해요. She is kind.처럼 주어와 {1}이 성립해요.",
        "blanks": [
          { "blank": "보충", "hint": "ㅂㅊ · 모자란 부분을 채워요" },
          { "blank": "등호", "hint": "ㄷㅎ · 주어 = 보어" }
        ]
      },
      {
        "text": "M은 꾸며 주는 말이에요. She reads a book in the park.에서 in the park가 {0}이고, 없어도 뼈대는 그대로예요.",
        "blanks": [{ "blank": "수식어", "hint": "ㅅㅅㅇ · 꾸며 주는 말 M" }]
      },
      {
        "text": "Birds sing.에서 Birds는 {0}! '누가, 무엇이?' 질문에 답하는 자리예요.",
        "blanks": [{ "blank": "주어", "hint": "ㅈㅇ · 문장의 주인공 S" }]
      },
      {
        "text": "She {0} a book.처럼 동사를 찾으면 주어도 바로 보여요.",
        "blanks": [{ "blank": "reads", "hint": "ㄹㄷ · She가 하는 동작" }]
      },
      {
        "text": "함정! 같은 my mom도 자리마다 역할이 달라요. My mom is a teacher.는 주어, I love my mom.은 {0}, That woman is my mom.은 보어예요.",
        "blanks": [{ "blank": "목적어", "hint": "ㅁㅈㅇ · 동작의 대상" }]
      }
    ],
    "order": [
      { "ko": "새들이 노래해.", "words": ["Birds", "sing."], "hint": "Birds가 주어, sing이 동사!" },
      { "ko": "아기가 울어.", "words": ["The", "baby", "cries."], "hint": "The baby가 주어, cries가 동사!" },
      { "ko": "우리 엄마는 매일 요리해.", "words": ["My", "mom", "cooks", "every", "day."], "hint": "every day는 꾸며 주는 수식어 M!" },
      { "ko": "그녀는 책 한 권을 읽어.", "words": ["She", "reads", "a", "book."], "hint": "reads 다음에 동작의 대상 a book!" },
      { "ko": "우리는 영어를 공부해.", "words": ["We", "study", "English."], "hint": "study가 동사, English가 목적어!" },
      { "ko": "나는 강아지들을 좋아해.", "words": ["I", "like", "dogs."], "hint": "like 다음에 동작의 대상 dogs!" },
      { "ko": "그는 사과 하나를 먹어.", "words": ["He", "eats", "an", "apple."], "hint": "eats 다음에 동작의 대상 an apple!" },
      { "ko": "나는 학생이야.", "words": ["I", "am", "a", "student."], "hint": "I = a student, 등호가 성립해요!" },
      { "ko": "이 꽃은 달콤한 향이 나.", "words": ["This", "flower", "smells", "sweet."], "hint": "sweet이 주어 This flower를 보충 설명해요!" },
      { "ko": "그는 방과 후에 축구를 해.", "words": ["He", "plays", "soccer", "after", "school."], "hint": "after school은 꾸며 주는 수식어 M!" }
    ],
    "quiz": [
      {
        "q": "'She reads a book.'에서 a book의 문장성분은 무엇일까요?",
        "options": ["주어", "목적어", "보어", "수식어"],
        "answer": 1,
        "explain": "무엇을 읽어? 동작의 대상이니까 목적어예요. 주어는 She, 동사는 reads예요."
      },
      {
        "q": "'My mom is a teacher.'에서 a teacher의 문장성분은 무엇일까요?",
        "options": ["목적어", "주어", "보어", "수식어"],
        "answer": 2,
        "explain": "My mom = a teacher, 등호가 딱 맞아요. 주어를 보충 설명하니까 보어예요."
      },
      {
        "q": "'Birds sing.'에서 '누가, 무엇이?'에 답하는 주어는 무엇일까요?",
        "options": ["Birds", "sing", "cries", "reads"],
        "answer": 0,
        "explain": "Birds가 '누가?'에 답하는 주어예요. sing은 동사예요."
      },
      {
        "q": "'무엇을, 누구를?' 질문에 답하며 동작의 대상을 나타내는 문장성분은 무엇일까요?",
        "options": ["주어", "동사", "보어", "목적어"],
        "answer": 3,
        "explain": "동작의 대상은 목적어 O예요. 예: I like dogs.의 dogs."
      },
      {
        "q": "주어와 보어 사이에 등호가 성립하는 문장은 무엇일까요?",
        "options": ["I like dogs.", "He eats an apple.", "She is kind.", "She reads a book."],
        "answer": 2,
        "explain": "She = kind라서 등호가 성립해요. kind가 주어를 보충 설명하는 보어예요."
      },
      {
        "q": "'She reads a book in the park.'에서 수식어 M은 무엇일까요?",
        "options": ["in the park", "reads a book", "She reads", "a book"],
        "answer": 0,
        "explain": "in the park가 어디서인지 꾸며 주는 수식어 M이에요. 없어도 뼈대는 그대로예요."
      },
      {
        "q": "품사와 문장성분의 관계를 바르게 설명한 것은 무엇일까요?",
        "options": ["명사는 문장성분, 주어는 품사", "명사는 품사, 주어는 문장성분", "형용사는 자리, 보어는 재료", "동사는 자리, 목적어는 재료"],
        "answer": 1,
        "explain": "품사는 단어의 재료(명사), 문장성분은 문장 속 자리(주어)예요."
      },
      {
        "q": "'He eats an apple.'에서 목적어는 무엇일까요?",
        "options": ["He", "eats", "a book", "an apple"],
        "answer": 3,
        "explain": "무엇을 먹어? an apple이 동작의 대상인 목적어예요."
      },
      {
        "q": "수식어 M이 들어 있지 않은 문장은 무엇일까요?",
        "options": ["The baby cries.", "My mom cooks every day.", "He plays after school.", "She reads in the park."],
        "answer": 0,
        "explain": "The baby cries.에는 수식어가 없어요. 나머지 문장에는 every day, after school, in the park라는 수식어가 있어요."
      },
      {
        "q": "문장성분의 역할 설명이 바르게 연결된 것은 무엇일까요?",
        "options": ["동사 - 주인공", "주어 - 동작의 대상", "보어 - 주어를 보충 설명", "목적어 - 꾸며 주는 말"],
        "answer": 2,
        "explain": "보어는 주어를 보충 설명해요. 동사는 동작·상태, 주어는 주인공, 목적어는 동작의 대상이에요."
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
  "003": {
    "notes": [
      {
        "text": "부정문 공식! be동사 뒤에 {0}만 붙이면 '~이 아니야, ~에 없어'가 돼요.",
        "blanks": [{ "blank": "not", "hint": "ㄴㅌ · '~이 아니야'를 만드는 말" }]
      },
      {
        "text": "현재형: am not은 {0}, is not은 {1}, are not은 {2}로 줄여요.",
        "blanks": [
          { "blank": "I'm not", "hint": "Iㅁ ㄴ · am not의 축약 (amn't 아님)", "accept": ["Im not"] },
          { "blank": "isn't", "hint": "ㅇㅅㄴ · is not의 축약", "accept": ["isnt"] },
          { "blank": "aren't", "hint": "ㅇㄹㄴ · are not의 축약", "accept": ["arent"] }
        ]
      },
      {
        "text": "과거형: was not은 {0}, were not은 {1}이에요.",
        "blanks": [
          { "blank": "wasn't", "hint": "ㅇㅅㄴ · was not의 축약", "accept": ["wasnt"] },
          { "blank": "weren't", "hint": "ㅇㄹㄴ · were not의 축약", "accept": ["werent"] }
        ]
      },
      {
        "text": "She {0} a doctor.는 '그녀는 의사가 아니야'. 그녀는 하나(단수)라서 is의 부정을 써요.",
        "blanks": [{ "blank": "isn't", "hint": "ㅇㅅㄴ · is not의 축약", "accept": ["isnt"] }]
      },
      {
        "text": "These shoes {0} new.는 '이 신발들은 새것이 아니야'. 여러 켤레(복수)라서 are의 부정을 써요.",
        "blanks": [{ "blank": "aren't", "hint": "ㅇㄹㄴ · are not의 축약", "accept": ["arent"] }]
      },
      {
        "text": "과거: I {0} at home yesterday.는 '나는 어제 집에 없었어'. We weren't late for the movie.은 '영화에 안 늦었어'예요.",
        "blanks": [{ "blank": "wasn't", "hint": "ㅇㅅㄴ · was not의 축약", "accept": ["wasnt"] }]
      },
      {
        "text": "함정! am not은 amn't가 아니라 {0}으로 써요. '나는 아기가 아니야'도 이 표현이에요.",
        "blanks": [{ "blank": "I'm not", "hint": "Iㅁ ㄴ · am not의 축약", "accept": ["Im not"] }]
      },
      {
        "text": "복수는 aren't, 가족처럼 하나로 보는 집합명사는 {0}이에요. My family {1} noisy.는 '우리 가족은 안 시끄러워'예요.",
        "blanks": [
          { "blank": "isn't", "hint": "ㅇㅅㄴ · is not의 축약", "accept": ["isnt"] },
          { "blank": "isn't", "hint": "ㅇㅅㄴ · is not의 축약", "accept": ["isnt"] }
        ]
      }
    ],
    "order": [
      { "ko": "나는 피곤하지 않아.", "words": ["I", "am", "not", "tired."], "hint": "be동사 am 뒤에 not!" },
      { "ko": "나는 배고프지 않아.", "words": ["I'm", "not", "hungry."], "hint": "I am not은 I'm not!" },
      { "ko": "그녀는 의사가 아니야.", "words": ["She", "isn't", "a", "doctor."], "hint": "she는 하나라서 isn't!" },
      { "ko": "그는 집에 없어.", "words": ["He", "isn't", "at", "home."], "hint": "he는 하나라서 isn't!" },
      { "ko": "내 강아지는 안 무서워.", "words": ["My", "dog", "isn't", "scary."], "hint": "강아지 한 마리라서 isn't!" },
      { "ko": "이 피자는 안 매워.", "words": ["This", "pizza", "isn't", "spicy."], "hint": "pizza 하나라서 isn't!" },
      { "ko": "우리는 준비 안 됐어.", "words": ["We", "aren't", "ready."], "hint": "we는 여럿이라서 aren't!" },
      { "ko": "너는 혼난 게 아니야.", "words": ["You", "aren't", "in", "trouble."], "hint": "you는 한 명이어도 aren't!" },
      { "ko": "나는 어제 집에 없었어.", "words": ["I", "wasn't", "at", "home", "yesterday."], "hint": "I의 과거 was + not!" },
      { "ko": "그들은 학교에 없었어.", "words": ["They", "weren't", "at", "school."], "hint": "they는 복수 과거라서 weren't!" }
    ],
    "quiz": [
      {
        "q": "I, ______ a baby. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["amn't", "aren't", "I'm not", "not"],
        "answer": 2,
        "explain": "am not은 amn't가 아니라 I'm not으로 써요. I'm not a baby."
      },
      {
        "q": "They, ______ at school yesterday. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["wasn't", "weren't", "isn't", "aren't"],
        "answer": 1,
        "explain": "They는 복수이고 yesterday는 과거라서 were의 부정 weren't를 써요."
      },
      {
        "q": "다음 중 be동사 부정문을 바르게 쓴 문장은 무엇일까요?",
        "options": ["I'm not hungry.", "I amn't hungry.", "She aren't a doctor.", "They isn't at school."],
        "answer": 0,
        "explain": "I am not은 I'm not, She 뒤에는 isn't, They 뒤에는 aren't를 써요."
      },
      {
        "q": "My friends, ______ boring. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["isn't", "wasn't", "amn't", "aren't"],
        "answer": 3,
        "explain": "My friends는 여럿(복수)이라서 aren't를 써요."
      },
      {
        "q": "These shoes, ______ new. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["isn't", "aren't", "wasn't", "weren't"],
        "answer": 1,
        "explain": "These shoes는 여러 켤레(복수)라서 aren't를 써요."
      },
      {
        "q": "I, ______ at home yesterday. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["am not", "aren't", "wasn't", "weren't"],
        "answer": 2,
        "explain": "yesterday가 있으니까 과거, I의 과거는 was라서 wasn't예요."
      },
      {
        "q": "We, ______ late for the movie. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["weren't", "wasn't", "aren't", "isn't"],
        "answer": 0,
        "explain": "We는 복수 과거라서 weren't를 써요."
      },
      {
        "q": "My family, ______ noisy. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["aren't", "weren't", "amn't", "isn't"],
        "answer": 3,
        "explain": "My family는 가족 전체를 하나로 보는 단수라서 isn't예요."
      },
      {
        "q": "다음 중 be동사 부정문을 잘못 쓴 문장은 무엇일까요?",
        "options": ["This pizza aren't spicy.", "You aren't in trouble.", "I wasn't home yesterday.", "He wasn't busy last night."],
        "answer": 0,
        "explain": "This pizza는 하나(단수)라서 isn't spicy가 맞아요. 나머지 문장은 알맞아요."
      },
      {
        "q": "다음 중 빈칸에 들어갈 부정형이 바르게 연결된 것은 무엇일까요?",
        "options": ["I - aren't", "I - am not", "She - aren't", "They - isn't"],
        "answer": 1,
        "explain": "I 뒤에는 am not, She 뒤에는 isn't, They 뒤에는 aren't를 써요."
      }
    ]
  },
  "004": {
    "notes": [
      {
        "text": "의문문 공식! be동사를 주어 {0}으로 점프! Are you hungry?처럼 be동사 + 주어 순서이고 끝은 {1}예요.",
        "blanks": [
          { "blank": "앞", "hint": "ㅇ · 주어보다 먼저" },
          { "blank": "물음표", "hint": "ㅁㅇㅍ · ?" }
        ]
      },
      {
        "text": "현재형 의문문은 Am, Is, Are, 과거형은 Was, {0}로 시작해요. 대답도 질문과 같은 시제로 해요.",
        "blanks": [{ "blank": "Were", "hint": "W로 시작 · are의 과거형" }]
      },
      {
        "text": "대답의 황금 규칙! 질문의 대명사에 맞춰요. Are you hungry?에는 Yes, {0}. / No, I'm not.",
        "blanks": [{ "blank": "I am", "hint": "Iㅇ · you를 I로 바꿔요" }]
      },
      {
        "text": "Is he a teacher?에는 Yes, he {0}. 질문이 he면 대답도 he로 맞춰요.",
        "blanks": [{ "blank": "is", "hint": "ㅇㅅ · he 뒤의 be동사" }]
      },
      {
        "text": "Is this your bag?에서 this는 대명사 {0}로 바꿔요. Are your parents at home?의 parents는 {1}로 바꿔요.",
        "blanks": [
          { "blank": "it", "hint": "ㅇㅌ · this가 가리키는 대명사" },
          { "blank": "they", "hint": "thㅇ · parents는 여럿" }
        ]
      },
      {
        "text": "과거형 의문문: {0} you at home yesterday?에는 Yes, I was. Was he busy?에는 Yes, he was. / No, he wasn't.",
        "blanks": [{ "blank": "Were", "hint": "Wㅇ · you의 과거 의문문" }]
      },
      {
        "text": "함정! Are you hungry?에 Yes, you are.는 안 돼요. 나를 you라고 부르면 안 되니까 Yes, {0}.이에요.",
        "blanks": [{ "blank": "I am", "hint": "Iㅇ · 나한테 물었으니 I" }]
      },
      {
        "text": "두 번째 함정! 긍정 대답은 줄이지 않아요. Yes, she {0}.가 맞고 Yes, she's.는 틀려요. 부정 대답만 줄여 써요.",
        "blanks": [{ "blank": "is", "hint": "ㅇㅅ · 줄이지 않고 그대로" }]
      }
    ],
    "order": [
      { "ko": "너는 배고파?", "words": ["Are", "you", "hungry?"], "hint": "be동사 Are가 주어 you 앞으로!" },
      { "ko": "그녀는 의사야?", "words": ["Is", "she", "a", "doctor?"], "hint": "she는 하나(단수)라서 Is가 맨 앞!" },
      { "ko": "이것은 네 가방이야?", "words": ["Is", "this", "your", "bag?"], "hint": "this는 it으로 대답해요!" },
      { "ko": "그들은 행복해?", "words": ["Are", "they", "happy?"], "hint": "they는 복수라서 Are!" },
      { "ko": "너는 어제 집에 있었어?", "words": ["Were", "you", "at", "home", "yesterday?"], "hint": "yesterday가 있으니 과거 Were!" },
      { "ko": "그는 어젯밤 바빴어?", "words": ["Was", "he", "busy", "last", "night?"], "hint": "he는 하나(단수)라서 Was!" },
      { "ko": "그 영화는 재미있었어?", "words": ["Was", "the", "movie", "fun?"], "hint": "the movie는 it으로 대답해요!" },
      { "ko": "우리는 늦었어?", "words": ["Are", "we", "late?"], "hint": "we는 그대로 we로 대답해요!" },
      { "ko": "내가 늦었어?", "words": ["Am", "I", "late?"], "hint": "Am이 주어 I 앞으로!" },
      { "ko": "너희 부모님은 집에 계셔?", "words": ["Are", "your", "parents", "at", "home?"], "hint": "parents는 they로 대답해요!" }
    ],
    "quiz": [
      {
        "q": "______ he your brother? 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["Am", "Is", "Are", "Do"],
        "answer": 1,
        "explain": "he는 3인칭 단수라서 Is가 맨 앞에 와요. Is he your brother?"
      },
      {
        "q": "Are you hungry?에 알맞은 대답은 무엇일까요?",
        "options": ["Yes, you are.", "Yes, I'm.", "No, you aren't.", "No, I'm not."],
        "answer": 3,
        "explain": "Are you에는 I로 바꿔 No, I'm not. / Yes, I am.이에요. 긍정 대답 Yes, I'm.은 줄이지 않아요."
      },
      {
        "q": "Am I late?에 알맞은 대답은 무엇일까요?",
        "options": ["Yes, you are.", "Yes, I am.", "Yes, you is.", "Yes, it is."],
        "answer": 0,
        "explain": "질문이 I니까 대답은 you로 바꿔서 Yes, you are.예요."
      },
      {
        "q": "다음 중 be동사 의문문이 바르게 된 문장은 무엇일까요?",
        "options": ["You are hungry?", "Is you hungry?", "Are you hungry?", "Am you hungry?"],
        "answer": 2,
        "explain": "be동사 Are가 주어 you 앞으로 가고 끝은 물음표예요."
      },
      {
        "q": "Is she your teacher?에 알맞은 긍정 대답은 무엇일까요?",
        "options": ["Yes, she's.", "Yes, she is.", "Yes, she are.", "Yes, her is."],
        "answer": 1,
        "explain": "긍정 대답은 줄이지 않고 Yes, she is.라고 해요."
      },
      {
        "q": "Was the movie fun?에 알맞은 대답은 무엇일까요?",
        "options": ["Yes, it was.", "Yes, it is.", "Yes, they were.", "Yes, he was."],
        "answer": 0,
        "explain": "the movie는 it으로 바꾸고 과거 질문이니 Yes, it was.로 대답해요."
      },
      {
        "q": "Were they happy?에 알맞은 대답은 무엇일까요?",
        "options": ["No, they isn't.", "No, they wasn't.", "No, it weren't.", "No, they weren't."],
        "answer": 3,
        "explain": "they는 복수 과거라서 No, they weren't.로 대답해요."
      },
      {
        "q": "다음 중 빈칸에 알맞은 말이 바르게 연결된 것은 무엇일까요?",
        "options": ["Am - he", "Are - he", "Is - he", "Is - they"],
        "answer": 2,
        "explain": "he는 하나(단수)라서 Is, they는 복수라서 Are를 써요."
      },
      {
        "q": "Are your parents at home?에 알맞은 대답은 무엇일까요?",
        "options": ["Yes, they are.", "Yes, we are.", "Yes, it is.", "Yes, she is."],
        "answer": 0,
        "explain": "your parents는 they로 바꿔서 Yes, they are.로 대답해요."
      },
      {
        "q": "다음 중 be동사 의문문과 대답의 짝이 바르지 않은 것은 무엇일까요?",
        "options": ["Are you hungry? - Yes, I am.", "Is she a doctor? - Yes, she's.", "Were they late? - No, they weren't.", "Was he busy? - No, he wasn't."],
        "answer": 1,
        "explain": "긍정 대답은 줄이지 않아서 Yes, she is.가 맞아요."
      }
    ]
  },
  "005": {
    "notes": [
      {
        "text": "축약형은 두 단어를 붙이고, 빠진 자리에 {0}를 찍어요.",
        "blanks": [{ "blank": "아포스트로피", "hint": "ㅇㅍㅅㅌㄹㅍ · 작은 따옴표 '" }]
      },
      {
        "text": "I am은 a가 빠져 {0}, he is는 i가 빠져 {1}, she is는 {2}예요.",
        "blanks": [
          { "blank": "I'm", "hint": "Iㅁ · I am의 축약", "accept": ["Im"] },
          { "blank": "he's", "hint": "heㅅ · he is의 축약", "accept": ["hes"] },
          { "blank": "she's", "hint": "sheㅅ · she is의 축약", "accept": ["shes"] }
        ]
      },
      {
        "text": "you are은 {0}, we are은 {1}이에요. 둘 다 are의 a가 빠져요.",
        "blanks": [
          { "blank": "you're", "hint": "youㄹ · you are의 축약", "accept": ["youre"] },
          { "blank": "we're", "hint": "weㄹ · we are의 축약", "accept": ["were"] }
        ]
      },
      {
        "text": "It is very cold today.는 {0} very cold today.로 줄여요.",
        "blanks": [{ "blank": "It's", "hint": "Itㅅ · It is의 축약" }]
      },
      {
        "text": "What is your name?은 {0} your name?으로, That is my bike.는 {1} my bike.로 줄여요.",
        "blanks": [
          { "blank": "What's", "hint": "Whatㅅ · What is의 축약", "accept": ["Whats"] },
          { "blank": "That's", "hint": "Thatㅅ · That is의 축약", "accept": ["Thats"] }
        ]
      },
      {
        "text": "함정 하나! {0} cold.는 It is cold.이고, Its tail.은 '~의'예요. You're kind.는 You are kind.이고, Your puppy.는 '네 강아지'예요.",
        "blanks": [{ "blank": "It's", "hint": "Itㅅ · It is의 축약 (점 있음)" }]
      },
      {
        "text": "함정 둘! I am not은 amn't가 아니라 {0}이에요. She isn't a doctor.은 '그녀는 의사가 아니야', They aren't at school.은 '학교에 없어'예요.",
        "blanks": [{ "blank": "I'm not", "hint": "Iㅁ ㄴ · am not의 축약", "accept": ["Im not"] }]
      },
      {
        "text": "함정 셋! This is는 {0}로 줄이지 않고 그대로 써요. 대신 That is는 That's, What is는 What's로 줄여요.",
        "blanks": [{ "blank": "This's", "hint": "Thisㅅ · 하면 안 되는 축약", "accept": ["Thiss"] }]
      }
    ],
    "order": [
      { "ko": "나는 오늘 행복해.", "words": ["I'm", "happy", "today."], "hint": "I am에서 a가 빠져 I'm!" },
      { "ko": "그는 내 남동생이야.", "words": ["He's", "my", "brother."], "hint": "he is에서 i가 빠져 he's!" },
      { "ko": "그녀는 내 선생님이야.", "words": ["She's", "my", "teacher."], "hint": "she is는 she's!" },
      { "ko": "오늘 날씨가 아주 추워.", "words": ["It's", "very", "cold", "today."], "hint": "It is는 It's!" },
      { "ko": "너는 내 가장 친한 친구야.", "words": ["You're", "my", "best", "friend."], "hint": "you are에서 a가 빠져 you're!" },
      { "ko": "우리는 같은 반이야.", "words": ["We're", "in", "the", "same", "class."], "hint": "we are는 we're!" },
      { "ko": "그들은 내 사촌들이야.", "words": ["They're", "my", "cousins."], "hint": "they are에서 a가 빠져 they're!" },
      { "ko": "오늘은 내 생일이야.", "words": ["It's", "my", "birthday", "today."], "hint": "It is는 It's!" },
      { "ko": "네 이름은 뭐니?", "words": ["What's", "your", "name?"], "hint": "What is는 What's!" },
      { "ko": "저것은 내 자전거야.", "words": ["That's", "my", "bike."], "hint": "That is는 That's!" }
    ],
    "quiz": [
      {
        "q": "You are my best friend.를 바르게 줄인 것은 무엇일까요?",
        "options": ["Your my best friend.", "You're my best friend.", "You my best friend.", "Youre my best friend."],
        "answer": 1,
        "explain": "you are은 아포스트로피를 찍어 You're라고 해요. Your는 '너의'라는 뜻이에요."
      },
      {
        "q": "I am not tired.를 바르게 줄인 것은 무엇일까요?",
        "options": ["I amn't tired.", "I'mn't tired.", "I'm not tired.", "Im not tired."],
        "answer": 2,
        "explain": "am not은 amn't가 아니라 I'm not으로 써요. not은 그대로 둬요."
      },
      {
        "q": "It is very cold today.의 축약형으로 알맞은 것은 무엇일까요?",
        "options": ["It's very cold today.", "Its very cold today.", "It's very cold today?", "It very cold today."],
        "answer": 0,
        "explain": "It is는 아포스트로피를 찍어 It's로 줄여요. Its는 '그것의'라는 뜻이에요."
      },
      {
        "q": "What is your name?의 축약형으로 알맞은 것은 무엇일까요?",
        "options": ["Whats your name?", "What your name?", "What're your name?", "What's your name?"],
        "answer": 3,
        "explain": "What is는 What's로 줄여요. what, who, that도 is와 만나면 's로 붙어요."
      },
      {
        "q": "This is my desk.를 축약형으로 바르게 바꾼 것은 무엇일까요?",
        "options": ["This's my desk.", "This is my desk.", "That's my desk.", "This're my desk."],
        "answer": 1,
        "explain": "this is는 this's로 줄이지 않고 그대로 써요. That is는 That's로 줄여요."
      },
      {
        "q": "Who is your favorite singer?의 축약형으로 알맞은 것은 무엇일까요?",
        "options": ["Who's your favorite singer?", "Whos your favorite singer?", "Who're your favorite singer?", "Who is your favorite singer?"],
        "answer": 0,
        "explain": "Who is는 Who's로 줄여요. who도 is와 만나면 's로 붙어요."
      },
      {
        "q": "She is not a doctor.를 바르게 줄인 것은 무엇일까요?",
        "options": ["She aren't a doctor.", "She'sn't a doctor.", "She not a doctor.", "She isn't a doctor."],
        "answer": 3,
        "explain": "is not은 isn't로 줄여요. She isn't a doctor."
      },
      {
        "q": "다음 중 축약형으로 만들 수 없는 것은 무엇일까요?",
        "options": ["That is", "What is", "This is", "Who is"],
        "answer": 2,
        "explain": "this is는 this's로 줄이지 않고 그대로 써요. That is는 That's, What is는 What's, Who is는 Who's예요."
      },
      {
        "q": "They are my cousins.의 축약형으로 알맞은 것은 무엇일까요?",
        "options": ["Their my cousins.", "They're my cousins.", "They my cousins.", "Theyre my cousins."],
        "answer": 1,
        "explain": "they are은 They're로 줄여요. Their는 '그들의'라는 뜻이에요."
      },
      {
        "q": "다음 중 축약형 짝이 바르게 연결된 것은 무엇일까요?",
        "options": ["I am - I'm", "he is - he're", "we are - we's", "you are - your"],
        "answer": 0,
        "explain": "I am - I'm이 맞아요. he is는 he's, we are는 we're, you are는 you're예요."
      }
    ]
  },
  "006": {
    "notes": [
      {
        "text": "핵심 공식! be동사 뒤에 {0}가 오면 '이다'예요. 직업, 신분, 정체를 말해요.",
        "blanks": [{ "blank": "명사", "hint": "ㅁㅅ · 학생·의사처럼 이름이 붙는 말" }]
      },
      {
        "text": "be동사 뒤에 {0}가 오면 '한 상태다'예요. 기분, 성격, 상태를 말해요.",
        "blanks": [{ "blank": "형용사", "hint": "ㅎㅇㅅ · happy, hot처럼 상태를 꾸미는 말" }]
      },
      {
        "text": "be동사 뒤에 {0}가 오면 '에 있다'예요. {1}, 장소를 말해요.",
        "blanks": [
          { "blank": "전치사구", "hint": "ㅈㅊㅅㄱ · in, on, under가 이끄는 묶음" },
          { "blank": "위치", "hint": "ㅇㅊ · 어디에 있는지" }
        ]
      },
      {
        "text": "I am a student.는 '나는 학생이야', My father is a cook.는 '아버지는 {0}이셔', They are soccer players.는 '그들은 {1}이야'예요.",
        "blanks": [
          { "blank": "요리사", "hint": "ㅇㄹㅅ · cook" },
          { "blank": "축구 선수", "hint": "ㅊㄱ ㅅㅅ · soccer players" }
        ]
      },
      {
        "text": "함정! 명사 앞엔 꼭 {0}를 붙여요. 하나일 때만이고, 모음 소리 앞엔 {1}, 복수엔 붙이지 않아요.",
        "blanks": [
          { "blank": "관사", "hint": "ㄱㅅ · a, an을 아울러 부르는 말" },
          { "blank": "an", "hint": "ㅇ · 모음 소리 앞에 붙는 관사" }
        ]
      },
      {
        "text": "He is happy.는 맞지만 He is a happy.는 틀려요. a를 붙이면 뒤에 꼭 {0}가 와야 해요. She is a kind girl.처럼요.",
        "blanks": [{ "blank": "명사", "hint": "ㅁㅅ · a가 있으면 꼭 와야 해요" }]
      },
      {
        "text": "형용사 예문: The soup is {0}.은 '수프가 뜨거워', The baby is sleepy.는 '아기는 졸려', My cat is lazy.는 '내 고양이는 게을러'예요.",
        "blanks": [{ "blank": "hot", "hint": "hㅅ · 뜨거운" }]
      },
      {
        "text": "전치사구: in은 안에, on은 위에, {0}는 아래에, at은 한 지점에예요. My phone is on the desk.처럼 위치를 말해요.",
        "blanks": [{ "blank": "under", "hint": "ㄴㄷ · below, 아래에" }]
      }
    ],
    "order": [
      { "ko": "나는 학생이야.", "words": ["I", "am", "a", "student."], "hint": "be동사 뒤에 명사 student, 이다!" },
      { "ko": "그녀는 의사야.", "words": ["She", "is", "a", "doctor."], "hint": "명사 앞엔 꼭 a!" },
      { "ko": "내 아버지는 요리사이셔.", "words": ["My", "father", "is", "a", "cook."], "hint": "cook은 직업 명사라서 이다!" },
      { "ko": "그들은 축구 선수야.", "words": ["They", "are", "soccer", "players."], "hint": "복수엔 a를 안 붙여요!" },
      { "ko": "수프가 뜨거워.", "words": ["The", "soup", "is", "hot."], "hint": "hot은 형용사라서 a가 없어요!" },
      { "ko": "아기는 졸려.", "words": ["The", "baby", "is", "sleepy."], "hint": "sleepy는 형용사라서 한 상태다!" },
      { "ko": "내 고양이는 게을러.", "words": ["My", "cat", "is", "lazy."], "hint": "lazy는 형용사라서 한 상태다!" },
      { "ko": "내 휴대폰은 책상 위에 있어.", "words": ["My", "phone", "is", "on", "the", "desk."], "hint": "on은 위에, 전치사구라서 에 있다!" },
      { "ko": "고양이는 탁자 아래에 있어.", "words": ["The", "cat", "is", "under", "the", "table."], "hint": "under는 아래에, 전치사구라서 에 있다!" },
      { "ko": "그녀는 버스 정류장에 있어.", "words": ["She", "is", "at", "the", "bus", "stop."], "hint": "at은 한 지점에!" }
    ],
    "quiz": [
      {
        "q": "She is a doctor.에서 be동사 뒤에 온 말과 뜻은 무엇일까요?",
        "options": ["형용사, 한 상태다", "명사, 이다", "전치사구, 에 있다", "동사, 하다"],
        "answer": 1,
        "explain": "doctor는 직업 명사라서 '그녀는 의사야'라는 뜻이 돼요. be동사 뒤 명사는 이다!"
      },
      {
        "q": "The soup is ______ hot. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["a", "an", "필요 없음", "the"],
        "answer": 2,
        "explain": "hot은 형용사라서 a를 붙일 수 없어요. The soup is hot.이 맞아요."
      },
      {
        "q": "다음 중 be동사 뒤에 명사가 와서 '이다'라는 뜻이 되는 문장은 무엇일까요?",
        "options": ["She is a doctor.", "The soup is hot.", "My cat is lazy.", "She is at the bus stop."],
        "answer": 0,
        "explain": "a doctor가 명사라서 '그녀는 의사야'라는 뜻이에요."
      },
      {
        "q": "다음 중 be동사 뒤에 형용사가 와서 '한 상태다'라는 뜻이 되는 문장은 무엇일까요?",
        "options": ["I am a student.", "She is a doctor.", "My father is a cook.", "The soup is hot."],
        "answer": 3,
        "explain": "hot이 형용사라서 '수프가 뜨거워'라는 상태를 말해요."
      },
      {
        "q": "The cat is under the table.에서 under의 뜻은 무엇일까요?",
        "options": ["위에", "안에", "아래에", "한 지점에"],
        "answer": 2,
        "explain": "under는 '아래에'예요. on은 위에, in은 안에, at은 한 지점에예요."
      },
      {
        "q": "He is a happy boy.처럼 관사 a가 붙을 때 뒤에 꼭 와야 하는 것은 무엇일까요?",
        "options": ["명사", "형용사", "전치사구", "동사"],
        "answer": 0,
        "explain": "a는 명사 앞에만 붙어요. He is happy.처럼 형용사만 있으면 a를 쓰지 않아요."
      },
      {
        "q": "다음 중 관사를 쓰지 않는 문장은 무엇일까요?",
        "options": ["I am a student.", "I am happy.", "She is a doctor.", "She is a teacher."],
        "answer": 1,
        "explain": "happy는 형용사라서 관사가 필요 없어요. 나머지는 명사 앞에 a가 붙어요."
      },
      {
        "q": "She is at the bus stop.에서 at의 뜻으로 알맞은 것은 무엇일까요?",
        "options": ["안에", "위에", "아래에", "한 지점에"],
        "answer": 3,
        "explain": "at은 한 지점에예요. bus stop처럼 콕 집는 장소에 써요."
      },
      {
        "q": "The cat is ______ the table. (탁자 아래에) 빈칸에 알맞은 전치사는 무엇일까요?",
        "options": ["under", "in", "on", "at"],
        "answer": 0,
        "explain": "under는 '아래에'예요. in은 안에, on은 위에, at은 한 지점에예요."
      },
      {
        "q": "be동사 뒤에 오는 말과 뜻의 짝이 바르게 연결된 것은 무엇일까요?",
        "options": ["명사 - 한 상태다", "형용사 - 이다", "전치사구 - 에 있다", "동사 - 에 있다"],
        "answer": 2,
        "explain": "명사는 이다, 형용사는 한 상태다, 전치사구는 에 있다예요."
      }
    ]
  },
  "007": {
    "notes": [
      {
        "text": "지시대명사는 '이것, 저것'처럼 {0} 말이에요. 코앞에 있으면 this, 멀면 that이에요.",
        "blanks": [{ "blank": "가리키는", "hint": "ㄱㄹㅋㄴ · 손가락으로 콕 집어요" }]
      },
      {
        "text": "여럿이면 가까이는 {0}, 멀리는 {1}이에요.",
        "blanks": [
          { "blank": "these", "hint": "ㄷㅈ · 가까이 여럿" },
          { "blank": "those", "hint": "ㅈㅈ · 멀리 여럿" }
        ]
      },
      {
        "text": "핵심 공식! this와 that은 단수, 짝꿍은 {0}! these와 those는 복수, 짝꿍은 {1}!",
        "blanks": [
          { "blank": "is", "hint": "ㅇㅅ · 단수 this·that 뒤" },
          { "blank": "are", "hint": "ㅇㅏ · 복수 these·those 뒤" }
        ]
      },
      {
        "text": "That is {0} bag.은 '저것은 네 가방이야'예요.",
        "blanks": [{ "blank": "your", "hint": "yㅇ · '너의'" }]
      },
      {
        "text": "Those are your pencils.는 '저것들은 {0}이야'예요.",
        "blanks": [{ "blank": "네 연필", "hint": "ㄴ ㅇㅍ · your pencils" }]
      },
      {
        "text": "사람 소개: These are my parents.는 '이분들은 우리 부모님이야', Those are my classmates.는 '저쪽은 내 {0}이야'예요.",
        "blanks": [{ "blank": "반 친구들", "hint": "ㅂ ㅊㄱㄷ · classmates" }]
      },
      {
        "text": "함정! this는 하나라서 {0}, these는 여럿이라서 {1}을 짝꿍으로 써요. 복수 명사엔 s도 잊지 마세요.",
        "blanks": [
          { "blank": "is", "hint": "ㅇㅅ · 하나(단수) 짝꿍" },
          { "blank": "are", "hint": "ㅇㅏ · 여럿(복수) 짝꿍" }
        ]
      },
      {
        "text": "회화에선 That is를 {0}로 줄여요. '저것은 내 가방이야!'를 줄여 말할 때 써요.",
        "blanks": [{ "blank": "That's", "hint": "Thatㅅ · That is의 축약", "accept": ["Thats"] }]
      }
    ],
    "order": [
      { "ko": "이것은 내 책이야.", "words": ["This", "is", "my", "book."], "hint": "코앞이니까 this, 하나니까 is!" },
      { "ko": "이것은 내 필통이야.", "words": ["This", "is", "my", "pencil", "case."], "hint": "this, that엔 is!" },
      { "ko": "저것은 네 가방이야.", "words": ["That", "is", "your", "bag."], "hint": "멀리 있으면 that!" },
      { "ko": "저것은 우리 학교야.", "words": ["That", "is", "our", "school."], "hint": "하나니까 is!" },
      { "ko": "이것들은 내 책이야.", "words": ["These", "are", "my", "books."], "hint": "가까이 여럿이면 these are!" },
      { "ko": "이것들은 내 신발이야.", "words": ["These", "are", "my", "shoes."], "hint": "shoes엔 s, 짝꿍은 are!" },
      { "ko": "이것들은 사과야.", "words": ["These", "are", "apples."], "hint": "여럿이니까 these are!" },
      { "ko": "저것들은 네 연필이야.", "words": ["Those", "are", "your", "pencils."], "hint": "멀리 여럿이면 those are!" },
      { "ko": "저것들은 높은 건물들이야.", "words": ["Those", "are", "tall", "buildings."], "hint": "buildings에 s, 짝꿍은 are!" },
      { "ko": "이분들은 우리 부모님이야.", "words": ["These", "are", "my", "parents."], "hint": "두 분이니까 these are!" }
    ],
    "quiz": [
      {
        "q": "저 멀리 있는 가방 하나! ______ is my bag. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["This", "That", "These", "Those"],
        "answer": 1,
        "explain": "멀리 있는 하나는 That이에요. 하나니까 is와 짝이 맞아요."
      },
      {
        "q": "These ______ my parents. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["is", "am", "are", "be"],
        "answer": 2,
        "explain": "these는 여럿(복수)이라서 are를 써요."
      },
      {
        "q": "다음 중 지시대명사와 be동사의 짝이 바르게 연결된 것은 무엇일까요?",
        "options": ["This - is", "This - are", "These - is", "These - am"],
        "answer": 0,
        "explain": "this는 단수라서 is, these는 복수라서 are예요."
      },
      {
        "q": "가까이 있는 책 여러 권을 가리키는 말은 무엇일까요?",
        "options": ["This", "That", "Those", "These"],
        "answer": 3,
        "explain": "가까이 여럿은 these, 멀리 여럿은 those예요."
      },
      {
        "q": "다음 중 바르게 쓴 문장은 무엇일까요?",
        "options": ["This are my book.", "This is my book.", "These is my books.", "These are my book."],
        "answer": 1,
        "explain": "this는 is, these는 are, 복수 명사 books엔 s까지 붙어요."
      },
      {
        "q": "That is our school.에서 That이 가리키는 것은 어디에 있을까요?",
        "options": ["멀리", "코앞에", "여럿", "안에"],
        "answer": 0,
        "explain": "that은 멀리 있는 하나를 가리켜요. 가까이는 this예요."
      },
      {
        "q": "______ are my books. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["This", "That", "These", "It"],
        "answer": 2,
        "explain": "books가 복수이고 가까이 있으니 These are my books.예요."
      },
      {
        "q": "회화에서 That is my bag.을 줄인 표현은 무엇일까요?",
        "options": ["This's my bag.", "That're my bag.", "Thas my bag.", "That's my bag."],
        "answer": 3,
        "explain": "That is는 That's로 줄여요. That's my bag!"
      },
      {
        "q": "다음 중 '저것들은 큰 나무들이야'를 바르게 쓴 것은 무엇일까요?",
        "options": ["Those are big trees.", "Those is big trees.", "These are big trees.", "That are big trees."],
        "answer": 0,
        "explain": "멀리 여럿은 Those, 짝꿍은 are예요. trees에도 s!"
      },
      {
        "q": "다음 중 '이것들은 내 신발이야'를 바르게 쓴 것은 무엇일까요?",
        "options": ["This is my shoes.", "These are my shoes.", "These is my shoes.", "Those are my shoes."],
        "answer": 1,
        "explain": "가까이 여럿은 These, 짝꿍은 are예요. These are my shoes."
      }
    ]
  },
  "008": {
    "notes": [
      {
        "text": "there is는 '~이 있다'예요. 여기서 there는 '거기에'가 아니라 '~이 있다' {0}예요.",
        "blanks": [{ "blank": "신호어", "hint": "ㅅㅎㅇ · 알려 주는 말" }]
      },
      {
        "text": "공식! 뒤 명사가 단수면 There {0}, 복수면 There {1}이에요.",
        "blanks": [
          { "blank": "is", "hint": "ㅇㅅ · 단수·셀 수 없는 명사 뒤" },
          { "blank": "are", "hint": "ㅇㅏ · 복수 뒤" }
        ]
      },
      {
        "text": "셀 수 없는 water도 하나처럼 봐서 {0}를 써요.",
        "blanks": [{ "blank": "is", "hint": "ㅇㅅ · 셀 수 없는 명사 뒤" }]
      },
      {
        "text": "There is a park near my house.는 '우리 집 {0}에 공원이 있어'예요.",
        "blanks": [{ "blank": "근처", "hint": "ㄱㅊ · near" }]
      },
      {
        "text": "There are three apples in the basket.는 '바구니에 사과 세 개가 있어', There are ten chairs in the room.은 '방에 의자 {0}개가 있어'예요.",
        "blanks": [{ "blank": "열", "hint": "ㅇ · ten" }]
      },
      {
        "text": "함정! 바로 뒤 {0}가 is인지 are인지 정해요. There is a pen and two books.는 앞의 a pen이 단수라서 is예요.",
        "blanks": [{ "blank": "명사", "hint": "ㅁㅅ · 바로 뒤에 오는 말" }]
      },
      {
        "text": "의문문은 be동사를 앞으로! {0} there a hospital here?에는 Yes, there is. / No, there isn't. 복수면 {1} there any apples?에는 Yes, there are. / No, there aren't.",
        "blanks": [
          { "blank": "Is", "hint": "Iㅅ · be동사를 앞으로!" },
          { "blank": "Are", "hint": "Aㄹ · 복수 의문문" }
        ]
      },
      {
        "text": "함정! There are some water.는 틀려요. water가 셀 수 없으니 There {0}가 맞아요.",
        "blanks": [{ "blank": "is", "hint": "ㅇㅅ · 셀 수 없는 water 뒤" }]
      }
    ],
    "order": [
      { "ko": "책상 위에 책이 많이 있어.", "words": ["There", "are", "many", "books", "on", "the", "desk."], "hint": "books에 s, 복수니까 There are!" },
      { "ko": "병에 물이 좀 있어.", "words": ["There", "is", "some", "water", "in", "the", "bottle."], "hint": "water는 셀 수 없어서 There is!" },
      { "ko": "우리 집 근처에 공원이 있어.", "words": ["There", "is", "a", "park", "near", "my", "house."], "hint": "공원 하나라서 There is!" },
      { "ko": "책상 아래에 고양이가 있어.", "words": ["There", "is", "a", "cat", "under", "the", "desk."], "hint": "고양이 한 마리라서 There is!" },
      { "ko": "벽에 시계 하나가 있어.", "words": ["There", "is", "a", "clock", "on", "the", "wall."], "hint": "시계 하나라서 There is!" },
      { "ko": "바구니에 사과 세 개가 있어.", "words": ["There", "are", "three", "apples", "in", "the", "basket."], "hint": "사과 세 개, 복수라서 There are!" },
      { "ko": "탁자 아래에 고양이 두 마리가 있어.", "words": ["There", "are", "two", "cats", "under", "the", "table."], "hint": "고양이 두 마리라서 There are!" },
      { "ko": "공원에 사람이 많이 있어.", "words": ["There", "are", "many", "people", "in", "the", "park."], "hint": "people은 복수라서 There are!" },
      { "ko": "교실에 학생들이 좀 있어.", "words": ["There", "are", "some", "students", "in", "the", "classroom."], "hint": "students가 복수라서 There are!" },
      { "ko": "여기 병원 있어?", "words": ["Is", "there", "a", "hospital", "here?"], "hint": "의문문은 be동사 Is를 앞으로!" }
    ],
    "quiz": [
      {
        "q": "______ two cats under the table. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["There is", "There are", "Is there", "Are there"],
        "answer": 1,
        "explain": "cats가 복수라서 There are를 써요. 탁자 아래 고양이 두 마리!"
      },
      {
        "q": "______ some water in the bottle. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["There are", "Are there", "Is there", "There is"],
        "answer": 3,
        "explain": "water는 셀 수 없어서 There is를 써요. 병에 물이 좀 있어!"
      },
      {
        "q": "다음 중 there is / there are를 바르게 쓴 문장은 무엇일까요?",
        "options": ["There is a cat under the desk.", "There are a cat under the desk.", "There is two cats under the desk.", "There are some water in the glass."],
        "answer": 0,
        "explain": "a cat은 단수라서 There is가 맞아요. two cats는 There are, water는 There is예요."
      },
      {
        "q": "There ______ many people in the park. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["is", "am", "are", "be"],
        "answer": 2,
        "explain": "people은 복수라서 are를 써요."
      },
      {
        "q": "there is / there are와 바로 뒤 명사의 짝이 바른 것은 무엇일까요?",
        "options": ["There is - many books", "There is - some water", "There are - a cat", "There are - milk"],
        "answer": 1,
        "explain": "water는 셀 수 없어서 There is예요. books는 There are, a cat은 There is, milk는 There is예요."
      },
      {
        "q": "There ______ a pen and two books on the desk. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["is", "are", "am", "be"],
        "answer": 0,
        "explain": "A and B는 앞 명사 기준! 앞에 오는 a pen이 단수라서 is예요."
      },
      {
        "q": "Are there any apples?에 알맞은 대답은 무엇일까요?",
        "options": ["Yes, there is.", "No, there isn't.", "Yes, it is.", "Yes, there are."],
        "answer": 3,
        "explain": "Are there 질문에는 Yes, there are. / No, there aren't.로 대답해요."
      },
      {
        "q": "Is there any milk in the fridge?에 알맞은 대답은 무엇일까요?",
        "options": ["Yes, there are.", "No, there aren't.", "Yes, there is.", "Yes, it does."],
        "answer": 2,
        "explain": "milk는 셀 수 없어서 Is there 질문이고, 대답은 Yes, there is.예요."
      },
      {
        "q": "다음 중 단수·셀 수 없는 명사 뒤에 알맞은 표현은 무엇일까요?",
        "options": ["There is", "There are", "Are there", "There am"],
        "answer": 0,
        "explain": "단수나 셀 수 없는 명사 뒤에는 There is를 써요."
      },
      {
        "q": "다음 중 '여기 병원이 있어?'를 바르게 쓴 것은 무엇일까요?",
        "options": ["Are there a hospital here?", "Is there a hospital here?", "Is there a hospital here.", "There is a hospital here?"],
        "answer": 1,
        "explain": "be동사 Is를 there 앞으로 보내고 끝은 물음표예요."
      }
    ]
  },
  "009": {
    "notes": [
      {
        "text": "현재: I는 am, he·she·it은 {0}, you·we·they는 are예요.",
        "blanks": [{ "blank": "is", "hint": "ㅇㅅ · 하나(3인칭 단수) 뒤" }]
      },
      {
        "text": "과거: I·he·she·it은 {0}, you·we·they는 {1}이에요.",
        "blanks": [
          { "blank": "was", "hint": "ㅇㅅ · I·he·she·it의 과거형" },
          { "blank": "were", "hint": "ㅇㅇ · you·we·they의 과거형" }
        ]
      },
      {
        "text": "시간 단서! now·today는 {0}, yesterday·last night·ago는 과거예요.",
        "blanks": [{ "blank": "현재", "hint": "ㅎㅈ · 지금 일어나는 일" }]
      },
      {
        "text": "현재 예문: I am at school now.는 '나는 지금 학교에 있어', She is happy today.는 '그녀는 오늘 {0}'예요.",
        "blanks": [{ "blank": "행복해", "hint": "ㅎㅂ · happy" }]
      },
      {
        "text": "과거 예문: I was at school yesterday.는 '나는 어제 학교에 있었어', We were at the library an hour ago.는 '우리는 한 시간 전에 {0}에 있었어'예요.",
        "blanks": [{ "blank": "도서관", "hint": "ㄷㅅㄱ · library" }]
      },
      {
        "text": "부정문: be동사 뒤에 not! was not은 {0}, were not은 {1}, I am not은 I'm not이에요.",
        "blanks": [
          { "blank": "wasn't", "hint": "ㅇㅅㄴ · was not의 축약", "accept": ["wasnt"] },
          { "blank": "weren't", "hint": "ㅇㄹㄴ · were not의 축약", "accept": ["werent"] }
        ]
      },
      {
        "text": "의문문: be동사를 주어 앞으로! {0} he busy last night?에는 Yes, he was. Were they in the classroom yesterday?에는 Yes, they were.",
        "blanks": [{ "blank": "Was", "hint": "Wㅅ · 과거 he 의문문" }]
      },
      {
        "text": "함정! yesterday가 있으면 I도 과거 {0}를 써요. now가 있으면 she도 현재 is를 써요. they 뒤엔 과거에 were를 써요.",
        "blanks": [{ "blank": "was", "hint": "ㅇㅅ · I의 과거형" }]
      }
    ],
    "order": [
      { "ko": "나는 지금 학교에 있어.", "words": ["I", "am", "at", "school", "now."], "hint": "now는 현재, I는 am!" },
      { "ko": "그녀는 오늘 행복해.", "words": ["She", "is", "happy", "today."], "hint": "today는 현재, she는 is!" },
      { "ko": "그들은 지금 공원에 있어.", "words": ["They", "are", "in", "the", "park", "now."], "hint": "now는 현재, they는 are!" },
      { "ko": "나는 어제 학교에 있었어.", "words": ["I", "was", "at", "school", "yesterday."], "hint": "yesterday는 과거, I의 과거는 was!" },
      { "ko": "그는 어젯밤 아주 바빴어.", "words": ["He", "was", "very", "busy", "last", "night."], "hint": "last night은 과거, he는 was!" },
      { "ko": "우리는 한 시간 전에 도서관에 있었어.", "words": ["We", "were", "at", "the", "library", "an", "hour", "ago."], "hint": "ago는 과거, we는 were!" },
      { "ko": "그녀는 어젯밤 집에 있었어.", "words": ["She", "was", "at", "home", "last", "night."], "hint": "주어는 그대로, 시제만 과거!" },
      { "ko": "그녀는 오늘 집에 없어.", "words": ["She", "isn't", "at", "home", "today."], "hint": "is 뒤에 not을 붙여 isn't!" },
      { "ko": "너는 지금 배고파?", "words": ["Are", "you", "hungry", "now?"], "hint": "be동사 Are를 주어 앞으로!" },
      { "ko": "그들은 어제 교실에 있었어?", "words": ["Were", "they", "in", "the", "classroom", "yesterday?"], "hint": "과거 의문문은 Were를 앞으로!" }
    ],
    "quiz": [
      {
        "q": "I ______ at school yesterday. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["am", "were", "was", "is"],
        "answer": 2,
        "explain": "yesterday는 과거! I의 과거는 was예요."
      },
      {
        "q": "______ she at home today? 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["Is", "Was", "Are", "Were"],
        "answer": 0,
        "explain": "today는 현재, she는 하나라서 Is가 맨 앞에 와요."
      },
      {
        "q": "They ______ in the classroom yesterday. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["was", "is", "am", "were"],
        "answer": 3,
        "explain": "they는 복수이고 yesterday는 과거라서 were를 써요."
      },
      {
        "q": "다음 중 시간 단서와 시제의 짝이 바르게 연결된 것은 무엇일까요?",
        "options": ["yesterday - 현재", "now - 현재", "last night - 현재", "ago - 미래"],
        "answer": 1,
        "explain": "now는 현재, yesterday·last night·ago는 과거예요."
      },
      {
        "q": "She is at home today.를 부정문으로 바르게 바꾼 것은 무엇일까요?",
        "options": ["She wasn't at home today.", "She not at home today.", "She isn't at home today.", "She isn't at home yesterday."],
        "answer": 2,
        "explain": "be동사 is 뒤에 not을 붙이면 isn't가 돼요."
      },
      {
        "q": "Was he busy last night?에 알맞은 대답은 무엇일까요?",
        "options": ["Yes, he was.", "Yes, he is.", "Yes, he were.", "Yes, he did."],
        "answer": 0,
        "explain": "과거 질문에는 과거로 대답해요. Yes, he was."
      },
      {
        "q": "Were they in the classroom yesterday?에 알맞은 대답은 무엇일까요?",
        "options": ["Yes, they was.", "Yes, they were.", "Yes, they are.", "Yes, they is."],
        "answer": 1,
        "explain": "they는 복수 과거라서 were로 대답해요."
      },
      {
        "q": "다음 중 be동사를 바르게 쓴 문장은 무엇일까요?",
        "options": ["I am at home yesterday.", "She was at home now.", "They was at home yesterday.", "She was at home last night."],
        "answer": 3,
        "explain": "yesterday엔 I was, now엔 She is, they엔 were를 써요."
      },
      {
        "q": "He was busy last night.의 의문문으로 알맞은 것은 무엇일까요?",
        "options": ["Was he busy last night?", "Were he busy last night?", "Is he busy last night?", "Did he busy last night?"],
        "answer": 0,
        "explain": "be동사 Was를 주어 he 앞으로 보내고 끝에 물음표를 찍어요."
      },
      {
        "q": "다음 중 be동사 과거형의 짝이 바르게 연결된 것은 무엇일까요?",
        "options": ["I - were", "he - were", "I - was", "we - was"],
        "answer": 2,
        "explain": "I는 was, we는 were가 맞아요. he도 was예요."
      }
    ]
  },
  "010": {
    "notes": [
      {
        "text": "be동사는 '이다, 있다', 일반동사는 '{0}'라는 뜻이에요. 한 문장에 동사는 하나예요.",
        "blanks": [{ "blank": "~하다", "hint": "~ㅎㄷ · play, like처럼 동작" }]
      },
      {
        "text": "He is a cook.은 be동사, I like pizza.의 like는 {0}예요.",
        "blanks": [{ "blank": "일반동사", "hint": "ㅇㅂㄷㅅ · '~하다' 뜻" }]
      },
      {
        "text": "부정문: be동사는 뒤에 {0}! 일반동사는 동사 앞에 don't를 붙여요. 3인칭 단수에는 doesn't를 써요.",
        "blanks": [{ "blank": "not", "hint": "ㄴㅌ · be동사 뒤에 붙여요" }]
      },
      {
        "text": "3인칭 단수 부정문: He {0} cook.은 '그는 요리하지 않아'예요.",
        "blanks": [{ "blank": "doesn't", "hint": "dㅅㄴ · 3인칭 단수 부정", "accept": ["doesnt"] }]
      },
      {
        "text": "의문문: be동사는 be를 주어 앞으로! 일반동사는 {0}를 주어 앞에 쓰고, 3인칭 단수는 {1}를 앞에 써요.",
        "blanks": [
          { "blank": "Do", "hint": "Dㅇ · 일반동사 의문문" },
          { "blank": "Does", "hint": "Dㅅ · 3인칭 단수 의문문" }
        ]
      },
      {
        "text": "Does 뒤엔 동사{0}! Does she {1} pizza?는 '그녀는 피자를 좋아해?'예요.",
        "blanks": [
          { "blank": "원형", "hint": "ㅇㅎ · -s 없는 기본 모양" },
          { "blank": "like", "hint": "lㅋ · 좋아하다" }
        ]
      },
      {
        "text": "함정! '나는 학교에 간다'에 am을 넣으면 동사가 두 개가 돼요. am은 '이다·있다'만 써요. '나는 학교에 가'는 I {0} to school.이에요.",
        "blanks": [{ "blank": "go", "hint": "gㅇ · 가다" }]
      },
      {
        "text": "함정! Are you go to school?은 틀려요. 일반동사 의문문은 {0} you go to school?이고, '준비됐어?'는 Are you ready?예요.",
        "blanks": [{ "blank": "Do", "hint": "Dㅇ · 일반동사 의문문" }]
      }
    ],
    "order": [
      { "ko": "그는 요리사야.", "words": ["He", "is", "a", "cook."], "hint": "'이다'라서 be동사 is!" },
      { "ko": "나는 집에 있어.", "words": ["I", "am", "at", "home."], "hint": "'있다'라서 be동사 am!" },
      { "ko": "나는 피자를 좋아해.", "words": ["I", "like", "pizza."], "hint": "'~하다'라서 일반동사 like!" },
      { "ko": "나는 축구를 해.", "words": ["I", "play", "soccer."], "hint": "play는 일반동사!" },
      { "ko": "나는 행복하지 않아.", "words": ["I", "am", "not", "happy."], "hint": "be동사는 not을 뒤에!" },
      { "ko": "나는 우유를 좋아하지 않아.", "words": ["I", "don't", "like", "milk."], "hint": "일반동사는 don't를 동사 앞에!" },
      { "ko": "그녀는 피곤하지 않아.", "words": ["She", "is", "not", "tired."], "hint": "is 뒤에 not!" },
      { "ko": "그는 요리하지 않아.", "words": ["He", "doesn't", "cook."], "hint": "3인칭 단수 부정은 doesn't!" },
      { "ko": "너는 축구해?", "words": ["Do", "you", "play", "soccer?"], "hint": "일반동사 의문문은 Do가 맨 앞!" },
      { "ko": "그녀는 피자를 좋아해?", "words": ["Does", "she", "like", "pizza?"], "hint": "Does 뒤엔 동사원형 like!" }
    ],
    "quiz": [
      {
        "q": "I ______ not hungry. 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["am", "do", "are", "does"],
        "answer": 0,
        "explain": "'배고프지 않아'는 be동사 문장이라 am 뒤에 not을 붙여요."
      },
      {
        "q": "______ you play soccer? 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["Are", "Do", "Does", "Is"],
        "answer": 1,
        "explain": "play가 일반동사라서 Do를 맨 앞에 써요."
      },
      {
        "q": "다음 중 be동사가 들어간 문장은 무엇일까요?",
        "options": ["I like pizza.", "I play soccer.", "He is a cook.", "They love music."],
        "answer": 2,
        "explain": "is가 '이다'를 뜻하는 be동사예요. 나머지는 일반동사 문장이에요."
      },
      {
        "q": "다음 중 일반동사 문장의 부정문으로 알맞은 것은 무엇일까요?",
        "options": ["I am not like milk.", "I don't am happy.", "I am don't happy.", "I don't like milk."],
        "answer": 3,
        "explain": "일반동사는 동사 앞에 don't를 써서 I don't like milk.가 돼요."
      },
      {
        "q": "He ______ cook. (그는 요리하지 않아) 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["don't", "doesn't", "isn't", "aren't"],
        "answer": 1,
        "explain": "He는 3인칭 단수라서 doesn't를 써요."
      },
      {
        "q": "______ you ready? 빈칸에 알맞은 것은 무엇일까요?",
        "options": ["Are", "Do", "Does", "Is"],
        "answer": 0,
        "explain": "ready 앞에는 be동사 Are가 와요. 일반동사가 없으니 Do를 쓰지 않아요."
      },
      {
        "q": "Does she like pizza?의 뜻으로 알맞은 것은 무엇일까요?",
        "options": ["그녀는 피자를 좋아하지 않아.", "그녀는 피자를 먹었어?", "그녀는 피자를 좋아했어.", "그녀는 피자를 좋아해?"],
        "answer": 3,
        "explain": "일반동사 의문문은 Does + 주어 + 동사원형. '그녀는 피자를 좋아해?'예요."
      },
      {
        "q": "다음 중 동사가 두 개라서 틀린 문장은 무엇일까요?",
        "options": ["I play soccer.", "I am happy.", "I am go to school.", "He is a cook."],
        "answer": 2,
        "explain": "am과 go 두 동사가 함께 쓰였어요. I go to school.이 맞아요."
      },
      {
        "q": "다음 중 의문문이 바르게 된 것은 무엇일까요?",
        "options": ["Are you go to school?", "Do you go to school?", "Do you are ready?", "Does you go to school?"],
        "answer": 1,
        "explain": "일반동사 go는 Do를 맨 앞에 두고 Do you go to school?이 돼요."
      },
      {
        "q": "be동사와 일반동사의 부정문이 바르게 짝지어진 것은 무엇일까요?",
        "options": ["be동사 - not을 뒤에", "일반동사 - not을 뒤에", "be동사 - don't를 앞에", "일반동사 - be를 앞에"],
        "answer": 0,
        "explain": "be동사는 뒤에 not, 일반동사는 앞에 don't나 doesn't를 써요."
      }
    ]
  },
  "011": {
    "notes": [
      {
        "text": "일반동사 현재형은 반복되는 일이나 사실을 나타내요. I play soccer.는 '나는 축구를 해'라는 {0}이에요.",
        "blanks": [{ "blank": "습관", "hint": "ㅅㄱ · 매일 반복하는 일" }]
      },
      {
        "text": "주어가 I, you, we, they이거나 {0}이면 동사는 원형 그대로예요.",
        "blanks": [{ "blank": "복수", "hint": "ㅂㅅ · 여럿" }]
      },
      {
        "text": "he, she, it처럼 나와 너를 뺀 하나, 즉 {0} 단수 주어에는 동사 뒤에 s를 붙여요.",
        "blanks": [{ "blank": "3인칭", "hint": "3ㅇㅊ · 나와 너를 뺀 사람" }]
      },
      {
        "text": "She {0} the piano well. He {1} books every night.처럼 3인칭 단수 주어에는 동사에 s가 붙어요.",
        "blanks": [
          { "blank": "plays", "hint": "pㅇㅅ · play + s" },
          { "blank": "reads", "hint": "rㅇㄷㅅ · read + s" }
        ]
      },
      {
        "text": "하나인 주어에는 s 배지를 붙인다고 생각해요. The dog {0} water.처럼 주어가 하나면 동사에 s!",
        "blanks": [{ "blank": "likes", "hint": "lㅇㅋㅅ · like + s" }]
      },
      {
        "text": "명사에 s가 붙으면 복수예요. My brothers {0} soccer.에서 brothers는 여럿이라 동사는 원형이에요.",
        "blanks": [{ "blank": "play", "hint": "pㅇ · 여럿이면 동사원형" }]
      },
      {
        "text": "모두라는 뜻의 Everyone은 하나로 보는 {0} 주어라서 동사에 s를 붙여요.",
        "blanks": [{ "blank": "단수", "hint": "ㄷㅅ · 하나로 봄" }]
      },
      {
        "text": "And로 주어가 둘이 되면 원형이에요. You and I {0} music.에서 주어가 둘이니까 동사원형을 써요.",
        "blanks": [{ "blank": "like", "hint": "lㅇㅋ · 좋아하다" }]
      }
    ],
    "order": [
      { "ko": "나는 방과 후에 축구를 해.", "words": ["I", "play", "soccer", "after", "school."], "hint": "주어 I 뒤에는 동사원형 play!" },
      { "ko": "너는 피자를 좋아해.", "words": ["You", "like", "pizza."], "hint": "you는 원형, like!" },
      { "ko": "우리는 함께 영어를 공부해.", "words": ["We", "study", "English", "together."], "hint": "We도 원형 study!" },
      { "ko": "그들은 서울에 살아.", "words": ["They", "live", "in", "Seoul."], "hint": "they는 원형 live! 장소는 맨 뒤에." },
      { "ko": "그녀는 피아노를 잘 쳐.", "words": ["She", "plays", "the", "piano", "well."], "hint": "She는 한 명이라 play에 s!" },
      { "ko": "그는 밤마다 책을 읽어.", "words": ["He", "reads", "books", "every", "night."], "hint": "He는 3인칭 단수라 read에 s!" },
      { "ko": "그 개는 물을 좋아해.", "words": ["The", "dog", "likes", "water."], "hint": "The dog은 하나라 like에 s!" },
      { "ko": "우리 형은 축구를 해.", "words": ["My", "brother", "plays", "soccer."], "hint": "형이 한 명이라 play에 s!" },
      { "ko": "형들은 축구를 해.", "words": ["My", "brothers", "play", "soccer."], "hint": "brothers는 여럿이라 동사원형 play!" },
      { "ko": "내 여동생과 나는 음악을 좋아해.", "words": ["My", "sister", "and", "I", "like", "music."], "hint": "and로 둘이 되면 동사원형 like!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? She ______ the piano well.",
        "options": ["play", "plays", "playing", "to play"],
        "answer": 1,
        "explain": "She는 3인칭 단수라서 동사 play에 -s를 붙여 plays를 써요."
      },
      {
        "q": "다음 중 문장이 바르게 된 것은 무엇일까요?",
        "options": ["She play soccer.", "She playing soccer.", "She plays soccer.", "She to play soccer."],
        "answer": 2,
        "explain": "3인칭 단수 She 뒤에는 동사에 -s를 붙인 plays가 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? My brothers ______ soccer.",
        "options": ["play", "plays", "playing", "is play"],
        "answer": 0,
        "explain": "brothers는 여럿이라 복수 주어예요. 복수 주어에는 동사원형 play를 써요."
      },
      {
        "q": "3인칭 단수 주어가 아닌 것은 무엇일까요?",
        "options": ["He", "She", "My dog", "They"],
        "answer": 3,
        "explain": "They는 여럿을 가리키는 복수 주어라서 3인칭 단수가 아니에요."
      },
      {
        "q": "빈칸에 알맞은 것은? He ______ books every night.",
        "options": ["read", "reading", "reads", "to read"],
        "answer": 2,
        "explain": "He는 3인칭 단수 주어라서 read에 -s를 붙여 reads를 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["Everyone likes pizza.", "Everyone like pizza.", "Everyone is like pizza.", "Everyone liking pizza."],
        "answer": 0,
        "explain": "Everyone은 '모두'지만 하나로 보는 단수 주어라서 동사에 -s를 붙인 likes를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? You and I ______ music.",
        "options": ["likes", "like", "liking", "is like"],
        "answer": 1,
        "explain": "and로 주어가 둘이 되면 복수 주어라서 동사원형 like를 써요."
      },
      {
        "q": "'My cat sleeps on my bed.'에서 동사에 -s가 붙은 까닭은 무엇일까요?",
        "options": ["주어가 하나라서", "주어가 여럿이라서", "과거 일이라서", "명령문이라서"],
        "answer": 0,
        "explain": "My cat은 하나인 3인칭 단수 주어라서 sleep에 -s를 붙여요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ soccer after school.",
        "options": ["plays", "playes", "playing", "play"],
        "answer": 3,
        "explain": "I는 3인칭 단수가 아니라서 동사원형 play를 그대로 써요."
      },
      {
        "q": "다음 중 동사에 -s를 붙여야 하는 주어는 무엇일까요?",
        "options": ["I", "We", "My sister", "They"],
        "answer": 2,
        "explain": "My sister는 한 명인 3인칭 단수 주어라서 동사에 -s를 붙여요."
      }
    ]
  },
  "012": {
    "notes": [
      {
        "text": "3인칭 단수 주어일 때 동사에 s를 붙이는 방법은 세 가지예요. 대부분은 동사원형 뒤에 그냥 s만 붙여요. play는 {0}가 돼요.",
        "blanks": [{ "blank": "plays", "hint": "pㅇㅅ · play + s" }]
      },
      {
        "text": "동사가 s, x, ch, sh, o로 끝나면 {0}를 붙여요.",
        "blanks": [{ "blank": "es", "hint": "ㅇㅅ · e를 먼저 붙여요" }]
      },
      {
        "text": "watch는 {0}, go는 {1}처럼 변해요.",
        "blanks": [
          { "blank": "watches", "hint": "wㅇㅊㅅ · watch + es" },
          { "blank": "goes", "hint": "gㅇㅅ · go + es" }
        ]
      },
      {
        "text": "y로 끝날 때는 y 앞 글자를 봐요. y 앞이 {0}이면 y를 i로 바꾸고 es를 붙여요.",
        "blanks": [{ "blank": "자음", "hint": "ㅈㅇ · a, e, i, o, u가 아닌 글자" }]
      },
      {
        "text": "y 앞이 {0}이면 y를 그대로 두고 s만 붙여요. play → plays, buy → buys.",
        "blanks": [{ "blank": "모음", "hint": "ㅁㅇ · a, e, i, o, u" }]
      },
      {
        "text": "자음 + y: The baby {0} every night.처럼 cry를 바꿔요.",
        "blanks": [{ "blank": "cries", "hint": "cㅇㅅ · cry의 3인칭 단수" }]
      },
      {
        "text": "have는 특별해요. She {0} a cute cat.처럼 have가 변신해요.",
        "blanks": [{ "blank": "has", "hint": "hㅇㅅ · have의 3인칭 단수" }]
      },
      {
        "text": "She {0} the piano well.은 y 앞이 모음이라 그냥 s만 붙여요.",
        "blanks": [{ "blank": "plays", "hint": "pㅇㅅ · play + s" }]
      }
    ],
    "order": [
      { "ko": "그녀는 피자를 좋아해.", "words": ["She", "likes", "pizza."], "hint": "like + s = likes!" },
      { "ko": "그는 최선을 다해.", "words": ["He", "tries", "his", "best."], "hint": "try는 자음 + y라서 tries!" },
      { "ko": "그녀는 버스로 학교에 가.", "words": ["She", "goes", "to", "school", "by", "bus."], "hint": "go는 o로 끝나서 goes!" },
      { "ko": "그는 매일 저녁 TV를 봐.", "words": ["He", "watches", "TV", "every", "evening."], "hint": "watch는 ch로 끝나서 watches!" },
      { "ko": "그녀는 공을 패스해.", "words": ["She", "passes", "the", "ball."], "hint": "pass는 s로 끝나서 passes!" },
      { "ko": "그는 자전거를 고쳐.", "words": ["He", "fixes", "his", "bike."], "hint": "fix는 x로 끝나서 fixes!" },
      { "ko": "내 엄마는 설거지를 해.", "words": ["My", "mom", "washes", "the", "dishes."], "hint": "wash는 sh로 끝나서 washes!" },
      { "ko": "그는 숙제를 해.", "words": ["He", "does", "his", "homework."], "hint": "do는 o로 끝나서 does!" },
      { "ko": "내 여동생은 자기 방에서 공부해.", "words": ["My", "sister", "studies", "in", "her", "room."], "hint": "study는 자음 + y라서 studies!" },
      { "ko": "그 아기는 매일 밤 울어.", "words": ["The", "baby", "cries", "every", "night."], "hint": "cry는 자음 + y라서 cries!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? He ______ TV every evening.",
        "options": ["watch", "watchs", "watches", "watchies"],
        "answer": 2,
        "explain": "watch는 ch로 끝나서 -es를 붙여 watches가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? The baby ______ every night.",
        "options": ["cries", "crys", "cryes", "cry"],
        "answer": 0,
        "explain": "cry는 자음 r + y라서 y를 i로 바꾸고 -es를 붙여 cries가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ to school by bus.",
        "options": ["go", "gos", "goies", "goes"],
        "answer": 3,
        "explain": "go는 o로 끝나서 -es를 붙여 goes가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ the piano well.",
        "options": ["plaies", "plays", "playes", "play"],
        "answer": 1,
        "explain": "play는 모음 a + y라서 y를 그대로 두고 -s만 붙여 plays가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? My mom ______ the dishes.",
        "options": ["washes", "washs", "washies", "wash"],
        "answer": 0,
        "explain": "wash는 sh로 끝나서 -es를 붙여 washes가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ a cute cat.",
        "options": ["have", "haves", "has", "having"],
        "answer": 2,
        "explain": "have는 3인칭 단수에서 has로 통째로 변해요. haves라고 쓰지 않아요."
      },
      {
        "q": "빈칸에 알맞은 것은? My sister ______ in her room.",
        "options": ["study", "studies", "studys", "studyies"],
        "answer": 1,
        "explain": "study는 자음 d + y라서 y를 i로 바꾸고 -es를 붙여 studies가 돼요."
      },
      {
        "q": "다음 중 -es가 아니라 -s만 붙이는 동사는 무엇일까요?",
        "options": ["watch", "wash", "fix", "buy"],
        "answer": 3,
        "explain": "buy는 모음 u + y라서 y를 그대로 두고 -s만 붙여 buys가 돼요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["He fixs his bike.", "He fixies his bike.", "He fixes his bike.", "He fix his bike."],
        "answer": 2,
        "explain": "fix는 x로 끝나서 -es를 붙여 fixes가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? He ______ his homework.",
        "options": ["does", "dos", "doies", "do"],
        "answer": 0,
        "explain": "do는 o로 끝나서 -es를 붙여 does가 돼요."
      }
    ]
  },
  "013": {
    "notes": [
      {
        "text": "과거에 끝난 일은 동사 뒤에 -ed를 붙여요. 과거형은 주어가 누구든 {0} 모양이에요.",
        "blanks": [{ "blank": "똑같은", "hint": "ㄸㄱㅇ · I, he, she 다 같아요" }]
      },
      {
        "text": "그는 어제 축구를 했어. He {0} soccer yesterday.에서 he여도 s는 없어요.",
        "blanks": [{ "blank": "played", "hint": "pㅇㅇ · play의 과거형" }]
      },
      {
        "text": "규칙 하나! 대부분의 동사는 동사원형 뒤에 {0}만 붙이면 끝이에요.",
        "blanks": [{ "blank": "ed", "hint": "ㅇㄷ · 과거형 꼬리" }]
      },
      {
        "text": "예: walk는 {0}, watch는 {1}이 돼요.",
        "blanks": [
          { "blank": "walked", "hint": "wㅇㅋㄷ · walk + ed" },
          { "blank": "watched", "hint": "wㅇㅊㄷ · watch + ed" }
        ]
      },
      {
        "text": "규칙 둘! e로 끝나는 동사에는 d만 붙여요. like는 {0}가 돼요.",
        "blanks": [{ "blank": "liked", "hint": "lㅇㅋㄷ · like + d" }]
      },
      {
        "text": "규칙 셋! 자음 + y로 끝나면 y를 i로 바꾸고 ed를 붙여요. study는 {0}, cry는 {1}가 돼요.",
        "blanks": [
          { "blank": "studied", "hint": "sㅌㄷㄷ · study의 과거형" },
          { "blank": "cried", "hint": "cㄹㄷ · cry의 과거형" }
        ]
      },
      {
        "text": "규칙 넷! 단모음 + 단자음으로 끝나면 자음을 하나 더 쓰고 ed를 붙여요. stop은 {0}, plan은 {1}이 돼요.",
        "blanks": [
          { "blank": "stopped", "hint": "sㅌㅍㄷ · p를 하나 더!" },
          { "blank": "planned", "hint": "pㄹㄴㄷ · n을 하나 더!" }
        ]
      },
      {
        "text": "함정! y 앞이 모음이면 y를 그대로 두고 ed만 붙여요. enjoy는 {0}, play는 {1}이에요.",
        "blanks": [
          { "blank": "enjoyed", "hint": "eㅈㅇㄷ · enjoy + ed" },
          { "blank": "played", "hint": "pㅇㅇ · play + ed" }
        ]
      }
    ],
    "order": [
      { "ko": "나는 어제 야구를 했어.", "words": ["I", "played", "baseball", "yesterday."], "hint": "play + ed!" },
      { "ko": "우리는 학교까지 걸어갔어.", "words": ["We", "walked", "to", "school."], "hint": "walk + ed!" },
      { "ko": "그녀는 TV를 봤어.", "words": ["She", "watched", "TV."], "hint": "watch + ed!" },
      { "ko": "나는 그 피자를 좋아했어.", "words": ["I", "liked", "the", "pizza."], "hint": "like는 e로 끝나니 d만!" },
      { "ko": "우리는 그 영화를 사랑했어.", "words": ["We", "loved", "the", "movie."], "hint": "love도 e로 끝나니 d만!" },
      { "ko": "그들은 파티에서 춤을 췄어.", "words": ["They", "danced", "at", "the", "party."], "hint": "dance는 e로 끝나니 d만!" },
      { "ko": "그녀는 열심히 영어를 공부했어.", "words": ["She", "studied", "English", "hard."], "hint": "자음 + y라서 y를 i로!" },
      { "ko": "그 아기는 밤새 울었어.", "words": ["The", "baby", "cried", "all", "night."], "hint": "cry는 자음 + y!" },
      { "ko": "버스는 여기서 멈췄어.", "words": ["The", "bus", "stopped", "here."], "hint": "단모음 + 단자음이라 p를 하나 더!" },
      { "ko": "그녀는 그녀의 휴대폰을 떨어뜨렸어.", "words": ["She", "dropped", "her", "phone."], "hint": "drop은 단모음 + 단자음!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? We ______ the movie yesterday.",
        "options": ["loved", "loveed", "lovd", "loving"],
        "answer": 0,
        "explain": "love는 e로 끝나서 d만 붙여 loved가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? My brother ______ soccer yesterday.",
        "options": ["plaied", "play", "played", "playd"],
        "answer": 2,
        "explain": "play는 모음 a + y라서 그냥 -ed를 붙여 played가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ English hard.",
        "options": ["studyed", "studied", "studed", "study"],
        "answer": 1,
        "explain": "study는 자음 d + y라서 y를 i로 바꾸고 -ed를 붙여 studied가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? The bus ______ here.",
        "options": ["stoped", "stopping", "stops", "stopped"],
        "answer": 3,
        "explain": "stop은 단모음 + 단자음이라 p를 하나 더 쓰고 -ed를 붙여 stopped가 돼요."
      },
      {
        "q": "다음 중 과거형이 바르게 바뀐 것은 무엇일까요?",
        "options": ["love - loveed", "study - studyed", "cry - cried", "plan - planed"],
        "answer": 2,
        "explain": "cry는 자음 + y라서 y를 i로 바꾸고 -ed를 붙여 cried가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? He ______ TV yesterday.",
        "options": ["watched", "watch", "watchd", "watching"],
        "answer": 0,
        "explain": "watch는 일반 동사라 -ed를 붙여 watched가 돼요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["He playeds soccer.", "He was played soccer.", "He play soccer.", "He played soccer."],
        "answer": 3,
        "explain": "과거형은 he여도 s를 붙이지 않고 played 하나만 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? We ______ a picnic.",
        "options": ["planed", "planned", "planet", "plan"],
        "answer": 1,
        "explain": "plan은 단모음 + 단자음이라 n을 하나 더 쓰고 -ed를 붙여 planned가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? They ______ at the party.",
        "options": ["danced", "danceed", "dancd", "dancing"],
        "answer": 0,
        "explain": "dance는 e로 끝나서 d만 붙여 danced가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ the soup.",
        "options": ["tryed", "tryd", "tried", "trying"],
        "answer": 2,
        "explain": "try는 자음 r + y라서 y를 i로 바꾸고 -ed를 붙여 tried가 돼요."
      }
    ]
  },
  "014": {
    "notes": [
      {
        "text": "불규칙 동사는 -ed를 붙이지 않고 형태가 {0} 바뀌어요. go → went, eat → ate.",
        "blanks": [{ "blank": "통째로", "hint": "ㅌㅉㄹ · 완전히 다른 모양" }]
      },
      {
        "text": "과거형은 주어의 인칭과 수에 관계없이 {0} 형태예요. I went, she went, they went.",
        "blanks": [{ "blank": "한 가지", "hint": "ㅎㄱㅈ · 다 똑같아요" }]
      },
      {
        "text": "I {0} to the park yesterday. He {1} two apples. They {2} a big whale.",
        "blanks": [
          { "blank": "went", "hint": "wㅇㅌ · go의 과거형" },
          { "blank": "ate", "hint": "aㅌ · eat의 과거형" },
          { "blank": "saw", "hint": "sㅇ · see의 과거형" }
        ]
      },
      {
        "text": "have → {0}, make → {1}, take → took, get → got처럼 매일 쓰는 동사도 변해요.",
        "blanks": [
          { "blank": "had", "hint": "hㅇㄷ · have의 과거형" },
          { "blank": "made", "hint": "mㅇㄷ · make의 과거형" }
        ]
      },
      {
        "text": "buy는 {0}, think는 {1}, teach는 {2}로, 셋 다 ought로 끝나요.",
        "blanks": [
          { "blank": "bought", "hint": "bㅇㅌ · buy의 과거형" },
          { "blank": "thought", "hint": "tㅇㅌ · think의 과거형" },
          { "blank": "taught", "hint": "tㅇㅌ · teach의 과거형" }
        ]
      },
      {
        "text": "모양이 그대로인 동사도 있어요. put은 put, read는 철자가 같고 발음만 {0}예요.",
        "blanks": [{ "blank": "레드", "hint": "ㄹㄷ · read의 과거 발음" }]
      },
      {
        "text": "함정! She {0} a cake for me.처럼 he, she여도 과거형에는 s가 없어요.",
        "blanks": [{ "blank": "made", "hint": "mㅇㄷ · make의 과거형" }]
      }
    ],
    "order": [
      { "ko": "나는 어제 공원에 갔어.", "words": ["I", "went", "to", "the", "park", "yesterday."], "hint": "go의 과거형은 went!" },
      { "ko": "그는 사과 두 개를 먹었어.", "words": ["He", "ate", "two", "apples."], "hint": "eat의 과거형은 ate!" },
      { "ko": "그들은 큰 고래를 봤어.", "words": ["They", "saw", "a", "big", "whale."], "hint": "see의 과거형은 saw!" },
      { "ko": "나는 아침을 많이 먹었어.", "words": ["I", "had", "a", "big", "breakfast."], "hint": "have의 과거형은 had!" },
      { "ko": "그녀는 나를 위해 케이크를 만들었어.", "words": ["She", "made", "a", "cake", "for", "me."], "hint": "make의 과거형은 made!" },
      { "ko": "나는 버스를 탔어.", "words": ["I", "took", "the", "bus."], "hint": "take의 과거형은 took!" },
      { "ko": "그는 새 자전거를 얻었어.", "words": ["He", "got", "a", "new", "bike."], "hint": "get의 과거형은 got!" },
      { "ko": "그녀는 그 영화가 재미있다고 생각했어.", "words": ["She", "thought", "the", "movie", "was", "fun."], "hint": "think의 과거형은 thought!" },
      { "ko": "내 친구는 우리 집에 왔어.", "words": ["My", "friend", "came", "to", "my", "house."], "hint": "come의 과거형은 came!" },
      { "ko": "그녀는 나에게 선물을 줬어.", "words": ["She", "gave", "me", "a", "present."], "hint": "give의 과거형은 gave!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? She ______ a cake for me yesterday.",
        "options": ["maked", "maed", "make", "made"],
        "answer": 3,
        "explain": "make의 과거형은 made예요. maked나 maed라고 쓰지 않아요."
      },
      {
        "q": "빈칸에 알맞은 것은? He ______ two apples.",
        "options": ["eated", "ate", "eat", "eating"],
        "answer": 1,
        "explain": "eat의 과거형은 ate예요. 과거형에는 he여도 -s를 붙이지 않아요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ to the park yesterday.",
        "options": ["went", "goed", "go", "gone"],
        "answer": 0,
        "explain": "go의 과거형은 went예요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ a big breakfast.",
        "options": ["haved", "have", "had", "has"],
        "answer": 2,
        "explain": "have의 과거형은 had예요."
      },
      {
        "q": "빈칸에 알맞은 것은? They ______ a big whale.",
        "options": ["seed", "see", "looked", "saw"],
        "answer": 3,
        "explain": "see의 과거형은 saw예요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ the movie was fun.",
        "options": ["think", "thought", "thinked", "thoughed"],
        "answer": 1,
        "explain": "think의 과거형은 thought예요."
      },
      {
        "q": "빈칸에 알맞은 것은? My friend ______ to my house.",
        "options": ["come", "comed", "came", "coming"],
        "answer": 2,
        "explain": "come의 과거형은 came이에요."
      },
      {
        "q": "다음 중 과거형이 바르게 짝지어진 것은 무엇일까요?",
        "options": ["teach - taught", "teach - teached", "buy - buyed", "take - taked"],
        "answer": 0,
        "explain": "teach의 과거형은 taught예요. buy는 bought, take는 took이에요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ the bus.",
        "options": ["taked", "took", "take", "taking"],
        "answer": 1,
        "explain": "take의 과거형은 took이에요."
      },
      {
        "q": "다음 중 과거형이 현재형과 철자가 같은 동사는 무엇일까요?",
        "options": ["go", "eat", "see", "put"],
        "answer": 3,
        "explain": "put은 현재형과 과거형이 둘 다 put이에요. read도 철자는 같고 발음만 '레드'로 달라요."
      }
    ]
  },
  "015": {
    "notes": [
      {
        "text": "일반동사 부정문은 동사 {0}에 don't, doesn't, didn't를 세워요.",
        "blanks": [{ "blank": "앞", "hint": "ㅇㅍ · 동사보다 먼저 와요" }]
      },
      {
        "text": "현재 I, you, we, they 뒤에는 {0}를 쓰고, 3인칭 단수 현재에는 {1}를 써요.",
        "blanks": [
          { "blank": "don't", "hint": "dㅇㅌ · do not의 줄임말", "accept": ["dont"] },
          { "blank": "doesn't", "hint": "dㅅㄴ · 3인칭 단수 부정", "accept": ["doesnt"] }
        ]
      },
      {
        "text": "과거 부정문에는 주어가 누구든 {0}를 써요.",
        "blanks": [{ "blank": "didn't", "hint": "dㄷㄴ · did not의 줄임말", "accept": ["didnt"] }]
      },
      {
        "text": "도둑 규칙! doesn't는 동사의 s를 훔쳐 가고, didn't는 과거를 훔쳐 가요. 그래서 뒤에는 언제나 동사{0}이 와요.",
        "blanks": [{ "blank": "원형", "hint": "ㅇㅎ · -s 없는 기본 모양" }]
      },
      {
        "text": "확인! She doesn't {0} TV at night. He didn't {1} to school. 둘 다 동사원형이에요.",
        "blanks": [
          { "blank": "watch", "hint": "wㅇㅊ · 보다" },
          { "blank": "go", "hint": "gㅇ · 가다" }
        ]
      },
      {
        "text": "함정! doesn't 뒤에 s를 또 붙이면 안 돼요. He doesn't {0} soccer.가 맞아요.",
        "blanks": [{ "blank": "like", "hint": "lㅇㅋ · 좋아하다" }]
      },
      {
        "text": "함정! didn't 뒤에는 과거형을 쓰지 않아요. She didn't {0} breakfast.처럼 동사원형을 써요.",
        "blanks": [{ "blank": "eat", "hint": "eㅌ · 먹다" }]
      },
      {
        "text": "함정! He doesn't {0} a bike.처럼 부정문 뒤에서는 원래 모양으로 돌아가요.",
        "blanks": [{ "blank": "have", "hint": "hㅇㅂ · 가지고 있다" }]
      }
    ],
    "order": [
      { "ko": "나는 당근을 좋아하지 않아.", "words": ["I", "don't", "like", "carrots."], "hint": "I 뒤에는 don't!" },
      { "ko": "너는 도움이 필요 없어.", "words": ["You", "don't", "need", "help."], "hint": "You도 don't!" },
      { "ko": "우리는 평일에 TV를 안 봐.", "words": ["We", "don't", "watch", "TV", "on", "weekdays."], "hint": "We도 don't + 동사원형!" },
      { "ko": "그녀는 밤에 TV를 안 봐.", "words": ["She", "doesn't", "watch", "TV", "at", "night."], "hint": "3인칭 단수 부정은 doesn't!" },
      { "ko": "그는 고기를 안 먹어.", "words": ["He", "doesn't", "eat", "meat."], "hint": "doesn't 뒤에는 동사원형 eat!" },
      { "ko": "그는 어제 학교에 오지 않았어.", "words": ["He", "didn't", "come", "to", "school", "yesterday."], "hint": "과거 부정은 didn't + 동사원형!" },
      { "ko": "나는 어젯밤에 숙제를 안 했어.", "words": ["I", "didn't", "do", "my", "homework", "last", "night."], "hint": "didn't 뒤에도 동사원형 do!" },
      { "ko": "우리는 어제 축구를 안 했어.", "words": ["We", "didn't", "play", "soccer", "yesterday."], "hint": "과거 부정은 didn't!" },
      { "ko": "그녀는 아침을 안 먹었어.", "words": ["She", "didn't", "eat", "breakfast."], "hint": "didn't 뒤에는 동사원형 eat!" },
      { "ko": "내 개는 밤에 짖지 않아.", "words": ["My", "dog", "doesn't", "bark", "at", "night."], "hint": "My dog은 하나라 doesn't!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? He ______ like soccer.",
        "options": ["don't", "doesn't", "didn't", "isn't"],
        "answer": 1,
        "explain": "He는 3인칭 단수라서 doesn't를 쓰고, 뒤에는 동사원형 like가 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ go to the party yesterday.",
        "options": ["doesn't", "don't", "wasn't", "didn't"],
        "answer": 3,
        "explain": "yesterday가 있으니 과거 부정문이에요. 과거 부정은 누구든 didn't를 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["He doesn't likes soccer.", "He don't like soccer.", "He doesn't like soccer.", "He not like soccer."],
        "answer": 2,
        "explain": "doesn't 뒤에는 동사원형 like가 와요. doesn't likes처럼 s를 또 붙이면 틀려요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ like carrots.",
        "options": ["don't", "doesn't", "didn't", "isn't"],
        "answer": 0,
        "explain": "I 뒤에는 don't를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? She didn't ______ breakfast.",
        "options": ["ate", "eats", "eating", "eat"],
        "answer": 3,
        "explain": "didn't 뒤에는 동사원형 eat이 와요. 과거형 ate를 또 쓰지 않아요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["She didn't went home.", "She didn't go home.", "She doesn't went home.", "She not go home."],
        "answer": 1,
        "explain": "didn't가 이미 과거를 나타내니 뒤에는 동사원형 go를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? He doesn't ______ a bike.",
        "options": ["have", "has", "had", "having"],
        "answer": 0,
        "explain": "doesn't 뒤에는 have를 그대로 써요. has를 쓰지 않아요."
      },
      {
        "q": "빈칸에 알맞은 것은? We ______ watch TV on weekdays.",
        "options": ["doesn't", "isn't", "don't", "didn't"],
        "answer": 2,
        "explain": "We는 1인칭 복수라서 don't를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? My dog ______ bark at night.",
        "options": ["don't", "isn't", "aren't", "doesn't"],
        "answer": 3,
        "explain": "My dog은 한 마리, 즉 3인칭 단수라서 doesn't를 써요."
      },
      {
        "q": "다음 중 일반동사 부정문이 바르게 된 것은 무엇일까요?",
        "options": ["He not eat meat.", "He doesn't eat meat.", "He doesn't eats meat.", "He don't eat meat."],
        "answer": 1,
        "explain": "3인칭 단수 부정문은 doesn't + 동사원형이에요."
      }
    ]
  },
  "016": {
    "notes": [
      {
        "text": "일반동사 의문문은 Do, Does, Did를 주어 {0}으로 보내요.",
        "blanks": [{ "blank": "앞", "hint": "ㅇㅍ · 주어보다 먼저 와요" }]
      },
      {
        "text": "현재 일반 주어에는 {0}, 3인칭 단수에는 {1}, 과거에는 {2}를 맨 앞에 써요.",
        "blanks": [
          { "blank": "Do", "hint": "Dㅇ · 현재 일반 주어" },
          { "blank": "Does", "hint": "Dㅅ · 현재 3인칭 단수" },
          { "blank": "Did", "hint": "Dㄷ · 과거" }
        ]
      },
      {
        "text": "의문문에서 Do, Does, Did 뒤에는 무조건 동사{0}이 와요.",
        "blanks": [{ "blank": "원형", "hint": "ㅇㅎ · -s, -ed 없는 기본 모양" }]
      },
      {
        "text": "Does는 동사의 s를 훔쳐 가요. 그래서 공부하는 문장은 Does she {0} English?가 돼요.",
        "blanks": [{ "blank": "study", "hint": "sㅌㄷ · 공부하다" }]
      },
      {
        "text": "Did는 동사의 과거를 훔쳐 가요. Did you {0} to the beach?처럼 went가 아니라 원형을 써요.",
        "blanks": [{ "blank": "go", "hint": "gㅇ · 가다" }]
      },
      {
        "text": "대답은 짝꿍! Do로 물으면 Yes, I {0}. Does로 물으면 Yes, she {1}. Did로 물으면 Yes, they did.",
        "blanks": [
          { "blank": "do", "hint": "dㅇ · Do 질문의 짝꿍" },
          { "blank": "does", "hint": "dㅅ · Does 질문의 짝꿍" }
        ]
      },
      {
        "text": "함정! Does she {0} tennis?처럼 Does 뒤에 s를 또 붙이면 안 돼요.",
        "blanks": [{ "blank": "like", "hint": "lㅇㅋ · 좋아하다" }]
      },
      {
        "text": "함정! 일반동사 의문문에 Are나 Is를 쓰면 안 돼요. {0} you play soccer?가 맞아요.",
        "blanks": [{ "blank": "Do", "hint": "Dㅇ · 일반동사 의문문" }]
      }
    ],
    "order": [
      { "ko": "음악을 좋아하니?", "words": ["Do", "you", "like", "music?"], "hint": "일반동사 의문문은 Do가 맨 앞!" },
      { "ko": "그들은 축구를 하니?", "words": ["Do", "they", "play", "soccer?"], "hint": "they도 Do!" },
      { "ko": "우리는 티켓이 필요해?", "words": ["Do", "we", "need", "tickets?"], "hint": "we도 Do!" },
      { "ko": "그녀는 테니스를 치니?", "words": ["Does", "she", "play", "tennis?"], "hint": "3인칭 단수는 Does!" },
      { "ko": "그는 영어를 공부하니?", "words": ["Does", "he", "study", "English?"], "hint": "Does 뒤에는 동사원형 study!" },
      { "ko": "너의 개는 물을 좋아하니?", "words": ["Does", "your", "dog", "like", "water?"], "hint": "your dog은 하나라 Does!" },
      { "ko": "너는 아침을 먹었니?", "words": ["Did", "you", "eat", "breakfast?"], "hint": "과거 의문문은 Did!" },
      { "ko": "그들은 바다에 갔었니?", "words": ["Did", "they", "go", "to", "the", "beach?"], "hint": "Did 뒤에는 동사원형 go!" },
      { "ko": "그녀는 그 영화를 봤니?", "words": ["Did", "she", "see", "the", "movie?"], "hint": "Did 뒤에는 동사원형 see!" },
      { "ko": "그는 매일 저녁 TV를 보니?", "words": ["Does", "he", "watch", "TV", "every", "evening?"], "hint": "Does 뒤에는 동사원형 watch!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? ______ she play tennis every day?",
        "options": ["Do", "Is", "Does", "Did"],
        "answer": 2,
        "explain": "she는 3인칭 단수라서 Does를 맨 앞에 쓰고, 뒤에는 동사원형 play가 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? Did you ______ to the beach?",
        "options": ["go", "went", "goes", "going"],
        "answer": 0,
        "explain": "Did가 과거를 나타내니 뒤에는 동사원형 go를 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["Does she likes tennis?", "Are you play soccer?", "Did you went home?", "Does she like tennis?"],
        "answer": 3,
        "explain": "Does 뒤에는 동사원형 like가 와요. Did 뒤에도 went가 아니라 go를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? ______ they play soccer?",
        "options": ["Is", "Do", "Does", "Am"],
        "answer": 1,
        "explain": "they는 복수 주어라서 Do를 맨 앞에 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? Does he ______ English?",
        "options": ["studies", "studys", "studying", "study"],
        "answer": 3,
        "explain": "Does가 동사의 s를 훔쳐 갔으니 뒤에는 동사원형 study가 와요."
      },
      {
        "q": "'Do you like music?'에 대한 알맞은 대답은 무엇일까요?",
        "options": ["Yes, I does.", "Yes, I am.", "Yes, I do.", "Yes, I did."],
        "answer": 2,
        "explain": "Do로 물었으니 do로 받아쳐요. Yes, I do!"
      },
      {
        "q": "빈칸에 알맞은 것은? ______ she see the movie?",
        "options": ["Did", "Do", "Does", "Was"],
        "answer": 0,
        "explain": "영화를 본 건 과거의 일이라서 Did를 맨 앞에 써요."
      },
      {
        "q": "다음 중 일반동사 의문문이 바르게 된 것은 무엇일까요?",
        "options": ["Are you like pizza?", "Do you like pizza?", "Do you are happy?", "Does you like pizza?"],
        "answer": 1,
        "explain": "일반동사 like는 Do를 맨 앞에 두고 Do you like pizza?가 돼요."
      },
      {
        "q": "'Did they go to the beach?'에 대한 알맞은 대답은 무엇일까요?",
        "options": ["Yes, they do.", "Yes, they are.", "Yes, they did.", "Yes, they does."],
        "answer": 2,
        "explain": "Did로 물었으니 did로 받아쳐요. Yes, they did!"
      },
      {
        "q": "빈칸에 알맞은 것은? Did you ______ breakfast?",
        "options": ["eat", "ate", "eats", "eating"],
        "answer": 0,
        "explain": "Did 뒤에는 동사원형 eat이 와요."
      }
    ]
  },
  "017": {
    "notes": [
      {
        "text": "'가지고 있다'는 I, you, we, they 뒤에서 동사 {0}를 써요.",
        "blanks": [{ "blank": "have", "hint": "hㅇㅂ · 가지고 있다" }]
      },
      {
        "text": "he, she, it 같은 3인칭 단수 주어 뒤에는 {0}를 써요.",
        "blanks": [{ "blank": "has", "hint": "hㅇㅅ · have의 3인칭 단수" }]
      },
      {
        "text": "과거에는 주어가 누구든 전부 {0}를 써요.",
        "blanks": [{ "blank": "had", "hint": "hㅇㄷ · have의 과거형" }]
      },
      {
        "text": "부정문: She {0} have a pen.은 '그녀는 펜이 없어'예요.",
        "blanks": [{ "blank": "doesn't", "hint": "dㅅㄴ · 3인칭 단수 부정", "accept": ["doesnt"] }]
      },
      {
        "text": "부정문: He {0} have breakfast.는 '그는 아침을 먹지 않았어'예요.",
        "blanks": [{ "blank": "didn't", "hint": "dㄷㄴ · 과거 부정", "accept": ["didnt"] }]
      },
      {
        "text": "3인칭 단수 부정문에서 doesn't 뒤에는 has가 아니라 {0}를 써요.",
        "blanks": [{ "blank": "have", "hint": "hㅇㅂ · 원래 모양" }]
      },
      {
        "text": "함정! 3인칭 단수는 She {0} a cat.이고, She doesn't {1} a pen.처럼 부정문 뒤에는 원형을 써요.",
        "blanks": [
          { "blank": "has", "hint": "hㅇㅅ · 3인칭 단수" },
          { "blank": "have", "hint": "hㅇㅂ · 부정문 뒤 원형" }
        ]
      },
      {
        "text": "의문문: {0} you have a pen?은 '너 펜 있어?'이고, {1} she have a sister?는 '그녀는 자매가 있니?'예요.",
        "blanks": [
          { "blank": "Do", "hint": "Dㅇ · you 의문문" },
          { "blank": "Does", "hint": "Dㅅ · she 의문문" }
        ]
      }
    ],
    "order": [
      { "ko": "나는 새 자전거가 있어.", "words": ["I", "have", "a", "new", "bike."], "hint": "I 뒤에는 have!" },
      { "ko": "우리는 학교에서 점심을 먹어.", "words": ["We", "have", "lunch", "at", "school."], "hint": "We도 have!" },
      { "ko": "그들은 개 두 마리가 있어.", "words": ["They", "have", "two", "dogs."], "hint": "They도 have!" },
      { "ko": "그녀는 귀여운 고양이가 있어.", "words": ["She", "has", "a", "cute", "cat."], "hint": "She는 3인칭 단수라 has!" },
      { "ko": "그는 파란 책가방이 있어.", "words": ["He", "has", "a", "blue", "backpack."], "hint": "He도 has!" },
      { "ko": "내 강아지는 긴 꼬리가 있어.", "words": ["My", "dog", "has", "a", "long", "tail."], "hint": "My dog은 하나라 has!" },
      { "ko": "나는 숙제가 많았어.", "words": ["I", "had", "a", "lot", "of", "homework."], "hint": "과거는 누구든 had!" },
      { "ko": "그녀는 일곱 시에 아침을 먹었어.", "words": ["She", "had", "breakfast", "at", "seven."], "hint": "have breakfast의 과거도 had!" },
      { "ko": "그들은 즐거운 시간을 보냈어.", "words": ["They", "had", "a", "great", "time."], "hint": "had a great time!" },
      { "ko": "나는 차가 없어.", "words": ["I", "don't", "have", "a", "car."], "hint": "부정문은 don't have!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? She ______ a cute cat.",
        "options": ["has", "have", "had", "having"],
        "answer": 0,
        "explain": "She는 3인칭 단수라서 has를 써요. haves라고 쓰지 않아요."
      },
      {
        "q": "빈칸에 알맞은 것은? She doesn't ______ a pencil.",
        "options": ["has", "had", "having", "have"],
        "answer": 3,
        "explain": "doesn't 뒤에는 has가 아니라 have를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? ______ she have a sister?",
        "options": ["Do", "Does", "Did", "Is"],
        "answer": 1,
        "explain": "she는 3인칭 단수라서 Does를 맨 앞에 쓰고, 뒤에는 have가 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ a lot of homework yesterday.",
        "options": ["have", "has", "had", "having"],
        "answer": 2,
        "explain": "yesterday가 있으니 과거형 had를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? They ______ two dogs.",
        "options": ["have", "has", "had", "having"],
        "answer": 0,
        "explain": "They는 복수 주어라서 have를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? He didn't ______ breakfast.",
        "options": ["had", "has", "have", "having"],
        "answer": 2,
        "explain": "didn't 뒤에는 동사원형 have가 와요. had를 또 쓰지 않아요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["She haves a cat.", "She doesn't has a pen.", "He didn't had breakfast.", "She has a cute cat."],
        "answer": 3,
        "explain": "3인칭 단수는 has, 부정문 뒤에는 have를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? ______ you have a pen?",
        "options": ["Are", "Do", "Does", "Is"],
        "answer": 1,
        "explain": "you와 일반동사 have의 의문문은 Do you have ~?예요."
      },
      {
        "q": "'She had breakfast at seven.'에서 had의 뜻은 무엇일까요?",
        "options": ["먹었다", "가지고 있다", "없다", "만들었다"],
        "answer": 0,
        "explain": "have breakfast는 '아침을 먹다'이고, 과거형은 had breakfast예요."
      },
      {
        "q": "빈칸에 알맞은 것은? He ______ have breakfast yesterday.",
        "options": ["doesn't", "don't", "wasn't", "didn't"],
        "answer": 3,
        "explain": "어제 일이라서 과거 부정문 didn't have를 써요."
      }
    ]
  },
  "018": {
    "notes": [
      {
        "text": "현재형은 {0}이나 사실을 나타내요. I play soccer every day.",
        "blanks": [{ "blank": "습관", "hint": "ㅅㄱ · 매일 반복하는 일" }]
      },
      {
        "text": "현재진행형은 {0} 하고 있는 일이에요. I am playing soccer now.",
        "blanks": [{ "blank": "지금", "hint": "ㅈㄱ · 바로 이 순간" }]
      },
      {
        "text": "현재진행형은 be동사 + 동사원형 + {0} 모양이에요.",
        "blanks": [{ "blank": "ing", "hint": "ㅇㅇㅈ · 동사 뒤에 붙는 꼬리" }]
      },
      {
        "text": "Look! She {0} {1} a book now.처럼 now, Look!이 있으면 현재진행형이에요.",
        "blanks": [
          { "blank": "is", "hint": "iㅅ · She의 be동사" },
          { "blank": "reading", "hint": "rㅇㄷㅇ · read + ing" }
        ]
      },
      {
        "text": "She reads books every night.는 every night가 있어서 {0}이에요. She is reading a book now.는 {1}이에요.",
        "blanks": [
          { "blank": "현재형", "hint": "ㅎㅈㅎ · 습관을 나타내요" },
          { "blank": "현재진행형", "hint": "ㅎㅈㅈㅎㅎ · 지금 하는 중" }
        ]
      },
      {
        "text": "함정! 진행형에서 be동사를 빼먹으면 안 돼요. I {0} playing soccer now.처럼 be동사를 꼭 넣어요.",
        "blanks": [{ "blank": "am", "hint": "aㅁ · I의 be동사" }]
      },
      {
        "text": "be동사 뒤에는 동사원형-ing만 와요. She is {0} tennis.처럼 is 뒤에 plays를 쓰면 안 돼요.",
        "blanks": [{ "blank": "playing", "hint": "pㅇㅇ · play + ing" }]
      },
      {
        "text": "좋아하다·알다·가지다는 상태동사라서 진행형으로 쓰지 않아요. I {0} pizza.처럼 현재형으로 써요.",
        "blanks": [{ "blank": "like", "hint": "lㅇㅋ · 좋아하다" }]
      }
    ],
    "order": [
      { "ko": "나는 매일 축구를 해.", "words": ["I", "play", "soccer", "every", "day."], "hint": "every day는 습관, 현재형!" },
      { "ko": "그녀는 항상 밤에 책을 읽어.", "words": ["She", "always", "reads", "books", "at", "night."], "hint": "always는 습관, 현재형!" },
      { "ko": "우리는 보통 정오에 점심을 먹어.", "words": ["We", "usually", "eat", "lunch", "at", "noon."], "hint": "usually는 습관, 현재형!" },
      { "ko": "해는 동쪽에서 떠.", "words": ["The", "sun", "rises", "in", "the", "east."], "hint": "사실도 현재형!" },
      { "ko": "나는 지금 축구를 하고 있어.", "words": ["I", "am", "playing", "soccer", "now."], "hint": "now는 진행형, am + -ing!" },
      { "ko": "그는 지금 기타를 치고 있어.", "words": ["He", "is", "playing", "the", "guitar", "now."], "hint": "He는 is + -ing!" },
      { "ko": "지금 비가 오고 있어.", "words": ["It", "is", "raining", "right", "now."], "hint": "now가 있으니 진행형!" },
      { "ko": "그들은 지금 숙제를 하고 있어.", "words": ["They", "are", "doing", "their", "homework", "now."], "hint": "They는 are + -ing!" },
      { "ko": "그녀는 지금 케이크를 만들고 있어.", "words": ["She", "is", "making", "a", "cake", "now."], "hint": "make는 e를 떼고 making!" },
      { "ko": "그는 지금 공원에서 달리고 있어.", "words": ["He", "is", "running", "in", "the", "park", "now."], "hint": "run은 n을 하나 더 써서 running!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? Look! She ______ a book now.",
        "options": ["reads", "is reading", "read", "reading"],
        "answer": 1,
        "explain": "Look!, now는 지금 하고 있는 일이라서 현재진행형 is reading을 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["I am liking pizza very much.", "She is plays tennis every day.", "He plays soccer every day.", "She watching TV every night."],
        "answer": 2,
        "explain": "every day는 습관이라 현재형 plays를 써요. 상태동사 like는 -ing로 쓰지 않고, 진행형에는 be동사가 꼭 필요해요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ soccer now.",
        "options": ["play", "plays", "am play", "am playing"],
        "answer": 3,
        "explain": "now가 있으니 현재진행형이에요. be동사 am + 동사원형-ing!"
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ books every night.",
        "options": ["reads", "is reading", "read", "reading"],
        "answer": 0,
        "explain": "every night는 습관이라서 현재형 reads를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? He ______ the guitar now.",
        "options": ["play", "plays", "is playing", "is play"],
        "answer": 2,
        "explain": "now가 있으니 is + playing을 써요. is 뒤에는 동사원형-ing만 와요."
      },
      {
        "q": "다음 중 현재진행형 문장은 무엇일까요?",
        "options": ["She reads books every night.", "She is reading a book now.", "She likes books very much.", "She has many good books."],
        "answer": 1,
        "explain": "now가 있어서 지금 하고 있는 일, 즉 현재진행형 is reading을 쓴 문장이에요."
      },
      {
        "q": "빈칸에 알맞은 것은? They ______ their homework now.",
        "options": ["are doing", "is doing", "are do", "do"],
        "answer": 0,
        "explain": "They는 복수라서 be동사 are를 쓰고, 그 뒤에 doing을 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? She is ______ a cake now.",
        "options": ["make", "makes", "maked", "making"],
        "answer": 3,
        "explain": "make는 e를 떼고 -ing를 붙여 making이 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? He is ______ in the park now.",
        "options": ["run", "runs", "running", "runing"],
        "answer": 2,
        "explain": "run은 짧은 모음 + 자음이라 n을 하나 더 쓰고 running이 돼요."
      },
      {
        "q": "다음 중 현재형(습관)을 쓰기에 알맞은 말은 무엇일까요?",
        "options": ["now", "every day", "Look!", "right now"],
        "answer": 1,
        "explain": "every day, always, usually는 습관이라서 현재형을 써요. now, Look!은 진행형 신호예요."
      }
    ]
  },
  "019": {
    "notes": [
      {
        "text": "do동사는 세 얼굴이에요. '하다'라는 일반동사, 동사원형 {0}에서 '정말'을 강조하는 do, 다른 동사를 대신 받는 {1} do!",
        "blanks": [
          { "blank": "앞", "hint": "ㅇㅍ · 동사원형보다 먼저 와요" },
          { "blank": "대동사", "hint": "ㄷㄷㅅ · 앞 동사를 대신해요" }
        ]
      },
      {
        "text": "강조의 do는 I, you, we, they에는 do, 3인칭 단수에는 {0}, 과거에는 did를 써요.",
        "blanks": [{ "blank": "does", "hint": "dㅅ · 3인칭 단수 강조" }]
      },
      {
        "text": "I {0} like this song!은 '이 노래 정말 좋아!'라는 강조 문장이에요.",
        "blanks": [{ "blank": "do", "hint": "dㅇ · 강조의 do" }]
      },
      {
        "text": "He {0} like pizza!는 '피자를 정말 좋아해!'라는 강조 문장이에요.",
        "blanks": [{ "blank": "does", "hint": "dㅅ · 3인칭 단수 강조" }]
      },
      {
        "text": "강조 뒤에도 꼭 동사원형! 3인칭 단수 강조 문장은 He does {0} pizza!가 맞아요.",
        "blanks": [{ "blank": "like", "hint": "lㅇㅋ · 좋아하다" }]
      },
      {
        "text": "대동사는 앞 문장의 동사를 대신해요. She likes coffee, and I {0} too.",
        "blanks": [{ "blank": "do", "hint": "dㅇ · I의 대동사" }]
      },
      {
        "text": "She went home, and I {0} too.는 과거 대동사예요.",
        "blanks": [{ "blank": "did", "hint": "dㄷ · 과거 대동사" }]
      },
      {
        "text": "함정! be동사는 대동사 do로 받지 않아요. I am happy, and she {0} too.",
        "blanks": [{ "blank": "is", "hint": "iㅅ · be동사로 받아쳐요" }]
      }
    ],
    "order": [
      { "ko": "나는 이 노래가 정말 좋아!", "words": ["I", "do", "like", "this", "song!"], "hint": "강조의 do + 동사원형!" },
      { "ko": "그는 피자를 정말 좋아해!", "words": ["He", "does", "like", "pizza!"], "hint": "3인칭 단수 강조는 does!" },
      { "ko": "그녀는 숙제를 정말 끝냈어!", "words": ["She", "did", "finish", "her", "homework!"], "hint": "과거 강조는 did + 동사원형!" },
      { "ko": "우리는 그 영화를 정말 즐겼어!", "words": ["We", "did", "enjoy", "the", "movie!"], "hint": "did 뒤에는 동사원형 enjoy!" },
      { "ko": "그녀는 커피를 좋아하고, 나도 그래.", "words": ["She", "likes", "coffee,", "and", "I", "do", "too."], "hint": "대동사 do!" },
      { "ko": "나는 축구를 하고, 그녀도 그래.", "words": ["I", "play", "soccer,", "and", "she", "does", "too."], "hint": "3인칭 단수 대동사 does!" },
      { "ko": "그녀는 집에 갔고, 나도 그랬어.", "words": ["She", "went", "home,", "and", "I", "did", "too."], "hint": "과거 대동사 did!" },
      { "ko": "그는 공부하지 않았지만 지금은 해.", "words": ["He", "didn't", "study,", "but", "he", "does", "now."], "hint": "지금은 does로 대신!" },
      { "ko": "나는 행복하고, 그녀도 그래.", "words": ["I", "am", "happy,", "and", "she", "is", "too."], "hint": "be동사는 be동사로 받아요!" },
      { "ko": "나는 매일 숙제를 해.", "words": ["I", "do", "my", "homework", "every", "day."], "hint": "여기서 do는 '하다'라는 일반동사!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? He ______ like pizza! (정말 좋아해!)",
        "options": ["do", "did", "does", "is"],
        "answer": 2,
        "explain": "He는 3인칭 단수라서 강조의 do로 does를 쓰고, 뒤에는 동사원형 like가 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ finish her homework! (정말 끝냈어!)",
        "options": ["do", "did", "does", "was"],
        "answer": 1,
        "explain": "과거의 강조는 did를 쓰고, 뒤에는 동사원형 finish가 와요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["He does likes pizza.", "She did went home.", "I do liked this song.", "He does like pizza."],
        "answer": 3,
        "explain": "강조 뒤에는 동사원형이 와요. does likes, did went, do liked는 모두 틀려요."
      },
      {
        "q": "빈칸에 알맞은 것은? She likes coffee, and I ______ too.",
        "options": ["do", "does", "did", "am"],
        "answer": 0,
        "explain": "앞 동사 likes를 대신하는 대동사라서 I에 맞춰 do를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? She went home, and I ______ too.",
        "options": ["do", "does", "did", "was"],
        "answer": 2,
        "explain": "과거 대동사는 did예요. went를 대신해서 did too!"
      },
      {
        "q": "빈칸에 알맞은 것은? I am happy, and she ______ too.",
        "options": ["do", "does", "did", "is"],
        "answer": 3,
        "explain": "am은 be동사라서 대동사 do가 아니라 be동사 is로 받아쳐요."
      },
      {
        "q": "빈칸에 알맞은 것은? I play soccer, and he ______ too.",
        "options": ["do", "does", "did", "is"],
        "answer": 1,
        "explain": "he는 3인칭 단수라서 대동사 does를 써요."
      },
      {
        "q": "'I do my homework.'에서 do의 뜻은 무엇일까요?",
        "options": ["하다", "정말", "~도 아니다", "이었다"],
        "answer": 0,
        "explain": "my homework가 목적어로 있으니 '하다'라는 뜻의 일반동사예요."
      },
      {
        "q": "빈칸에 알맞은 것은? They ______ enjoy the movie! (정말 즐겼어!)",
        "options": ["do", "does", "did", "was"],
        "answer": 2,
        "explain": "과거 강조는 주어가 누구든 did를 써요. enjoy는 동사원형!"
      },
      {
        "q": "다음 중 be동사를 대동사로 받은 문장은 무엇일까요?",
        "options": ["She is happy, and I do too.", "She is happy, and I am too.", "She went home, and I did too.", "She likes tea, and I do too."],
        "answer": 1,
        "explain": "be동사는 대동사 do가 아니라 be동사로 받아서 am too라고 해요."
      }
    ]
  },
  "020": {
    "notes": [
      {
        "text": "감각동사 뒤에는 부사가 아니라 {0}가 와요.",
        "blanks": [{ "blank": "형용사", "hint": "ㅎㅇㅅ · 꾸밈말" }]
      },
      {
        "text": "다섯 감각동사는 look, sound, smell, taste, {0}이고, 모두 뒤에 {1}가 와요.",
        "blanks": [
          { "blank": "feel", "hint": "fㅇㄹ · 느껴지다" },
          { "blank": "형용사", "hint": "ㅎㅇㅅ · 꾸밈말" }
        ]
      },
      {
        "text": "You {0} tired today.는 '너 오늘 피곤해 보여'예요.",
        "blanks": [{ "blank": "look", "hint": "lㅇㅋ · ~해 보이다" }]
      },
      {
        "text": "The flower {0} sweet.는 '꽃에서 달콤한 냄새가 나'예요.",
        "blanks": [{ "blank": "smells", "hint": "sㅁㄹㅅ · smell + s" }]
      },
      {
        "text": "This soup {0} delicious.는 '이 수프는 맛있어'예요.",
        "blanks": [{ "blank": "tastes", "hint": "tㅇㅅㅅ · taste + s" }]
      },
      {
        "text": "감각동사 뒤에 명사를 붙이고 싶으면 {0}를 써요. '공주처럼 보여'처럼요.",
        "blanks": [{ "blank": "like", "hint": "lㅇㅋ · ~처럼" }]
      },
      {
        "text": "함정! She looks {0}은 틀려요. look 뒤에는 부사 -ly가 아니라 형용사 happy를 써요.",
        "blanks": [{ "blank": "happily", "hint": "hㅇㅍㄹ · happy의 부사" }]
      },
      {
        "text": "The pillow {0} soft.는 '베개가 폭신해'예요.",
        "blanks": [{ "blank": "feels", "hint": "fㅇㄹㅅ · feel + s" }]
      }
    ],
    "order": [
      { "ko": "너 오늘 피곤해 보여.", "words": ["You", "look", "tired", "today."], "hint": "look 뒤에는 형용사 tired!" },
      { "ko": "그녀는 행복해 보여.", "words": ["She", "looks", "happy."], "hint": "She는 한 명이라 looks!" },
      { "ko": "그 피자는 맛있어 보여.", "words": ["The", "pizza", "looks", "delicious."], "hint": "look 뒤에는 형용사!" },
      { "ko": "네 생각은 좋게 들려.", "words": ["Your", "idea", "sounds", "great."], "hint": "sounds는 '들리다'!" },
      { "ko": "꽃에서 달콤한 냄새가 나.", "words": ["The", "flower", "smells", "sweet."], "hint": "smell 뒤에도 형용사!" },
      { "ko": "이 우유는 이상한 냄새가 나.", "words": ["This", "milk", "smells", "bad."], "hint": "bad는 형용사!" },
      { "ko": "수프가 맛있어.", "words": ["The", "soup", "tastes", "delicious."], "hint": "taste는 '맛이 나다'!" },
      { "ko": "이 쿠키는 달콤해.", "words": ["These", "cookies", "taste", "sweet."], "hint": "cookies는 복수라 taste!" },
      { "ko": "베개가 폭신해.", "words": ["The", "pillow", "feels", "soft."], "hint": "feel은 '느껴지다'!" },
      { "ko": "그녀는 공주처럼 보여.", "words": ["She", "looks", "like", "a", "princess."], "hint": "명사 앞에는 like!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? This soup tastes ______.",
        "options": ["deliciously", "like delicious", "deliciousness", "delicious"],
        "answer": 3,
        "explain": "감각동사 taste 뒤에는 부사 deliciously가 아니라 형용사 delicious가 와요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["She looks happy.", "She looks happily.", "She looks a princess.", "She looks like happy."],
        "answer": 0,
        "explain": "감각동사 look 뒤에는 부사 happily가 아니라 형용사 happy가 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? The flower ______ sweet.",
        "options": ["smell", "smelling", "smells", "is smell"],
        "answer": 2,
        "explain": "The flower는 하나라서 smell에 -s를 붙여 smells를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? She looks ______ a princess.",
        "options": ["happy", "like", "as", "so"],
        "answer": 1,
        "explain": "감각동사 뒤에 명사가 오면 like를 써서 '~처럼 보이다'라고 해요."
      },
      {
        "q": "빈칸에 알맞은 것은? Your idea ______ great.",
        "options": ["sound", "sounding", "is sound", "sounds"],
        "answer": 3,
        "explain": "Your idea는 하나라서 sound에 -s를 붙여 sounds를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? That sounds ______.",
        "options": ["well", "good", "goodly", "goodness"],
        "answer": 1,
        "explain": "감각동사 sound 뒤에는 형용사 good이 와요. well은 부사예요."
      },
      {
        "q": "빈칸에 알맞은 것은? The pillow feels ______.",
        "options": ["soft", "softly", "softness", "soften"],
        "answer": 0,
        "explain": "감각동사 feel 뒤에는 형용사 soft가 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? These cookies ______ sweet.",
        "options": ["tastes", "tasting", "taste", "is taste"],
        "answer": 2,
        "explain": "These cookies는 복수라서 동사원형 taste를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? This milk smells ______.",
        "options": ["well", "goodly", "badly", "bad"],
        "answer": 3,
        "explain": "smell 뒤에는 부사 badly가 아니라 형용사 bad가 와요."
      },
      {
        "q": "'The pizza looks delicious.'의 뜻으로 알맞은 것은 무엇일까요?",
        "options": ["그 피자는 정말 맛있어.", "그 피자는 맛있어 보여.", "그 피자는 맛있게 먹어.", "그 피자는 맛이 없어 보여."],
        "answer": 1,
        "explain": "look은 '~해 보이다'라서 '그 피자는 맛있어 보여'라는 뜻이에요."
      }
    ]
  },
  "021": {
    "notes": [
      {
        "text": "한국어는 '나는 피자를 좋아한다'지만 영어는 I like pizza예요. 주어, {0}, 목적어 순서예요.",
        "blanks": [{ "blank": "동사", "hint": "ㄷㅅ · 주어의 동작" }]
      },
      {
        "text": "영어 문장은 '누가 + 어떻게 한다' 뼈대가 먼저예요. 주어 다음에는 바로 {0}가 오고, 목적어나 보어는 그 뒤에 와요.",
        "blanks": [{ "blank": "동사", "hint": "ㄷㅅ · 주어의 동작" }]
      },
      {
        "text": "Birds {0}.처럼 주어와 동사만으로도 문장이 돼요.",
        "blanks": [{ "blank": "sing", "hint": "sㅇ · 노래하다" }]
      },
      {
        "text": "She {0} kind.처럼 be동사도 주어 다음에 바로 와요.",
        "blanks": [{ "blank": "is", "hint": "iㅅ · be동사" }]
      },
      {
        "text": "장소와 때를 나타내는 말은 맨 {0}에 와요. I play soccer at school every day.에서 at school은 장소, every day는 {1}예요.",
        "blanks": [
          { "blank": "뒤", "hint": "ㄷ · 문장의 끝쪽" },
          { "blank": "시간", "hint": "ㅅㄱ · 때" }
        ]
      },
      {
        "text": "함정! 영어는 주어를 절대 생략하지 않아요. '피자 좋아해'는 {0} like pizza.처럼 주어를 꼭 넣어요.",
        "blanks": [{ "blank": "I", "hint": "I · 나" }]
      },
      {
        "text": "함정! 한국어식 I pizza like는 틀려요. She {0} a book.처럼 동사가 주어 바로 뒤에 와야 해요.",
        "blanks": [{ "blank": "reads", "hint": "rㅇㄷㅅ · read + s" }]
      },
      {
        "text": "함정! 한 문장에 동사는 하나! be동사와 일반동사를 같이 쓰면 틀려요. She {0} pizza.처럼 동사 하나만 써요.",
        "blanks": [{ "blank": "likes", "hint": "lㅇㅋㅅ · like + s" }]
      }
    ],
    "order": [
      { "ko": "나는 달린다.", "words": ["I", "run."], "hint": "주어 다음에 바로 동사!" },
      { "ko": "새들이 노래한다.", "words": ["Birds", "sing."], "hint": "주어 다음에 바로 동사!" },
      { "ko": "그녀는 미소 짓는다.", "words": ["She", "smiles."], "hint": "주어 + 동사!" },
      { "ko": "나는 피자를 좋아한다.", "words": ["I", "like", "pizza."], "hint": "한국어와 달리 동사가 목적어 앞에!" },
      { "ko": "학생들은 영어를 공부한다.", "words": ["The", "students", "study", "English."], "hint": "주어, 동사, 목적어 순서!" },
      { "ko": "그녀는 친절하다.", "words": ["She", "is", "kind."], "hint": "be동사도 주어 바로 다음에!" },
      { "ko": "그는 의사다.", "words": ["He", "is", "a", "doctor."], "hint": "주어 + is + 명사!" },
      { "ko": "나는 매일 학교에서 축구를 해.", "words": ["I", "play", "soccer", "at", "school", "every", "day."], "hint": "장소와 시간은 맨 뒤에!" },
      { "ko": "우리는 일요일마다 축구를 해.", "words": ["We", "play", "soccer", "on", "Sundays."], "hint": "시간은 맨 뒤에!" },
      { "ko": "그녀는 책을 읽는다.", "words": ["She", "reads", "a", "book."], "hint": "주어 다음에 바로 동사 reads!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? ______ play soccer at school every day.",
        "options": ["I", "I am", "Am I", "I do"],
        "answer": 0,
        "explain": "주어 I 다음에는 바로 동사 play가 와요. I am play처럼 동사를 두 개 쓰면 안 돼요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["I am like pizza.", "She a book reads.", "We play soccer.", "She is likes pizza."],
        "answer": 2,
        "explain": "영어는 주어 + 동사 + 목적어 순서예요. '우리는 축구를 해'는 We play soccer.가 돼요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ a book.",
        "options": ["read", "reads", "reading", "is read"],
        "answer": 1,
        "explain": "She는 한 명이라 read에 -s를 붙여 reads를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ pizza.",
        "options": ["am like", "am", "likes", "like"],
        "answer": 3,
        "explain": "한 문장에 동사는 하나예요. I like pizza.처럼 일반동사 like만 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? ______ is kind.",
        "options": ["She", "He is", "She is", "Her"],
        "answer": 0,
        "explain": "주어 She 다음에 be동사 is가 와서 She is kind.가 돼요."
      },
      {
        "q": "다음 중 주어가 빠져서 틀린 문장은 무엇일까요?",
        "options": ["Birds sing.", "Like pizza.", "She smiles.", "I run."],
        "answer": 1,
        "explain": "영어는 주어를 생략하지 않아요. I like pizza.처럼 주어 I를 꼭 넣어요."
      },
      {
        "q": "빈칸에 알맞은 것은? I play soccer ______.",
        "options": ["every day at school", "school at every day", "at school every day", "at every school day"],
        "answer": 2,
        "explain": "장소가 먼저, 시간이 뒤! at school every day 순서예요."
      },
      {
        "q": "빈칸에 알맞은 것은? The students ______ English.",
        "options": ["study", "studies", "studying", "is study"],
        "answer": 0,
        "explain": "The students는 복수 주어라서 동사원형 study를 써요."
      },
      {
        "q": "'그녀는 책을 읽는다'를 영어로 바르게 쓴 것은 무엇일까요?",
        "options": ["She a book reads.", "She reads book a.", "Reads she a book.", "She reads a book."],
        "answer": 3,
        "explain": "주어 She 다음에 동사 reads, 그다음 목적어 a book 순서예요."
      },
      {
        "q": "빈칸에 알맞은 것은? He ______ a doctor.",
        "options": ["are", "am", "is", "be"],
        "answer": 2,
        "explain": "He는 3인칭 단수라서 be동사 is를 써요."
      }
    ]
  },
  "022": {
    "notes": [
      {
        "text": "문장은 네 기둥이에요. 주어는 '누가, 무엇이', 동사는 주어의 동작이나 {0}예요. 주어는 보통 문장 {1}에 와요.",
        "blanks": [
          { "blank": "상태", "hint": "ㅅㅌ · 어떤 형편" },
          { "blank": "맨 앞", "hint": "ㅁㅇ · 첫 자리" }
        ]
      },
      {
        "text": "목적어는 동작의 {0}, 즉 '~을, ~를'에 답하는 말이에요.",
        "blanks": [{ "blank": "대상", "hint": "ㄷㅅ · 동작이 향하는 것" }]
      },
      {
        "text": "보어는 주어를 {0} 설명하는 말이에요. I am a student.의 a student가 그래요. This flower smells {1}.처럼 주어와 보어가 같으면 등호가 성립해요.",
        "blanks": [
          { "blank": "보충", "hint": "ㅂㅊ · 더 채워 주는 말" },
          { "blank": "sweet", "hint": "sㅇㅌ · 달콤한" }
        ]
      },
      {
        "text": "등호로 구분해요. I am a student.는 '나는 학생이다'라서 등호가 성립하고 {0}예요.",
        "blanks": [{ "blank": "보어", "hint": "ㅂㅇ · 주어를 채워 설명" }]
      },
      {
        "text": "I like dogs.는 '나는 개가 아니다'라서 등호가 성립하지 않고 {0}예요.",
        "blanks": [{ "blank": "목적어", "hint": "ㅁㅈㅇ · ~을, ~를" }]
      },
      {
        "text": "She {0} a doctor.는 '그녀는 의사를 만났어'라서 a doctor가 목적어예요.",
        "blanks": [{ "blank": "met", "hint": "mㅌ · meet의 과거형" }]
      },
      {
        "text": "She {0} a doctor.는 '그녀는 의사야'라서 a doctor가 보어예요.",
        "blanks": [{ "blank": "is", "hint": "iㅅ · be동사" }]
      },
      {
        "text": "Birds sing in the park.에서 in the park는 주어도 목적어도 아닌 {0}예요.",
        "blanks": [{ "blank": "전치사구", "hint": "ㅈㅊㅅㄱ · 전치사 + 명사" }]
      }
    ],
    "order": [
      { "ko": "새들이 노래한다.", "words": ["Birds", "sing."], "hint": "동사 sing, 주어는 Birds!" },
      { "ko": "그 아기가 운다.", "words": ["The", "baby", "cries."], "hint": "동사 cries, 주어는 The baby!" },
      { "ko": "그녀는 책을 읽는다.", "words": ["She", "reads", "a", "book."], "hint": "무엇을? a book이 목적어!" },
      { "ko": "나는 개를 좋아한다.", "words": ["I", "like", "dogs."], "hint": "등호가 성립하지 않으니 목적어!" },
      { "ko": "우리는 영어를 공부한다.", "words": ["We", "study", "English."], "hint": "English가 목적어!" },
      { "ko": "나는 학생이다.", "words": ["I", "am", "a", "student."], "hint": "나는 학생 = 등호 성립, 보어!" },
      { "ko": "그녀는 친절하다.", "words": ["She", "is", "kind."], "hint": "kind는 주어의 상태를 설명하는 보어!" },
      { "ko": "이 꽃은 달콤한 냄새가 난다.", "words": ["This", "flower", "smells", "sweet."], "hint": "smells 뒤 sweet은 보어!" },
      { "ko": "그녀는 의사를 만났다.", "words": ["She", "met", "a", "doctor."], "hint": "만난 대상이니 a doctor는 목적어!" },
      { "ko": "그녀는 간호사다.", "words": ["She", "is", "a", "nurse."], "hint": "등호가 맞으니 a nurse는 보어!" }
    ],
    "quiz": [
      {
        "q": "She is a nurse.에서 a nurse는 문장의 무엇일까요?",
        "options": ["주어", "보어", "목적어", "동사"],
        "answer": 1,
        "explain": "그녀는 간호사와 같으니 등호가 성립해요. 주어를 보충 설명하는 보어예요."
      },
      {
        "q": "다음 중 목적어가 있는 문장은 무엇일까요?",
        "options": ["She is kind.", "She is a nurse.", "She is a teacher.", "She met a doctor."],
        "answer": 3,
        "explain": "She met a doctor.는 '그녀는 의사를 만났다'라서 a doctor가 목적어예요. 나머지는 모두 보어예요."
      },
      {
        "q": "I am a student.에서 a student의 역할은 무엇일까요?",
        "options": ["보어", "주어", "목적어", "전치사구"],
        "answer": 0,
        "explain": "'나는 학생이다'라서 등호가 성립해요. 이때 a student는 주어를 보충 설명하는 보어예요."
      },
      {
        "q": "I like dogs.에서 dogs는 문장의 무엇일까요?",
        "options": ["보어", "주어", "목적어", "동사"],
        "answer": 2,
        "explain": "'나는 개와 같다'가 아니라서 등호가 성립하지 않아요. 동작의 대상인 목적어예요."
      },
      {
        "q": "Birds sing in the park.에서 in the park의 역할은 무엇일까요?",
        "options": ["주어", "목적어", "보어", "꾸며 주는 말"],
        "answer": 3,
        "explain": "in the park는 장소를 알려 주는 전치사구로, 주어나 목적어가 아니라 동사를 꾸며 주는 말이에요."
      },
      {
        "q": "다음 중 보어가 있는 문장은 무엇일까요?",
        "options": ["I love pizza.", "My dad is a cook.", "She reads a book.", "Birds sing."],
        "answer": 1,
        "explain": "My dad is a cook.은 '아빠는 요리사다'라서 등호가 성립해요. a cook은 보어예요."
      },
      {
        "q": "She is a nurse.와 She met a nurse.에서 a nurse의 역할은 각각 무엇일까요?",
        "options": ["둘 다 목적어", "목적어, 보어", "보어, 목적어", "둘 다 보어"],
        "answer": 2,
        "explain": "She is a nurse.는 등호가 성립해 보어, She met a nurse.는 만난 대상이라 목적어예요."
      },
      {
        "q": "한 문장에서 동사의 동작 대상이 되는 말, '~을, ~를'에 답하는 요소는 무엇일까요?",
        "options": ["목적어", "주어", "보어", "동사"],
        "answer": 0,
        "explain": "동작의 대상, '무엇을?'에 답하는 말은 목적어예요."
      },
      {
        "q": "'그 꽃은 달콤한 냄새가 난다'에서 sweet의 역할은 무엇일까요?",
        "options": ["목적어", "보어", "주어", "동사"],
        "answer": 1,
        "explain": "This flower smells sweet.에서 sweet는 꽃의 상태를 보충 설명하는 보어예요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["I am like dogs.", "She is met a doctor.", "I am a student.", "The birds sings."],
        "answer": 2,
        "explain": "I am a student.는 be동사 뒤에 보어가 온 바른 문장이에요. be동사와 일반동사를 함께 쓰면 틀려요."
      }
    ]
  },
  "023": {
    "notes": [
      {
        "text": "명사는 사람, 사물, 장소, {0}의 이름이에요. teacher, book, school, love가 모두 명사예요.",
        "blanks": [{ "blank": "개념", "hint": "ㄱㄴ · 눈에 안 보이는 생각" }]
      },
      {
        "text": "명사는 문장에서 주어·목적어·{0} 역할을 하고, 전치사 뒤에도 와요.",
        "blanks": [{ "blank": "보어", "hint": "ㅂㅇ · 주어를 채워 설명" }]
      },
      {
        "text": "The {0} is kind.처럼 문장 맨 앞에 있으면 주어예요.",
        "blanks": [{ "blank": "teacher", "hint": "tㅇㅊㅇ · 선생님" }]
      },
      {
        "text": "I love the {0}.처럼 동사 뒤에 있으면 목적어예요.",
        "blanks": [{ "blank": "dog", "hint": "dㄱ · 개" }]
      },
      {
        "text": "He is a {0}.처럼 be동사 뒤에 있으면 보어예요.",
        "blanks": [{ "blank": "doctor", "hint": "dㅇㅌㅇ · 의사" }]
      },
      {
        "text": "셀 수 있는 명사는 하나면 a dog, 여럿이면 two {0}처럼 {1}형으로 써요.",
        "blanks": [
          { "blank": "dogs", "hint": "dㄱㅅ · dog + s" },
          { "blank": "복수", "hint": "ㅂㅅ · 여럿" }
        ]
      },
      {
        "text": "셀 수 없는 명사에는 복수형이 없고 a/an도 쓰지 않아요. {0} is important for us.",
        "blanks": [{ "blank": "Water", "hint": "Wㅇㅌ · 물" }]
      },
      {
        "text": "고유명사는 첫 글자를 {0}로 써요. Seoul, Busan처럼 도시와 사람 이름 앞에 씁니다.",
        "blanks": [{ "blank": "대문자", "hint": "ㄷㅁㅈ · ABC처럼 큰 글자" }]
      }
    ],
    "order": [
      { "ko": "그 선생님은 친절하다.", "words": ["The", "teacher", "is", "kind."], "hint": "맨 앞 teacher가 주어!" },
      { "ko": "그녀는 책을 읽는다.", "words": ["She", "reads", "a", "book."], "hint": "동사 뒤 a book이 목적어!" },
      { "ko": "그는 의사다.", "words": ["He", "is", "a", "doctor."], "hint": "be동사 뒤 doctor가 보어!" },
      { "ko": "나는 학생이다.", "words": ["I", "am", "a", "student."], "hint": "주어 = 보어!" },
      { "ko": "나는 강아지 한 마리가 있다.", "words": ["I", "have", "a", "dog."], "hint": "하나면 a dog!" },
      { "ko": "그녀는 책 두 권을 가지고 있다.", "words": ["She", "has", "two", "books."], "hint": "여럿이면 books!" },
      { "ko": "서울은 아름답다.", "words": ["Seoul", "is", "beautiful."], "hint": "고유명사는 첫 글자 대문자!" },
      { "ko": "나는 매일 우유를 마신다.", "words": ["I", "drink", "milk", "every", "day."], "hint": "milk는 셀 수 없는 물질명사!" },
      { "ko": "사랑은 우리를 행복하게 만든다.", "words": ["Love", "makes", "us", "happy."], "hint": "Love는 셀 수 없는 추상명사!" },
      { "ko": "물은 우리에게 중요하다.", "words": ["Water", "is", "important", "for", "us."], "hint": "Water는 셀 수 없는 명사!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? ______ is important for us.",
        "options": ["A water", "Waters", "Water", "The waters"],
        "answer": 2,
        "explain": "water는 셀 수 없는 물질명사라서 a나 복수형을 붙이지 않고 Water라고 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["Seoul is beautiful.", "seoul is beautiful.", "She has two book.", "He is doctor."],
        "answer": 0,
        "explain": "고유명사 Seoul은 첫 글자를 대문자로 써요. two books, He is a doctor.도 바르게 고쳐요."
      },
      {
        "q": "빈칸에 알맞은 것은? She reads ______.",
        "options": ["book", "a book", "two book", "a books"],
        "answer": 1,
        "explain": "셀 수 있는 명사 하나에는 a를 붙여 a book이라고 해요."
      },
      {
        "q": "The dog is cute.에서 The dog은 문장의 무엇일까요?",
        "options": ["목적어", "보어", "동사", "주어"],
        "answer": 3,
        "explain": "문장 맨 앞에서 '누가'를 나타내니 주어예요."
      },
      {
        "q": "I love the dog.에서 the dog는 문장의 무엇일까요?",
        "options": ["주어", "보어", "목적어", "동사"],
        "answer": 2,
        "explain": "동사 love 뒤에서 동작의 대상이 되니 목적어예요."
      },
      {
        "q": "It is a dog.에서 a dog는 문장의 무엇일까요?",
        "options": ["주어", "보어", "목적어", "동사"],
        "answer": 1,
        "explain": "be동사 is 뒤에서 주어 It을 설명하니 보어예요."
      },
      {
        "q": "다음 중 셀 수 없는 명사는 무엇일까요?",
        "options": ["milk", "dog", "book", "apple"],
        "answer": 0,
        "explain": "milk는 물질명사라서 셀 수 없어요. 복수형 milks도 쓰지 않아요."
      },
      {
        "q": "다음 중 명사가 보어로 쓰인 문장은 무엇일까요?",
        "options": ["The teacher is kind.", "She reads a book.", "I love the dog.", "He is a doctor."],
        "answer": 3,
        "explain": "He is a doctor.에서 a doctor는 be동사 뒤에서 He를 설명하는 보어예요."
      },
      {
        "q": "빈칸에 알맞은 것은? She has two ______.",
        "options": ["book", "books", "a book", "bookes"],
        "answer": 1,
        "explain": "둘 이상이면 셀 수 있는 명사에 -s를 붙여 books라고 해요."
      },
      {
        "q": "다음 중 사람·사물·장소·개념의 이름을 나타내는 품사는 무엇일까요?",
        "options": ["동사", "형용사", "명사", "부사"],
        "answer": 2,
        "explain": "사람, 사물, 장소, 개념의 이름은 모두 명사예요."
      }
    ]
  },
  "024": {
    "notes": [
      {
        "text": "대명사는 명사를 대신하는 말이에요. 반복을 피하고 문장을 짧고 {0}하게 만들어요.",
        "blanks": [{ "blank": "자연스럽게", "hint": "ㅈㅇㅅㄹㅇ · 어색하지 않게" }]
      },
      {
        "text": "대명사는 인칭대명사, 지시대명사, {0}대명사, 의문대명사 네 종류예요.",
        "blanks": [{ "blank": "부정", "hint": "ㅂㅈ · 특정하지 않음" }]
      },
      {
        "text": "남자는 he, 여자는 she, 사물은 {0}, 여럿은 they예요.",
        "blanks": [{ "blank": "it", "hint": "iㅌ · 사물 하나" }]
      },
      {
        "text": "어머니 한 명은 he가 아니라 {0}로 받아요. My mother is a teacher. She is busy.",
        "blanks": [{ "blank": "she", "hint": "sㅎ · 여자 한 명" }]
      },
      {
        "text": "지시대명사: 가까우면 this, 멀면 {0}을 써요.",
        "blanks": [{ "blank": "that", "hint": "tㅎㅌ · 저것" }]
      },
      {
        "text": "부정대명사: I have two pens. {0} is red.처럼 특정하지 않은 하나는 one, 몇몇을 뜻하는 말은 {1}이에요.",
        "blanks": [
          { "blank": "One", "hint": "Oㅇ · 하나" },
          { "blank": "some", "hint": "sㅇ · 몇몇" }
        ]
      },
      {
        "text": "의문대명사: 사람이면 {0}, 사물이면 what을 써요.",
        "blanks": [{ "blank": "Who", "hint": "Wㅎ · 누구" }]
      },
      {
        "text": "함정! My shoes are new.는 두 짝이라서 It이 아니라 {0} are nice.처럼 받아요.",
        "blanks": [{ "blank": "They", "hint": "Tㅇ · 여럿" }]
      }
    ],
    "order": [
      { "ko": "이것은 내 가방이야.", "words": ["This", "is", "my", "bag."], "hint": "가까우면 this!" },
      { "ko": "저것은 우리 학교야.", "words": ["That", "is", "my", "school."], "hint": "멀면 that!" },
      { "ko": "그 소년은 내 친구야.", "words": ["That", "boy", "is", "my", "friend."], "hint": "That boy를 He로 받아요!" },
      { "ko": "그는 친절해.", "words": ["He", "is", "kind."], "hint": "남자 한 명은 he!" },
      { "ko": "그녀는 열 살이야.", "words": ["She", "is", "ten."], "hint": "여자 한 명은 she!" },
      { "ko": "그것은 새것이야.", "words": ["It", "is", "new."], "hint": "사물 하나는 it!" },
      { "ko": "그들은 행복해.", "words": ["They", "are", "happy."], "hint": "여럿은 they!" },
      { "ko": "내 신발은 새것이야.", "words": ["My", "shoes", "are", "new."], "hint": "shoes는 두 짝이라 복수!" },
      { "ko": "저 사람은 누구니?", "words": ["Who", "is", "that?"], "hint": "사람을 물을 땐 who!" },
      { "ko": "이것은 무엇이니?", "words": ["What", "is", "this?"], "hint": "사물을 물을 땐 what!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? My sister is a singer. ______ is famous.",
        "options": ["He", "She", "They", "It"],
        "answer": 1,
        "explain": "sister는 여자 한 명이라서 She로 받아요."
      },
      {
        "q": "빈칸에 알맞은 것은? My shoes are new. ______ are nice.",
        "options": ["He", "It", "They", "She"],
        "answer": 2,
        "explain": "shoes는 두 짝, 즉 복수라서 They로 받아요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["The pencil is new. It is new.", "My shoes are new. It is nice.", "The apples are sweet. It is sweet.", "My sister is kind. He is kind."],
        "answer": 0,
        "explain": "pencil은 사물 하나라서 It으로 받아요. 나머지는 복수나 여자를 맞는 대명사로 고쳐야 해요."
      },
      {
        "q": "다음 중 멀리 있는 것을 가리키는 지시대명사는 무엇일까요?",
        "options": ["this", "these", "those", "that"],
        "answer": 3,
        "explain": "가까우면 this, 멀면 that을 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? My mother is a teacher. ______ is busy.",
        "options": ["He", "She", "It", "They"],
        "answer": 1,
        "explain": "mother는 여자 한 명이라서 She로 받아요."
      },
      {
        "q": "빈칸에 알맞은 것은? ______ is that? (저 사람은 누구니?)",
        "options": ["Who", "What", "Where", "How"],
        "answer": 0,
        "explain": "사람이 누구인지 물을 때는 의문대명사 Who를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? The pencil is new. ______ is red.",
        "options": ["He", "She", "They", "It"],
        "answer": 3,
        "explain": "pencil은 사물 하나라서 It으로 받아요."
      },
      {
        "q": "빈칸에 알맞은 것은? This is my pen. ______ is new.",
        "options": ["He", "She", "It", "They"],
        "answer": 2,
        "explain": "pen은 사물 하나라서 It으로 받아요."
      },
      {
        "q": "빈칸에 알맞은 것은? I have two pens. ______ is red.",
        "options": ["Some", "One", "All", "Who"],
        "answer": 1,
        "explain": "두 개 중 특정하지 않은 하나를 가리킬 때 부정대명사 One을 써요."
      },
      {
        "q": "다음 중 대명사의 쓰임으로 알맞은 것은 무엇일까요?",
        "options": ["명사를 대신해서 문장을 길게 만든다", "명사의 성질을 꾸며 준다", "동작의 대상을 나타낸다", "명사를 대신해서 반복을 줄인다"],
        "answer": 3,
        "explain": "대명사는 명사를 대신해서 같은 말의 반복을 줄이고 문장을 짧고 자연스럽게 만들어요."
      }
    ]
  },
  "025": {
    "notes": [
      {
        "text": "동사는 주어의 {0}과 상태를 나타내는 문장의 심장이에요.",
        "blanks": [{ "blank": "동작", "hint": "ㄷㅈ · 움직이는 일" }]
      },
      {
        "text": "동사는 be동사, 일반동사, {0} 세 가족이에요.",
        "blanks": [{ "blank": "조동사", "hint": "ㅈㄷㅅ · 동사를 도와주는 말" }]
      },
      {
        "text": "be동사는 '이다, {0}'라는 뜻이에요. She {1} very kind.처럼 상태나 위치를 나타내요.",
        "blanks": [
          { "blank": "있다", "hint": "ㅇㄷ · 존재를 나타내요" },
          { "blank": "is", "hint": "iㅅ · be동사" }
        ]
      },
      {
        "text": "일반동사는 '~하다'라는 뜻으로 동작과 {0}을 나타내요. She {1} very fast.처럼요.",
        "blanks": [
          { "blank": "마음", "hint": "ㅁㅇ · 좋아하다 같은 느낌" },
          { "blank": "runs", "hint": "rㅇㅅ · run + s" }
        ]
      },
      {
        "text": "조동사는 동사를 도와주는 말이에요. can은 '~할 수 있다', will은 '~할 것이다', {0}은 '꼭 ~해야 한다'예요.",
        "blanks": [{ "blank": "must", "hint": "mㅅㅌ · 꼭 ~해야 한다" }]
      },
      {
        "text": "조동사 뒤에는 무조건 동사{0}이 와요. She can play the piano.",
        "blanks": [{ "blank": "원형", "hint": "ㅇㅎ · -s 없는 기본 모양" }]
      },
      {
        "text": "함정! 한 문장에 동사는 하나예요. be동사와 일반동사를 같이 쓰면 틀려요. I {0} to school.처럼 동사 하나만 써요.",
        "blanks": [{ "blank": "go", "hint": "gㅇ · 가다" }]
      },
      {
        "text": "함정! 동사를 빼먹으면 문장이 안 돼요. I happy는 틀리고 I {0} happy.가 맞아요.",
        "blanks": [{ "blank": "am", "hint": "aㅁ · I의 be동사" }]
      }
    ],
    "order": [
      { "ko": "그는 의사다.", "words": ["He", "is", "a", "doctor."], "hint": "상태는 be동사 is!" },
      { "ko": "나는 행복하다.", "words": ["I", "am", "happy."], "hint": "be동사 am!" },
      { "ko": "그녀는 내 여동생이다.", "words": ["She", "is", "my", "sister."], "hint": "'이다'는 be동사!" },
      { "ko": "그녀는 매우 빨리 달린다.", "words": ["She", "runs", "very", "fast."], "hint": "동작은 일반동사 runs!" },
      { "ko": "우리는 축구를 한다.", "words": ["We", "play", "soccer."], "hint": "동작은 일반동사 play!" },
      { "ko": "나는 피자를 좋아한다.", "words": ["I", "like", "pizza."], "hint": "마음도 일반동사 like!" },
      { "ko": "그는 수영할 수 있다.", "words": ["He", "can", "swim."], "hint": "can 뒤에는 동사원형 swim!" },
      { "ko": "나는 너에게 전화할 것이다.", "words": ["I", "will", "call", "you."], "hint": "will 뒤에는 동사원형 call!" },
      { "ko": "너는 헬멧을 꼭 써야 한다.", "words": ["You", "must", "wear", "a", "helmet."], "hint": "must 뒤에는 동사원형 wear!" },
      { "ko": "그녀는 피아노를 칠 수 있다.", "words": ["She", "can", "play", "the", "piano."], "hint": "조동사 can 뒤에는 동사원형!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? She ______ a teacher.",
        "options": ["is", "am", "are", "be"],
        "answer": 0,
        "explain": "She는 3인칭 단수이고 '이다'라는 상태를 나타내니 be동사 is를 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["She can plays the piano.", "She can playing the piano.", "She can play the piano.", "She cans play the piano."],
        "answer": 2,
        "explain": "조동사 can 뒤에는 동사원형 play가 와요."
      },
      {
        "q": "다음 중 be동사가 들어간 문장은 무엇일까요?",
        "options": ["She runs very fast.", "We play soccer.", "I like pizza.", "He is a doctor."],
        "answer": 3,
        "explain": "is는 '이다'라는 뜻의 be동사예요. 나머지는 모두 일반동사 문장이에요."
      },
      {
        "q": "다음 중 조동사가 들어간 문장은 무엇일까요?",
        "options": ["She runs very fast.", "He can swim.", "I like pizza.", "They are happy."],
        "answer": 1,
        "explain": "can은 동사를 도와주는 조동사예요."
      },
      {
        "q": "빈칸에 알맞은 것은? She can ______ well.",
        "options": ["swim", "swims", "swimming", "to swim"],
        "answer": 0,
        "explain": "조동사 can 뒤에는 동사원형 swim이 와요."
      },
      {
        "q": "다음 중 동사가 빠져서 틀린 문장은 무엇일까요?",
        "options": ["I am happy.", "She is a doctor.", "My brother is tall.", "My brother tall."],
        "answer": 3,
        "explain": "My brother tall.에는 동사가 없어요. My brother is tall.처럼 is를 넣어야 해요."
      },
      {
        "q": "빈칸에 알맞은 것은? You must ______ a helmet.",
        "options": ["wears", "wear", "wearing", "to wear"],
        "answer": 1,
        "explain": "조동사 must 뒤에는 동사원형 wear가 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? He will ______ tomorrow.",
        "options": ["comes", "coming", "come", "to come"],
        "answer": 2,
        "explain": "조동사 will 뒤에는 동사원형 come이 와요."
      },
      {
        "q": "다음 중 '~할 수 있다'를 나타내는 조동사는 무엇일까요?",
        "options": ["can", "will", "must", "is"],
        "answer": 0,
        "explain": "can은 '~할 수 있다'라는 뜻의 조동사예요."
      },
      {
        "q": "빈칸에 알맞은 것은? I ______ happy.",
        "options": ["do", "is", "am", "are"],
        "answer": 2,
        "explain": "I에는 be동사 am을 써서 I am happy.가 돼요."
      }
    ]
  },
  "026": {
    "notes": [
      {
        "text": "형용사는 명사의 성질과 {0}를 나타내요. big, red, cute, happy가 형용사예요.",
        "blanks": [{ "blank": "상태", "hint": "ㅅㅌ · 어떤 형편" }]
      },
      {
        "text": "형용사는 명사 {0}에서 명사를 꾸며요. a cute dog의 cute가 그래요.",
        "blanks": [{ "blank": "앞", "hint": "ㅇㅍ · 명사보다 먼저" }]
      },
      {
        "text": "be동사 뒤에서 주어의 상태를 설명하면 {0} 역할을 해요. I {1} happy처럼요. The flower is beautiful.",
        "blanks": [
          { "blank": "보어", "hint": "ㅂㅇ · 주어를 채워 설명" },
          { "blank": "am", "hint": "aㅁ · I의 be동사" }
        ]
      },
      {
        "text": "감각동사 뒤에도 형용사가 와요. The cake {0} sweet.",
        "blanks": [{ "blank": "tastes", "hint": "tㅇㅅㅅ · taste + s" }]
      },
      {
        "text": "함정! something, anything, nothing 다음에는 형용사가 {0}에 와요. I want something sweet.",
        "blanks": [{ "blank": "뒤", "hint": "ㄷ · 명사 다음" }]
      },
      {
        "text": "함정! 감각동사 뒤에 부사를 쓰면 안 돼요. She looks happily가 아니라 She looks {0}.",
        "blanks": [{ "blank": "happy", "hint": "hㅇㅍ · 행복한" }]
      },
      {
        "text": "함정! 형용사는 명사 없이 혼자 꾸밀 수 없어요. a {0} boy처럼 명사가 꼭 있어야 해요.",
        "blanks": [{ "blank": "happy", "hint": "hㅇㅍ · 행복한" }]
      },
      {
        "text": "The soup {0} delicious.처럼 감각동사 taste 뒤에도 형용사가 와요.",
        "blanks": [{ "blank": "tastes", "hint": "tㅇㅅㅅ · taste + s" }]
      }
    ],
    "order": [
      { "ko": "그것은 아름다운 꽃이다.", "words": ["It", "is", "a", "beautiful", "flower."], "hint": "명사 앞에서 꾸미는 beautiful!" },
      { "ko": "그 꽃은 아름답다.", "words": ["The", "flower", "is", "beautiful."], "hint": "be동사 뒤에서 상태 설명!" },
      { "ko": "그것은 빨간 사과다.", "words": ["It", "is", "a", "red", "apple."], "hint": "red가 apple 앞에서 꾸며요!" },
      { "ko": "나는 행복하다.", "words": ["I", "am", "happy."], "hint": "be동사 뒤 보어!" },
      { "ko": "그 케이크는 달콤한 맛이 난다.", "words": ["The", "cake", "tastes", "sweet."], "hint": "감각동사 taste 뒤에는 형용사!" },
      { "ko": "너는 오늘 피곤해 보인다.", "words": ["You", "look", "tired", "today."], "hint": "감각동사 look 뒤에는 형용사!" },
      { "ko": "그 꽃은 좋은 냄새가 난다.", "words": ["The", "flower", "smells", "good."], "hint": "감각동사 smell 뒤에는 형용사!" },
      { "ko": "나는 달콤한 것을 원한다.", "words": ["I", "want", "something", "sweet."], "hint": "something 뒤에 형용사!" },
      { "ko": "그 개는 귀엽다.", "words": ["The", "dog", "is", "cute."], "hint": "be동사 뒤 보어!" },
      { "ko": "그것은 높은 건물이다.", "words": ["It", "is", "a", "tall", "building."], "hint": "tall이 building을 꾸며요!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? She looks ______ today.",
        "options": ["happily", "happy", "happiness", "happening"],
        "answer": 1,
        "explain": "감각동사 look 뒤에는 부사 happily가 아니라 형용사 happy가 와요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["I want something sweet.", "I want sweet something.", "I want a happy.", "She looks happily."],
        "answer": 0,
        "explain": "something 뒤에는 형용사가 와요. a happy처럼 명사 없이 쓰거나 감각동사 뒤에 부사를 쓰면 틀려요."
      },
      {
        "q": "빈칸에 알맞은 것은? The apple ______ red.",
        "options": ["are", "am", "be", "is"],
        "answer": 3,
        "explain": "The apple은 하나라서 be동사 is를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? The cake tastes ______.",
        "options": ["sweetly", "sweetness", "sweet", "sweeten"],
        "answer": 2,
        "explain": "감각동사 taste 뒤에는 형용사 sweet가 와요."
      },
      {
        "q": "다음 중 형용사가 명사 앞에서 명사를 꾸민 것은 무엇일까요?",
        "options": ["The flower is beautiful.", "It is a beautiful flower.", "The cake tastes sweet.", "I am happy today."],
        "answer": 1,
        "explain": "It is a beautiful flower.에서 beautiful은 명사 flower 앞에서 꾸며요."
      },
      {
        "q": "빈칸에 알맞은 것은? I want something ______.",
        "options": ["coldly", "coldness", "to cold", "cold"],
        "answer": 3,
        "explain": "something 뒤에는 형용사가 와서 something cold가 돼요."
      },
      {
        "q": "'The dog is cute.'에서 cute의 역할은 무엇일까요?",
        "options": ["보어", "주어", "목적어", "동사"],
        "answer": 0,
        "explain": "be동사 is 뒤에서 주어 The dog의 상태를 설명하는 보어예요."
      },
      {
        "q": "빈칸에 알맞은 것은? You look ______.",
        "options": ["tiredly", "tiredness", "tired", "to tired"],
        "answer": 2,
        "explain": "감각동사 look 뒤에는 형용사 tired가 와요."
      },
      {
        "q": "다음 중 형용사가 아닌 것은 무엇일까요?",
        "options": ["big", "quickly", "cute", "happy"],
        "answer": 1,
        "explain": "quickly는 '빠르게'라는 부사예요. big, cute, happy는 형용사예요."
      },
      {
        "q": "'a red apple'에서 red가 꾸며 주는 말은 무엇일까요?",
        "options": ["apple", "red", "a", "it"],
        "answer": 0,
        "explain": "형용사 red가 명사 apple 앞에서 apple을 꾸며 '빨간 사과'라는 뜻을 만들어요."
      }
    ]
  },
  "027": {
    "notes": [
      {
        "text": "부사는 동사, 형용사, 다른 부사를 꾸며요. 문장의 {0} 같은 말이에요.",
        "blanks": [{ "blank": "조미료", "hint": "ㅈㅁㄹ · 맛을 더해 줘요" }]
      },
      {
        "text": "She speaks English {0}.에서 이 말이 동사 speaks를 꾸며요.",
        "blanks": [{ "blank": "slowly", "hint": "sㄹㅇ · slow + ly" }]
      },
      {
        "text": "부사는 장소, 시간, 빈도, {0} 네 갈래로 나뉘어요.",
        "blanks": [{ "blank": "정도", "hint": "ㅈㄷ · 얼마나" }]
      },
      {
        "text": "부사는 형용사에 -ly를 붙여 만들어요. slow는 slowly, loud는 {0}가 돼요.",
        "blanks": [{ "blank": "loudly", "hint": "lㅇㄷㄹ · loud + ly" }]
      },
      {
        "text": "happy처럼 자음 + y로 끝나면 y를 i로 바꾸고 -ly를 붙여 {0}가 돼요. careful은 {1}가 돼요.",
        "blanks": [
          { "blank": "happily", "hint": "hㅇㅍㄹ · happy + ly" },
          { "blank": "carefully", "hint": "cㅇㅍㄹ · careful + ly" }
        ]
      },
      {
        "text": "함정! be동사 뒤에는 부사가 아니라 형용사가 와요. She is {0}.",
        "blanks": [{ "blank": "beautiful", "hint": "bㅇㅌㅍ · 아름다운" }]
      },
      {
        "text": "함정! 부사로 쓸 때 -ly를 붙이지 않는 말도 있어요. She runs {0}.처럼 빠르다는 그대로 부사예요. He studies {1}.처럼 열심히도 -ly 없이 그대로 써요.",
        "blanks": [
          { "blank": "fast", "hint": "fㅅㅌ · 빠르게" },
          { "blank": "hard", "hint": "hㄹㄷ · 열심히" }
        ]
      },
      {
        "text": "good은 형용사, 동사를 꾸밀 땐 {0}을 써요.",
        "blanks": [{ "blank": "well", "hint": "wㅇㄹ · 잘" }]
      }
    ],
    "order": [
      { "ko": "그녀는 영어를 천천히 말한다.", "words": ["She", "speaks", "English", "slowly."], "hint": "동사 speaks를 꾸미는 부사 slowly!" },
      { "ko": "그녀는 빠르게 달린다.", "words": ["She", "runs", "fast."], "hint": "fast는 그대로 부사!" },
      { "ko": "그는 크게 말한다.", "words": ["He", "speaks", "loudly."], "hint": "loud + ly = loudly!" },
      { "ko": "그들은 천천히 걷는다.", "words": ["They", "walk", "slowly."], "hint": "slow + ly = slowly!" },
      { "ko": "그녀는 매우 키가 크다.", "words": ["She", "is", "very", "tall."], "hint": "very가 tall을 꾸며요!" },
      { "ko": "그는 정말 친절하다.", "words": ["He", "is", "really", "kind."], "hint": "really가 kind를 꾸며요!" },
      { "ko": "그는 매우 빨리 달린다.", "words": ["He", "runs", "very", "fast."], "hint": "very가 fast를 꾸며요!" },
      { "ko": "그녀는 항상 미소 짓는다.", "words": ["She", "always", "smiles."], "hint": "always는 빈도 부사!" },
      { "ko": "그들은 여기에 산다.", "words": ["They", "live", "here."], "hint": "here는 장소 부사!" },
      { "ko": "그녀는 피아노를 아름답게 친다.", "words": ["She", "plays", "the", "piano", "beautifully."], "hint": "beautiful + ly = beautifully!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? She sings ______.",
        "options": ["good", "goodly", "well", "goodness"],
        "answer": 2,
        "explain": "동사 sings를 꾸미는 부사 well을 써요. good은 형용사예요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["She is kindly.", "It tastes sweet.", "He speaks friendly.", "She sings well."],
        "answer": 1,
        "explain": "감각동사 taste 뒤에는 형용사 sweet가 와요. kindly, friendly는 형용사이고 She sings well.이 맞아요."
      },
      {
        "q": "빈칸에 알맞은 것은? This soup tastes ______.",
        "options": ["good", "well", "goodly", "goodness"],
        "answer": 0,
        "explain": "감각동사 taste 뒤에는 형용사 good이 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? He runs very ______.",
        "options": ["fastly", "faster", "fasting", "fast"],
        "answer": 3,
        "explain": "fast는 -ly를 붙이지 않고 그대로 부사로 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? She speaks English ______.",
        "options": ["slow", "slowly", "slowness", "slowing"],
        "answer": 1,
        "explain": "동사 speaks를 꾸미니 형용사 slow에 -ly를 붙인 부사 slowly를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? She is ______.",
        "options": ["beautifully", "beauty", "beautify", "beautiful"],
        "answer": 3,
        "explain": "be동사 is 뒤에는 부사가 아니라 형용사 beautiful이 와요."
      },
      {
        "q": "빈칸에 알맞은 것은? She ______ smiles.",
        "options": ["very", "here", "always", "fastly"],
        "answer": 2,
        "explain": "always는 '항상'이라는 빈도 부사예요."
      },
      {
        "q": "빈칸에 알맞은 것은? He studies ______.",
        "options": ["hard", "hardly", "hardness", "harding"],
        "answer": 0,
        "explain": "hard는 '열심히'라는 뜻으로 -ly 없이 그대로 부사예요."
      },
      {
        "q": "다음 중 -ly로 끝나지만 부사가 아니라 형용사인 것은 무엇일까요?",
        "options": ["slowly", "friendly", "loudly", "quietly"],
        "answer": 1,
        "explain": "friendly는 '다정한'이라는 형용사예요. She is friendly.처럼 써요."
      },
      {
        "q": "다음 중 부사가 꾸며 주지 않는 것은 무엇일까요?",
        "options": ["동사", "형용사", "명사", "다른 부사"],
        "answer": 2,
        "explain": "부사는 동사, 형용사, 다른 부사를 꾸며요. 명사는 형용사가 꾸며요."
      }
    ]
  },
  "028": {
    "notes": [
      {
        "text": "전치사는 명사 {0}에서 위치, 시간, 방향을 알려 주는 말이에요. on the desk, at 7 o'clock, to school.",
        "blanks": [{ "blank": "앞", "hint": "ㅇㅍ · 명사보다 먼저" }]
      },
      {
        "text": "전치사 + 명사 = {0}예요. on the desk는 '책상 위', in the box는 '상자 안'이에요.",
        "blanks": [{ "blank": "전치사구", "hint": "ㅈㅊㅅㄱ · 한 덩어리" }]
      },
      {
        "text": "위치: The book is {0} the desk. The cat is {1} the box. The dog is {2} the tree.",
        "blanks": [
          { "blank": "on", "hint": "ㅇㄴ · 위에" },
          { "blank": "in", "hint": "ㅇㄴ · 안에" },
          { "blank": "under", "hint": "ㅇㄷ · 아래에" }
        ]
      },
      {
        "text": "시간: I get up {0} 7 o'clock. It snows {1} winter. 특정한 날 앞에는 {2}를 써요.",
        "blanks": [
          { "blank": "at", "hint": "aㅌ · 시각 앞" },
          { "blank": "in", "hint": "ㅇㄴ · 계절 앞" },
          { "blank": "on", "hint": "ㅇㄴ · 특정한 날 앞" }
        ]
      },
      {
        "text": "방향: I go {0} school.은 '학교로 가요', I am from Korea.는 '한국에서 왔어요'예요.",
        "blanks": [{ "blank": "to", "hint": "tㅇ · ~로" }]
      },
      {
        "text": "전치사구는 동사를 꾸며요. I study {0} the library.",
        "blanks": [{ "blank": "in", "hint": "ㅇㄴ · 안에" }]
      },
      {
        "text": "전치사구는 명사도 꾸며요. The book {0} the desk is mine.",
        "blanks": [{ "blank": "on", "hint": "ㅇㄴ · 위에" }]
      },
      {
        "text": "함정! 전치사 뒤에는 명사나 목적격 대명사가 와요. Look at {0}!",
        "blanks": [{ "blank": "me", "hint": "mㅇ · 나를, 나와" }]
      }
    ],
    "order": [
      { "ko": "책은 책상 위에 있다.", "words": ["The", "book", "is", "on", "the", "desk."], "hint": "위는 on!" },
      { "ko": "고양이는 상자 안에 있다.", "words": ["The", "cat", "is", "in", "the", "box."], "hint": "안은 in!" },
      { "ko": "그 개는 나무 아래에 있다.", "words": ["The", "dog", "is", "under", "the", "tree."], "hint": "아래는 under!" },
      { "ko": "나는 7시에 일어난다.", "words": ["I", "get", "up", "at", "7", "o'clock."], "hint": "시각 앞에는 at!" },
      { "ko": "겨울에는 눈이 온다.", "words": ["It", "snows", "in", "winter."], "hint": "계절 앞에는 in!" },
      { "ko": "나는 학교로 간다.", "words": ["I", "go", "to", "school."], "hint": "방향 ~로는 to!" },
      { "ko": "그녀는 부산에서 왔다.", "words": ["She", "is", "from", "Busan."], "hint": "~에서 왔다는 from!" },
      { "ko": "나는 내 친구와 논다.", "words": ["I", "play", "with", "my", "friend."], "hint": "~와 함께는 with!" },
      { "ko": "나는 도서관에서 공부한다.", "words": ["I", "study", "in", "the", "library."], "hint": "장소 앞 전치사 in!" },
      { "ko": "책상 위의 책은 내 것이다.", "words": ["The", "book", "on", "the", "desk", "is", "mine."], "hint": "on the desk가 book을 꾸며요!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? We have a test ______ my birthday.",
        "options": ["at", "in", "to", "on"],
        "answer": 3,
        "explain": "특정한 날 앞에는 on을 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? The cat is ______ the box.",
        "options": ["on", "in", "under", "to"],
        "answer": 1,
        "explain": "상자 안에 있으니 in을 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? I get up ______ seven o'clock.",
        "options": ["on", "in", "at", "to"],
        "answer": 2,
        "explain": "시각 앞에는 at을 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["The book on the desk is mine.", "Come with I to the park.", "I like in the box very much.", "This gift is for he today."],
        "answer": 0,
        "explain": "on the desk가 book을 꾸미는 바른 문장이에요. 전치사 뒤에는 me, him 같은 목적격이 오고, 목적어 자리에 전치사구만 혼자 올 수 없어요."
      },
      {
        "q": "빈칸에 알맞은 것은? It snows ______ winter.",
        "options": ["at", "on", "to", "in"],
        "answer": 3,
        "explain": "계절 앞에는 in을 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? I go ______ school.",
        "options": ["to", "at", "on", "with"],
        "answer": 0,
        "explain": "~로 간다는 방향을 나타내는 to를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? She is ______ Busan.",
        "options": ["to", "from", "at", "with"],
        "answer": 1,
        "explain": "'~에서 왔다'는 from을 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? Come with ______.",
        "options": ["I", "he", "me", "my"],
        "answer": 2,
        "explain": "전치사 뒤에는 목적격 대명사 me를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? I study ______ the library.",
        "options": ["on", "to", "at", "in"],
        "answer": 3,
        "explain": "도서관 안에서 공부하니 in the library라고 해요."
      },
      {
        "q": "다음 중 전치사구가 명사를 꾸미는 문장은 무엇일까요?",
        "options": ["The book is on the desk today.", "The book on the desk is mine.", "I study in the library.", "She runs in the park now."],
        "answer": 1,
        "explain": "The book on the desk에서 on the desk가 명사 book 뒤에서 book을 꾸며요."
      }
    ]
  },
  "029": {
    "notes": [
      {
        "text": "접속사는 단어와 단어, 구와 구, 절과 절을 잇는 {0}예요. bread and milk의 and가 그래요.",
        "blanks": [{ "blank": "다리", "hint": "ㄷㄹ · 이어 주는 역할" }]
      },
      {
        "text": "'그리고'로 앞뒤를 보태요. I like red {0} blue.처럼요.",
        "blanks": [{ "blank": "and", "hint": "aㄴㄷ · 그리고" }]
      },
      {
        "text": "'하지만'은 앞뒤가 {0}일 때 쓰는 말이에요. I called him, {1} he didn't answer.처럼요.",
        "blanks": [
          { "blank": "반대", "hint": "ㅂㄷ · 서로 다름" },
          { "blank": "but", "hint": "bㅌ · 하지만" }
        ]
      },
      {
        "text": "'또는, 아니면'으로 {0}을 나타내요. You can call me {1} text me.처럼요.",
        "blanks": [
          { "blank": "선택", "hint": "ㅅㅌ · 하나를 고름" },
          { "blank": "or", "hint": "oㄹ · 또는" }
        ]
      },
      {
        "text": "because는 {0}를 알려 주는 '왜냐하면'이에요. because 뒤에는 주어와 동사가 있는 절이 와요.",
        "blanks": [{ "blank": "이유", "hint": "ㅇㅇ · 왜인지" }]
      },
      {
        "text": "when은 '~할 때'로 {0}을 이어요. When I arrived, he smiled.",
        "blanks": [{ "blank": "시간", "hint": "ㅅㄱ · 때" }]
      },
      {
        "text": "함정! 이유를 나타내는 접속사와 그래서라는 말을 한 문장에 둘 다 쓰면 안 돼요. Because I was tired, I slept. 또는 I was tired, {0} I slept.",
        "blanks": [{ "blank": "so", "hint": "sㅇ · 그래서" }]
      },
      {
        "text": "and, but, or 앞뒤는 같은 모양으로 맞춰요. I like swimming and {0}처럼 둘 다 -ing!",
        "blanks": [{ "blank": "running", "hint": "rㅇㄴㅇ · run + ing" }]
      }
    ],
    "order": [
      { "ko": "나는 빨간색과 파란색을 좋아한다.", "words": ["I", "like", "red", "and", "blue."], "hint": "보태는 and!" },
      { "ko": "그녀는 노래하고 춤을 춘다.", "words": ["She", "sings", "and", "dances."], "hint": "동사와 동사를 and로!" },
      { "ko": "그는 어리지만 매우 강하다.", "words": ["He", "is", "young", "but", "very", "strong."], "hint": "반대는 but!" },
      { "ko": "커피 아니면 차?", "words": ["Coffee", "or", "tea?"], "hint": "고르는 or!" },
      { "ko": "비가 와서 나는 집에 있었다.", "words": ["I", "stayed", "home", "because", "it", "rained."], "hint": "이유는 because!" },
      { "ko": "나는 그가 친절해서 그를 좋아한다.", "words": ["I", "like", "him", "because", "he", "is", "kind."], "hint": "because 뒤에는 주어 + 동사!" },
      { "ko": "내가 도착했을 때 그는 미소 지었다.", "words": ["When", "I", "arrived,", "he", "smiled."], "hint": "when이 앞에 오면 쉼표!" },
      { "ko": "나는 그를 봤을 때 행복했다.", "words": ["I", "was", "happy", "when", "I", "saw", "him."], "hint": "when이 뒤에 오면 쉼표 없이!" },
      { "ko": "나는 피곤해서 잠자리에 들었다.", "words": ["I", "went", "to", "bed", "because", "I", "was", "tired."], "hint": "이유는 because!" },
      { "ko": "나는 빵과 우유를 좋아한다.", "words": ["I", "like", "bread", "and", "milk."], "hint": "단어와 단어를 and로!" }
    ],
    "quiz": [
      {
        "q": "빈칸에 알맞은 것은? I called him, ______ he didn't answer.",
        "options": ["and", "but", "or", "so"],
        "answer": 1,
        "explain": "대답이 없었으니 앞뒤가 반대라서 '하지만'을 뜻하는 but을 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["Because I was tired, so I slept.", "I was tired because so I slept.", "Because I was tired, I slept.", "I was tired, because I slept so."],
        "answer": 2,
        "explain": "because와 so는 한 문장에 함께 쓰지 않아요. Because I was tired, I slept. 또는 I was tired, so I slept.가 맞아요."
      },
      {
        "q": "빈칸에 알맞은 것은? Coffee ______ tea?",
        "options": ["and", "but", "so", "or"],
        "answer": 3,
        "explain": "둘 중 하나를 고르는 선택이라서 or를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? I like bread ______ milk.",
        "options": ["and", "but", "or", "because"],
        "answer": 0,
        "explain": "앞뒤를 보태는 '그리고'라서 and를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? I went to bed ______ I was tired.",
        "options": ["and", "because", "but", "or"],
        "answer": 1,
        "explain": "이유를 나타내니 because를 써요."
      },
      {
        "q": "다음 중 어법상 알맞은 문장은 무엇일까요?",
        "options": ["I like swimming and run.", "She sings and dance.", "He is young but strongly.", "He is young but very strong."],
        "answer": 3,
        "explain": "and, but 앞뒤는 같은 모양이어야 해요. swimming and running, sings and dances, young but strong이 맞아요."
      },
      {
        "q": "빈칸에 알맞은 것은? ______ I arrived, he smiled.",
        "options": ["Because", "But", "When", "And"],
        "answer": 2,
        "explain": "'~할 때'라는 시간을 나타내니 When을 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? She sings ______ dances.",
        "options": ["and", "but", "or", "because"],
        "answer": 0,
        "explain": "동사와 동사를 보태니 and를 써요."
      },
      {
        "q": "빈칸에 알맞은 것은? I was happy ______ I saw him.",
        "options": ["and", "when", "but", "so"],
        "answer": 1,
        "explain": "'그를 봤을 때'라는 시간을 나타내니 when을 써요."
      },
      {
        "q": "다음 중 단어와 단어를 이어 주는 접속사가 쓰인 문장은 무엇일까요?",
        "options": ["I called him, and he went out.", "Because it rained, I stayed in.", "I like red and blue very much.", "When I got home, I slept."],
        "answer": 2,
        "explain": "I like red and blue.에서 and는 red와 blue라는 단어와 단어를 이어요. 나머지는 절과 절을 이어요."
      }
    ]
  },
  "030": {
    "notes": [
      {
        "text": "구는 주어와 동사 {0} 뜻을 보태 주는 덩어리예요. in the park, a cute dog.",
        "blanks": [{ "blank": "없이", "hint": "ㅇㅇ · 주어와 동사가 없어요" }]
      },
      {
        "text": "절은 주어와 동사가 {0} 있는 단위예요. he plays, I am happy.",
        "blanks": [{ "blank": "모두", "hint": "ㅁㄷ · 둘 다" }]
      },
      {
        "text": "구인지 절인지 헷갈리면 주어와 {0}가 있는지 먼저 찾아봐요.",
        "blanks": [{ "blank": "동사", "hint": "ㄷㅅ · 주어의 동작" }]
      },
      {
        "text": "the tall boy in the park는 길어도 주어와 동사가 없으니 {0}예요.",
        "blanks": [{ "blank": "구", "hint": "ㄱ · 주어와 동사가 없는 덩어리" }]
      },
      {
        "text": "when I arrived는 I arrived처럼 주어와 동사가 있으니 {0}예요.",
        "blanks": [{ "blank": "절", "hint": "ㅈ · 주어와 동사가 있는 단위" }]
      },
      {
        "text": "when I arrived, because it rained는 절이지만 혼자 쓰면 어색해요. {0}에 붙어야 큰 문장이 돼요.",
        "blanks": [{ "blank": "주절", "hint": "ㅈㅈ · 중심이 되는 절" }]
      },
      {
        "text": "after lunch는 구, after we ate lunch는 {0}예요.",
        "blanks": [{ "blank": "절", "hint": "ㅈ · 주어와 동사가 있는 단위" }]
      },
      {
        "text": "when I arrived, I was tired.에는 절이 {0} 개 있고, I think that she is right.에서 she is right는 {1}이에요.",
        "blanks": [
          { "blank": "두", "hint": "ㄷ · 하나, 둘" },
          { "blank": "종속절", "hint": "ㅈㅅㅈ · 주절에 붙은 절" }
        ]
      }
    ],
    "order": [
      { "ko": "나는 공원에서 축구를 한다.", "words": ["I", "play", "soccer", "in", "the", "park."], "hint": "in the park는 구!" },
      { "ko": "집에 도착했을 때 나는 샤워를 했다.", "words": ["When", "I", "got", "home,", "I", "took", "a", "shower."], "hint": "When I got home도 절!" },
      { "ko": "나는 그녀가 맞다고 생각한다.", "words": ["I", "think", "that", "she", "is", "right."], "hint": "she is right는 종속절!" },
      { "ko": "나는 공원에 있는 키 큰 소년을 본다.", "words": ["I", "see", "the", "tall", "boy", "in", "the", "park."], "hint": "in the park는 구!" },
      { "ko": "그는 논다.", "words": ["He", "plays."], "hint": "주어 He, 동사 plays라서 절!" },
      { "ko": "나는 행복하다.", "words": ["I", "am", "happy."], "hint": "주어와 동사가 다 있는 절!" },
      { "ko": "그것은 귀여운 강아지다.", "words": ["It", "is", "a", "cute", "dog."], "hint": "a cute dog는 구!" },
      { "ko": "그것은 매우 빠르다.", "words": ["It", "is", "very", "fast."], "hint": "very fast는 구!" },
      { "ko": "나는 점심 후에 산책한다.", "words": ["I", "take", "a", "walk", "after", "lunch."], "hint": "after lunch는 구!" },
      { "ko": "비가 와서 나는 집에 있었다.", "words": ["I", "stayed", "home", "because", "it", "rained."], "hint": "because it rained는 절!" }
    ],
    "quiz": [
      {
        "q": "다음 중 절은 무엇일까요?",
        "options": ["a cute dog", "in the park", "he plays", "very fast"],
        "answer": 2,
        "explain": "he는 주어, plays는 동사라서 절이에요. 나머지는 주어와 동사가 없어요."
      },
      {
        "q": "빈칸에 알맞은 것은? on the desk는 주어와 동사가 없으니 ______.",
        "options": ["구이다", "절이다", "문장이다", "동사이다"],
        "answer": 0,
        "explain": "주어와 동사가 없으면 뜻을 보태 주는 구예요."
      },
      {
        "q": "빈칸에 알맞은 것은? because it rained는 주어 it과 동사 rained가 있으니 ______.",
        "options": ["구이다", "절이다", "전치사이다", "부사이다"],
        "answer": 1,
        "explain": "주어와 동사가 모두 있으니 절이에요."
      },
      {
        "q": "다음 중 설명이 바르게 된 것은 무엇일까요?",
        "options": ["in the morning은 절이다.", "after lunch는 절이다.", "when I arrived는 구이다.", "after lunch는 구이다."],
        "answer": 3,
        "explain": "after lunch는 주어와 동사가 없어서 구예요. in the morning도 구, when I arrived는 절이에요."
      },
      {
        "q": "빈칸에 알맞은 것은? the tall boy in the park는 길지만 주어와 동사가 없으니 ______.",
        "options": ["구이다", "절이다", "주절이다", "종속절이다"],
        "answer": 0,
        "explain": "길어도 주어와 동사가 없으면 그냥 구예요."
      },
      {
        "q": "다음 중 구와 절이 바르게 짝지어진 것은 무엇일까요?",
        "options": ["after lunch - 절", "when I arrived - 구", "in the morning - 구", "because it rained - 구"],
        "answer": 2,
        "explain": "in the morning은 주어와 동사가 없어서 구예요. when I arrived와 because it rained는 절이에요."
      },
      {
        "q": "빈칸에 알맞은 것은? 구는 주어와 동사가 ______ 뜻을 보태 주는 덩어리이다.",
        "options": ["모두 있는", "하나만 있는", "두 개 있는", "하나도 없는"],
        "answer": 3,
        "explain": "구에는 주어와 동사가 하나도 없어요. 절에는 주어와 동사가 모두 있어요."
      },
      {
        "q": "빈칸에 알맞은 것은? When I got home, I took a shower.에는 절이 몇 개 있을까요?",
        "options": ["1개", "2개", "3개", "4개"],
        "answer": 1,
        "explain": "When I got home과 I took a shower, 두 개의 절이 모여 한 문장을 이뤄요."
      },
      {
        "q": "빈칸에 알맞은 것은? I think that she is right.에서 she is right는 무엇일까요?",
        "options": ["주어", "구", "종속절", "부사"],
        "answer": 2,
        "explain": "I think가 주절이고, that 뒤의 she is right는 주절에 붙은 종속절이에요."
      },
      {
        "q": "다음 중 주어와 동사가 모두 있는 것은 무엇일까요?",
        "options": ["when morning came", "in the park", "a cute dog", "after lunch"],
        "answer": 0,
        "explain": "when morning came은 주어 morning과 동사 came이 있어서 절이에요."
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
