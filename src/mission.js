import { Convoy } from './convoy.js';
import { Vector3 } from 'three';

export const chapters = ['interior','hotel','meridian','harbor'];
// The story order above drives "next chapter"; the endless arena is an
// optional mode that sits beside the four chapters instead of after them.
export const maps = [...chapters,'endless'];
export const missions = {
  endless: {
    title:'深井', english:'The Pit', mode:'生存', code:'05', time:'∞',
    objective:'绕外环转移，利用炉墙避开交叉火力。', hint:'红线抬高时横移。连续 5 秒未受伤开始恢复，清场后有 3 秒换弹转移。',
    task:'SURVIVE THE PIT', intro:'红线抬高就横移。躲过 5 秒不受伤，伤势开始恢复。', endless:true
  },
  harbor: {
    title:'潮汐港', english:'Low Tide', mode:'护送', code:'04', time:'05:38',
    objective:'启动引航机，沿金色航线护送它穿过港区。', hint:'靠近按 F 启动，离队时它会等你。按 V 切换视角。',
    task:'GUIDE THE PILOT', intro:'靠近左侧光圈按 F 启动引航机，保持在 5 米内。'
  },
  interior: {
    title:'内区', english:'The Interior', mode:'清场', code:'01', time:'03:14',
    objective:'清除三层内区的全部守卫。', hint:'留意拐角的红光，沿东侧楼梯登上高架步道。',
    task:'CLEAR THE FLOOR', intro:'逐层搜索，清除所有守卫。'
  },
  hotel: {
    title:'酒店回廊', english:'Hotel Corridors', mode:'突围', code:'02', time:'03:27',
    objective:'沿红毯穿越客房与宴会厅，抵达安全出口。', hint:'无需清场。通过楼梯后自动保存本局进度。',
    task:'FIND THE SAFE EXIT', intro:'跟随红毯前进，活着抵达出口。'
  },
  meridian: {
    title:'子午线天文台', english:'Meridian', mode:'同步', code:'03', time:'04:51',
    objective:'同步东西两翼，登上穹顶发送信号，乘升降梯撤离。', hint:'进入光圈后按住 F。两翼顺序自由，每次同步都会保存进度。',
    task:'LINK THE RELAYS', intro:'先去 A 或 B，站进光圈按住 F 同步。'
  }
};

export function formatTime(t) {
  const s = Math.floor(t);
  return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
}

export function bestTime(id,time) {
  try {
    const key = 'lof.best.v1.'+id;
    const best = Number(localStorage.getItem(key));
    if (time > 0 && (!best || time < best)) {
      localStorage.setItem(key,String(time));
      return time;
    }
    return best > 0 ? best : null;
  } catch { return null; } // Offline browsers may disable storage.
}

// The endless arena never has a "best time" in the speedrun sense; it keeps
// two independent highs (kills and survival) plus a run count. The in-memory
// copy keeps the record alive for the page when localStorage is unavailable.
const endlessKey = 'lof.endless.v1';
let endlessMemory = { kills:0, time:0, runs:0 };
const cleanEndless = record => ({
  kills: Math.max(0, Number(record?.kills) || 0),
  time: Math.max(0, Number(record?.time) || 0),
  runs: Math.max(0, Number(record?.runs) || 0),
});
function readEndless() {
  let best = { ...endlessMemory };
  try {
    const raw = localStorage.getItem(endlessKey);
    if (raw) {
      const stored = cleanEndless(JSON.parse(raw));
      best = {
        kills: Math.max(best.kills, stored.kills),
        time: Math.max(best.time, stored.time),
        runs: Math.max(best.runs, stored.runs),
      };
    }
  } catch { /* private browsing / malformed record */ }
  endlessMemory = best;
  return { ...best };
}

export function endlessRecord(run) {
  const previous = readEndless();
  if (!run) return previous;
  const next = {
    kills: Math.max(previous.kills, Math.max(0, Number(run.kills) || 0)),
    time: Math.max(previous.time, Math.max(0, Number(run.time) || 0)),
    runs: previous.runs + 1,
  };
  endlessMemory = next;
  try { localStorage.setItem(endlessKey, JSON.stringify(next)); } catch { /* session only */ }
  return {
    ...next,
    newBest: { kills: next.kills > previous.kills, time: next.time > previous.time },
  };
}

// Independent chapter goals can be collected across multiple unassisted runs.
const goals = {
  harbor: [
    ['赶上早班船', r=>r.time<=110],
    ['平安靠岸', r=>!r.wounded],
    ['静默引航', r=>!r.shots]
  ],
  interior: [
    ['全身而退', r => !r.wounded],
    ['不换弹', r => !r.reloads],
    ['90 秒内清场', r => r.time <= 90]
  ],
  hotel: [
    ['全程不开火', r => !r.shots],
    ['无伤撤离', r => !r.wounded],
    ['清空酒店', r => r.kills === 16]
  ],
  meridian: [
    ['西翼优先', r => r.first === 'A'],
    ['东翼优先', r => r.first === 'B'],
    ['无伤撤离', r => !r.wounded]
  ],
  endless: [
    ['十连斩', r => r.kills >= 10],
    ['撑过一分钟', r => r.time >= 60],
    ['爆头八次', r => r.headshots >= 8]
  ]
};

export function badges(id, run) {
  const key = 'lof.badges.v1.'+id;
  let mask = 0;
  try { mask = Number(localStorage.getItem(key)) & 7; } catch { /* private browsing */ }
  const list = goals[id].map(([name,test], index) => {
    const earned = !!run && test(run);
    if (earned) mask |= 1 << index;
    return { name, earned, unlocked: !!(mask & (1 << index)) };
  });
  if (run) {
    try { localStorage.setItem(key,String(mask)); } catch { /* show session results anyway */ }
  }
  return list;
}

export class Mission {
  constructor(world, saved) {
    this.world = world;
    this.stations = world.stations || [];
    this.completed = [...(saved?.completed || [])];
    const e = world.exit;
    if (e) this.exit = {key:'出口',position:new Vector3((e.minX+e.maxX)/2,e.y,(e.minZ+e.maxZ)/2)};
    for (const s of this.stations) {
      s.progress = this.completed.includes(s.key) ? 1 : 0;
      s.material.color.setHex(s.progress ? 0x74ffd4 : s.color);
    }
    if(world.objective==='escort') {
      this.convoy=new Convoy(world,this.completed,this.exit);
      this.targets=this.convoy.targets;
    } else this.refresh();
  }

  refresh() {
    this.targets = this.completed.length === 3 ? [this.exit] :
      this.stations.filter(s=>s.progress<1 && (s.key!=='C' || this.completed.length===2));
  }

  update(dt,position,holding) {
    if (this.world.objective === 'endless') return;
    if(this.convoy) return this.convoy.update(dt,position,holding);
    if (this.world.id==='hotel') {
      for(const [index,x,y,z] of [[1,12,3,6],[2,-12,6,-38]]) {
        if (this.completed.length===index-1 && Math.abs(position.y-y)<.08 &&
          Math.abs(position.x-x)<3 && position.z<=z+.3) {
          this.completed.push(index);
          return {key:'楼层 '+(index+1), position:position.clone()};
        }
      }
      return;
    }
    this.near = this.stations.find(s=>Math.abs(position.y-s.position.y)<.25 &&
      position.distanceToSquared(s.position)<=1.84**2);
    if (!holding || !this.targets.includes(this.near)) return;
    const s = this.near;
    s.progress = Math.min(1,s.progress + dt/(s.key==='C'?4:2));
    if (s.progress<1) return;
    s.material.color.setHex(0x74ffd4);
    this.completed.push(s.key);
    this.refresh();
    return s;
  }

  won(position) {
    if (this.world.objective === 'endless') return false;
    if(this.convoy) return this.convoy.done && this.world.atExit(position);
    return (this.world.objective!=='relay' || this.completed.length===3) && this.world.atExit(position);
  }
}
