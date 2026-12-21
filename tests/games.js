let seed=233
function random(n){seed=seed*16807%2147483647;return seed%n}
const games=[]
for(let k=0;k<8;k++){
 const frames=[{b:startBoard(),s:1}]
 for(let i=0;i<130&&!outcome(frames);i++){
  const last=frames.at(-1),list=analyse(last.b,last.s,i<5?1:3,3500)
  const pool=list.filter(r=>r.score>=list[0].score-(i<5?35:last.s===(k%2?1:-1)?(k<4?150:60):10))
  frames.push(after(last,pool[random(pool.length)].m))
 }
 console.log(k,outcome(frames),frames.length,frames.slice(1).map(f=>notation(f.m)).join(' '))
 games.push(frames.slice(1).map(x=>x.m.p))
}
require('fs').writeFileSync(require('path').join(require('os').tmpdir(),'parties-dames.json'),JSON.stringify(games))
