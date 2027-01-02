-- A lesson on how "I" changes with the speaker, with its flashcards and quiz.
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-i-and-you', 'i-and-you', 'Saying "I": Men and Women', 'beginner', 'Everyday Phrases', 'ผม or ฉัน: the word for "I" changes with who is speaking.', 6, '["Recognise 12 Thai words and phrases", "Say them aloud using the romanisation", "Check yourself with the flashcards and quiz"]', '["everyday phrases"]', '2027-01-02', 'Thai has different words for **I**, and the one you use depends on **who is speaking**, not on who you are talking to. The polite ending follows the same rule.

## I, for men and for women

| Who is speaking | I | Polite ending |
|---|---|---|
| A man | **ผม** (phǒm) | **ครับ** (khráp) |
| A woman | **ฉัน** (chán), or **ดิฉัน** (dì-chán) when formal | **ค่ะ** (khâ), **คะ** (khá) in questions |

You will also hear **เรา** (rao) between friends, and **หนู** (nǔu) from young women speaking to older people. **คุณ** (khun) means "you" for everyone.

## Phrases

| Thai | Say it | Meaning |
|---|---|---|
| ผม | phǒm | I, me (said by a man) |
| ฉัน | chán | I, me (said by a woman, everyday) |
| ดิฉัน | dì-chán | I, me (said by a woman, formal) |
| เรา | rao | I or we (casual, anyone) |
| หนู | nǔu | I (a young woman speaking to an elder) |
| คุณ | khun | you (polite) |
| ผมชื่อ | phǒm chûue | My name is… (said by a man) |
| ฉันชื่อ | chán chûue | My name is… (said by a woman) |
| ผมไม่เข้าใจครับ | phǒm mâi khâo jai khráp | I don''t understand (said by a man) |
| ฉันไม่เข้าใจค่ะ | chán mâi khâo jai khâ | I don''t understand (said by a woman) |
| ของผม | khǎwng phǒm | my, mine (said by a man) |
| ของฉัน | khǎwng chán | my, mine (said by a woman) |

Thais often drop "I" altogether when it is clear who is meant.', 1, '2027-01-02T00:00:00.000Z', '2027-01-02T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-i-and-you', 'i-and-you', '[{"id": "i-and-you-1", "front": "ผม", "back": "I, me (said by a man)", "phonetic": "phǒm"}, {"id": "i-and-you-2", "front": "ฉัน", "back": "I, me (said by a woman, everyday)", "phonetic": "chán"}, {"id": "i-and-you-3", "front": "ดิฉัน", "back": "I, me (said by a woman, formal)", "phonetic": "dì-chán"}, {"id": "i-and-you-4", "front": "เรา", "back": "I or we (casual, anyone)", "phonetic": "rao"}, {"id": "i-and-you-5", "front": "หนู", "back": "I (a young woman speaking to an elder)", "phonetic": "nǔu"}, {"id": "i-and-you-6", "front": "คุณ", "back": "you (polite)", "phonetic": "khun"}, {"id": "i-and-you-7", "front": "ผมชื่อ", "back": "My name is… (said by a man)", "phonetic": "phǒm chûue"}, {"id": "i-and-you-8", "front": "ฉันชื่อ", "back": "My name is… (said by a woman)", "phonetic": "chán chûue"}, {"id": "i-and-you-9", "front": "ผมไม่เข้าใจครับ", "back": "I don''t understand (said by a man)", "phonetic": "phǒm mâi khâo jai khráp"}, {"id": "i-and-you-10", "front": "ฉันไม่เข้าใจค่ะ", "back": "I don''t understand (said by a woman)", "phonetic": "chán mâi khâo jai khâ"}, {"id": "i-and-you-11", "front": "ของผม", "back": "my, mine (said by a man)", "phonetic": "khǎwng phǒm"}, {"id": "i-and-you-12", "front": "ของฉัน", "back": "my, mine (said by a woman)", "phonetic": "khǎwng chán"}]', 1, '2027-01-02T00:00:00.000Z', '2027-01-02T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-i-and-you', 'i-and-you', 'Saying "I": Men and Women', '[{"id": "q1", "kind": "multiple-choice", "prompt": "How do you say \"I, me (said by a man)\"?", "options": ["ฉัน", "ผม", "คุณ", "หนู"], "answer": "ผม", "explanation": "ผม (phǒm): I, me (said by a man)"}, {"id": "q2", "kind": "multiple-choice", "prompt": "How do you say \"I, me (said by a woman, everyday)\"?", "options": ["ฉัน", "ผม", "คุณ", "เรา"], "answer": "ฉัน", "explanation": "ฉัน (chán): I, me (said by a woman, everyday)"}, {"id": "q3", "kind": "multiple-choice", "prompt": "What does ดิฉัน mean?", "options": ["I, me (said by a woman, formal)", "I, me (said by a man)", "you (polite)", "I or we (casual, anyone)"], "answer": "I, me (said by a woman, formal)", "explanation": "ดิฉัน (dì-chán): I, me (said by a woman, formal)"}, {"id": "q4", "kind": "multiple-choice", "prompt": "What does คุณ mean?", "options": ["you (polite)", "I, me (said by a man)", "my, mine (said by a man)", "I or we (casual, anyone)"], "answer": "you (polite)", "explanation": "คุณ (khun): you (polite)"}, {"id": "q5", "kind": "multiple-choice", "prompt": "A man says \"My name is…\". Which is right?", "options": ["ฉันชื่อ", "ผมชื่อ", "คุณชื่อ", "หนูชื่อ"], "answer": "ผมชื่อ", "explanation": "ผมชื่อ (phǒm chûue): My name is… (said by a man)"}, {"id": "q6", "kind": "multiple-choice", "prompt": "A woman says \"I don''t understand\". Which is right?", "options": ["ผมไม่เข้าใจครับ", "ฉันไม่เข้าใจค่ะ", "คุณไม่เข้าใจ", "ของฉัน"], "answer": "ฉันไม่เข้าใจค่ะ", "explanation": "ฉันไม่เข้าใจค่ะ (chán mâi khâo jai khâ): I don''t understand (said by a woman)"}, {"id": "q7", "kind": "multiple-choice", "prompt": "What does ของผม mean?", "options": ["my, mine (said by a man)", "my, mine (said by a woman)", "you (polite)", "I or we (casual, anyone)"], "answer": "my, mine (said by a man)", "explanation": "ของผม (khǎwng phǒm): my, mine (said by a man)"}]', 1, '2027-01-02T00:00:00.000Z', '2027-01-02T00:00:00.000Z');
