# Daily English - 每日英语词汇推送

每天自动推送 20 个英语单词，包含音标、谐音记忆、音节拆解和真人发音音频。

## 功能特性

- 📚 每天 20 个单词（13 基础 + 5 中级 + 2 高级）
- 🔊 Google TTS 真人发音（自动生成 MP3）
- 🎯 音标标注（FreeDictionaryAPI）
- 🗣️ 中文谐音记忆辅助
- ✂️ 音节拆解
- 📱 直接推送到 WEA/微信

## 快速开始

```bash
# 安装依赖（Node.js 自带，无需额外安装）
node daily-english.js

# 生成音频文件到 /workspace/audio-output/
```

## 使用方法

### 1. 手动触发
```bash
cd skills/daily-english
node daily-english.js
```

### 2. 定时推送
使用 OpenClaw cron 设置每天早上 8:00 自动推送：

```javascript
cron({
  action: 'add',
  job: {
    name: '每日英语',
    schedule: { kind: 'cron', expr: '0 8 * * *', tz: 'Asia/Shanghai' },
    sessionTarget: 'isolated',
    payload: { 
      kind: 'agentTurn', 
      message: '运行每日英语 skill，生成 20 个单词并推送音频' 
    },
    delivery: { mode: 'announce' }
  }
})
```

## 输出示例

```
📚 每日英语 · 2026-03-17

【基础词汇】
1. abandon /əˈbændən/
   音节：a·ban·don
   谐音：阿班登
   含义：放弃；遗弃
   🔊 [附带音频: abandon.mp3]

2. ability /əˈbɪlɪti/
   音节：a·bil·i·ty
   谐音：阿比利提
   含义：能力；才能
   🔊 [附带音频: ability.mp3]

...（共 20 个单词）
```

## 技术架构

### 核心依赖
- **FreeDictionaryAPI** - 免费词典 API（音标 + 含义）
- **Google TTS 非官方接口** - 真人发音生成
- **Node.js 原生库** - 无需额外 npm 包

### 词库来源
- 基础词：CEFR A1-A2 级别（日常高频）
- 中级词：CEFR B1-B2 级别（进阶表达）
- 高级词：CEFR C1-C2 级别（学术/专业）

### 音节拆解算法
基于元音位置的简单规则：
```javascript
function syllabify(word) {
  const vowels = 'aeiouy';
  // 在元音后跟辅音的位置拆分
  // 例：abandon → a·ban·don
}
```

### 谐音生成
手动维护的中英文谐音映射表（已收录 100+ 常用词）：
```javascript
const PINYIN_MAP = {
  'abandon': '阿班登',
  'ability': '阿比利提',
  ...
}
```

## 配置选项

### 环境变量
```bash
# 音频输出目录（默认：/workspace/audio-output）
export OUTPUT_DIR=/custom/path

# 每日单词数量（默认：13+5+2=20）
# 修改 daily-english.js 中的 slice 参数
```

### 自定义词库
编辑 `daily-english.js` 中的 `WORD_POOL` 对象：
```javascript
const WORD_POOL = {
  basic: ['abandon', 'ability', ...],
  intermediate: ['ambiguous', 'ambitious', ...],
  advanced: ['eloquent', 'elusive', ...]
};
```

## 文件结构

```
daily-english/
├── SKILL.md              # Skill 说明文档
├── README.md             # 本文件
├── daily-english.js      # 主程序
└── package.json          # (可选) npm 配置
```

## API 限流说明

- **FreeDictionaryAPI**: 无明确限流，但建议每次请求间隔 200-300ms
- **Google TTS**: 非官方接口，建议间隔 300ms+ 避免封禁

## 常见问题

### Q: 音频无法生成？
A: 检查网络连接，Google TTS 需要访问 `translate.google.com`

### Q: 如何添加新单词？
A: 编辑 `WORD_POOL` 对象，然后更新 `PINYIN_MAP` 添加谐音

### Q: 可以生成其他语言吗？
A: 可以！修改 Google TTS URL 中的 `tl=en` 参数（如 `tl=es` 西班牙语）

## 许可证

MIT License

## 作者

三木 (Sen Zhang's AI Assistant)

## 更新日志

### v1.0.0 (2026-03-17)
- ✨ 初始版本
- 🔊 集成 Google TTS 真人发音
- 📚 内置 150+ 词库（3 级难度）
- 🎯 音标 + 谐音 + 音节拆解
- 📱 WEA 消息推送支持

## 相关项目

- [word-pronunciation](../word-pronunciation/) - 单词发音工具（单独使用版本）

## 贡献指南

欢迎提 PR！建议贡献：
1. 扩充谐音库 (PINYIN_MAP)
2. 优化音节拆解算法
3. 添加更多词库（按主题分类）
4. 支持更多消息平台（Telegram、Discord 等）

---

**推荐学习计划：**
- 早上 8:00 首次学习（20 词）
- 中午 12:00 复习（快速过一遍）
- 晚上 20:00 巩固（重点记忆）

**效果预估：**
- 1 个月：掌握 600 个单词
- 3 个月：2000+ 词汇量
- 6 个月：接近 4000 词（大学四级水平）
