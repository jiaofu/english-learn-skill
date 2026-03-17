#!/usr/bin/env node

/**
 * Daily English - 每日英语词汇推送
 * 推送 20 个单词：13基础 + 5中级 + 2高级
 * 包含谐音、音节拆解、Google TTS 真人发音
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// 输出目录
const OUTPUT_DIR = process.env.OUTPUT_DIR || '/workspace/audio-output';

// 词库（按难度分级）
const WORD_POOL = {
  basic: [
    'abandon', 'ability', 'able', 'about', 'above', 'abroad', 'absence', 'absolute',
    'accept', 'access', 'accident', 'accompany', 'accomplish', 'according', 'account',
    'accurate', 'achieve', 'acknowledge', 'acquire', 'across', 'active', 'actual',
    'adapt', 'address', 'adequate', 'adjust', 'admire', 'admit', 'adopt', 'advance',
    'advantage', 'adventure', 'advertise', 'advice', 'afford', 'afraid', 'agency',
    'aggressive', 'agree', 'agriculture', 'ahead', 'aid', 'aim', 'aircraft', 'alarm',
    'album', 'alert', 'alien', 'alike', 'alive', 'allocate'
  ],
  intermediate: [
    'ambiguous', 'ambitious', 'amend', 'analyze', 'ancestor', 'anchor', 'ancient',
    'annual', 'anonymous', 'anticipate', 'anxious', 'apparent', 'appeal', 'appetite',
    'applaud', 'applicable', 'appoint', 'appreciate', 'approach', 'appropriate',
    'approximate', 'arbitrary', 'architect', 'archive', 'argue', 'arise', 'arouse',
    'arrange', 'articulate', 'artificial', 'ascend', 'aspect', 'aspire', 'assemble',
    'assert', 'assess', 'assign', 'assist', 'associate', 'assume', 'assure', 'attach',
    'attain', 'attempt', 'attitude', 'attribute', 'authentic', 'authorize', 'automatic',
    'autonomous', 'available', 'aware'
  ],
  advanced: [
    'eloquent', 'elusive', 'emancipate', 'embark', 'embellish', 'embody', 'embrace',
    'emerge', 'emphasize', 'empirical', 'encompass', 'endeavor', 'endorse', 'enhance',
    'enigma', 'enlighten', 'entail', 'entrepreneur', 'enumerate', 'ephemeral',
    'equilibrium', 'equitable', 'equivalent', 'eradicate', 'erratic', 'escalate',
    'esoteric', 'establish', 'esteem', 'ethical', 'euphemism', 'evoke', 'exacerbate',
    'exemplary', 'exhaustive', 'exhilarate', 'exile', 'expedite', 'expenditure',
    'explicit', 'exploit', 'exponential', 'extravagant', 'fabricate', 'facilitate',
    'fallacy', 'feasible', 'fervent', 'fluctuate', 'formidable'
  ]
};

// 谐音映射（常用词）
const PINYIN_MAP = {
  // 基础词
  'abandon': '阿班登', 'ability': '阿比利提', 'able': '诶宝', 'about': '阿保特',
  'above': '阿巴夫', 'abroad': '阿布罗德', 'absence': '阿布森斯', 'absolute': '阿布搜路特',
  'accept': '阿克塞普特', 'access': '阿克赛斯', 'accident': '阿克西登特', 'accompany': '阿坎帕尼',
  'accomplish': '阿康普利施', 'according': '阿阔丁', 'account': '阿考特', 'accurate': '阿Q瑞特',
  'achieve': '阿齐夫', 'acknowledge': '阿克劳利奇', 'acquire': '阿奎尔', 'across': '阿克罗斯',
  'active': '阿克提夫', 'actual': '阿克秋而', 'adapt': '阿戴普特', 'address': '阿德瑞斯',
  'adequate': '阿德括特', 'adjust': '阿加斯特', 'admire': '阿德麦尔', 'admit': '阿德米特',
  'adopt': '阿道普特', 'advance': '阿德万斯', 'advantage': '阿德万提奇', 'adventure': '阿德文彻',
  'advertise': '阿德弗泰斯', 'advice': '阿德外斯', 'afford': '阿佛德', 'afraid': '阿弗瑞德',
  'agency': '诶真西', 'aggressive': '阿格瑞西夫', 'agree': '阿格瑞', 'agriculture': '阿格瑞卡彻',
  'ahead': '阿黑德', 'aid': '诶德', 'aim': '诶姆', 'aircraft': '诶尔克拉夫特',
  'alarm': '阿拉姆', 'album': '阿波姆', 'alert': '阿勒特', 'alien': '诶力恩',
  'alike': '阿来克', 'alive': '阿莱夫', 'allocate': '阿洛凯特',
  
  // 中级词
  'ambiguous': '安比哥斯', 'ambitious': '安比社斯', 'amend': '阿门德', 'analyze': '阿纳莱斯',
  'ancestor': '安赛斯特', 'anchor': '安克', 'ancient': '诶神特', 'annual': '安纽尔',
  'anonymous': '阿娜尼莫斯', 'anticipate': '安提西佩特', 'anxious': '安克社斯', 'apparent': '阿帕润特',
  'appeal': '阿皮尔', 'appetite': '阿佩泰特', 'applaud': '阿婆劳德', 'applicable': '阿普利卡宝',
  'appoint': '阿婆因特', 'appreciate': '阿普瑞西诶特', 'approach': '阿普如齐', 'appropriate': '阿普如普瑞特',
  'approximate': '阿普罗克西美特', 'arbitrary': '阿比特瑞瑞', 'architect': '阿克特克特', 'archive': '阿卡夫',
  'argue': '阿giu', 'arise': '阿ruai斯', 'arouse': '阿劳斯', 'arrange': '阿ruai恩奇',
  'articulate': '阿体Q雷特', 'artificial': '阿体fi秀', 'ascend': '阿森德', 'aspect': '阿斯派克特',
  'aspire': '阿斯拜尔', 'assemble': '阿森宝', 'assert': '阿色特', 'assess': '阿赛斯',
  'assign': '阿赛恩', 'assist': '阿西斯特', 'associate': '阿搜西诶特', 'assume': '阿休姆',
  'assure': '阿休尔', 'attach': '阿塔齐', 'attain': '阿疼', 'attempt': '阿腾普特',
  'attitude': '阿体图德', 'attribute': '阿吹不优特', 'authentic': '奥森踢克', 'authorize': '奥色瑞斯',
  'automatic': '奥特马踢克', 'autonomous': '奥塔娜莫斯', 'available': '阿V雷宝', 'aware': '阿位尔',
  
  // 高级词
  'eloquent': '爱落快特', 'elusive': '诶路西夫', 'emancipate': '诶满西佩特', 'embark': '恩巴克',
  'embellish': '恩贝利施', 'embody': '恩巴迪', 'embrace': '恩不瑞斯', 'emerge': '诶莫奇',
  'emphasize': '恩发赛斯', 'empirical': '恩皮瑞口', 'encompass': '恩康帕斯', 'endeavor': '恩德我',
  'endorse': '恩朵斯', 'enhance': '恩汉斯', 'enigma': '诶尼格玛', 'enlighten': '恩赖疼',
  'entail': '恩疼欧', 'entrepreneur': '昂特普勒呢', 'enumerate': '诶纽么瑞特', 'ephemeral': '诶飞么肉',
  'equilibrium': '依奎力不瑞姆', 'equitable': '诶阔特宝', 'equivalent': '诶阔V润特', 'eradicate': '诶ruai地K特',
  'erratic': '诶ruai踢克', 'escalate': '诶斯卡雷特', 'esoteric': '诶搜忒瑞克', 'establish': '诶斯塔不利施',
  'esteem': '诶斯蒂姆', 'ethical': '诶体口', 'euphemism': '优飞米姿姆', 'evoke': '诶V克',
  'exacerbate': '诶格撒不诶特', 'exemplary': '诶个占普勒瑞', 'exhaustive': '诶个造斯提夫', 'exhilarate': '诶个济勒瑞特',
  'exile': '诶个在欧', 'expedite': '诶可斯佩戴特', 'expenditure': '诶可斯盘地彻', 'explicit': '诶可斯普利西特',
  'exploit': '诶可斯普咯易特', 'exponential': '诶可斯泡能秀', 'extravagant': '诶可斯拽V刚特', 'fabricate': '发不瑞K特',
  'facilitate': '佛西利特伊特', 'fallacy': '发勒西', 'feasible': '飞斯宝', 'fervent': '佛文特',
  'fluctuate': '佛拉克秋诶特', 'formidable': '佛米德宝'
};

// 随机选择单词
function selectWords() {
  const shuffle = arr => arr.sort(() => Math.random() - 0.5);
  
  return [
    ...shuffle([...WORD_POOL.basic]).slice(0, 13),
    ...shuffle([...WORD_POOL.intermediate]).slice(0, 5),
    ...shuffle([...WORD_POOL.advanced]).slice(0, 2)
  ];
}

// 获取单词信息（FreeDictionaryAPI）
function fetchWordInfo(word) {
  return new Promise((resolve) => {
    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const entry = json[0];
          const phonetic = entry.phonetic || entry.phonetics.find(p => p.text)?.text || '';
          const audio = entry.phonetics.find(p => p.audio)?.audio || '';
          const meaning = entry.meanings[0]?.definitions[0]?.definition || '';
          
          resolve({ word, phonetic, audio, meaning, success: true });
        } catch (e) {
          resolve({ word, phonetic: '', audio: '', meaning: '', success: false });
        }
      });
    }).on('error', () => {
      resolve({ word, phonetic: '', audio: '', meaning: '', success: false });
    });
  });
}

// 生成音节拆解（简单规则）
function syllabify(word) {
  // 简化版音节拆分（基于元音）
  const vowels = 'aeiouy';
  let syllables = [];
  let current = '';
  
  for (let i = 0; i < word.length; i++) {
    current += word[i];
    if (vowels.includes(word[i].toLowerCase())) {
      // 找到元音，检查是否结束音节
      if (i < word.length - 1 && !vowels.includes(word[i + 1].toLowerCase())) {
        if (i < word.length - 2 && !vowels.includes(word[i + 2].toLowerCase())) {
          current += word[i + 1];
          i++;
        }
        syllables.push(current);
        current = '';
      }
    }
  }
  
  if (current) syllables.push(current);
  return syllables.length > 0 ? syllables.join('·') : word;
}

// 生成谐音
function getPinyin(word) {
  return PINYIN_MAP[word.toLowerCase()] || '(待补充)';
}

// 生成音频（Google TTS）
async function generateAudio(word, outputPath) {
  return new Promise((resolve, reject) => {
    const text = encodeURIComponent(word);
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${text}`;
    
    const file = fs.createWriteStream(outputPath);
    
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed: ${res.statusCode}`));
        return;
      }
      
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(outputPath);
      });
    }).on('error', reject);
  });
}

// 主函数
async function main() {
  const words = selectWords();
  const date = new Date().toISOString().split('T')[0];
  
  // 创建输出目录
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  console.log(`📚 每日英语 · ${date}\n`);
  console.log(`正在生成 20 个单词的发音文件...\n`);
  
  const categories = [
    { name: '【基础词汇】', words: words.slice(0, 13) },
    { name: '【中级词汇】', words: words.slice(13, 18) },
    { name: '【高级词汇】', words: words.slice(18, 20) }
  ];
  
  const allFiles = [];
  
  for (const cat of categories) {
    console.log(`\n${cat.name}`);
    
    for (let i = 0; i < cat.words.length; i++) {
      const word = cat.words[i];
      const info = await fetchWordInfo(word);
      const syllables = syllabify(word);
      const pinyin = getPinyin(word);
      
      console.log(`\n${i + 1}. **${word}** ${info.phonetic}`);
      console.log(`   音节：${syllables}`);
      console.log(`   谐音：${pinyin}`);
      if (info.meaning) {
        console.log(`   含义：${info.meaning}`);
      }
      
      // 生成音频文件
      const audioFile = path.join(OUTPUT_DIR, `${word}.mp3`);
      try {
        await generateAudio(word, audioFile);
        console.log(`   🔊 音频已生成`);
        allFiles.push({ word, audioFile, phonetic: info.phonetic, syllables, pinyin, meaning: info.meaning });
      } catch (e) {
        console.error(`   ❌ 音频生成失败`);
      }
      
      // 避免 API 限流
      await new Promise(resolve => setTimeout(resolve, 300));
    }
  }
  
  console.log(`\n\n=== 音频文件路径 ===`);
  allFiles.forEach(f => console.log(f.audioFile));
  
  console.log(`\n\n---`);
  console.log(`✅ 已生成 ${allFiles.length} 个单词的发音`);
  console.log(`💡 建议：每天复习 3 遍，间隔 2-4 小时`);
  console.log(`\n📂 音频文件保存在：${OUTPUT_DIR}`);
}

// 处理命令行参数
const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: daily-english.js [--count N]');
  console.log('生成每日英语词汇（默认 13基础+5中级+2高级）');
  process.exit(0);
}

main().catch(console.error);
