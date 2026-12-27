/* 중학 영문법 238 — 4단계 학습 데이터 (무료 체험 13편: P01 · P02 · 001~010 · S01)
 * 강의 대본(work/grammar_app_videos/lessons/{code}/script/)의 내용·예문·설명을 바탕으로 제작.
 * - notes : 노트 빈칸 채우기 (6~8줄 · 빈칸 8~12개). text의 {0} {1} … 자리에 blanks[i]가 들어감.
 *           각 빈칸 = { blank: 정답, hint: 초성·짧은 힌트, accept?: 함께 인정할 답(선택) }
 * - order : 어순 배열 정확히 10문제. { ko: 한국어 뜻, words: 올바른 순서의 단어 토큰, hint: 힌트 }
 * - quiz  : 4지선다 정확히 10문제. { q, options: [보기 4개], answer: 0..3, explain: 해설 }
 * 규칙: 학생용 영어 예문에 사람 이름 금지(가족·역할·대명사만) · 3연속 동일 정답 금지 · 독립 문항.
 * 검증: python3 work/grammar_app_study_tools/validate_study.py
 * 나머지 225편은 준비 중이며 가짜 문제를 넣지 않는다. */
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
