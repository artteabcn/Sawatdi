INSERT INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('9f831938-84a3-403b-b37b-4160741a089c', 'greetings', 'Greetings & Farewells', 'beginner', 'Everyday Phrases', 'Master the most common ways to say hello, thank you, and goodbye in Thai.', 12, '["Recognise the five tones through greeting intonation","Pronounce sawatdee with the correct rising tone","Distinguish formal and casual farewells"]', '["greetings","polite","pronunciation"]', '2026-08-01', '## Why greetings matter

Thai greetings carry politeness particles (ครับ / **khrap** for male speakers, **kha** for female) that signal respect. Getting the tone right matters more than vocabulary.

### Core phrases

- **สวัสดี** (saa-wàt-dee) — Hello / Goodbye
- **ขอบคุณ** (kòrp-khun) — Thank you
- **เชียวหลอย** (chên-loi) — Goodbye (sending off)
- **รากาเราียนดีครับ** — Nice to meet you

> Tip: the polite particle comes **last** and is spoken softly with a gentle lengthening.', 1, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('fd77612e-eab2-4a3c-9cc5-42238b87c7ed', 'tones', 'The Five Tones', 'beginner', 'Pronunciation', 'Thai distinguishes meaning purely through tone. Learn the five contours and how to perceive them.', 15, '["Hear the difference between mid and high tone","Produce a clear falling tone on monosyllables","Avoid English-style pitch drift"]', '["tones","pronunciation","listening"]', '2026-08-01', '## The five tones

| Tone | Contour | Example | Meaning |
|------|---------|---------|---------|
| Mid  | flat     | **māa**  | dog |
| Low  | falling-start | **màa** | horse |
| Falling | sharp drop | **mâa** | dog (formal) |
| High | rising to peak | **máa** | come |
| Rising | low→high | **mǐa** | (no common) |

Minimal-pair drills are the fastest path to internalising these contours.', 2, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('f08a764b-1f36-4d21-bdd9-7c8d88a28077', 'greetings', '[{"id":"g1","front":"สวัสดี","back":"Hello / Goodbye","phonetic":"saa-wàt-dee","examples":["สวัสดีครับ"]},{"id":"g2","front":"ขอบคุณ","back":"Thank you","phonetic":"kòrp-khun","examples":["ขอบคุณมากครับ"]},{"id":"g3","front":"ใช่","back":"Yes / to use","phonetic":"châi"},{"id":"g4","front":"ไม่","back":"No / not","phonetic":"mâi"},{"id":"g5","front":"ขอบโทษ","back":"Sorry / excuse me","phonetic":"kòr-thôht"},{"id":"g6","front":"ระบบตลาด","back":"Excuse me (getting attention)","phonetic":"rá-bàb dìt-làat"}]', 0, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('145a27b0-3883-40b5-86da-703f3f4e1007', 'greetings', 'Greetings Mini-Quiz', '[{"id":"q1","kind":"multiple-choice","prompt":"Which word means ''Hello'' in Thai?","options":["ขอบคุณ","สวัสดี","ไม่","ใช่"],"answer":"สวัสดี","explanation":"saa-wàt-dee is the all-purpose greeting and farewell."},{"id":"q2","kind":"true-false","prompt":"''kòrp-khun'' means Thank you.","answer":"true"},{"id":"q3","kind":"type-answer","prompt":"Type the Thai polite particle used by male speakers (romanized).","answer":"khrap"}]', 0, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('7e464fd0-c0be-46f7-8e3d-831f0f67ac80', 'soup_kitchen', 'Restaurant', 4, 0, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('3b579250-464f-4834-8724-bfbc9b999bcd', 'medical_services', 'Hospital', 2, 1, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('6ce309fb-f59f-48a6-ba0c-85c3939020d9', 'bed', 'Hotel', 3, 2, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('cd594670-d7d3-406f-b1d3-d9fe860c3a9a', 'directions_car', 'Taxi', 5, 3, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('0030b5e2-2e98-4168-85e2-1921685a6e1c', 'shopping_bag', 'Shopping', 6, 4, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('0589bdb5-b31c-4d64-a33c-646095ecfb66', 'favorite', 'Dating', 3, 5, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('056e3ad5-b424-4182-964a-7ad2cd08d71c', 'vpn_key', 'Renting', 4, 6, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('012ed688-af60-41b3-b371-43fcd5bd1e74', 'account_balance', 'Bank', 2, 7, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('1134e560-8947-48ff-85df-46aa4314b239', 'groups', 'Family', 5, 8, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('7a739d58-59aa-43da-8b09-5d1f018b50f2', 'flight', 'Airport', 3, 9, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('791c6529-9b01-4c4f-9918-bd23bee04244', 'bolt', 'Utilities', 2, 10, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
INSERT INTO situations (id, icon, title, module_count, sort_order, created_at, updated_at) VALUES ('e15e3b5e-5b41-4318-927b-f293810cc836', 'package_2', 'Delivery', 4, 11, '2026-08-25T08:34:30.757Z', '2026-08-25T08:34:30.757Z');
