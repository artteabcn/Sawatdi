-- Lessons, flashcard decks and quizzes added 2026-12-27.
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-telling-time', 'telling-time', 'Telling the Time', 'intermediate', 'Time & Numbers', 'All 24 hours the way Thais actually say them.', 12, '["Recognise 24 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["time & numbers"]', '2026-12-27', 'Thai splits the day into blocks, each with its own word: **ตี** (dtee) after midnight, **โมงเช้า** (mohng cháao) in the morning, **บ่าย** (bàai) after noon, **โมงเย็น** (mohng yen) late afternoon and **ทุ่ม** (tûm) in the evening. Ask with **กี่โมง** (gìi mohng), "what time?".

## Night, after midnight

| Thai | Say it | Meaning |
|---|---|---|
| เที่ยงคืน | tîang keun | 00:00, midnight |
| ตีหนึ่ง | dtee nèung | 01:00 |
| ตีสอง | dtee sǎwng | 02:00 |
| ตีสาม | dtee sǎam | 03:00 |
| ตีสี่ | dtee sìi | 04:00 |
| ตีห้า | dtee hâa | 05:00 |

## Morning

| Thai | Say it | Meaning |
|---|---|---|
| หกโมงเช้า | hòk mohng cháao | 06:00 |
| เจ็ดโมงเช้า | jèt mohng cháao | 07:00 |
| แปดโมงเช้า | bpàet mohng cháao | 08:00 |
| เก้าโมงเช้า | gâo mohng cháao | 09:00 |
| สิบโมง | sìp mohng | 10:00 |
| สิบเอ็ดโมง | sìp èt mohng | 11:00 |

## Afternoon

| Thai | Say it | Meaning |
|---|---|---|
| เที่ยงวัน | tîang wan | 12:00, noon |
| บ่ายโมง | bàai mohng | 13:00 |
| บ่ายสองโมง | bàai sǎwng mohng | 14:00 |
| บ่ายสามโมง | bàai sǎam mohng | 15:00 |
| สี่โมงเย็น | sìi mohng yen | 16:00 |
| ห้าโมงเย็น | hâa mohng yen | 17:00 |

## Evening

| Thai | Say it | Meaning |
|---|---|---|
| หกโมงเย็น | hòk mohng yen | 18:00 |
| หนึ่งทุ่ม | nèung tûm | 19:00 |
| สองทุ่ม | sǎwng tûm | 20:00 |
| สามทุ่ม | sǎam tûm | 21:00 |
| สี่ทุ่ม | sìi tûm | 22:00 |
| ห้าทุ่ม | hâa tûm | 23:00 |

> Tip: The count restarts in each block: **สองทุ่ม** is the second evening hour, 20:00, not 02:00.', 3, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-telling-time', 'telling-time', '[{"id":"telling-time-1","front":"เที่ยงคืน","back":"00:00, midnight","phonetic":"tîang keun"},{"id":"telling-time-2","front":"ตีหนึ่ง","back":"01:00","phonetic":"dtee nèung"},{"id":"telling-time-3","front":"ตีสอง","back":"02:00","phonetic":"dtee sǎwng"},{"id":"telling-time-4","front":"ตีสาม","back":"03:00","phonetic":"dtee sǎam"},{"id":"telling-time-5","front":"ตีสี่","back":"04:00","phonetic":"dtee sìi"},{"id":"telling-time-6","front":"ตีห้า","back":"05:00","phonetic":"dtee hâa"},{"id":"telling-time-7","front":"หกโมงเช้า","back":"06:00","phonetic":"hòk mohng cháao"},{"id":"telling-time-8","front":"เจ็ดโมงเช้า","back":"07:00","phonetic":"jèt mohng cháao"},{"id":"telling-time-9","front":"แปดโมงเช้า","back":"08:00","phonetic":"bpàet mohng cháao"},{"id":"telling-time-10","front":"เก้าโมงเช้า","back":"09:00","phonetic":"gâo mohng cháao"},{"id":"telling-time-11","front":"สิบโมง","back":"10:00","phonetic":"sìp mohng"},{"id":"telling-time-12","front":"สิบเอ็ดโมง","back":"11:00","phonetic":"sìp èt mohng"},{"id":"telling-time-13","front":"เที่ยงวัน","back":"12:00, noon","phonetic":"tîang wan"},{"id":"telling-time-14","front":"บ่ายโมง","back":"13:00","phonetic":"bàai mohng"},{"id":"telling-time-15","front":"บ่ายสองโมง","back":"14:00","phonetic":"bàai sǎwng mohng"},{"id":"telling-time-16","front":"บ่ายสามโมง","back":"15:00","phonetic":"bàai sǎam mohng"},{"id":"telling-time-17","front":"สี่โมงเย็น","back":"16:00","phonetic":"sìi mohng yen"},{"id":"telling-time-18","front":"ห้าโมงเย็น","back":"17:00","phonetic":"hâa mohng yen"},{"id":"telling-time-19","front":"หกโมงเย็น","back":"18:00","phonetic":"hòk mohng yen"},{"id":"telling-time-20","front":"หนึ่งทุ่ม","back":"19:00","phonetic":"nèung tûm"},{"id":"telling-time-21","front":"สองทุ่ม","back":"20:00","phonetic":"sǎwng tûm"},{"id":"telling-time-22","front":"สามทุ่ม","back":"21:00","phonetic":"sǎam tûm"},{"id":"telling-time-23","front":"สี่ทุ่ม","back":"22:00","phonetic":"sìi tûm"},{"id":"telling-time-24","front":"ห้าทุ่ม","back":"23:00","phonetic":"hâa tûm"}]', 1, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-telling-time', 'telling-time', 'Telling the Time', '[{"id":"q1","kind":"multiple-choice","prompt":"What does เที่ยงคืน mean?","options":["03:00","06:00","09:00","00:00, midnight"],"answer":"00:00, midnight","explanation":"เที่ยงคืน (tîang keun): 00:00, midnight"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"02:00\"?","options":["ตีสอง","ตีห้า","แปดโมงเช้า","สิบเอ็ดโมง"],"answer":"ตีสอง","explanation":"ตีสอง (dtee sǎwng): 02:00"},{"id":"q3","kind":"multiple-choice","prompt":"What does ตีสี่ mean?","options":["13:00","04:00","07:00","10:00"],"answer":"04:00","explanation":"ตีสี่ (dtee sìi): 04:00"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"07:00\"?","options":["บ่ายโมง","สี่โมงเย็น","เจ็ดโมงเช้า","สิบโมง"],"answer":"เจ็ดโมงเช้า","explanation":"เจ็ดโมงเช้า (jèt mohng cháao): 07:00"},{"id":"q5","kind":"multiple-choice","prompt":"What does เก้าโมงเช้า mean?","options":["12:00, noon","15:00","18:00","09:00"],"answer":"09:00","explanation":"เก้าโมงเช้า (gâo mohng cháao): 09:00"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"12:00, noon\"?","options":["เที่ยงวัน","บ่ายสามโมง","หกโมงเย็น","สามทุ่ม"],"answer":"เที่ยงวัน","explanation":"เที่ยงวัน (tîang wan): 12:00, noon"},{"id":"q7","kind":"multiple-choice","prompt":"What does บ่ายสองโมง mean?","options":["23:00","14:00","17:00","20:00"],"answer":"14:00","explanation":"บ่ายสองโมง (bàai sǎwng mohng): 14:00"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"16:00\"?","options":["สี่ทุ่ม","ตีหนึ่ง","สี่โมงเย็น","หนึ่งทุ่ม"],"answer":"สี่โมงเย็น","explanation":"สี่โมงเย็น (sìi mohng yen): 16:00"},{"id":"q9","kind":"multiple-choice","prompt":"What does หนึ่งทุ่ม mean?","options":["22:00","01:00","04:00","19:00"],"answer":"19:00","explanation":"หนึ่งทุ่ม (nèung tûm): 19:00"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"21:00\"?","options":["สามทุ่ม","เที่ยงคืน","ตีสาม","หกโมงเช้า"],"answer":"สามทุ่ม","explanation":"สามทุ่ม (sǎam tûm): 21:00"}]', 1, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-phrases-with-you', 'phrases-with-you', 'Twenty Things to Say to "You"', 'intermediate', 'Everyday Phrases', 'Compliments, apologies and reactions built around คุณ (khun).', 10, '["Recognise 20 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["everyday phrases"]', '2026-12-27', '**คุณ** (khun) is the polite "you". Between close friends it is often replaced by a name or nickname.

## Encouragement and praise

| Thai | Say it | Meaning |
|---|---|---|
| คุณทำได้ | khun tham dâai | You got this |
| คุณทำให้วันนี้เป็นวันที่ดีของฉัน | khun tham hâi wan-níi bpen wan thîi dii khǎwng chán | You made my day |
| คุณดูดีมาก | khun duu dii mâak | You look amazing |
| คุณสมควรได้รับสิ่งที่ดีกว่านี้ | khun sǒm-khuan dâai ráp sìng thîi dii gwàa níi | You deserve better |
| คุณไว้ใจฉันได้ | khun wái jai chán dâai | You can count on me |
| คุณได้รับความเคารพจากฉัน | khun dâai ráp khwaam khao-róp jàak chán | You have my respect |
| คุณไม่เหมือนใคร | khun mâi mǔean khrai | You are one of a kind |
| คุณทำได้ดีกว่านี้ | khun tham dâai dii gwàa níi | You can do better |

## Reactions

| Thai | Say it | Meaning |
|---|---|---|
| ไม่มีใครรู้หรอก | mâi mii khrai rúu ràwk | You never know |
| คุณไม่รู้เลย | khun mâi rúu loei | You have no idea |
| คุณเข้าใจฉันผิด | khun khâo-jai chán phìt | You misunderstood me |
| คุณพูดถูกทุกอย่าง | khun phûut thùuk thúk yàang | You are absolutely right |
| คุณทำผิดพลาด | khun tham phìt-phlâat | You made a mistake |
| คุณดูเปลี่ยนไป | khun duu bplìan bpai | You seem different |
| คุณทำให้ฉันประหลาดใจ | khun tham hâi chán bprà-làat jai | You surprised me |
| คุณต้องขอโทษฉัน | khun dtâwng khǎw-thôht chán | You owe me an apology |
| คุณอ่านใจฉันออก | khun àan jai chán àwk | You read my mind |
| คุณก็มีเหตุผลนะ | khun gâw mii hèt-phǒn ná | You have a point |
| คุณคิดมากเกินไป | khun khít mâak gern bpai | You are overthinking it |
| เดี๋ยวคุณจะขอบคุณฉันทีหลัง | dǐao khun jà khàwp-khun chán thii lǎng | You will thank me later |', 4, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-phrases-with-you', 'phrases-with-you', '[{"id":"phrases-with-you-1","front":"คุณทำได้","back":"You got this","phonetic":"khun tham dâai"},{"id":"phrases-with-you-2","front":"คุณทำให้วันนี้เป็นวันที่ดีของฉัน","back":"You made my day","phonetic":"khun tham hâi wan-níi bpen wan thîi dii khǎwng chán"},{"id":"phrases-with-you-3","front":"คุณดูดีมาก","back":"You look amazing","phonetic":"khun duu dii mâak"},{"id":"phrases-with-you-4","front":"คุณสมควรได้รับสิ่งที่ดีกว่านี้","back":"You deserve better","phonetic":"khun sǒm-khuan dâai ráp sìng thîi dii gwàa níi"},{"id":"phrases-with-you-5","front":"คุณไว้ใจฉันได้","back":"You can count on me","phonetic":"khun wái jai chán dâai"},{"id":"phrases-with-you-6","front":"คุณได้รับความเคารพจากฉัน","back":"You have my respect","phonetic":"khun dâai ráp khwaam khao-róp jàak chán"},{"id":"phrases-with-you-7","front":"คุณไม่เหมือนใคร","back":"You are one of a kind","phonetic":"khun mâi mǔean khrai"},{"id":"phrases-with-you-8","front":"คุณทำได้ดีกว่านี้","back":"You can do better","phonetic":"khun tham dâai dii gwàa níi"},{"id":"phrases-with-you-9","front":"ไม่มีใครรู้หรอก","back":"You never know","phonetic":"mâi mii khrai rúu ràwk"},{"id":"phrases-with-you-10","front":"คุณไม่รู้เลย","back":"You have no idea","phonetic":"khun mâi rúu loei"},{"id":"phrases-with-you-11","front":"คุณเข้าใจฉันผิด","back":"You misunderstood me","phonetic":"khun khâo-jai chán phìt"},{"id":"phrases-with-you-12","front":"คุณพูดถูกทุกอย่าง","back":"You are absolutely right","phonetic":"khun phûut thùuk thúk yàang"},{"id":"phrases-with-you-13","front":"คุณทำผิดพลาด","back":"You made a mistake","phonetic":"khun tham phìt-phlâat"},{"id":"phrases-with-you-14","front":"คุณดูเปลี่ยนไป","back":"You seem different","phonetic":"khun duu bplìan bpai"},{"id":"phrases-with-you-15","front":"คุณทำให้ฉันประหลาดใจ","back":"You surprised me","phonetic":"khun tham hâi chán bprà-làat jai"},{"id":"phrases-with-you-16","front":"คุณต้องขอโทษฉัน","back":"You owe me an apology","phonetic":"khun dtâwng khǎw-thôht chán"},{"id":"phrases-with-you-17","front":"คุณอ่านใจฉันออก","back":"You read my mind","phonetic":"khun àan jai chán àwk"},{"id":"phrases-with-you-18","front":"คุณก็มีเหตุผลนะ","back":"You have a point","phonetic":"khun gâw mii hèt-phǒn ná"},{"id":"phrases-with-you-19","front":"คุณคิดมากเกินไป","back":"You are overthinking it","phonetic":"khun khít mâak gern bpai"},{"id":"phrases-with-you-20","front":"เดี๋ยวคุณจะขอบคุณฉันทีหลัง","back":"You will thank me later","phonetic":"dǐao khun jà khàwp-khun chán thii lǎng"}]', 2, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-phrases-with-you', 'phrases-with-you', 'Twenty Things to Say to "You"', '[{"id":"q1","kind":"multiple-choice","prompt":"What does คุณทำได้ mean?","options":["You deserve better","You are one of a kind","You have no idea","You got this"],"answer":"You got this","explanation":"คุณทำได้ (khun tham dâai): You got this"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"You look amazing\"?","options":["คุณดูดีมาก","คุณได้รับความเคารพจากฉัน","ไม่มีใครรู้หรอก","คุณพูดถูกทุกอย่าง"],"answer":"คุณดูดีมาก","explanation":"คุณดูดีมาก (khun duu dii mâak): You look amazing"},{"id":"q3","kind":"multiple-choice","prompt":"What does คุณไว้ใจฉันได้ mean?","options":["You seem different","You can count on me","You can do better","You misunderstood me"],"answer":"You can count on me","explanation":"คุณไว้ใจฉันได้ (khun wái jai chán dâai): You can count on me"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"You are one of a kind\"?","options":["คุณทำผิดพลาด","คุณต้องขอโทษฉัน","คุณไม่เหมือนใคร","คุณไม่รู้เลย"],"answer":"คุณไม่เหมือนใคร","explanation":"คุณไม่เหมือนใคร (khun mâi mǔean khrai): You are one of a kind"},{"id":"q5","kind":"multiple-choice","prompt":"What does ไม่มีใครรู้หรอก mean?","options":["You are absolutely right","You surprised me","You have a point","You never know"],"answer":"You never know","explanation":"ไม่มีใครรู้หรอก (mâi mii khrai rúu ràwk): You never know"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"You misunderstood me\"?","options":["คุณเข้าใจฉันผิด","คุณดูเปลี่ยนไป","คุณอ่านใจฉันออก","เดี๋ยวคุณจะขอบคุณฉันทีหลัง"],"answer":"คุณเข้าใจฉันผิด","explanation":"คุณเข้าใจฉันผิด (khun khâo-jai chán phìt): You misunderstood me"},{"id":"q7","kind":"multiple-choice","prompt":"What does คุณทำผิดพลาด mean?","options":["You made my day","You made a mistake","You owe me an apology","You are overthinking it"],"answer":"You made a mistake","explanation":"คุณทำผิดพลาด (khun tham phìt-phlâat): You made a mistake"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"You surprised me\"?","options":["คุณทำได้","คุณสมควรได้รับสิ่งที่ดีกว่านี้","คุณทำให้ฉันประหลาดใจ","คุณก็มีเหตุผลนะ"],"answer":"คุณทำให้ฉันประหลาดใจ","explanation":"คุณทำให้ฉันประหลาดใจ (khun tham hâi chán bprà-làat jai): You surprised me"},{"id":"q9","kind":"multiple-choice","prompt":"What does คุณอ่านใจฉันออก mean?","options":["You will thank me later","You look amazing","You have my respect","You read my mind"],"answer":"You read my mind","explanation":"คุณอ่านใจฉันออก (khun àan jai chán àwk): You read my mind"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"You are overthinking it\"?","options":["คุณคิดมากเกินไป","คุณทำให้วันนี้เป็นวันที่ดีของฉัน","คุณไว้ใจฉันได้","คุณทำได้ดีกว่านี้"],"answer":"คุณคิดมากเกินไป","explanation":"คุณคิดมากเกินไป (khun khít mâak gern bpai): You are overthinking it"}]', 2, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-beautiful', 'beautiful', 'Five Ways to Say "Beautiful"', 'beginner', 'Describing', 'From สวย to ดูดี, and when to use each.', 5, '["Recognise 5 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["describing"]', '2026-12-27', 'Thai has several words where English says "beautiful". Start with **สวย** (sǔay) and **น่ารัก** (nâa rák).

## The five words

| Thai | Say it | Meaning |
|---|---|---|
| สวย | sǔay | beautiful |
| สวยงาม | sǔay ngaam | gorgeous |
| งดงาม | ngót ngaam | elegant |
| น่ารัก | nâa rák | cute |
| ดูดี | duu dii | good-looking |

> Tip: **หล่อ** (làw) is the usual word for a handsome man.', 5, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-beautiful', 'beautiful', '[{"id":"beautiful-1","front":"สวย","back":"beautiful","phonetic":"sǔay"},{"id":"beautiful-2","front":"สวยงาม","back":"gorgeous","phonetic":"sǔay ngaam"},{"id":"beautiful-3","front":"งดงาม","back":"elegant","phonetic":"ngót ngaam"},{"id":"beautiful-4","front":"น่ารัก","back":"cute","phonetic":"nâa rák"},{"id":"beautiful-5","front":"ดูดี","back":"good-looking","phonetic":"duu dii"}]', 3, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-beautiful', 'beautiful', 'Five Ways to Say "Beautiful"', '[{"id":"q1","kind":"multiple-choice","prompt":"What does สวย mean?","options":["cute","gorgeous","good-looking","beautiful"],"answer":"beautiful","explanation":"สวย (sǔay): beautiful"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"gorgeous\"?","options":["สวยงาม","ดูดี","งดงาม","สวย"],"answer":"สวยงาม","explanation":"สวยงาม (sǔay ngaam): gorgeous"},{"id":"q3","kind":"multiple-choice","prompt":"What does งดงาม mean?","options":["gorgeous","elegant","beautiful","cute"],"answer":"elegant","explanation":"งดงาม (ngót ngaam): elegant"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"cute\"?","options":["ดูดี","งดงาม","น่ารัก","สวยงาม"],"answer":"น่ารัก","explanation":"น่ารัก (nâa rák): cute"},{"id":"q5","kind":"multiple-choice","prompt":"What does ดูดี mean?","options":["elegant","beautiful","cute","good-looking"],"answer":"good-looking","explanation":"ดูดี (duu dii): good-looking"}]', 3, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-sound-like-a-local', 'sound-like-a-local', 'Sound Like a Local', 'beginner', 'Everyday Phrases', 'Thirty short phrases for moods and moments.', 15, '["Recognise 30 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["everyday phrases"]', '2026-12-27', 'Most of these end in **จัง** (jang, "so"), **เลย** (loei, emphasis) or **อะ** (à, casual).

## Body and mood

| Thai | Say it | Meaning |
|---|---|---|
| ง่วงจัง | ngûang jang | So sleepy |
| หิวจังเลย | hǐu jang loei | So hungry |
| เหนื่อยจัง | nùeai jang | So tired |
| เขินอะ | khǒen à | I''m shy |
| ขี้เกียจจัง | khîi gìat jang | So lazy |
| น้อยใจจัง | nói jai jang | Feeling hurt and down |
| งงอะ | ngong à | Confused |
| เศร้าจัง | sâo jang | So sad |
| เบื่อจัง | bùea jang | So bored |
| หงุดหงิดอะ | ngùt-ngìt à | Annoyed |
| ตื่นเต้นจัง | dtùen dtên jang | So excited |
| ดีใจจังเลย | dii jai jang loei | So happy |
| อยากนอนจัง | yàak nawn jang | Badly want to sleep |
| หิวอีกแล้ว | hǐu ìik láew | Hungry again |

## Reactions

| Thai | Say it | Meaning |
|---|---|---|
| ฟินจังเลย | fin jang loei | Feels so good |
| ปังมากเลย | bpang mâak loei | Amazing, slay |
| แซ่บมาก | sâep mâak | Very spicy, hot |
| ดีจัง | dii jang | So nice |
| น่ารักจัง | nâa rák jang | So cute |
| สวยจังเลย | sǔay jang loei | So pretty |
| หล่อจัง | làw jang | So handsome |
| ชิลมากเลย | chin mâak loei | Very chill |
| ตลกอะ | dtà-lòk à | That''s funny |

## Talking to someone

| Thai | Say it | Meaning |
|---|---|---|
| รีบหน่อยนะ | rîip nòi ná | Please hurry up a little |
| รอนานจัง | raw naan jang | Been waiting so long |
| คิดถึงจังเลย | khít thǔeng jang loei | Miss you so much |
| เอาไงดีอะ | ao ngai dii à | What should I do? |
| ไม่ไหวแล้ว | mâi wǎi láew | I can''t anymore |
| โอเคไหม | oh-khe mǎi | Okay? |
| ใจเย็นนะ | jai yen ná | Calm down |', 6, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-sound-like-a-local', 'sound-like-a-local', '[{"id":"sound-like-a-local-1","front":"ง่วงจัง","back":"So sleepy","phonetic":"ngûang jang"},{"id":"sound-like-a-local-2","front":"หิวจังเลย","back":"So hungry","phonetic":"hǐu jang loei"},{"id":"sound-like-a-local-3","front":"เหนื่อยจัง","back":"So tired","phonetic":"nùeai jang"},{"id":"sound-like-a-local-4","front":"เขินอะ","back":"I''m shy","phonetic":"khǒen à"},{"id":"sound-like-a-local-5","front":"ขี้เกียจจัง","back":"So lazy","phonetic":"khîi gìat jang"},{"id":"sound-like-a-local-6","front":"น้อยใจจัง","back":"Feeling hurt and down","phonetic":"nói jai jang"},{"id":"sound-like-a-local-7","front":"งงอะ","back":"Confused","phonetic":"ngong à"},{"id":"sound-like-a-local-8","front":"เศร้าจัง","back":"So sad","phonetic":"sâo jang"},{"id":"sound-like-a-local-9","front":"เบื่อจัง","back":"So bored","phonetic":"bùea jang"},{"id":"sound-like-a-local-10","front":"หงุดหงิดอะ","back":"Annoyed","phonetic":"ngùt-ngìt à"},{"id":"sound-like-a-local-11","front":"ตื่นเต้นจัง","back":"So excited","phonetic":"dtùen dtên jang"},{"id":"sound-like-a-local-12","front":"ดีใจจังเลย","back":"So happy","phonetic":"dii jai jang loei"},{"id":"sound-like-a-local-13","front":"อยากนอนจัง","back":"Badly want to sleep","phonetic":"yàak nawn jang"},{"id":"sound-like-a-local-14","front":"หิวอีกแล้ว","back":"Hungry again","phonetic":"hǐu ìik láew"},{"id":"sound-like-a-local-15","front":"ฟินจังเลย","back":"Feels so good","phonetic":"fin jang loei"},{"id":"sound-like-a-local-16","front":"ปังมากเลย","back":"Amazing, slay","phonetic":"bpang mâak loei"},{"id":"sound-like-a-local-17","front":"แซ่บมาก","back":"Very spicy, hot","phonetic":"sâep mâak"},{"id":"sound-like-a-local-18","front":"ดีจัง","back":"So nice","phonetic":"dii jang"},{"id":"sound-like-a-local-19","front":"น่ารักจัง","back":"So cute","phonetic":"nâa rák jang"},{"id":"sound-like-a-local-20","front":"สวยจังเลย","back":"So pretty","phonetic":"sǔay jang loei"},{"id":"sound-like-a-local-21","front":"หล่อจัง","back":"So handsome","phonetic":"làw jang"},{"id":"sound-like-a-local-22","front":"ชิลมากเลย","back":"Very chill","phonetic":"chin mâak loei"},{"id":"sound-like-a-local-23","front":"ตลกอะ","back":"That''s funny","phonetic":"dtà-lòk à"},{"id":"sound-like-a-local-24","front":"รีบหน่อยนะ","back":"Please hurry up a little","phonetic":"rîip nòi ná"},{"id":"sound-like-a-local-25","front":"รอนานจัง","back":"Been waiting so long","phonetic":"raw naan jang"},{"id":"sound-like-a-local-26","front":"คิดถึงจังเลย","back":"Miss you so much","phonetic":"khít thǔeng jang loei"},{"id":"sound-like-a-local-27","front":"เอาไงดีอะ","back":"What should I do?","phonetic":"ao ngai dii à"},{"id":"sound-like-a-local-28","front":"ไม่ไหวแล้ว","back":"I can''t anymore","phonetic":"mâi wǎi láew"},{"id":"sound-like-a-local-29","front":"โอเคไหม","back":"Okay?","phonetic":"oh-khe mǎi"},{"id":"sound-like-a-local-30","front":"ใจเย็นนะ","back":"Calm down","phonetic":"jai yen ná"}]', 4, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-sound-like-a-local', 'sound-like-a-local', 'Sound Like a Local', '[{"id":"q1","kind":"multiple-choice","prompt":"What does ง่วงจัง mean?","options":["I''m shy","Confused","Annoyed","So sleepy"],"answer":"So sleepy","explanation":"ง่วงจัง (ngûang jang): So sleepy"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"I''m shy\"?","options":["เขินอะ","งงอะ","หงุดหงิดอะ","อยากนอนจัง"],"answer":"เขินอะ","explanation":"เขินอะ (khǒen à): I''m shy"},{"id":"q3","kind":"multiple-choice","prompt":"What does งงอะ mean?","options":["Amazing, slay","Confused","Annoyed","Badly want to sleep"],"answer":"Confused","explanation":"งงอะ (ngong à): Confused"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"Annoyed\"?","options":["ปังมากเลย","น่ารักจัง","หงุดหงิดอะ","อยากนอนจัง"],"answer":"หงุดหงิดอะ","explanation":"หงุดหงิดอะ (ngùt-ngìt à): Annoyed"},{"id":"q5","kind":"multiple-choice","prompt":"What does อยากนอนจัง mean?","options":["Amazing, slay","So cute","Very chill","Badly want to sleep"],"answer":"Badly want to sleep","explanation":"อยากนอนจัง (yàak nawn jang): Badly want to sleep"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"Amazing, slay\"?","options":["ปังมากเลย","น่ารักจัง","ชิลมากเลย","รอนานจัง"],"answer":"ปังมากเลย","explanation":"ปังมากเลย (bpang mâak loei): Amazing, slay"},{"id":"q7","kind":"multiple-choice","prompt":"What does น่ารักจัง mean?","options":["I can''t anymore","So cute","Very chill","Been waiting so long"],"answer":"So cute","explanation":"น่ารักจัง (nâa rák jang): So cute"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"Very chill\"?","options":["ไม่ไหวแล้ว","ง่วงจัง","ชิลมากเลย","รอนานจัง"],"answer":"ชิลมากเลย","explanation":"ชิลมากเลย (chin mâak loei): Very chill"},{"id":"q9","kind":"multiple-choice","prompt":"What does รอนานจัง mean?","options":["I can''t anymore","So sleepy","I''m shy","Been waiting so long"],"answer":"Been waiting so long","explanation":"รอนานจัง (raw naan jang): Been waiting so long"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"I can''t anymore\"?","options":["ไม่ไหวแล้ว","ง่วงจัง","เขินอะ","งงอะ"],"answer":"ไม่ไหวแล้ว","explanation":"ไม่ไหวแล้ว (mâi wǎi láew): I can''t anymore"}]', 4, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-dramatic-feelings', 'dramatic-feelings', 'Dramatic Feelings', 'beginner', 'Feelings', 'Ten ways to exaggerate, Thai style.', 5, '["Recognise 10 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["feelings"]', '2026-12-27', '**มาก** (mâak) means "very". **จะตาย** (jà dtaai), "going to die", turns it up to the maximum.

## Feelings

| Thai | Say it | Meaning |
|---|---|---|
| เศร้ามาก | sâo mâak | very sad |
| ตกใจหมดเลย | dtòk jai mòt loei | totally shocked |
| เหนื่อยจะตาย | nùeai jà dtaai | exhausted to death |
| คิดถึงมาก | khít thǔeng mâak | miss you so much |
| โมโหมาก | moh-hǒh mâak | super angry |
| ร้องไห้แล้ว | ráwng hâi láew | already crying |
| หิวจะตาย | hǐu jà dtaai | starving to death |
| เขินมาก | khǒen mâak | extremely shy |
| งงมาก | ngong mâak | so confused |
| เจ็บใจ | jèp jai | upset, emotionally hurt |', 7, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-dramatic-feelings', 'dramatic-feelings', '[{"id":"dramatic-feelings-1","front":"เศร้ามาก","back":"very sad","phonetic":"sâo mâak"},{"id":"dramatic-feelings-2","front":"ตกใจหมดเลย","back":"totally shocked","phonetic":"dtòk jai mòt loei"},{"id":"dramatic-feelings-3","front":"เหนื่อยจะตาย","back":"exhausted to death","phonetic":"nùeai jà dtaai"},{"id":"dramatic-feelings-4","front":"คิดถึงมาก","back":"miss you so much","phonetic":"khít thǔeng mâak"},{"id":"dramatic-feelings-5","front":"โมโหมาก","back":"super angry","phonetic":"moh-hǒh mâak"},{"id":"dramatic-feelings-6","front":"ร้องไห้แล้ว","back":"already crying","phonetic":"ráwng hâi láew"},{"id":"dramatic-feelings-7","front":"หิวจะตาย","back":"starving to death","phonetic":"hǐu jà dtaai"},{"id":"dramatic-feelings-8","front":"เขินมาก","back":"extremely shy","phonetic":"khǒen mâak"},{"id":"dramatic-feelings-9","front":"งงมาก","back":"so confused","phonetic":"ngong mâak"},{"id":"dramatic-feelings-10","front":"เจ็บใจ","back":"upset, emotionally hurt","phonetic":"jèp jai"}]', 5, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-dramatic-feelings', 'dramatic-feelings', 'Dramatic Feelings', '[{"id":"q1","kind":"multiple-choice","prompt":"What does เศร้ามาก mean?","options":["miss you so much","starving to death","upset, emotionally hurt","very sad"],"answer":"very sad","explanation":"เศร้ามาก (sâo mâak): very sad"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"totally shocked\"?","options":["ตกใจหมดเลย","โมโหมาก","เขินมาก","เศร้ามาก"],"answer":"ตกใจหมดเลย","explanation":"ตกใจหมดเลย (dtòk jai mòt loei): totally shocked"},{"id":"q3","kind":"multiple-choice","prompt":"What does เหนื่อยจะตาย mean?","options":["totally shocked","exhausted to death","already crying","so confused"],"answer":"exhausted to death","explanation":"เหนื่อยจะตาย (nùeai jà dtaai): exhausted to death"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"miss you so much\"?","options":["เจ็บใจ","เหนื่อยจะตาย","คิดถึงมาก","หิวจะตาย"],"answer":"คิดถึงมาก","explanation":"คิดถึงมาก (khít thǔeng mâak): miss you so much"},{"id":"q5","kind":"multiple-choice","prompt":"What does โมโหมาก mean?","options":["extremely shy","very sad","miss you so much","super angry"],"answer":"super angry","explanation":"โมโหมาก (moh-hǒh mâak): super angry"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"already crying\"?","options":["ร้องไห้แล้ว","งงมาก","ตกใจหมดเลย","โมโหมาก"],"answer":"ร้องไห้แล้ว","explanation":"ร้องไห้แล้ว (ráwng hâi láew): already crying"},{"id":"q7","kind":"multiple-choice","prompt":"What does หิวจะตาย mean?","options":["already crying","starving to death","upset, emotionally hurt","exhausted to death"],"answer":"starving to death","explanation":"หิวจะตาย (hǐu jà dtaai): starving to death"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"extremely shy\"?","options":["คิดถึงมาก","หิวจะตาย","เขินมาก","เศร้ามาก"],"answer":"เขินมาก","explanation":"เขินมาก (khǒen mâak): extremely shy"},{"id":"q9","kind":"multiple-choice","prompt":"What does งงมาก mean?","options":["totally shocked","super angry","extremely shy","so confused"],"answer":"so confused","explanation":"งงมาก (ngong mâak): so confused"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"upset, emotionally hurt\"?","options":["เจ็บใจ","เหนื่อยจะตาย","ร้องไห้แล้ว","งงมาก"],"answer":"เจ็บใจ","explanation":"เจ็บใจ (jèp jai): upset, emotionally hurt"}]', 5, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-jai-words', 'jai-words', 'Words with ใจ (jai)', 'intermediate', 'Feelings', 'Sixteen words built on "heart".', 8, '["Recognise 16 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["feelings"]', '2026-12-27', '**ใจ** (jai, heart or mind) builds a whole family of words about how you feel and behave.

## The jai family

| Thai | Say it | Meaning |
|---|---|---|
| ใจดี | jai dii | kind |
| สบายใจ | sà-baai jai | at ease |
| ตกใจ | dtòk jai | surprised, startled |
| ดีใจ | dii jai | happy, glad |
| มั่นใจ | mân jai | confident |
| สนใจ | sǒn jai | interested |
| เข้าใจ | khâo jai | understand |
| ประทับใจ | bprà-tháp jai | impressed |
| เสียใจ | sǐa jai | sorry, sad |
| น้ำใจ | nám jai | generosity |
| ใส่ใจ | sài jai | pay attention |
| พอใจ | phaw jai | satisfied |
| ภูมิใจ | phuum jai | proud |
| ตั้งใจ | dtâng jai | determined |
| ถูกใจ | thùuk jai | like it |
| เจ็บใจ | jèp jai | hurt, resentful |', 8, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-jai-words', 'jai-words', '[{"id":"jai-words-1","front":"ใจดี","back":"kind","phonetic":"jai dii"},{"id":"jai-words-2","front":"สบายใจ","back":"at ease","phonetic":"sà-baai jai"},{"id":"jai-words-3","front":"ตกใจ","back":"surprised, startled","phonetic":"dtòk jai"},{"id":"jai-words-4","front":"ดีใจ","back":"happy, glad","phonetic":"dii jai"},{"id":"jai-words-5","front":"มั่นใจ","back":"confident","phonetic":"mân jai"},{"id":"jai-words-6","front":"สนใจ","back":"interested","phonetic":"sǒn jai"},{"id":"jai-words-7","front":"เข้าใจ","back":"understand","phonetic":"khâo jai"},{"id":"jai-words-8","front":"ประทับใจ","back":"impressed","phonetic":"bprà-tháp jai"},{"id":"jai-words-9","front":"เสียใจ","back":"sorry, sad","phonetic":"sǐa jai"},{"id":"jai-words-10","front":"น้ำใจ","back":"generosity","phonetic":"nám jai"},{"id":"jai-words-11","front":"ใส่ใจ","back":"pay attention","phonetic":"sài jai"},{"id":"jai-words-12","front":"พอใจ","back":"satisfied","phonetic":"phaw jai"},{"id":"jai-words-13","front":"ภูมิใจ","back":"proud","phonetic":"phuum jai"},{"id":"jai-words-14","front":"ตั้งใจ","back":"determined","phonetic":"dtâng jai"},{"id":"jai-words-15","front":"ถูกใจ","back":"like it","phonetic":"thùuk jai"},{"id":"jai-words-16","front":"เจ็บใจ","back":"hurt, resentful","phonetic":"jèp jai"}]', 6, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-jai-words', 'jai-words', 'Words with ใจ (jai)', '[{"id":"q1","kind":"multiple-choice","prompt":"What does ใจดี mean?","options":["happy, glad","understand","generosity","kind"],"answer":"kind","explanation":"ใจดี (jai dii): kind"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"at ease\"?","options":["สบายใจ","มั่นใจ","ประทับใจ","ใส่ใจ"],"answer":"สบายใจ","explanation":"สบายใจ (sà-baai jai): at ease"},{"id":"q3","kind":"multiple-choice","prompt":"What does ดีใจ mean?","options":["proud","happy, glad","understand","generosity"],"answer":"happy, glad","explanation":"ดีใจ (dii jai): happy, glad"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"confident\"?","options":["ใส่ใจ","ตั้งใจ","มั่นใจ","ประทับใจ"],"answer":"มั่นใจ","explanation":"มั่นใจ (mân jai): confident"},{"id":"q5","kind":"multiple-choice","prompt":"What does เข้าใจ mean?","options":["generosity","proud","hurt, resentful","understand"],"answer":"understand","explanation":"เข้าใจ (khâo jai): understand"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"sorry, sad\"?","options":["เสียใจ","พอใจ","ถูกใจ","สบายใจ"],"answer":"เสียใจ","explanation":"เสียใจ (sǐa jai): sorry, sad"},{"id":"q7","kind":"multiple-choice","prompt":"What does น้ำใจ mean?","options":["surprised, startled","generosity","proud","hurt, resentful"],"answer":"generosity","explanation":"น้ำใจ (nám jai): generosity"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"satisfied\"?","options":["สบายใจ","มั่นใจ","พอใจ","ถูกใจ"],"answer":"พอใจ","explanation":"พอใจ (phaw jai): satisfied"},{"id":"q9","kind":"multiple-choice","prompt":"What does ภูมิใจ mean?","options":["hurt, resentful","surprised, startled","interested","proud"],"answer":"proud","explanation":"ภูมิใจ (phuum jai): proud"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"like it\"?","options":["ถูกใจ","สบายใจ","มั่นใจ","ประทับใจ"],"answer":"ถูกใจ","explanation":"ถูกใจ (thùuk jai): like it"}]', 6, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-ending-particles', 'ending-particles', 'Ending Particles', 'intermediate', 'Grammar', 'The small words that set the tone of a sentence.', 14, '["Recognise 28 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["grammar"]', '2026-12-27', 'Particles have no direct translation. They change how a sentence feels.

## Core particles

| Thai | Say it | Meaning |
|---|---|---|
| นะ | ná | softens, friendly "okay?" |
| สิ | sì | go ahead, of course |
| หรอ | rǒe | really? |
| เลย | loei | totally, right away |
| อะ | à | casual soft ending |
| ล่ะ | lâ | and you? then? |
| มั้ง | máng | I think, probably |
| ดิ | dì | strong, playful emphasis |
| แหละ | làe | exactly, that''s it |

## Words that soften

| Thai | Say it | Meaning |
|---|---|---|
| หน่อย | nòi | a little, please |
| จัง | jang | so much |
| เอง | eeng | just, only |
| นิดนึง | nít nueng | a tiny bit |
| ได้ไหม | dâai mǎi | can you? |
| ละกัน | lá gan | okay then |
| แบบนี้ | bàep níi | like this |
| ก่อน | gàwn | first, for now |
| ก็ดี | gâw dii | sounds good |
| เนอะ | nóe | right? isn''t it? |

## Examples

| Thai | Say it | Meaning |
|---|---|---|
| ไปด้วยกันนะ | bpai dûai gan ná | Let''s go together, okay? |
| กินสิ | gin sì | Go ahead, eat |
| จริงหรอ | jing rǒe | Really? |
| ชอบมากเลย | châwp mâak loei | I really like it |
| ไม่เอาอะ | mâi ao à | I don''t want to |
| แล้วเธอล่ะ | láew thoe lâ | And you? |
| น่าจะใช่มั้ง | nâa jà châi máng | Probably yes, I think |
| รู้ดิ | rúu dì | Of course I know |
| แบบนี้แหละดี | bàep níi làe dii | This is exactly good |', 9, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-ending-particles', 'ending-particles', '[{"id":"ending-particles-1","front":"นะ","back":"softens, friendly \"okay?\"","phonetic":"ná"},{"id":"ending-particles-2","front":"สิ","back":"go ahead, of course","phonetic":"sì"},{"id":"ending-particles-3","front":"หรอ","back":"really?","phonetic":"rǒe"},{"id":"ending-particles-4","front":"เลย","back":"totally, right away","phonetic":"loei"},{"id":"ending-particles-5","front":"อะ","back":"casual soft ending","phonetic":"à"},{"id":"ending-particles-6","front":"ล่ะ","back":"and you? then?","phonetic":"lâ"},{"id":"ending-particles-7","front":"มั้ง","back":"I think, probably","phonetic":"máng"},{"id":"ending-particles-8","front":"ดิ","back":"strong, playful emphasis","phonetic":"dì"},{"id":"ending-particles-9","front":"แหละ","back":"exactly, that''s it","phonetic":"làe"},{"id":"ending-particles-10","front":"หน่อย","back":"a little, please","phonetic":"nòi"},{"id":"ending-particles-11","front":"จัง","back":"so much","phonetic":"jang"},{"id":"ending-particles-12","front":"เอง","back":"just, only","phonetic":"eeng"},{"id":"ending-particles-13","front":"นิดนึง","back":"a tiny bit","phonetic":"nít nueng"},{"id":"ending-particles-14","front":"ได้ไหม","back":"can you?","phonetic":"dâai mǎi"},{"id":"ending-particles-15","front":"ละกัน","back":"okay then","phonetic":"lá gan"},{"id":"ending-particles-16","front":"แบบนี้","back":"like this","phonetic":"bàep níi"},{"id":"ending-particles-17","front":"ก่อน","back":"first, for now","phonetic":"gàwn"},{"id":"ending-particles-18","front":"ก็ดี","back":"sounds good","phonetic":"gâw dii"},{"id":"ending-particles-19","front":"เนอะ","back":"right? isn''t it?","phonetic":"nóe"},{"id":"ending-particles-20","front":"ไปด้วยกันนะ","back":"Let''s go together, okay?","phonetic":"bpai dûai gan ná"},{"id":"ending-particles-21","front":"กินสิ","back":"Go ahead, eat","phonetic":"gin sì"},{"id":"ending-particles-22","front":"จริงหรอ","back":"Really?","phonetic":"jing rǒe"},{"id":"ending-particles-23","front":"ชอบมากเลย","back":"I really like it","phonetic":"châwp mâak loei"},{"id":"ending-particles-24","front":"ไม่เอาอะ","back":"I don''t want to","phonetic":"mâi ao à"},{"id":"ending-particles-25","front":"แล้วเธอล่ะ","back":"And you?","phonetic":"láew thoe lâ"},{"id":"ending-particles-26","front":"น่าจะใช่มั้ง","back":"Probably yes, I think","phonetic":"nâa jà châi máng"},{"id":"ending-particles-27","front":"รู้ดิ","back":"Of course I know","phonetic":"rúu dì"},{"id":"ending-particles-28","front":"แบบนี้แหละดี","back":"This is exactly good","phonetic":"bàep níi làe dii"}]', 7, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-ending-particles', 'ending-particles', 'Ending Particles', '[{"id":"q1","kind":"multiple-choice","prompt":"What does นะ mean?","options":["totally, right away","I think, probably","a little, please","softens, friendly \"okay?\""],"answer":"softens, friendly \"okay?\"","explanation":"นะ (ná): softens, friendly \"okay?\""},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"really?\"?","options":["หรอ","ล่ะ","แหละ","เอง"],"answer":"หรอ","explanation":"หรอ (rǒe): really?"},{"id":"q3","kind":"multiple-choice","prompt":"What does ล่ะ mean?","options":["okay then","and you? then?","exactly, that''s it","just, only"],"answer":"and you? then?","explanation":"ล่ะ (lâ): and you? then?"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"exactly, that''s it\"?","options":["ละกัน","ก็ดี","แหละ","เอง"],"answer":"แหละ","explanation":"แหละ (làe): exactly, that''s it"},{"id":"q5","kind":"multiple-choice","prompt":"What does เอง mean?","options":["okay then","sounds good","Go ahead, eat","just, only"],"answer":"just, only","explanation":"เอง (eeng): just, only"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"okay then\"?","options":["ละกัน","ก็ดี","กินสิ","ไม่เอาอะ"],"answer":"ละกัน","explanation":"ละกัน (lá gan): okay then"},{"id":"q7","kind":"multiple-choice","prompt":"What does ก่อน mean?","options":["Probably yes, I think","first, for now","Let''s go together, okay?","I really like it"],"answer":"first, for now","explanation":"ก่อน (gàwn): first, for now"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"Let''s go together, okay?\"?","options":["น่าจะใช่มั้ง","นะ","ไปด้วยกันนะ","ชอบมากเลย"],"answer":"ไปด้วยกันนะ","explanation":"ไปด้วยกันนะ (bpai dûai gan ná): Let''s go together, okay?"},{"id":"q9","kind":"multiple-choice","prompt":"What does ชอบมากเลย mean?","options":["Probably yes, I think","softens, friendly \"okay?\"","totally, right away","I really like it"],"answer":"I really like it","explanation":"ชอบมากเลย (châwp mâak loei): I really like it"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"Probably yes, I think\"?","options":["น่าจะใช่มั้ง","นะ","เลย","มั้ง"],"answer":"น่าจะใช่มั้ง","explanation":"น่าจะใช่มั้ง (nâa jà châi máng): Probably yes, I think"}]', 7, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-friends-and-vibes', 'friends-and-vibes', 'What Friends Say', 'intermediate', 'Spoken Thai', 'Casual replies and easygoing vibes.', 12, '["Recognise 24 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["spoken thai"]', '2026-12-27', 'Everyday spoken Thai. Use it with friends rather than in formal settings.

## Heard all the time

| Thai | Say it | Meaning |
|---|---|---|
| จริงเหรอ | jing rǒe | Really? |
| เกือบไปแล้ว | gùeap bpai láew | That was close |
| เอาจริงดิ | ao jing dì | Seriously? |
| ไม่ไหวแล้ว | mâi wǎi láew | I can''t take it anymore |
| ขำไม่ไหว | khǎm mâi wǎi | Too funny |
| แล้วไง | láew ngai | So what? |
| เอาไงดี | ao ngai dii | What should we do? |
| ก็ดีนะ | gâw dii ná | Pretty good |
| ไม่รู้เหมือนกัน | mâi rúu mǔean gan | I don''t know either |
| เหนื่อยมาก | nùeai mâak | So tired |
| หิวแล้ว | hǐu láew | I''m hungry |
| ง่วงแล้ว | ngûang láew | I''m sleepy |
| โคตรฮา | khôht haa | Hilarious (rude-casual) |

## Easygoing

| Thai | Say it | Meaning |
|---|---|---|
| เรื่อยๆ | rûeai rûeai | same old |
| ชิลๆ | chin chin | relaxed |
| ธรรมดา | tham-má-daa | normal |
| สบายๆ | sà-baai sà-baai | easygoing |
| เฉยๆ | chǒei chǒei | neutral, just okay |
| นิดเดียว | nít diao | just a little |
| แค่นั้น | khâe nán | that''s it |
| พอไหว | phaw wǎi | manageable |
| โอเคอยู่ | oh-khe yùu | it''s okay |
| โล่งเลย | lôhng loei | what a relief |
| เรื่อยเปื่อย | rûeai bpùeai | just drifting along |', 10, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-friends-and-vibes', 'friends-and-vibes', '[{"id":"friends-and-vibes-1","front":"จริงเหรอ","back":"Really?","phonetic":"jing rǒe"},{"id":"friends-and-vibes-2","front":"เกือบไปแล้ว","back":"That was close","phonetic":"gùeap bpai láew"},{"id":"friends-and-vibes-3","front":"เอาจริงดิ","back":"Seriously?","phonetic":"ao jing dì"},{"id":"friends-and-vibes-4","front":"ไม่ไหวแล้ว","back":"I can''t take it anymore","phonetic":"mâi wǎi láew"},{"id":"friends-and-vibes-5","front":"ขำไม่ไหว","back":"Too funny","phonetic":"khǎm mâi wǎi"},{"id":"friends-and-vibes-6","front":"แล้วไง","back":"So what?","phonetic":"láew ngai"},{"id":"friends-and-vibes-7","front":"เอาไงดี","back":"What should we do?","phonetic":"ao ngai dii"},{"id":"friends-and-vibes-8","front":"ก็ดีนะ","back":"Pretty good","phonetic":"gâw dii ná"},{"id":"friends-and-vibes-9","front":"ไม่รู้เหมือนกัน","back":"I don''t know either","phonetic":"mâi rúu mǔean gan"},{"id":"friends-and-vibes-10","front":"เหนื่อยมาก","back":"So tired","phonetic":"nùeai mâak"},{"id":"friends-and-vibes-11","front":"หิวแล้ว","back":"I''m hungry","phonetic":"hǐu láew"},{"id":"friends-and-vibes-12","front":"ง่วงแล้ว","back":"I''m sleepy","phonetic":"ngûang láew"},{"id":"friends-and-vibes-13","front":"โคตรฮา","back":"Hilarious (rude-casual)","phonetic":"khôht haa"},{"id":"friends-and-vibes-14","front":"เรื่อยๆ","back":"same old","phonetic":"rûeai rûeai"},{"id":"friends-and-vibes-15","front":"ชิลๆ","back":"relaxed","phonetic":"chin chin"},{"id":"friends-and-vibes-16","front":"ธรรมดา","back":"normal","phonetic":"tham-má-daa"},{"id":"friends-and-vibes-17","front":"สบายๆ","back":"easygoing","phonetic":"sà-baai sà-baai"},{"id":"friends-and-vibes-18","front":"เฉยๆ","back":"neutral, just okay","phonetic":"chǒei chǒei"},{"id":"friends-and-vibes-19","front":"นิดเดียว","back":"just a little","phonetic":"nít diao"},{"id":"friends-and-vibes-20","front":"แค่นั้น","back":"that''s it","phonetic":"khâe nán"},{"id":"friends-and-vibes-21","front":"พอไหว","back":"manageable","phonetic":"phaw wǎi"},{"id":"friends-and-vibes-22","front":"โอเคอยู่","back":"it''s okay","phonetic":"oh-khe yùu"},{"id":"friends-and-vibes-23","front":"โล่งเลย","back":"what a relief","phonetic":"lôhng loei"},{"id":"friends-and-vibes-24","front":"เรื่อยเปื่อย","back":"just drifting along","phonetic":"rûeai bpùeai"}]', 8, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-friends-and-vibes', 'friends-and-vibes', 'What Friends Say', '[{"id":"q1","kind":"multiple-choice","prompt":"What does จริงเหรอ mean?","options":["I can''t take it anymore","What should we do?","So tired","Really?"],"answer":"Really?","explanation":"จริงเหรอ (jing rǒe): Really?"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"Seriously?\"?","options":["เอาจริงดิ","แล้วไง","ไม่รู้เหมือนกัน","ง่วงแล้ว"],"answer":"เอาจริงดิ","explanation":"เอาจริงดิ (ao jing dì): Seriously?"},{"id":"q3","kind":"multiple-choice","prompt":"What does ขำไม่ไหว mean?","options":["same old","Too funny","Pretty good","I''m hungry"],"answer":"Too funny","explanation":"ขำไม่ไหว (khǎm mâi wǎi): Too funny"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"Pretty good\"?","options":["เรื่อยๆ","สบายๆ","ก็ดีนะ","หิวแล้ว"],"answer":"ก็ดีนะ","explanation":"ก็ดีนะ (gâw dii ná): Pretty good"},{"id":"q5","kind":"multiple-choice","prompt":"What does เหนื่อยมาก mean?","options":["Hilarious (rude-casual)","normal","just a little","So tired"],"answer":"So tired","explanation":"เหนื่อยมาก (nùeai mâak): So tired"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"Hilarious (rude-casual)\"?","options":["โคตรฮา","ธรรมดา","นิดเดียว","โอเคอยู่"],"answer":"โคตรฮา","explanation":"โคตรฮา (khôht haa): Hilarious (rude-casual)"},{"id":"q7","kind":"multiple-choice","prompt":"What does ชิลๆ mean?","options":["just drifting along","relaxed","neutral, just okay","manageable"],"answer":"relaxed","explanation":"ชิลๆ (chin chin): relaxed"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"easygoing\"?","options":["โล่งเลย","เกือบไปแล้ว","สบายๆ","แค่นั้น"],"answer":"สบายๆ","explanation":"สบายๆ (sà-baai sà-baai): easygoing"},{"id":"q9","kind":"multiple-choice","prompt":"What does แค่นั้น mean?","options":["what a relief","That was close","Too funny","that''s it"],"answer":"that''s it","explanation":"แค่นั้น (khâe nán): that''s it"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"it''s okay\"?","options":["โอเคอยู่","จริงเหรอ","ไม่ไหวแล้ว","เอาไงดี"],"answer":"โอเคอยู่","explanation":"โอเคอยู่ (oh-khe yùu): it''s okay"}]', 8, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-polite-not-really', 'polite-not-really', 'When You Don''t Really Agree', 'advanced', 'Spoken Thai', 'Soft, lukewarm answers that are not quite a yes.', 7, '["Recognise 13 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["spoken thai"]', '2026-12-27', 'These often sound agreeable while showing little enthusiasm. Listen to the tone of voice.

## Lukewarm answers

| Thai | Say it | Meaning |
|---|---|---|
| ก็ได้ | gâw dâai | fine |
| เออๆ | oe oe | yeah yeah |
| แล้วแต่ | láew dtàe | up to you |
| ตามนั้น | dtaam nán | sure, as you say |
| ก็โอเค | gâw oh-khe | okay, I guess |
| ไม่รู้สิ | mâi rúu sì | not sure |
| เอาที่สบายใจ | ao thîi sà-baai jai | whatever makes you happy |
| ก็ประมาณนั้น | gâw bprà-maan nán | something like that |
| อืม | uem | hmm |
| ก็ได้แหละ | gâw dâai làe | fine then |
| ก็งั้นๆ | gâw ngán ngán | so-so |
| ก็พอได้ | gâw phaw dâai | acceptable |
| เอาเถอะ | ao thòe | whatever |', 11, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-polite-not-really', 'polite-not-really', '[{"id":"polite-not-really-1","front":"ก็ได้","back":"fine","phonetic":"gâw dâai"},{"id":"polite-not-really-2","front":"เออๆ","back":"yeah yeah","phonetic":"oe oe"},{"id":"polite-not-really-3","front":"แล้วแต่","back":"up to you","phonetic":"láew dtàe"},{"id":"polite-not-really-4","front":"ตามนั้น","back":"sure, as you say","phonetic":"dtaam nán"},{"id":"polite-not-really-5","front":"ก็โอเค","back":"okay, I guess","phonetic":"gâw oh-khe"},{"id":"polite-not-really-6","front":"ไม่รู้สิ","back":"not sure","phonetic":"mâi rúu sì"},{"id":"polite-not-really-7","front":"เอาที่สบายใจ","back":"whatever makes you happy","phonetic":"ao thîi sà-baai jai"},{"id":"polite-not-really-8","front":"ก็ประมาณนั้น","back":"something like that","phonetic":"gâw bprà-maan nán"},{"id":"polite-not-really-9","front":"อืม","back":"hmm","phonetic":"uem"},{"id":"polite-not-really-10","front":"ก็ได้แหละ","back":"fine then","phonetic":"gâw dâai làe"},{"id":"polite-not-really-11","front":"ก็งั้นๆ","back":"so-so","phonetic":"gâw ngán ngán"},{"id":"polite-not-really-12","front":"ก็พอได้","back":"acceptable","phonetic":"gâw phaw dâai"},{"id":"polite-not-really-13","front":"เอาเถอะ","back":"whatever","phonetic":"ao thòe"}]', 9, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-polite-not-really', 'polite-not-really', 'When You Don''t Really Agree', '[{"id":"q1","kind":"multiple-choice","prompt":"What does ก็ได้ mean?","options":["sure, as you say","whatever makes you happy","fine then","fine"],"answer":"fine","explanation":"ก็ได้ (gâw dâai): fine"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"yeah yeah\"?","options":["เออๆ","ก็โอเค","ก็ประมาณนั้น","ก็งั้นๆ"],"answer":"เออๆ","explanation":"เออๆ (oe oe): yeah yeah"},{"id":"q3","kind":"multiple-choice","prompt":"What does แล้วแต่ mean?","options":["acceptable","up to you","not sure","hmm"],"answer":"up to you","explanation":"แล้วแต่ (láew dtàe): up to you"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"sure, as you say\"?","options":["ก็ได้แหละ","เอาเถอะ","ตามนั้น","เอาที่สบายใจ"],"answer":"ตามนั้น","explanation":"ตามนั้น (dtaam nán): sure, as you say"},{"id":"q5","kind":"multiple-choice","prompt":"What does ไม่รู้สิ mean?","options":["hmm","acceptable","yeah yeah","not sure"],"answer":"not sure","explanation":"ไม่รู้สิ (mâi rúu sì): not sure"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"whatever makes you happy\"?","options":["เอาที่สบายใจ","ก็ได้แหละ","เอาเถอะ","แล้วแต่"],"answer":"เอาที่สบายใจ","explanation":"เอาที่สบายใจ (ao thîi sà-baai jai): whatever makes you happy"},{"id":"q7","kind":"multiple-choice","prompt":"What does ก็ประมาณนั้น mean?","options":["sure, as you say","something like that","so-so","fine"],"answer":"something like that","explanation":"ก็ประมาณนั้น (gâw bprà-maan nán): something like that"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"fine then\"?","options":["แล้วแต่","ไม่รู้สิ","ก็ได้แหละ","เอาเถอะ"],"answer":"ก็ได้แหละ","explanation":"ก็ได้แหละ (gâw dâai làe): fine then"},{"id":"q9","kind":"multiple-choice","prompt":"What does ก็งั้นๆ mean?","options":["fine","sure, as you say","whatever makes you happy","so-so"],"answer":"so-so","explanation":"ก็งั้นๆ (gâw ngán ngán): so-so"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"acceptable\"?","options":["ก็พอได้","เออๆ","ก็โอเค","ก็ประมาณนั้น"],"answer":"ก็พอได้","explanation":"ก็พอได้ (gâw phaw dâai): acceptable"}]', 9, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-slang', 'slang', 'Thai Slang', 'advanced', 'Spoken Thai', 'Short slang words you will hear and read online.', 8, '["Recognise 15 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["spoken thai"]', '2026-12-27', 'Slang moves fast and is informal. Recognise it first, use it with friends.

## Slang

| Thai | Say it | Meaning |
|---|---|---|
| จัดไป | jàt bpai | go for it |
| ลำไย | lam-yai | annoying, fed up |
| จึ้ง | jûeng | stunning, iconic |
| แกง | gaeng | to prank someone |
| โป๊ะ | bpó | busted, caught out |
| เท | thee | to ditch someone |
| ปัง | bpang | amazing, a hit |
| มนุษย์ป้า | má-nút bpâa | an entitled "auntie" (insulting) |
| เปย์ | bpee | to spend lavishly on someone |
| นอยด์ | nawy | anxious, bothered |
| ฟิน | fin | blissful |
| ชิล | chin | laid-back |
| แอบ | àep | secretly |
| โดน | dohn | to get hit or affected |
| แซ่บ | sâep | spicy, hot, fierce |', 12, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-slang', 'slang', '[{"id":"slang-1","front":"จัดไป","back":"go for it","phonetic":"jàt bpai"},{"id":"slang-2","front":"ลำไย","back":"annoying, fed up","phonetic":"lam-yai"},{"id":"slang-3","front":"จึ้ง","back":"stunning, iconic","phonetic":"jûeng"},{"id":"slang-4","front":"แกง","back":"to prank someone","phonetic":"gaeng"},{"id":"slang-5","front":"โป๊ะ","back":"busted, caught out","phonetic":"bpó"},{"id":"slang-6","front":"เท","back":"to ditch someone","phonetic":"thee"},{"id":"slang-7","front":"ปัง","back":"amazing, a hit","phonetic":"bpang"},{"id":"slang-8","front":"มนุษย์ป้า","back":"an entitled \"auntie\" (insulting)","phonetic":"má-nút bpâa"},{"id":"slang-9","front":"เปย์","back":"to spend lavishly on someone","phonetic":"bpee"},{"id":"slang-10","front":"นอยด์","back":"anxious, bothered","phonetic":"nawy"},{"id":"slang-11","front":"ฟิน","back":"blissful","phonetic":"fin"},{"id":"slang-12","front":"ชิล","back":"laid-back","phonetic":"chin"},{"id":"slang-13","front":"แอบ","back":"secretly","phonetic":"àep"},{"id":"slang-14","front":"โดน","back":"to get hit or affected","phonetic":"dohn"},{"id":"slang-15","front":"แซ่บ","back":"spicy, hot, fierce","phonetic":"sâep"}]', 10, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-slang', 'slang', 'Thai Slang', '[{"id":"q1","kind":"multiple-choice","prompt":"What does จัดไป mean?","options":["to prank someone","amazing, a hit","anxious, bothered","go for it"],"answer":"go for it","explanation":"จัดไป (jàt bpai): go for it"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"annoying, fed up\"?","options":["ลำไย","โป๊ะ","มนุษย์ป้า","ฟิน"],"answer":"ลำไย","explanation":"ลำไย (lam-yai): annoying, fed up"},{"id":"q3","kind":"multiple-choice","prompt":"What does แกง mean?","options":["secretly","to prank someone","amazing, a hit","anxious, bothered"],"answer":"to prank someone","explanation":"แกง (gaeng): to prank someone"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"busted, caught out\"?","options":["ฟิน","โดน","โป๊ะ","มนุษย์ป้า"],"answer":"โป๊ะ","explanation":"โป๊ะ (bpó): busted, caught out"},{"id":"q5","kind":"multiple-choice","prompt":"What does ปัง mean?","options":["anxious, bothered","secretly","go for it","amazing, a hit"],"answer":"amazing, a hit","explanation":"ปัง (bpang): amazing, a hit"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"an entitled \"auntie\" (insulting)\"?","options":["มนุษย์ป้า","ฟิน","โดน","ลำไย"],"answer":"มนุษย์ป้า","explanation":"มนุษย์ป้า (má-nút bpâa): an entitled \"auntie\" (insulting)"},{"id":"q7","kind":"multiple-choice","prompt":"What does นอยด์ mean?","options":["to prank someone","anxious, bothered","secretly","go for it"],"answer":"anxious, bothered","explanation":"นอยด์ (nawy): anxious, bothered"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"blissful\"?","options":["ลำไย","โป๊ะ","ฟิน","โดน"],"answer":"ฟิน","explanation":"ฟิน (fin): blissful"},{"id":"q9","kind":"multiple-choice","prompt":"What does แอบ mean?","options":["go for it","to prank someone","amazing, a hit","secretly"],"answer":"secretly","explanation":"แอบ (àep): secretly"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"to get hit or affected\"?","options":["โดน","ลำไย","โป๊ะ","มนุษย์ป้า"],"answer":"โดน","explanation":"โดน (dohn): to get hit or affected"}]', 10, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-dont', 'dont', 'Saying "Don''t" with อย่า', 'beginner', 'Grammar', 'One word plus any verb.', 6, '["Recognise 11 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["grammar"]', '2026-12-27', 'Put **อย่า** (yàa) before a verb. Add **นะ** (ná) to make it gentle.

## Commands

| Thai | Say it | Meaning |
|---|---|---|
| อย่าทำ | yàa tham | Don''t do it |
| อย่ามอง | yàa mawng | Don''t look |
| อย่าร้องไห้ | yàa ráwng hâi | Don''t cry |
| อย่าไป | yàa bpai | Don''t go |
| อย่าจับ | yàa jàp | Don''t touch |
| อย่าลืม | yàa luem | Don''t forget |
| อย่าฟัง | yàa fang | Don''t listen |
| อย่าเขียน | yàa khǐan | Don''t write |
| อย่าเล่น | yàa lên | Don''t play |
| อย่ากิน | yàa gin | Don''t eat |
| อย่าเชื่อ | yàa chûea | Don''t believe it |', 13, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-dont', 'dont', '[{"id":"dont-1","front":"อย่าทำ","back":"Don''t do it","phonetic":"yàa tham"},{"id":"dont-2","front":"อย่ามอง","back":"Don''t look","phonetic":"yàa mawng"},{"id":"dont-3","front":"อย่าร้องไห้","back":"Don''t cry","phonetic":"yàa ráwng hâi"},{"id":"dont-4","front":"อย่าไป","back":"Don''t go","phonetic":"yàa bpai"},{"id":"dont-5","front":"อย่าจับ","back":"Don''t touch","phonetic":"yàa jàp"},{"id":"dont-6","front":"อย่าลืม","back":"Don''t forget","phonetic":"yàa luem"},{"id":"dont-7","front":"อย่าฟัง","back":"Don''t listen","phonetic":"yàa fang"},{"id":"dont-8","front":"อย่าเขียน","back":"Don''t write","phonetic":"yàa khǐan"},{"id":"dont-9","front":"อย่าเล่น","back":"Don''t play","phonetic":"yàa lên"},{"id":"dont-10","front":"อย่ากิน","back":"Don''t eat","phonetic":"yàa gin"},{"id":"dont-11","front":"อย่าเชื่อ","back":"Don''t believe it","phonetic":"yàa chûea"}]', 11, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-dont', 'dont', 'Saying "Don''t" with อย่า', '[{"id":"q1","kind":"multiple-choice","prompt":"What does อย่าทำ mean?","options":["Don''t go","Don''t listen","Don''t eat","Don''t do it"],"answer":"Don''t do it","explanation":"อย่าทำ (yàa tham): Don''t do it"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"Don''t look\"?","options":["อย่ามอง","อย่าจับ","อย่าเขียน","อย่าเชื่อ"],"answer":"อย่ามอง","explanation":"อย่ามอง (yàa mawng): Don''t look"},{"id":"q3","kind":"multiple-choice","prompt":"What does อย่าร้องไห้ mean?","options":["Don''t do it","Don''t cry","Don''t forget","Don''t play"],"answer":"Don''t cry","explanation":"อย่าร้องไห้ (yàa ráwng hâi): Don''t cry"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"Don''t go\"?","options":["อย่ากิน","อย่ามอง","อย่าไป","อย่าฟัง"],"answer":"อย่าไป","explanation":"อย่าไป (yàa bpai): Don''t go"},{"id":"q5","kind":"multiple-choice","prompt":"What does อย่าจับ mean?","options":["Don''t write","Don''t believe it","Don''t cry","Don''t touch"],"answer":"Don''t touch","explanation":"อย่าจับ (yàa jàp): Don''t touch"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"Don''t forget\"?","options":["อย่าลืม","อย่าเล่น","อย่าทำ","อย่าไป"],"answer":"อย่าลืม","explanation":"อย่าลืม (yàa luem): Don''t forget"},{"id":"q7","kind":"multiple-choice","prompt":"What does อย่าฟัง mean?","options":["Don''t touch","Don''t listen","Don''t eat","Don''t look"],"answer":"Don''t listen","explanation":"อย่าฟัง (yàa fang): Don''t listen"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"Don''t write\"?","options":["อย่าร้องไห้","อย่าลืม","อย่าเขียน","อย่าเชื่อ"],"answer":"อย่าเขียน","explanation":"อย่าเขียน (yàa khǐan): Don''t write"},{"id":"q9","kind":"multiple-choice","prompt":"What does อย่าเล่น mean?","options":["Don''t do it","Don''t go","Don''t listen","Don''t play"],"answer":"Don''t play","explanation":"อย่าเล่น (yàa lên): Don''t play"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"Don''t eat\"?","options":["อย่ากิน","อย่ามอง","อย่าจับ","อย่าเขียน"],"answer":"อย่ากิน","explanation":"อย่ากิน (yàa gin): Don''t eat"}]', 11, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-go-and-come', 'go-and-come', 'Going and Coming', 'intermediate', 'Grammar', 'Directional verbs with ไป (bpai) and มา (maa).', 6, '["Recognise 12 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["grammar"]', '2026-12-27', '**ไป** points away from the speaker, **มา** towards the speaker.

## Away from me

| Thai | Say it | Meaning |
|---|---|---|
| เข้าไป | khâo bpai | go in |
| ออกไป | àwk bpai | go out |
| ขึ้นไป | khûen bpai | go up |
| ลงไป | long bpai | go down |
| เดินไป | doen bpai | walk away |
| กลับไป | glàp bpai | go back |

## Towards me

| Thai | Say it | Meaning |
|---|---|---|
| เข้ามา | khâo maa | come in |
| ออกมา | àwk maa | come out |
| ขึ้นมา | khûen maa | come up |
| ลงมา | long maa | come down |
| เดินมา | doen maa | walk towards me |
| กลับมา | glàp maa | come back |', 14, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-go-and-come', 'go-and-come', '[{"id":"go-and-come-1","front":"เข้าไป","back":"go in","phonetic":"khâo bpai"},{"id":"go-and-come-2","front":"ออกไป","back":"go out","phonetic":"àwk bpai"},{"id":"go-and-come-3","front":"ขึ้นไป","back":"go up","phonetic":"khûen bpai"},{"id":"go-and-come-4","front":"ลงไป","back":"go down","phonetic":"long bpai"},{"id":"go-and-come-5","front":"เดินไป","back":"walk away","phonetic":"doen bpai"},{"id":"go-and-come-6","front":"กลับไป","back":"go back","phonetic":"glàp bpai"},{"id":"go-and-come-7","front":"เข้ามา","back":"come in","phonetic":"khâo maa"},{"id":"go-and-come-8","front":"ออกมา","back":"come out","phonetic":"àwk maa"},{"id":"go-and-come-9","front":"ขึ้นมา","back":"come up","phonetic":"khûen maa"},{"id":"go-and-come-10","front":"ลงมา","back":"come down","phonetic":"long maa"},{"id":"go-and-come-11","front":"เดินมา","back":"walk towards me","phonetic":"doen maa"},{"id":"go-and-come-12","front":"กลับมา","back":"come back","phonetic":"glàp maa"}]', 12, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-go-and-come', 'go-and-come', 'Going and Coming', '[{"id":"q1","kind":"multiple-choice","prompt":"What does เข้าไป mean?","options":["go down","come in","come down","go in"],"answer":"go in","explanation":"เข้าไป (khâo bpai): go in"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"go out\"?","options":["ออกไป","เดินไป","ออกมา","เดินมา"],"answer":"ออกไป","explanation":"ออกไป (àwk bpai): go out"},{"id":"q3","kind":"multiple-choice","prompt":"What does ขึ้นไป mean?","options":["come back","go up","go back","come up"],"answer":"go up","explanation":"ขึ้นไป (khûen bpai): go up"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"go down\"?","options":["ลงมา","เข้าไป","ลงไป","เข้ามา"],"answer":"ลงไป","explanation":"ลงไป (long bpai): go down"},{"id":"q5","kind":"multiple-choice","prompt":"What does เดินไป mean?","options":["come out","walk towards me","go out","walk away"],"answer":"walk away","explanation":"เดินไป (doen bpai): walk away"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"come in\"?","options":["เข้ามา","ลงมา","เข้าไป","ลงไป"],"answer":"เข้ามา","explanation":"เข้ามา (khâo maa): come in"},{"id":"q7","kind":"multiple-choice","prompt":"What does ออกมา mean?","options":["walk away","come out","walk towards me","go out"],"answer":"come out","explanation":"ออกมา (àwk maa): come out"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"come up\"?","options":["ขึ้นไป","กลับไป","ขึ้นมา","กลับมา"],"answer":"ขึ้นมา","explanation":"ขึ้นมา (khûen maa): come up"},{"id":"q9","kind":"multiple-choice","prompt":"What does ลงมา mean?","options":["go in","go down","come in","come down"],"answer":"come down","explanation":"ลงมา (long maa): come down"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"walk towards me\"?","options":["เดินมา","ออกไป","เดินไป","ออกมา"],"answer":"เดินมา","explanation":"เดินมา (doen maa): walk towards me"}]', 12, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-question-words', 'question-words', 'Question Words', 'beginner', 'Grammar', 'Who, what, where, when and more.', 9, '["Recognise 17 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["grammar"]', '2026-12-27', 'Question words usually go where the answer would go: **นี่อะไร** (nîi à-rai), "this is what?".

## Questions

| Thai | Say it | Meaning |
|---|---|---|
| อะไร | à-rai | what |
| ใคร | khrai | who |
| ที่ไหน | thîi nǎi | where |
| เมื่อไหร่ | mûea rài | when |
| ทำไม | tham-mai | why |
| ยังไง | yang ngai | how |
| เท่าไหร่ | thâo rài | how much (price, amount) |
| กี่ | gìi | how many |
| อันไหน | an nǎi | which one |
| คนไหน | khon nǎi | which person |
| แบบไหน | bàep nǎi | what kind |
| แค่ไหน | khâe nǎi | to what extent |
| นานแค่ไหน | naan khâe nǎi | how long |
| กี่โมง | gìi mohng | what time |
| วันไหน | wan nǎi | which day |
| เดือนอะไร | duean à-rai | what month |
| ปีไหน | bpii nǎi | which year |', 15, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-question-words', 'question-words', '[{"id":"question-words-1","front":"อะไร","back":"what","phonetic":"à-rai"},{"id":"question-words-2","front":"ใคร","back":"who","phonetic":"khrai"},{"id":"question-words-3","front":"ที่ไหน","back":"where","phonetic":"thîi nǎi"},{"id":"question-words-4","front":"เมื่อไหร่","back":"when","phonetic":"mûea rài"},{"id":"question-words-5","front":"ทำไม","back":"why","phonetic":"tham-mai"},{"id":"question-words-6","front":"ยังไง","back":"how","phonetic":"yang ngai"},{"id":"question-words-7","front":"เท่าไหร่","back":"how much (price, amount)","phonetic":"thâo rài"},{"id":"question-words-8","front":"กี่","back":"how many","phonetic":"gìi"},{"id":"question-words-9","front":"อันไหน","back":"which one","phonetic":"an nǎi"},{"id":"question-words-10","front":"คนไหน","back":"which person","phonetic":"khon nǎi"},{"id":"question-words-11","front":"แบบไหน","back":"what kind","phonetic":"bàep nǎi"},{"id":"question-words-12","front":"แค่ไหน","back":"to what extent","phonetic":"khâe nǎi"},{"id":"question-words-13","front":"นานแค่ไหน","back":"how long","phonetic":"naan khâe nǎi"},{"id":"question-words-14","front":"กี่โมง","back":"what time","phonetic":"gìi mohng"},{"id":"question-words-15","front":"วันไหน","back":"which day","phonetic":"wan nǎi"},{"id":"question-words-16","front":"เดือนอะไร","back":"what month","phonetic":"duean à-rai"},{"id":"question-words-17","front":"ปีไหน","back":"which year","phonetic":"bpii nǎi"}]', 13, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-question-words', 'question-words', 'Question Words', '[{"id":"q1","kind":"multiple-choice","prompt":"What does อะไร mean?","options":["when","how much (price, amount)","which person","what"],"answer":"what","explanation":"อะไร (à-rai): what"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"who\"?","options":["ใคร","ทำไม","กี่","แบบไหน"],"answer":"ใคร","explanation":"ใคร (khrai): who"},{"id":"q3","kind":"multiple-choice","prompt":"What does เมื่อไหร่ mean?","options":["how long","when","how much (price, amount)","which person"],"answer":"when","explanation":"เมื่อไหร่ (mûea rài): when"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"how\"?","options":["แค่ไหน","วันไหน","ยังไง","อันไหน"],"answer":"ยังไง","explanation":"ยังไง (yang ngai): how"},{"id":"q5","kind":"multiple-choice","prompt":"What does เท่าไหร่ mean?","options":["which person","how long","what month","how much (price, amount)"],"answer":"how much (price, amount)","explanation":"เท่าไหร่ (thâo rài): how much (price, amount)"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"which one\"?","options":["อันไหน","แค่ไหน","วันไหน","อะไร"],"answer":"อันไหน","explanation":"อันไหน (an nǎi): which one"},{"id":"q7","kind":"multiple-choice","prompt":"What does แบบไหน mean?","options":["where","what kind","what time","which year"],"answer":"what kind","explanation":"แบบไหน (bàep nǎi): what kind"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"to what extent\"?","options":["อะไร","เมื่อไหร่","แค่ไหน","วันไหน"],"answer":"แค่ไหน","explanation":"แค่ไหน (khâe nǎi): to what extent"},{"id":"q9","kind":"multiple-choice","prompt":"What does กี่โมง mean?","options":["which year","where","how","what time"],"answer":"what time","explanation":"กี่โมง (gìi mohng): what time"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"what month\"?","options":["เดือนอะไร","ใคร","ทำไม","กี่"],"answer":"เดือนอะไร","explanation":"เดือนอะไร (duean à-rai): what month"}]', 13, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-connectors', 'connectors', 'Joining Sentences', 'intermediate', 'Grammar', 'Conjunctions and linking phrases.', 8, '["Recognise 15 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["grammar"]', '2026-12-27', 'The first group is everyday speech. The second is more formal and common in writing.

## Everyday

| Thai | Say it | Meaning |
|---|---|---|
| เพราะ | phráw | because |
| และ | láe | and |
| แล้วก็ | láew gâw | and also, and then |
| หรือ | rǔe | or |
| กับ | gàp | with |
| แต่ | dtàe | but |
| ถ้า | thâa | if |

## More formal

| Thai | Say it | Meaning |
|---|---|---|
| ในที่สุด | nai thîi sùt | finally |
| อย่างแน่นอน | yàang nâe nawn | certainly |
| นอกจากนั้น | nâwk jàak nán | in addition |
| ยิ่งนัก | yîng nák | exceedingly (literary) |
| แทนที่ | thaen thîi | instead |
| ในทำนองเดียวกัน | nai tham-nawng diao gan | likewise |
| ยิ่งไปกว่านั้น | yîng bpai gwàa nán | moreover |
| ในขณะเดียวกัน | nai khà-nà diao gan | meanwhile |', 16, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-connectors', 'connectors', '[{"id":"connectors-1","front":"เพราะ","back":"because","phonetic":"phráw"},{"id":"connectors-2","front":"และ","back":"and","phonetic":"láe"},{"id":"connectors-3","front":"แล้วก็","back":"and also, and then","phonetic":"láew gâw"},{"id":"connectors-4","front":"หรือ","back":"or","phonetic":"rǔe"},{"id":"connectors-5","front":"กับ","back":"with","phonetic":"gàp"},{"id":"connectors-6","front":"แต่","back":"but","phonetic":"dtàe"},{"id":"connectors-7","front":"ถ้า","back":"if","phonetic":"thâa"},{"id":"connectors-8","front":"ในที่สุด","back":"finally","phonetic":"nai thîi sùt"},{"id":"connectors-9","front":"อย่างแน่นอน","back":"certainly","phonetic":"yàang nâe nawn"},{"id":"connectors-10","front":"นอกจากนั้น","back":"in addition","phonetic":"nâwk jàak nán"},{"id":"connectors-11","front":"ยิ่งนัก","back":"exceedingly (literary)","phonetic":"yîng nák"},{"id":"connectors-12","front":"แทนที่","back":"instead","phonetic":"thaen thîi"},{"id":"connectors-13","front":"ในทำนองเดียวกัน","back":"likewise","phonetic":"nai tham-nawng diao gan"},{"id":"connectors-14","front":"ยิ่งไปกว่านั้น","back":"moreover","phonetic":"yîng bpai gwàa nán"},{"id":"connectors-15","front":"ในขณะเดียวกัน","back":"meanwhile","phonetic":"nai khà-nà diao gan"}]', 14, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-connectors', 'connectors', 'Joining Sentences', '[{"id":"q1","kind":"multiple-choice","prompt":"What does เพราะ mean?","options":["or","if","in addition","because"],"answer":"because","explanation":"เพราะ (phráw): because"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"and\"?","options":["และ","กับ","ในที่สุด","ยิ่งนัก"],"answer":"และ","explanation":"และ (láe): and"},{"id":"q3","kind":"multiple-choice","prompt":"What does หรือ mean?","options":["likewise","or","if","in addition"],"answer":"or","explanation":"หรือ (rǔe): or"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"with\"?","options":["ยิ่งนัก","ยิ่งไปกว่านั้น","กับ","ในที่สุด"],"answer":"กับ","explanation":"กับ (gàp): with"},{"id":"q5","kind":"multiple-choice","prompt":"What does ถ้า mean?","options":["in addition","likewise","because","if"],"answer":"if","explanation":"ถ้า (thâa): if"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"finally\"?","options":["ในที่สุด","ยิ่งนัก","ยิ่งไปกว่านั้น","และ"],"answer":"ในที่สุด","explanation":"ในที่สุด (nai thîi sùt): finally"},{"id":"q7","kind":"multiple-choice","prompt":"What does นอกจากนั้น mean?","options":["or","in addition","likewise","because"],"answer":"in addition","explanation":"นอกจากนั้น (nâwk jàak nán): in addition"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"exceedingly (literary)\"?","options":["และ","กับ","ยิ่งนัก","ยิ่งไปกว่านั้น"],"answer":"ยิ่งนัก","explanation":"ยิ่งนัก (yîng nák): exceedingly (literary)"},{"id":"q9","kind":"multiple-choice","prompt":"What does ในทำนองเดียวกัน mean?","options":["because","or","if","likewise"],"answer":"likewise","explanation":"ในทำนองเดียวกัน (nai tham-nawng diao gan): likewise"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"moreover\"?","options":["ยิ่งไปกว่านั้น","และ","กับ","ในที่สุด"],"answer":"ยิ่งไปกว่านั้น","explanation":"ยิ่งไปกว่านั้น (yîng bpai gwàa nán): moreover"}]', 14, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-everyday-objects', 'everyday-objects', 'Everyday Objects', 'beginner', 'Vocabulary', 'Twenty things around the house and in your bag.', 10, '["Recognise 20 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["vocabulary"]', '2026-12-27', 'Point at something and ask **นี่อะไร** (nîi à-rai) to collect more words.

## Objects

| Thai | Say it | Meaning |
|---|---|---|
| โทรศัพท์ | thoh-rá-sàp | phone |
| คอมพิวเตอร์ | khawm-phiu-dtôe | computer |
| โต๊ะ | dtó | table |
| เก้าอี้ | gâo-îi | chair |
| ปากกา | bpàak-gaa | pen |
| ดินสอ | din-sǎw | pencil |
| หนังสือ | nǎng-sǔe | book |
| กระเป๋า | grà-bpǎo | bag |
| กุญแจ | gun-jae | key |
| นาฬิกา | naa-lí-gaa | clock, watch |
| แก้วน้ำ | gâew náam | drinking glass |
| ขวดน้ำ | khùat náam | water bottle |
| ประตู | bprà-dtuu | door |
| หน้าต่าง | nâa-dtàang | window |
| เตียง | dtiang | bed |
| หมอน | mǎwn | pillow |
| รองเท้า | rawng-tháo | shoes |
| เสื้อ | sûea | shirt |
| พัดลม | phát-lom | fan |
| ตู้เย็น | dtûu yen | refrigerator |', 17, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-everyday-objects', 'everyday-objects', '[{"id":"everyday-objects-1","front":"โทรศัพท์","back":"phone","phonetic":"thoh-rá-sàp"},{"id":"everyday-objects-2","front":"คอมพิวเตอร์","back":"computer","phonetic":"khawm-phiu-dtôe"},{"id":"everyday-objects-3","front":"โต๊ะ","back":"table","phonetic":"dtó"},{"id":"everyday-objects-4","front":"เก้าอี้","back":"chair","phonetic":"gâo-îi"},{"id":"everyday-objects-5","front":"ปากกา","back":"pen","phonetic":"bpàak-gaa"},{"id":"everyday-objects-6","front":"ดินสอ","back":"pencil","phonetic":"din-sǎw"},{"id":"everyday-objects-7","front":"หนังสือ","back":"book","phonetic":"nǎng-sǔe"},{"id":"everyday-objects-8","front":"กระเป๋า","back":"bag","phonetic":"grà-bpǎo"},{"id":"everyday-objects-9","front":"กุญแจ","back":"key","phonetic":"gun-jae"},{"id":"everyday-objects-10","front":"นาฬิกา","back":"clock, watch","phonetic":"naa-lí-gaa"},{"id":"everyday-objects-11","front":"แก้วน้ำ","back":"drinking glass","phonetic":"gâew náam"},{"id":"everyday-objects-12","front":"ขวดน้ำ","back":"water bottle","phonetic":"khùat náam"},{"id":"everyday-objects-13","front":"ประตู","back":"door","phonetic":"bprà-dtuu"},{"id":"everyday-objects-14","front":"หน้าต่าง","back":"window","phonetic":"nâa-dtàang"},{"id":"everyday-objects-15","front":"เตียง","back":"bed","phonetic":"dtiang"},{"id":"everyday-objects-16","front":"หมอน","back":"pillow","phonetic":"mǎwn"},{"id":"everyday-objects-17","front":"รองเท้า","back":"shoes","phonetic":"rawng-tháo"},{"id":"everyday-objects-18","front":"เสื้อ","back":"shirt","phonetic":"sûea"},{"id":"everyday-objects-19","front":"พัดลม","back":"fan","phonetic":"phát-lom"},{"id":"everyday-objects-20","front":"ตู้เย็น","back":"refrigerator","phonetic":"dtûu yen"}]', 15, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-everyday-objects', 'everyday-objects', 'Everyday Objects', '[{"id":"q1","kind":"multiple-choice","prompt":"What does โทรศัพท์ mean?","options":["chair","book","clock, watch","phone"],"answer":"phone","explanation":"โทรศัพท์ (thoh-rá-sàp): phone"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"table\"?","options":["โต๊ะ","ดินสอ","กุญแจ","ขวดน้ำ"],"answer":"โต๊ะ","explanation":"โต๊ะ (dtó): table"},{"id":"q3","kind":"multiple-choice","prompt":"What does ปากกา mean?","options":["window","pen","bag","drinking glass"],"answer":"pen","explanation":"ปากกา (bpàak-gaa): pen"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"book\"?","options":["ประตู","หมอน","หนังสือ","นาฬิกา"],"answer":"หนังสือ","explanation":"หนังสือ (nǎng-sǔe): book"},{"id":"q5","kind":"multiple-choice","prompt":"What does กุญแจ mean?","options":["water bottle","bed","shirt","key"],"answer":"key","explanation":"กุญแจ (gun-jae): key"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"drinking glass\"?","options":["แก้วน้ำ","หน้าต่าง","รองเท้า","ตู้เย็น"],"answer":"แก้วน้ำ","explanation":"แก้วน้ำ (gâew náam): drinking glass"},{"id":"q7","kind":"multiple-choice","prompt":"What does ประตู mean?","options":["computer","door","pillow","fan"],"answer":"door","explanation":"ประตู (bprà-dtuu): door"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"bed\"?","options":["โทรศัพท์","เก้าอี้","เตียง","เสื้อ"],"answer":"เตียง","explanation":"เตียง (dtiang): bed"},{"id":"q9","kind":"multiple-choice","prompt":"What does รองเท้า mean?","options":["refrigerator","table","pencil","shoes"],"answer":"shoes","explanation":"รองเท้า (rawng-tháo): shoes"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"fan\"?","options":["พัดลม","คอมพิวเตอร์","ปากกา","กระเป๋า"],"answer":"พัดลม","explanation":"พัดลม (phát-lom): fan"}]', 15, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-cooking-ingredients', 'cooking-ingredients', 'Cooking Ingredients', 'beginner', 'Food', 'Basics for the market and the kitchen.', 5, '["Recognise 8 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["food"]', '2026-12-27', 'Say **ไม่ใส่** (mâi sài) before an ingredient to ask for a dish without it.

## Ingredients

| Thai | Say it | Meaning |
|---|---|---|
| มันฝรั่ง | man fà-ràng | potato |
| มะเขือเทศ | má-khǔea thêet | tomato |
| เนื้อ | núea | meat, beef |
| ไข่ | khài | egg |
| หัวหอม | hǔa hǎwm | onion |
| กระเทียม | grà-thiam | garlic |
| เกลือ | gluea | salt |
| น้ำตาล | nám dtaan | sugar |', 18, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-cooking-ingredients', 'cooking-ingredients', '[{"id":"cooking-ingredients-1","front":"มันฝรั่ง","back":"potato","phonetic":"man fà-ràng"},{"id":"cooking-ingredients-2","front":"มะเขือเทศ","back":"tomato","phonetic":"má-khǔea thêet"},{"id":"cooking-ingredients-3","front":"เนื้อ","back":"meat, beef","phonetic":"núea"},{"id":"cooking-ingredients-4","front":"ไข่","back":"egg","phonetic":"khài"},{"id":"cooking-ingredients-5","front":"หัวหอม","back":"onion","phonetic":"hǔa hǎwm"},{"id":"cooking-ingredients-6","front":"กระเทียม","back":"garlic","phonetic":"grà-thiam"},{"id":"cooking-ingredients-7","front":"เกลือ","back":"salt","phonetic":"gluea"},{"id":"cooking-ingredients-8","front":"น้ำตาล","back":"sugar","phonetic":"nám dtaan"}]', 16, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-cooking-ingredients', 'cooking-ingredients', 'Cooking Ingredients', '[{"id":"q1","kind":"multiple-choice","prompt":"What does มันฝรั่ง mean?","options":["egg","salt","tomato","potato"],"answer":"potato","explanation":"มันฝรั่ง (man fà-ràng): potato"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"tomato\"?","options":["มะเขือเทศ","หัวหอม","น้ำตาล","เนื้อ"],"answer":"มะเขือเทศ","explanation":"มะเขือเทศ (má-khǔea thêet): tomato"},{"id":"q3","kind":"multiple-choice","prompt":"What does เนื้อ mean?","options":["egg","meat, beef","garlic","potato"],"answer":"meat, beef","explanation":"เนื้อ (núea): meat, beef"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"egg\"?","options":["มะเขือเทศ","หัวหอม","ไข่","เกลือ"],"answer":"ไข่","explanation":"ไข่ (khài): egg"},{"id":"q5","kind":"multiple-choice","prompt":"What does หัวหอม mean?","options":["sugar","meat, beef","garlic","onion"],"answer":"onion","explanation":"หัวหอม (hǔa hǎwm): onion"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"garlic\"?","options":["กระเทียม","มันฝรั่ง","ไข่","เกลือ"],"answer":"กระเทียม","explanation":"กระเทียม (grà-thiam): garlic"},{"id":"q7","kind":"multiple-choice","prompt":"What does เกลือ mean?","options":["sugar","salt","tomato","onion"],"answer":"salt","explanation":"เกลือ (gluea): salt"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"sugar\"?","options":["กระเทียม","มันฝรั่ง","น้ำตาล","เนื้อ"],"answer":"น้ำตาล","explanation":"น้ำตาล (nám dtaan): sugar"}]', 16, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-bank-and-receipts', 'bank-and-receipts', 'Banks and Receipts', 'intermediate', 'Money', 'Words on your receipt and at the bank counter.', 12, '["Recognise 23 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["money"]', '2026-12-27', 'Look for these on receipts, ATM screens and bank forms.

## On a receipt

| Thai | Say it | Meaning |
|---|---|---|
| รวม | ruam | total |
| ส่วนลด | sùan lót | discount |
| ภาษี | phaa-sǐi | tax |
| เงินสด | ngoen sòt | cash |
| เงินทอน | ngoen thawn | change |
| รับเงิน | ráp ngoen | amount received |
| เวลา | wee-laa | time |
| วันที่ | wan thîi | date |
| สาขา | sǎa-khǎa | branch |
| ขอบคุณที่ใช้บริการ | khàwp-khun thîi chái baw-rí-gaan | thank you for using our service |
| ลูกค้า | lûuk kháa | customer |
| รายการ | raai gaan | item |
| จำนวน | jam-nuan | quantity |
| ยอดรวม | yâwt ruam | total amount |
| ใบเสร็จ | bai sèt | receipt |

## At the bank

| Thai | Say it | Meaning |
|---|---|---|
| ธนาคาร | thá-naa-khaan | bank |
| บัญชีธนาคาร | ban-chii thá-naa-khaan | bank account |
| ตู้เอทีเอ็ม | dtûu e-thii-em | ATM |
| แลกเปลี่ยนเงินตรา | lâek bplìan ngoen dtraa | money exchange |
| ค่าบริการ | khâa baw-rí-gaan | service charge |
| ยอดคงเหลือ | yâwt khong lǔea | balance |
| ตู้เซฟ | dtûu séf | safe |
| เงินกู้ | ngoen gûu | loan |', 19, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-bank-and-receipts', 'bank-and-receipts', '[{"id":"bank-and-receipts-1","front":"รวม","back":"total","phonetic":"ruam"},{"id":"bank-and-receipts-2","front":"ส่วนลด","back":"discount","phonetic":"sùan lót"},{"id":"bank-and-receipts-3","front":"ภาษี","back":"tax","phonetic":"phaa-sǐi"},{"id":"bank-and-receipts-4","front":"เงินสด","back":"cash","phonetic":"ngoen sòt"},{"id":"bank-and-receipts-5","front":"เงินทอน","back":"change","phonetic":"ngoen thawn"},{"id":"bank-and-receipts-6","front":"รับเงิน","back":"amount received","phonetic":"ráp ngoen"},{"id":"bank-and-receipts-7","front":"เวลา","back":"time","phonetic":"wee-laa"},{"id":"bank-and-receipts-8","front":"วันที่","back":"date","phonetic":"wan thîi"},{"id":"bank-and-receipts-9","front":"สาขา","back":"branch","phonetic":"sǎa-khǎa"},{"id":"bank-and-receipts-10","front":"ขอบคุณที่ใช้บริการ","back":"thank you for using our service","phonetic":"khàwp-khun thîi chái baw-rí-gaan"},{"id":"bank-and-receipts-11","front":"ลูกค้า","back":"customer","phonetic":"lûuk kháa"},{"id":"bank-and-receipts-12","front":"รายการ","back":"item","phonetic":"raai gaan"},{"id":"bank-and-receipts-13","front":"จำนวน","back":"quantity","phonetic":"jam-nuan"},{"id":"bank-and-receipts-14","front":"ยอดรวม","back":"total amount","phonetic":"yâwt ruam"},{"id":"bank-and-receipts-15","front":"ใบเสร็จ","back":"receipt","phonetic":"bai sèt"},{"id":"bank-and-receipts-16","front":"ธนาคาร","back":"bank","phonetic":"thá-naa-khaan"},{"id":"bank-and-receipts-17","front":"บัญชีธนาคาร","back":"bank account","phonetic":"ban-chii thá-naa-khaan"},{"id":"bank-and-receipts-18","front":"ตู้เอทีเอ็ม","back":"ATM","phonetic":"dtûu e-thii-em"},{"id":"bank-and-receipts-19","front":"แลกเปลี่ยนเงินตรา","back":"money exchange","phonetic":"lâek bplìan ngoen dtraa"},{"id":"bank-and-receipts-20","front":"ค่าบริการ","back":"service charge","phonetic":"khâa baw-rí-gaan"},{"id":"bank-and-receipts-21","front":"ยอดคงเหลือ","back":"balance","phonetic":"yâwt khong lǔea"},{"id":"bank-and-receipts-22","front":"ตู้เซฟ","back":"safe","phonetic":"dtûu séf"},{"id":"bank-and-receipts-23","front":"เงินกู้","back":"loan","phonetic":"ngoen gûu"}]', 17, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-bank-and-receipts', 'bank-and-receipts', 'Banks and Receipts', '[{"id":"q1","kind":"multiple-choice","prompt":"What does รวม mean?","options":["cash","time","thank you for using our service","total"],"answer":"total","explanation":"รวม (ruam): total"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"tax\"?","options":["ภาษี","รับเงิน","สาขา","รายการ"],"answer":"ภาษี","explanation":"ภาษี (phaa-sǐi): tax"},{"id":"q3","kind":"multiple-choice","prompt":"What does เงินทอน mean?","options":["total amount","change","date","customer"],"answer":"change","explanation":"เงินทอน (ngoen thawn): change"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"time\"?","options":["จำนวน","ธนาคาร","เวลา","ขอบคุณที่ใช้บริการ"],"answer":"เวลา","explanation":"เวลา (wee-laa): time"},{"id":"q5","kind":"multiple-choice","prompt":"What does ขอบคุณที่ใช้บริการ mean?","options":["quantity","bank","money exchange","thank you for using our service"],"answer":"thank you for using our service","explanation":"ขอบคุณที่ใช้บริการ (khàwp-khun thîi chái baw-rí-gaan): thank you for using our service"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"item\"?","options":["รายการ","ใบเสร็จ","ตู้เอทีเอ็ม","ยอดคงเหลือ"],"answer":"รายการ","explanation":"รายการ (raai gaan): item"},{"id":"q7","kind":"multiple-choice","prompt":"What does ยอดรวม mean?","options":["loan","total amount","bank account","service charge"],"answer":"total amount","explanation":"ยอดรวม (yâwt ruam): total amount"},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"bank account\"?","options":["เงินกู้","ภาษี","บัญชีธนาคาร","ค่าบริการ"],"answer":"บัญชีธนาคาร","explanation":"บัญชีธนาคาร (ban-chii thá-naa-khaan): bank account"},{"id":"q9","kind":"multiple-choice","prompt":"What does แลกเปลี่ยนเงินตรา mean?","options":["safe","discount","change","money exchange"],"answer":"money exchange","explanation":"แลกเปลี่ยนเงินตรา (lâek bplìan ngoen dtraa): money exchange"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"balance\"?","options":["ยอดคงเหลือ","รวม","เงินสด","เวลา"],"answer":"ยอดคงเหลือ","explanation":"ยอดคงเหลือ (yâwt khong lǔea): balance"}]', 17, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO lessons (id, slug, title, level, unit, description, duration, objectives, tags, published_at, body, sort_order, created_at, updated_at) VALUES ('lesson-swear-words', 'swear-words', 'Swear Words (to Recognise)', 'advanced', 'Spoken Thai', 'Strong language, so you know when you hear it.', 7, '["Recognise 14 Thai words and phrases","Say them aloud using the romanisation","Check yourself with the flashcards and quiz"]', '["spoken thai"]', '2026-12-27', '**Warning:** these are very offensive and can start a fight. Learn to recognise them, not to use them. The English is the nearest equivalent in strength.

## Strong language

| Thai | Say it | Meaning |
|---|---|---|
| โง่เหี้ยอะไร | ngôh hîa à-rai | Are you f**king stupid? |
| จะทำเหี้ยอะไร | jà tham hîa à-rai | What the f**k are you doing? |
| ช่างแม่ง | châang mâeng | F**k it |
| เหี้ย | hîa | f**k, damn |
| เหี้ยอะไรวะ | hîa à-rai wá | What the f**k? |
| หุบปากเหี้ยๆ | hùp bpàak hîa hîa | Shut the f**k up |
| ไอ้สัตว์ | âi sàt | you bastard (to a man) |
| อีสัตว์ | ii sàt | you b*tch (to a woman) |
| ควย | khuay | obscene word for penis, used like "f**k you" |
| ห่วยแตก | hùai dtàek | you suck, total rubbish |
| ไอ้ห่า | âi hàa | damn idiot |
| มึงเป็นใครวะ | mueng bpen khrai wá | Who the f**k are you? |
| ไอ้ชาติหมา | âi châat mǎa | bastard, scum |
| ไอ้ลูกหมา | âi lûuk mǎa | son of a b*tch |', 20, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO flashcard_decks (id, slug, cards, sort_order, created_at, updated_at) VALUES ('deck-swear-words', 'swear-words', '[{"id":"swear-words-1","front":"โง่เหี้ยอะไร","back":"Are you f**king stupid?","phonetic":"ngôh hîa à-rai"},{"id":"swear-words-2","front":"จะทำเหี้ยอะไร","back":"What the f**k are you doing?","phonetic":"jà tham hîa à-rai"},{"id":"swear-words-3","front":"ช่างแม่ง","back":"F**k it","phonetic":"châang mâeng"},{"id":"swear-words-4","front":"เหี้ย","back":"f**k, damn","phonetic":"hîa"},{"id":"swear-words-5","front":"เหี้ยอะไรวะ","back":"What the f**k?","phonetic":"hîa à-rai wá"},{"id":"swear-words-6","front":"หุบปากเหี้ยๆ","back":"Shut the f**k up","phonetic":"hùp bpàak hîa hîa"},{"id":"swear-words-7","front":"ไอ้สัตว์","back":"you bastard (to a man)","phonetic":"âi sàt"},{"id":"swear-words-8","front":"อีสัตว์","back":"you b*tch (to a woman)","phonetic":"ii sàt"},{"id":"swear-words-9","front":"ควย","back":"obscene word for penis, used like \"f**k you\"","phonetic":"khuay"},{"id":"swear-words-10","front":"ห่วยแตก","back":"you suck, total rubbish","phonetic":"hùai dtàek"},{"id":"swear-words-11","front":"ไอ้ห่า","back":"damn idiot","phonetic":"âi hàa"},{"id":"swear-words-12","front":"มึงเป็นใครวะ","back":"Who the f**k are you?","phonetic":"mueng bpen khrai wá"},{"id":"swear-words-13","front":"ไอ้ชาติหมา","back":"bastard, scum","phonetic":"âi châat mǎa"},{"id":"swear-words-14","front":"ไอ้ลูกหมา","back":"son of a b*tch","phonetic":"âi lûuk mǎa"}]', 18, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
INSERT OR IGNORE INTO quizzes (id, slug, title, questions, sort_order, created_at, updated_at) VALUES ('quiz-swear-words', 'swear-words', 'Swear Words (to Recognise)', '[{"id":"q1","kind":"multiple-choice","prompt":"What does โง่เหี้ยอะไร mean?","options":["f**k, damn","you bastard (to a man)","you suck, total rubbish","Are you f**king stupid?"],"answer":"Are you f**king stupid?","explanation":"โง่เหี้ยอะไร (ngôh hîa à-rai): Are you f**king stupid?"},{"id":"q2","kind":"multiple-choice","prompt":"How do you say \"What the f**k are you doing?\"?","options":["จะทำเหี้ยอะไร","เหี้ยอะไรวะ","อีสัตว์","ไอ้ห่า"],"answer":"จะทำเหี้ยอะไร","explanation":"จะทำเหี้ยอะไร (jà tham hîa à-rai): What the f**k are you doing?"},{"id":"q3","kind":"multiple-choice","prompt":"What does ช่างแม่ง mean?","options":["Who the f**k are you?","F**k it","Shut the f**k up","obscene word for penis, used like \"f**k you\""],"answer":"F**k it","explanation":"ช่างแม่ง (châang mâeng): F**k it"},{"id":"q4","kind":"multiple-choice","prompt":"How do you say \"What the f**k?\"?","options":["ไอ้ห่า","ไอ้ลูกหมา","เหี้ยอะไรวะ","อีสัตว์"],"answer":"เหี้ยอะไรวะ","explanation":"เหี้ยอะไรวะ (hîa à-rai wá): What the f**k?"},{"id":"q5","kind":"multiple-choice","prompt":"What does หุบปากเหี้ยๆ mean?","options":["obscene word for penis, used like \"f**k you\"","Who the f**k are you?","Are you f**king stupid?","Shut the f**k up"],"answer":"Shut the f**k up","explanation":"หุบปากเหี้ยๆ (hùp bpàak hîa hîa): Shut the f**k up"},{"id":"q6","kind":"multiple-choice","prompt":"How do you say \"you b*tch (to a woman)\"?","options":["อีสัตว์","ไอ้ห่า","ไอ้ลูกหมา","ช่างแม่ง"],"answer":"อีสัตว์","explanation":"อีสัตว์ (ii sàt): you b*tch (to a woman)"},{"id":"q7","kind":"multiple-choice","prompt":"What does ควย mean?","options":["f**k, damn","obscene word for penis, used like \"f**k you\"","Who the f**k are you?","Are you f**king stupid?"],"answer":"obscene word for penis, used like \"f**k you\"","explanation":"ควย (khuay): obscene word for penis, used like \"f**k you\""},{"id":"q8","kind":"multiple-choice","prompt":"How do you say \"you suck, total rubbish\"?","options":["จะทำเหี้ยอะไร","เหี้ยอะไรวะ","ห่วยแตก","ไอ้ชาติหมา"],"answer":"ห่วยแตก","explanation":"ห่วยแตก (hùai dtàek): you suck, total rubbish"},{"id":"q9","kind":"multiple-choice","prompt":"What does มึงเป็นใครวะ mean?","options":["Are you f**king stupid?","f**k, damn","you bastard (to a man)","Who the f**k are you?"],"answer":"Who the f**k are you?","explanation":"มึงเป็นใครวะ (mueng bpen khrai wá): Who the f**k are you?"},{"id":"q10","kind":"multiple-choice","prompt":"How do you say \"bastard, scum\"?","options":["ไอ้ชาติหมา","จะทำเหี้ยอะไร","เหี้ยอะไรวะ","อีสัตว์"],"answer":"ไอ้ชาติหมา","explanation":"ไอ้ชาติหมา (âi châat mǎa): bastard, scum"}]', 18, '2026-12-27T00:00:00.000Z', '2026-12-27T00:00:00.000Z');
