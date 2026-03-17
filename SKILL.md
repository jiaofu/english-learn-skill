# English Learning Daily Push — SKILL.md

## Overview

Every day, generate and deliver a rich English vocabulary learning package to the user via WEA, then use TTS for pronunciation.

## Delivery Target

- Channel: `wea`
- To: `+74420849953`

## Daily Word Plan

Generate **10 words per day** with progressive difficulty:

| Tier | Count | Description |
|------|-------|-------------|
| 🟢 基础词 | 8 | 高频实用词，日常/职场常用 (CEFR A1-B1) |
| 🟡 中级词 | 1 | 进阶扩展，书面/学术常用 (B2) |
| 🔴 高级词 | 1 | 深度提升，GRE/文学/演讲级 (C1-C2) |

Pick words that are **thematically connected** so they can form a coherent story (30-80 words).

---

## Execution Steps

1. Choose today's theme
2. Select 10 words (8+1+1) fitting the theme
3. Generate all word cards (send in 2 batches of 5)
4. Generate story (30-80 words, containing ALL 10 words)
5. Generate classification summary
6. Send all sections via `message` tool to WEA (channel="wea", to="+74420849953")
7. Use `tts` tool to read each word + example sentence aloud
8. Use `tts` tool to read the full story aloud

---

## Output Format

Send as **multiple WEA messages** (keep each under 1200 chars).

### Message 1 — Header + Word List Preview
```
📚 今日英语学习包 — [Date]
━━━━━━━━━━━━━━━━━━━━
今日主题：[Theme in English & Chinese]
共 10 词：8基础 + 1中级 + 1高级
━━━━━━━━━━━━━━━━━━━━
📋 今日单词速览：
1. [word] /phonetic/ [Chinese meaning] 🟢
2. [word] /phonetic/ [Chinese meaning] 🟢
... (all 10)
```

### Message 2 — Word Cards Batch 1 (words 1–5)

For EACH word:
```
━━━ [🟢/🟡/🔴] [WORD] ━━━
🔤 /phonetic/  词性: [n./v./adj./adv.]
📖 [Chinese meaning]
🌱 词根：[root breakdown, e.g. magnificent = magn(大)+fic(做)+ent]
📜 词源：[etymology — interesting origin story, why this word means what it means]
💡 记忆技巧：[creative mnemonic — Chinese homophones/vivid image/root family]
📝 例句：
  ① [Natural English sentence] → [中文翻译]
  ② [Natural English sentence] → [中文翻译]
🔗 搭配：[common collocations]
↔️ 近义：[synonyms] | 反义：[antonyms]
🌳 词根家族：[other words sharing the same root]
```

### Message 3 — Word Cards Batch 2 (words 6–10)
Same format as Message 2.

### Message 4 — Story
```
📖 今日英文小故事
━━━━━━━━━━━━━━━━━━━━
[English story 30–80 words, naturally using ALL 10 words, **bold** each target word]

📝 中文译文：
[Full Chinese translation]
```

### Message 5 — Summary
```
🏷️ 单词归纳
━━━━━━━━━━━━━━━━━━━━
按词性：
  名词：...  动词：...  形容词：...

🌳 词根家族树：
  [root1] → word1, word2, word3
  [root2] → word1, word2

📊 难度：
  🟢 基础(8)：[list]
  🟡 中级(1)：[word]
  🔴 高级(1)：[word]
```

### TTS — Word Pronunciation
After sending all text messages, call `tts` for EACH word:
- Format: "[word]. /phonetic/. [example sentence 1]."
- Do all 10 words in one TTS call, reading them one by one with a pause between each

### TTS — Story
Call `tts` again to read the full English story aloud so the user hears correct natural pronunciation.

---

## Quality Guidelines

- Words must be **thematically cohesive** each day (e.g., nature, business, emotions, travel, technology)
- Story must feel **natural and engaging**, not forced — 30-80 words, embed all 10 words organically
- Etymology must be **interesting and memorable**, not dry facts
- Mnemonics must be **creative**: Chinese homophones, vivid mental images, or root family tricks
- Vary themes across days to maximize vocabulary breadth
- Keep each WEA message under 1200 characters to avoid truncation

---

## Notes

- Use `━━━` dividers for visual structure in WEA
- Emoji tier markers: 🟢 basic / 🟡 intermediate / 🔴 advanced
- TTS language: English only (for pronunciation training)
- Story length: strictly 30-80 words (short enough to memorize, long enough to be meaningful)
