# 推送到 GitHub 步骤

## 方法 1：创建新仓库（推荐）

1. **在 GitHub 创建新仓库**
   - 访问 https://github.com/new
   - 仓库名：`daily-english-skill`
   - 描述：每日英语词汇推送 - OpenClaw Skill
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize with README"（我们已经有了）

2. **本地初始化并推送**
```bash
# 进入 skill 目录
cd /workspace/skills/daily-english

# 初始化 Git 仓库
git init
git add .
git commit -m "feat: 初始版本 - 每日英语词汇推送 (音标+谐音+真人发音)"

# 关联远程仓库（替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/daily-english-skill.git

# 推送
git branch -M main
git push -u origin main
```

3. **需要身份验证？**
```bash
# 使用 Personal Access Token
# 在 https://github.com/settings/tokens 创建 token
# 权限勾选：repo (全部)

# 推送时输入：
# Username: 你的 GitHub 用户名
# Password: 刚创建的 token（不是密码！）
```

## 方法 2：添加到现有仓库

如果你已有一个 skills 仓库：

```bash
# 复制到你的仓库
cp -r /workspace/skills/daily-english /path/to/your/repo/skills/

cd /path/to/your/repo
git add skills/daily-english
git commit -m "feat: 添加每日英语 skill"
git push
```

## 方法 3：我帮你推送（需要 Token）

如果你想让我推送，发给我：
1. GitHub 用户名
2. 仓库名（或创建新仓库）
3. Personal Access Token（临时的，用完就删）

命令示例：
```bash
git config --global user.name "Sen Zhang"
git config --global user.email "sen.zhang@binance.com"
git remote add origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/daily-english-skill.git
git push -u origin main
```

---

## 快速命令（复制粘贴版）

```bash
# 第一步：进入目录
cd /workspace/skills/daily-english

# 第二步：初始化 Git
git init
git add .
git commit -m "feat: 每日英语 v1.0.0 - 音标+谐音+Google TTS"

# 第三步：关联远程（改成你的仓库地址）
git remote add origin https://github.com/YOUR_USERNAME/daily-english-skill.git

# 第四步：推送
git branch -M main
git push -u origin main
```

## 推送后的效果

仓库结构：
```
daily-english-skill/
├── README.md           # 完整文档
├── SKILL.md           # OpenClaw skill 元数据
├── package.json       # npm 配置
└── daily-english.js   # 主程序 (200+ 行)
```

## 下一步

推送成功后，你可以：
1. 在 GitHub 上添加 Topics：`english`, `vocabulary`, `openclaw`, `tts`
2. 创建 Release 版本：v1.0.0
3. 分享给其他人使用
4. 提交到 ClawHub（如果你想公开分享）

---

需要我执行推送吗？给我：
- GitHub 用户名
- 仓库名（或告诉我创建新的）
- Personal Access Token（临时）
