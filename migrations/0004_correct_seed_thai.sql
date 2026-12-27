-- Corrects wrong Thai in the first seed content.
UPDATE lessons SET body = '## Why greetings matter

Thai sentences often end with a politeness particle: **ครับ** (khráp) for male speakers, **ค่ะ** (khâ) for female speakers, who say **คะ** (khá) in questions.

### Core phrases

- **สวัสดี** (sà-wàt-dii): hello, also goodbye
- **ขอบคุณ** (khàwp khun): thank you
- **ยินดีที่ได้รู้จัก** (yin-dii thîi dâai rúu-jàk): nice to meet you
- **แล้วเจอกัน** (láew joe gan): see you later
- **โชคดี** (chôhk dii): good luck, take care
- **ลาก่อน** (laa gàwn): goodbye, for a long parting

> Tip: the polite particle comes **last**, for example **สวัสดีครับ** or **สวัสดีค่ะ**.', updated_at = '2026-12-27T00:00:00.000Z' WHERE slug = 'greetings';
UPDATE lessons SET body = '## The five tones

The same syllable **khaa** means five different things depending on its tone.

| Tone | Sound | Thai | Say it | Meaning |
|------|-------|------|--------|---------|
| Mid | level | คา | khaa | to be stuck |
| Low | low and flat | ข่า | khàa | galangal |
| Falling | high, then drops | ค่า | khâa | value, fee |
| High | high, lifting | ค้า | kháa | to trade |
| Rising | dips, then rises | ขา | khǎa | leg |

Practise them in a row: khaa, khàa, khâa, kháa, khǎa.', updated_at = '2026-12-27T00:00:00.000Z' WHERE slug = 'tones';
UPDATE flashcard_decks SET cards = '[{"id":"g1","front":"สวัสดี","back":"Hello / Goodbye","phonetic":"sà-wàt-dii","examples":["สวัสดีครับ"]},{"id":"g2","front":"ขอบคุณ","back":"Thank you","phonetic":"khàwp khun","examples":["ขอบคุณมากครับ"]},{"id":"g3","front":"ใช่","back":"Yes, that''s right","phonetic":"châi"},{"id":"g4","front":"ไม่","back":"No / not","phonetic":"mâi"},{"id":"g5","front":"ขอโทษ","back":"Sorry / excuse me","phonetic":"khǎw thôht","examples":["ขอโทษค่ะ"]},{"id":"g6","front":"คุณครับ","back":"Excuse me (getting attention, male speaker)","phonetic":"khun khráp"}]', updated_at = '2026-12-27T00:00:00.000Z' WHERE slug = 'greetings';
UPDATE quizzes SET questions = '[{"id":"q1","kind":"multiple-choice","prompt":"Which word means ''Hello'' in Thai?","options":["ขอบคุณ","สวัสดี","ไม่","ใช่"],"answer":"สวัสดี","explanation":"sà-wàt-dii is the all-purpose greeting and farewell."},{"id":"q2","kind":"true-false","prompt":"''khàwp khun'' means Thank you.","answer":"true"},{"id":"q3","kind":"type-answer","prompt":"Type the Thai polite particle used by male speakers (romanized).","answer":"khrap"}]', updated_at = '2026-12-27T00:00:00.000Z' WHERE slug = 'greetings';
