# LINE OF FIRE

一个可离线运行、极简线条风格的网页 3D 第一人称射击游戏。单机，一把手枪，七名武装人员，三层高低错落的中庭。

> Inspired by the relentless pistol work of *John Wick*.

## 画面

![标题界面](screenshots/01-menu.png)

![第一人称战斗](screenshots/02-gameplay.png)

![天桥与高低层级](screenshots/04-verticality.png)

![露台掩体与近距离敌人](screenshots/05-terrace.png)

## 立即开始

**直接双击 `LINE_OF_FIRE.html`**（或 `dist/LineOfFire.html`）即可游玩。  
Chrome / Edge / Firefox，需支持 WebGL2，使用鼠标和键盘。

也可以双击 `PLAY.cmd`，它会用默认浏览器打开游戏。

如果浏览器限制局部文件脚本，可在项目目录运行：

```bash
npm run serve
```

然后打开 <http://127.0.0.1:4173/>。

进入标题页后点击「进入中庭 / ENTER THE ATRIUM」，浏览器会锁定鼠标。按 `Esc` 暂停并释放鼠标。

## 部署 / 继续修改

- [部署到 Cloudflare Pages](DEPLOY_CLOUDFLARE.md)：Git 集成、Wrangler、Dashboard 拖拽三种方式。
- [后续修改指南](MODDING.md)：人物外形、命中盒、地图布局从哪里改，以及 vibe coding 的 prompt / 验收流程。

## 操作

| 按键 | 功能 |
| --- | --- |
| `W A S D` | 移动 |
| 鼠标 | 转动视角 |
| 鼠标左键 | 射击（12 发弹匣） |
| 鼠标右键 | 机械瞄具 / 精确瞄准 |
| `Shift` | 冲刺 |
| `Space` | 跳跃 |
| `C` / `Ctrl` | 蹲伏（可躲进矮掩体后） |
| `R` | 换弹 |
| `M` | 静音 / 恢复声音 |
| `Esc` | 暂停 |

## 战斗规则

- **没有血条。** 反馈来自画面、呼吸、脚步声、心跳与行动能力。
- **头部中枪立即死亡**，玩家和敌人都是如此。
- **躯干两枪倒地。** 敌人第一枪躯干会踉跄，第二枪躯干失能；玩家第一枪受伤、第二枪重伤濒死、第三枪死亡。
- **敌人执行莫桑比克射击法**：每次交火依次瞄准躯干、躯干、头部。瞄准时会出现红色激光，第三枪前激光会抬向你的头。
- 移动、蹲伏和寻找掩体会降低敌人命中率。站在原地几乎必死。
- 敌人的子弹会被墙体、箱体、柱子和矮墙阻挡；栏杆可以看穿，也可以让子弹穿过。
- 清除全部七名敌人即可完成任务。

## 地图

`THE ATRIUM` 是一个 64 × 64 米的三层中庭：

- **地面层**：中央纪念碑、矮墙、货箱、立柱和交错掩体。
- **3 米露台**：沿北墙与东墙的 L 形环廊，由两段宽楼梯连接。
- **6 米天桥**：东北角高台，有独立楼梯和俯瞰全场的射击位。
- 场景中有可读的红色标高层线、方向标识和夜景天光；所有碰撞体、子弹遮挡和视线检测都共享同一套地图数据。

## 技术

- **Three.js r180** 负责渲染、场景图、射线检测和枪口第一人称模型。
- 纯 HTML / CSS / JavaScript；无图片、字体、音频等外部资源。
- **Web Audio API** 实时合成枪声、回声、命中声、脚步、心跳和环境低频。
- 固定 AABB 场景碰撞、台阶自动踏步、空中重力、栏杆和掩体分层。
- 敌人使用有限状态机：警戒、瞄准、三连射、失能、搜索、横向移动。
- 单文件构建，全部 JavaScript / CSS 内联，可通过 `file://` 离线游玩。

## 项目结构

```
LINE_OF_FIRE.html      # 最终单文件游戏（双击即玩）
PLAY.cmd               # 启动器
AGENTS.md              # 给 AI 编程 Agent 的项目交接说明
DEPLOY_CLOUDFLARE.md   # Cloudflare Pages 部署说明
MODDING.md             # 人物 / 地图修改与 vibe coding 工作流
dist/
  LineOfFire.html      # 同一份单文件构建产物
  index.html           # 分文件构建入口
  game.js              # esbuild 打包后的运行时
  style.css
src/
  main.js              # 游戏循环、模式切换、战斗结算
  world.js             # 中庭地图、碰撞、视野与材质
  player.js            # 第一人称移动、手枪、伤害、镜头
  enemies.js           # 敌人模型、视觉、莫桑比克 AI
  ui.js                # HUD、菜单、反馈与结算
  audio.js             # 程序化音频
  effects.js           # 弹道、枪火、血液与粒子
  input.js             # 键鼠与指针锁定输入
  index.html
  style.css
build.mjs              # 构建与单文件内联
build-cli.cmd          # 直接调用 esbuild CLI 的 Windows 备用构建
serve.mjs              # 本地静态服务器
```

## 构建

```bash
npm install
npm run build
```

输出：

- `dist/LineOfFire.html` —— 可直接分发的单文件版本
- `dist/index.html` + `dist/game.js` + `dist/style.css` —— 拆分版本
- `LINE_OF_FIRE.html` —— 根目录快捷副本

开发构建（不压缩、内联 source map）：

```bash
npm run build:dev
```

如果本机环境限制了 npm/esbuild 的子进程，使用：

```powershell
.\build-cli.cmd
```

## 设计说明

这是一款小型、完成度优先的 FPS demo，重点不是装备或数值成长，而是：

1. **第一枪的位置决定一切**——头部一击结束战斗。
2. **莫桑比克射击法是可读的威胁**——红色激光和两段式瞄准轨迹告诉你敌人的下一步。
3. **高度带来优势，也带来暴露**——天桥和露台能俯瞰，但也缺少退路。
4. **没有血条，只有后果**——重伤会改变视野、速度、心跳和准星。

祝你清空这一层。
