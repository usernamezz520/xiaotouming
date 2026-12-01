# 📐 高数弑君 · Advanced Math Slay

> 高等数学（上）主题 · Roguelike 卡牌爬塔 · 灵感源于《杀戮尖塔》

**[▶ 在线游玩](https://你的用户名.github.io/你的仓库名)** （部署后可用）

---

## 怎么玩

1. 你是一名数学法师，初始牌组只有**数字牌**和**运算符牌**
2. **点击卡牌**选入表达式槽 → 点击「⚡出牌」消耗能量打出伤害
3. 打完能量后点击「⏭ 结束回合」→ 手牌弃掉 → 敌人攻击 → 新回合抽 5 张
4. **越少回合击败敌人，奖励牌越稀有**

| 回合 | 奖励 |
|---|---|
| ≤ 2 | ⚡ 史诗牌 |
| 3~4 | 👍 稀有牌 |
| ≥ 5 | 💪 普通牌 |

---

## 牌类一览

- **数值牌** 17 张：−3 ~ 7, π, e, ∞, x
- **运算符牌** 8 张：＋ − × ÷ ^ mod C !
- **函数牌** 23 张：sin, cos, tan, √, |x|, d/dx, ln, eˣ, Σ, ∇, ∫, lim, 泰勒, 洛必达...
- **格挡牌** 2 张：提供护盾

---

## 🚀 上传到 GitHub 并生成网站（详细步骤）

### 第一步：下载 Git
如果电脑没有 Git，去 https://git-scm.com/download 下载安装。

### 第二步：打开终端
在 `C:\Users\76226\Desktop\高数游戏` 文件夹空白处，**右键 → 在终端中打开**（或 Git Bash Here）

### 第三步：逐行复制粘贴以下命令

```bash
# 1. 初始化 Git 仓库
git init

# 2. 添加所有文件
git add index.html README.md

# 3. 提交
git commit -m "高数弑君 · 第一版"

# 4. 去 GitHub 新建一个仓库（https://github.com/new）
#    仓库名建议：advanced-math-slay
#    不要勾选 "Add a README file"
#    创建后复制仓库地址，例如：
#    https://github.com/你的用户名/advanced-math-slay.git

# 5. 连接远程仓库（把下面地址换成你的）
git remote add origin https://github.com/你的用户名/advanced-math-slay.git

# 6. 推送到 GitHub
git branch -M main
git push -u origin main
```

### 第四步：开启 GitHub Pages

1. 打开你的 GitHub 仓库页面
2. 点 **Settings**（设置）
3. 左侧菜单点 **Pages**
4. **Branch** 选择 `main`，文件夹选 `/ (root)`，点 **Save**
5. 等 1~2 分钟，页面会显示网址：`https://你的用户名.github.io/advanced-math-slay/`
6. 用手机或电脑浏览器打开这个网址就能玩了！

---

## 本地运行

直接双击 `index.html` 用浏览器打开即可。

---

*数学是上帝用来书写宇宙的语言。*