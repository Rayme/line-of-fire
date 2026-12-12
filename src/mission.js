import { Convoy } from './convoy.js';
import { Vector3 } from 'three';

export const chapters = ['interior','hotel','meridian','harbor'];
export const missions = {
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
    if(this.convoy) return this.convoy.done && this.world.atExit(position);
    return (this.world.objective!=='relay' || this.completed.length===3) && this.world.atExit(position);
  }
}
