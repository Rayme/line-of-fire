# 后续修改指南：从代码到 vibe coding

这份 DEMO 的源文件在 `src/`。`dist/`、根目录 `LINE_OF_FIRE.html` 都是构建产物，**不要直接修改**，否则下一次构建会被覆盖。

## 先决定修改的“形态”

不要从空白工程重写。最有效的路径是每次只做一个可以玩、可以截图的 **vertical slice（纵向切片）**：

1. **先做“换皮”**：保留当前敌人骨架、命中盒和 AI，只改材质、比例、头部形状、服装附件。先确认新风格在游戏里有辨识度。
2. **再做“变体”**：如果开始需要多个敌人类别，再抽 `enemy config`（血量、命中盒比例、武器、AI 参数、外观参数）。
3. **最后做“资产管线”**：如果确实需要真正的人物模型，再引入 glTF / GLB、骨骼动画和独立命中盒。
4. **地图同理**：先重排现有 blockout，再抽 `map data`，最后才考虑导入完整美术场景。

对于当前这种极简线条风格，**继续用 Three.js 基础几何体 + 代码建图，通常比导入 Blender 场景更快、更统一**。只有角色和场景开始追求写实细节时，才值得上外部资产。

## 章节与任务

港区的货柜、吊机、船体和巡逻点位于 `src/harbor.js`，海面、天空和远山位于 `src/tide.js`。地面虚线和飞行轨迹共用 `src/convoy.js` 的 waypoints。调整折点后请同步核对 stops 和泊位光圈，运行 npm test 验证整条路线。

第三人称使用独立的渲染相机，角色只参与画面绘制。主角和守卫在 `src/gait.js` 中共用足部落点与膝盖解算，分别按各自的视线下降量屈膝。两个视角使用 `src/reload.js` 的同一组换弹时间点。修改 `src/shoulder.js` 时请验证越肩换弹不中断、暂停与恢复、贴墙回收、换肩和下蹲。

`src/surfaces.js` 在首次使用时生成一张 256 × 256 的可平铺纹理，RGBA 四个通道分别存放低频纹理、方向纹理、颗粒和编织图案。地图在静态合批后按材质名称选择表面效果，活动模型按局部坐标采样。新增效果时请保留原有的着色器钩子和独立缓存键。港口的倒影复用场景几何，切换章节时随地图释放渲染目标。

`src/folds.js` 的 collection 包含每章的绣线名、颜色和三个地面坐标。坐标顺序对应存档中的三个位，发布后应保持顺序。新增章节时也要补上该配置。测试覆盖地面支撑、跨楼层隔离、重新开局和换色。

章节顺序、标题、挑战与同步逻辑在 `src/mission.js`。天文台使用 `src/observatory.js` 创建，三个终端坐标、触发点、指引和灯环共享 `world.stations`。变动后运行 `npm test`，核对双向行走、两种同步顺序和死亡重试。新地图需要在 `src/world.js` 注册构造函数，并在标题导航中添加同名的 `data-map` 按钮。

### 深井无尽模式

深井（内部 id `endless`，章节代号 05）在 `src/endless.js`：`buildEndless(w)` 构建 30 × 30 米的地下熔炉斗场，`EndlessDirector` 负责增援与尸体清理。`World` 构造时按 `mapId === 'endless'` 调用前者；`Game.resetRun()` 在 `world.objective === 'endless'` 时创建 director，`Game.update()` 只在 `playing && !debugNoAI` 时调用 `director.update(dt)`。`EnemyManager` 为此新增 `spawn(spec)` 与 `remove(enemy)`；固定章节仍只走构造时的 `build()`。

地图接口：

- `w.spawn = (0, 0, 13)`、`w.spawnYaw = 0`；无 `w.exit` / `w.stations` / `w.route`，`objective = 'endless'`，所以 `Mission.won()` 恒为 false，也没有检查点。
- `w.spawnPoints`：12 个 `{x, z, heading}` 增援点，必须全在 `w.arenaZone` 内且 `clearPosition(w, point, 0.4)` 为真；`heading` 让守卫面向场内，通常为 `Math.atan2(x, z)`。开局 `w.enemySpecs` 三名守卫（`E-01`–`E-03`）应藏在掩体/屏风后，从出生眼位看不到。
- `w.arenaZone = [-14, 14, -14, 14]` 是敌人活动和寻路范围；`w.navigationNodes` 用 2.4 米网格加全部增援点，`World` 构造末尾会过滤不可站立节点并连边。新增掩体后要确认增援点与网格仍能连通。
- `w.maxGuards = 24`：给 `DistantCast` 的实例容量；存活上限由 director 控制在 8 以内，但尸体在清理前也占容量。增援点、开局守卫、纸鹤点（`src/folds.js` 的 `collection.endless`）、`w.menuCamera` 是这一张地图的入口数据。
- `w.playerBodyHits = 6`：玩家躯干要中多少枪才倒下；`Player.takeDamage()` 读取 `world.playerBodyHits`，未设置的四章回退为 3。深井的 6 枪对应 1–3 枪受伤、4–5 枪重伤、第 6 枪死亡（`criticalAt = ceil(limit * 2 / 3)`）；头部中枪在任何模式都是一枪致命。改这个值会直接改变深井难度，记得同步改 `test/regression.js` 的「The Pit doubles the player torso-hit limit...」和 README 战斗规则。

增援规则（改平衡先看这里）：

- 存活上限 `cap = min(8, 4 + floor(kills / 10))`；`spawnTimer` 每帧递减，`enemies.remaining < cap && spawnTimer <= 0` 时只补一名。开局 3 名，`spawnTimer` 从 1.2 秒开始，随后每次成功补位重置为 `max(0.8, 1.6 - kills * 0.012)` 秒；到上限后计时器停在 0，下一次击杀会在下一帧补位。
- 动态 spec 的编号是 `E-04` 起，只在成功 `spawn` 后自增；命中率 `min(0.78, 0.52 + min(0.2, kills * 0.004) + (n % 3) * 0.02)`，反应 `max(0.82, 1.18 - kills * 0.006)`；第 8 击杀后每第 5 名增援为精英；`aggression: 1`。
- 选点优先：离玩家 ≥ 6 米、不拥挤（存活守卫 1.8 米内）、1.2 m 与 1.65 m 高度都不在玩家视线内、冷却中/刚用过的点靠后；没有满足视线的点时选最远的合法点，避免在枪口前凭空出现。
- 入场情报：首帧和每次成功增援后都会调用 `enemy.alert(player.position.clone(), 'signal', delay)`（增援 stagger 0.35 秒）。这让藏在屏风后的守卫和源源不断的增援朝玩家当前方向推进；之后 `Enemy` 仍按正常的视线/枪声/记忆规则行动。删掉这一步会让新守卫停在暗处不来找你。
- 尸体由 `corpses: Map<Enemy, 秒>` 累计，neutralized 后约 3.5 秒 `enemies.remove(e)`；不修改 `stats.kills` / `neutralizedCount`。`Game.finishRound(false)` 对 endless 仍按 eligible（非 debug、非续关）调用 `endlessRecord` 与 `badges`；记录在 `src/mission.js` 的 `lof.endless.v1`，挑战在 `goals.endless`，菜单/结算由 `ui.js` 的 endless 分支读取。
- 改 `spawnPoints`/`arenaZone` 或掩体后，运行 `npm test`，至少核对 `test/regression.js` 的「endless pit keeps spawn points...」与 `test/flow.js` 的 endless 增援/死亡/纪录断言。想加新地图时，`chapters` 仍是四章剧情顺序，`maps` 才包含额外模式；`changeMap` 用 `maps`，`下一章` 只用 `chapters`。

## 背景音乐（BGM）

配乐在 `src/music.js`：一个**运行时合成**的 16 小节循环，没有音频文件（保持单文件离线约束）。`MUSIC` 导出节拍/和弦/节奏型，`Music` 类负责节点编排；`AudioEngine.init()` 创建 `this.bgm = new Music(this); this.bgm.start()`，`Music` 走自己的 gain bus 并接到 `AudioEngine.master`，所以 `M` 的主增益静音同时管住音效和配乐。

- 速度 92 BPM、4/4、每和弦两小节，循环 `Dm–Bb–F–C–Dm–Bb–Gm–A`（最后 A 大三度的 C# 把乐句带回 Dm）。每小节 16 个十六分音符步进，`STEP_DURATION = 60 / BPM / 4`，循环 256 步（约 41.7 秒）。BPM 改变后长度自然跟着变；`schedule()` 的 4 段编排（0–3 / 4–7 / 8–11 / 12–15 小节）按 16 小节写死，若改 `BARS` 要一起改。
- 层次：`_pad` 四声部和弦（滤波锯齿 + 顶部三角波，1.25 秒起音/1.15 秒尾音，延迟发送 0.10）；`_bass` 八分音符脉冲（根/五度/八度）；`_kick` 在 1、3 拍，后两段加弱切分；`_snare` 从第 5 小节起在 2、4 拍，末小节 13/15 步过门；`_hat` 反拍八分，后半加十六分；`_arp` 八分琶音（三角波 + 高八度正弦，低通衰减，延迟发送 0.34），是主要的旋律钩子。前半稀疏、后半加重；所有音符都通过 `Music._out()` 接 `this.bus`。
- 调度：`AudioEngine.updateMusic(dt, state)` 由 `Game.loop()` 每帧调用（在 showroom 分支之前，所以标题/鉴赏室/暂停也继续）。`Music.update()` 用 `ctx.currentTime` 做 0.18 秒前瞻的 while 调度（没有 `setInterval`）；if `next < now - 0.5` 则重同步到当前时间，避免后台标签页恢复后补播一串旧拍。`Game.resetRun/startGame` 不重建 music，循环跨章节和重开连续。
- 音量：满能量（`playing/dying/victory`）`energy=1`，标题/暂停/结算/展示室降为 `0.6`（`setTargetAtTime` 平滑 0.25s）。`BUS_LEVEL=1.9` 是 0.58 主增益 + 压缩器前的标定值；离线渲染 42.5 秒测得 RMS 约 0.043、峰值约 0.35，无削波、无 NaN，四段 RMS 约 0.040–0.044。改混音或 BUS_LEVEL 后用离线探针重测（脚本思路见 `test/browser-checks.js` 的 `lowAudioQA`：用 `OfflineAudioContext` 接收 `master`，或单独 bundle `Music` 跑 42.5 秒）。
- 浏览器解锁：`Game.bindDom()` 的 `wakeAudio` 在首次 `pointerdown` / `keydown` 调 `audio.init()` 与 `resume()`（`{once:true}`），因为浏览器要求用户手势才允许发声；`startGame` 会再调一次 `init()`，幂等。没有 `AudioContext` 时 `init()` 直接返回，`updateMusic` 是 no-op，Node 测试不需要伪造 Web Audio。
- 验证与改动边界：`test/regression.js` 的「the procedural score is a complete 16-bar loop...」检查结构/音高/伪上下文完整调度；重跑 `npm test`。改动节点时保持每个节点 `start(t)`/`stop(t+…)` 成对、`_out()` 始终接 `bus`、`_noise()` 始终有 `stop`，且不要在 `Music` 里调用 `AudioEngine.tone/noise`（那会绕过 BGM 总线与压低逻辑）。不要引入外部音频/字体/CDN；README 已有「配乐」说明。

## 人物外形从哪里改

主要文件：`src/enemies.js`；胸廓造型和固定臂长的双关节解算在 `src/character-rig.js`。

### 快速换皮

入口在 `Enemy.buildModel()`。默认使用 `src/guards/masquerade.js`，前三章各有独立的头饰、衣领与面具。调色看 `costumes`，局部形体看 `headdress`、`jacket` 和 `limbs`。用 `?guard=current` 或 `?guard=trench` 可在实战中对照旧造型。修改身形时还需校对 `src/guards/distance.js` 的远景关节尺寸和实例容量。

### 线稿、环境与鉴赏室

- `src/engraving.js` 的 `Etching` 把每个刚性部件合成表面、发光面和线稿，最多三个绘制对象。只描轮廓、折面和接缝。形体的 `box` 参数以中心为准，与 `World.addBox` 采用底面高度的习惯不同。
- `src/vault.js`、`src/grand-hotel.js` 和 `src/celestial.js` 分别绘制前三章的装饰层。装饰层不写入碰撞列表。挪动墙体或家具后要核对装饰、标牌和地面反光的位置。
- `src/weapon-model.js` 和 `src/gloves.js` 绘制第一人称道具与手套。`src/showroom.js` 复用道具和服装的构建函数，使用独立的场景、相机与灯光。四个模型按需创建，切换时复用。

内区材质和部件如下。

- `suit`、`suitLight`：西装主体的颜色与材质。
- `skin`：头部和手的颜色。
- `red`：领口、领带、红色识别色。
- `glove`：手套。
- `edge`、`edgeDim`：线框轮廓的亮度和粗细（Three.js 的线宽实际上不会生效，主要靠颜色和透明度）。
- `headVisual`：无五官的光头立方体，墨镜和耳机挂在头部上。
- 肩部、手臂、枪套、衣摆都是 `addMesh(...)` 生成的，可以直接加/删/改尺寸。

当前敌人的身高契约：

- 脚底在 `y = 0`。
- 身高约 `1.8m`。
- 头部中心在 `y = 1.66`。
- 手枪挂在 `this.gun` 上，枪口、激光和弹道都从它计算。

### 必须一起改的命中盒

在 `buildModel()` 后半段有：

```js
addHit(new THREE.BoxGeometry(0.26, 0.26, 0.28), 'head', 0, 1.66, -0.005);
addHit(new THREE.BoxGeometry(0.43, 0.47, 0.32), 'body', 0, 1.24, 0);
addHit(new THREE.BoxGeometry(0.32, 0.24, 0.28), 'body', 0, 0.96, 0);
// 手臂命中盒分别挂在 shoulder / elbow 上，腿部挂在 hip / knee 上。
```

这些是**不可见命中盒**，枪弹射线命中的是它们，而不是可见模型。改身体比例、身高、头部位置时，必须同步修改：

- `addHit` 中的坐标和尺寸。
- `getHeadSphere()`。
- `getChestPoint()`。
- `this.radius`、`this.height`。
- 如果敌人被抬高或换楼层，还要改 `ENEMY_SPECS` 中的 `floor` 和 `zone`。

如果只改材质或衣服附件，通常不需要动命中盒。

### 动画和死亡表现

- 呼吸、受击晃动：`animateIdle()`。
- 躯干中枪/被击倒：`takeBullet()`、`neutralize()`。
- 倒地动画：`updateNeutralized()`。
- 追击/横移：`updateMovement()`。
- Q/E 探身与碰撞限制：`src/player.js` 的 `updatePeek()` 与 `src/peek.js`；敌人通过 `leanPivot` 同步上身、枪口和命中盒，`src/tactics.js` 中的 `findCover()` 选择左右探身角度。
- 瞄准与射击：`aimGun()`、`updateLaser()`、`fireCurrentShot()`。
- 警戒/举枪/下蹲/迈步：`animateIdle()`、`updateArms()`；上身、膝关节、手臂和命中盒共享变换，改动作时也要检查动态的 `getHeadSphere()` / `getChestPoint()`。
- 手臂链为 `shoulder → elbow → wrist`，上臂 0.32 m、前臂 0.30 m。垂枪时左手放在体侧；举枪时先前送再合拢。修改握枪位置时，需验证整个过渡过程的臂长、衣服间距和手部贴合。
- 掩体行为：`updateMovement()`、`retreatToCover()`；`src/tactics.js` 从实体碰撞体中选取隐藏点和探出点，并检查通路与射界。`coverPhase` 可通过调试接口查看。
- 枪被近处掩体挡住时，`recoverBlockedFire()` 最多向外调整两次，每次 0.26 m；仍无射界则 `abandonCover()`，该掩体在 15 秒内不再被选择。暴露状态长期没有射击进展也会放弃。不能通过取消枪械碰撞或强制穿墙射击来解决停滞。

### 如果以后换成 GLB 人物

这是更大的升级，建议在完成 2～3 次代码换皮之后再做：

1. 把素材放到 `public/models/`，并在 `build.mjs` 里把 `public/` 复制进 `dist/`。
2. 从 `three/addons/loaders/GLTFLoader.js` 加载模型，esbuild 会自动打包。
3. 用 `AnimationMixer` 播放 idle / aim / walk / death。
4. **保留独立的隐形命中盒**，或者把命中盒绑定到骨骼。枪弹命中判定不要依赖可见网格。
5. 继续沿用现有敌人状态机（警戒、瞄准、三连射、倒地），不要连 AI 一起重写。

## 地图从哪里改

主要文件：`src/world.js`

默认酒店关卡在 `src/hotel.js` 的 `buildHotel()` 中构造；`HOTEL_ROUTE` 定义主要步行路线与出口距离，`navigationNodes` 用于同楼层追击绕障碍，`enemySpecs` 包含十六名守卫和 `aggression` 参数，`exit` 是 6 m 楼层的真实胜利触发区域。900 号起始客房通过转角玄关遮挡开局视线，走廊宽度为 6 m；`furnishings()` 创建床、电视和家具，细小装饰按材质合并为实例，地毯与电视画面由 Canvas 生成并随单文件离线运行。调整布局时需一起检查这些数据。旧内区保留在 `World.build()`，可从标题页切换。

酒店的 `cover()` 生成 1.22 m 边柜与 2.3 m 左右的装饰隔断柜，保留原通道位置。柜面使用顶点颜色，饰条按材质合并；实体柜面同时用于碰撞、视线和弹孔，不能用大块装饰面盖住真实的子弹命中面。

玩家的 `fitWeaponPose()` 会先通过 `fitReadyWeapon()` 尝试抬枪、缩臂的紧凑射击姿势，再回退到收枪。不要因为袖口碰到矮柜就直接禁射，也不能让枪身穿过柜体；`setWeaponBlocked()` 仅在真正无法保持射击姿势时显示枪口受阻提示。

地图由 `World.build()` 里的声明式调用组成，拼装顺序就是执行顺序：

```js
this.addBox({ x, z, y, w, h, d, material, edge, collide, bullet, name });
```

重点注意：

- `x`、`z` 是**中心坐标**，`y` 是**底部高度**，不是中心高度。
- 指定 `collide: true` 会自动生成 AABB 碰撞体，并默认阻挡子弹。
- `addRailing()` 会生成视觉栏杆和“只阻挡玩家/敌人移动、不阻挡子弹”的碰撞。
- `addAccent()` 是纯视觉红色标线。
- `addGrid()` 是楼层网格，用来让玩家看懂高度。
- 地面层、`3m` 露台、`6m` 天桥都是实体盒子。
- 楼梯由一叠台阶盒子组成。当前台阶高度约 `0.2m`，玩家 `stepHeight = 0.44`，可以直接走上去；如果台阶超过这个值，就需要跳。

玩家出生点：

```js
this.spawn = new THREE.Vector3(0, 0, 20);
this.spawnYaw = 0;
```

旧内区敌人出生点和活动区域在 `src/enemies.js` 的 `ENEMY_SPECS`；酒店使用 `src/hotel.js` 中的 `enemySpecs`：

```js
{ x, z, floor, heading, accuracy, zone: [minX, maxX, minZ, maxZ], reaction }
```

改地图后至少检查：

- 所有楼梯能上下，没有卡在最后一级。
- 玩家出生点不在地图几何体内。
- 每个敌人的 `zone` 内没有新墙/箱子把其卡死。
- 高低层之间有可用的视线和掩体。
- 所有新增的“看起来能走”的平台都有实体碰撞和支撑面。

### 地图继续变大时，抽成数据

当前 `build()` 是代码写死的地图。若以后要做 3 张以上地图，建议抽成 `src/maps/*.js`：

```js
export const atrium = {
  spawn: [0, 0, 20],
  walls: [...],
  cover: [...],
  stairs: [...],
  enemies: [...],
};
```

然后用一个通用的 `buildFromData(map)` 生成几何体、碰撞和敌人。这样 vibe coding 时，大多数地图修改只是在改数组，而不是改渲染逻辑。

## 玩法和 UI

- 玩家射击、换弹、伤害和镜头：`src/player.js`
- 敌人状态机：`src/enemies.js`
- 敌人子弹命中、UI 结算、菜单状态：`src/main.js`
- HUD、主菜单、暂停、结算：`src/ui.js` + `src/index.html` + `src/style.css`
- 程序化音效：`src/audio.js`
- 弹道、血、枪火、弹壳：`src/effects.js`

## 用 vibe coding 修改的推荐工作流

### 1. 先建立可回退的基线

```powershell
git init
git add .
git commit -m "baseline: playable prototype"
git checkout -b experiment/enemy-reskin
```

Cloudflare Pages 接 Git 后，每个分支会自动生成预览地址，适合“改一版看一版”。

### 2. 一次只改一类东西

不要在一个 prompt 里同时改人物、地图、AI、UI。建议顺序：

1. 外观 / 比例 / 材质
2. 命中盒与手感
3. 敌人位置和地图动线
4. 音效和 UI
5. 性能验证

### 3. 给 Agent 的 prompt 要包含四个部分

1. **改动范围**：只改哪些文件/函数。
2. **不变量**：必须保留什么（出生点、楼梯可走、命中盒、60fps、风格）。
3. **验收标准**：什么算完成（截图、移动路线、命中效果）。
4. **验证方式**：构建 + 浏览器测试 + 控制台零错误。

#### 敌人换皮 prompt 示例

```text
只修改 src/enemies.js 的 Enemy.buildModel()、相关材质和命中盒。

目标：把敌人改成“戴窄檐帽、深灰长风衣、红色内衬”的极简杀手造型，
保持现有低多边形线条风格，不引入任何外部模型或贴图。

不变量：
- 脚底仍在 y=0，总高约 1.8m，头部命中球中心仍能对应可见头部。
- 保留右手手枪、激光起点、现有 AI 和莫桑比克三连射。
- 不修改地图、武器数值和 UI。
- 保持 60fps。

完成后：
1. 运行构建；
2. 用浏览器截图正面/侧面和近距离瞄准画面；
3. 验证头部/躯干命中盒仍然工作；
4. 报告改动文件和具体行。
```

#### 地图重排 prompt 示例

```text
只修改 src/world.js 的 World.build() 和 src/enemies.js 的 ENEMY_SPECS。

目标：把中庭改成更狭窄的近距离交火布局，增加一段新的半层平台，
让中央纪念碑变成有高差的环形掩体。

约束：
- 保留现有出生点区域，或把它移动到一个明显更安全的位置。
- 地面、3m 平台、6m 天桥仍要可达；所有楼梯高度不超过玩家 stepHeight。
- 新平台必须有实体碰撞、支撑面和可读的层级标识。
- 敌人不能出生在几何体内，活动 zone 不能被堵死。
- 不修改 AI、伤害规则和 UI。

验收：
- 实际走一遍所有楼梯；
- 截图显示至少两个不同的射击高度；
- 检查敌人视线和掩体；
- 构建通过，控制台无错误。
```

### 4. 用“可验证性”代替纯感觉

游戏内保留了调试接口 `window.__LOF`，Agent 可以用浏览器自动化：

```js
window.__LOF.debugState()
window.__LOF.debugTeleport(0, 0, -11)
window.__LOF.debugLook(0, -0.05)
window.__LOF.debugAimAt(0, 'head')
window.__LOF.debugFire()
window.__LOF.debugNeutralizeAll()
window.__LOF.debugDamage('body')
```

这让“人物改完还能不能爆头”“地图改完楼梯还能不能走”可以自动验证，而不是只截图看一眼。

### 5. 什么时候应该停手重构

当出现下面任一情况时，再做结构性重构：

- 敌人种类超过 3 种，外观/数值/武器开始分叉。
- 地图超过 3 张，或同一地图需要频繁调整。
- 需要真实的骨骼动画或写实角色。
- 需要多人联机、存档、服务端逻辑。

在那之前，**继续在当前 Three.js 代码里做局部修改，再用 Git 分支和 Cloudflare Preview 验证**，是成本最低、反馈最快的形态。
