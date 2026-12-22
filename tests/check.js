let n=0,s=new Set()
for(let l of lessons)for(let e of l.items){
 n++;s.add(e.a.join())
 for(let line of e.lines){
 let a=e.a
 line.forEach((p,i)=>{
 let M=moves(a,i%2?-1:1),m=M.find(m=>same(m.p,p))
 if(!m||i%2&&M.length!==1)throw Error(l[0])
 a=play(a,m)
 })
 }
}
console.log(n,s.size)
const assert=require('node:assert/strict')
assert.equal(n,630)
assert.equal(s.size,n)
assert.equal(moves(position(range(20).map(i=>i+30),range(20))).length,9)
assert.deepEqual(moves(position([32],[22,27,17])).map(notation),['32×21×12'])
assert.equal(play(position([13],[7,8]),moves(position([13],[7,8]))[0])[11],1)
assert.equal(lessons.length,99)
assert.deepEqual(levels.map((_,t)=>lessons.filter(l=>l.level===t).reduce((n,l)=>n+l.items.length,0)),[40,50,120,60,50,70,50,80,60,50])
for(const l of lessons.slice(31))for(const e of l.items){
 assert.ok(moves(e.a).some(m=>same(m.p,e.alt)))
 assert.ok(e.lines.every(L=>!same(L[0],e.alt)))
}
const all=lessons.flatMap((l,i)=>l.items.map((_,j)=>i+'-'+j))
const data={id:'0-0',results:{'0-0':2,'1-0':1}}
const exam=null,save=()=>{}
let date=100
today=()=>date
initSchedule()
assert.ok(scheduleValid(data))
assert.equal(dueNow().length,2)
assert.equal(weak().length,1)
for(const days of [1,3,7,14,30,30]){
 record(2)
 record(2)
 assert.equal(data.schedule[data.id].due,date+days)
 assert.ok(!dueNow().includes(data.id))
 date+=days
 assert.ok(dueNow().includes(data.id))
}
record(0)
assert.equal(data.schedule[data.id].stage,0)
assert.ok(dueNow().includes(data.id))
record(1)
assert.equal(data.schedule[data.id].due,date+1)
assert.equal(data.results[data.id],2)
assert.ok(!scheduleValid({schedule:{'0-0':{stage:-2}}}))
console.log('Calendrier et migration OK')
for(const g of studies){
 const fs=[{b:startBoard(),s:1}]
 for(const path of g.paths){
 const f=fs.at(-1),m=moves(f.b,f.s).find(m=>same(m.p,path))
 assert.ok(m);assert.equal(outcome(fs),'')
 fs.push(after(f,m))
 }
 assert.ok(outcome(fs).startsWith('Victoire'))
 assert.ok(Object.keys(g.notes).every(i=>fs[i]))
}
for(const s of [-1,1])for(const skill of [0,1,2]){
 const b=startBoard()
 const chosen=computerMove(b,s,skill);assert.ok(moves(b,s).some(m=>same(m.p,chosen.p)))
}
assert.equal(limitFor(position([-1],[-45])),10)
assert.equal(limitFor(position([-1,11,22],[-45])),32)
assert.equal(limitFor(startBoard()),Infinity)
const first={b:startBoard(),s:1}
assert.equal(outcome([first,first,first]),'Nulle par répétition')
console.log('Parties commentées, moteur et fins de partie OK')
for(const l of lessons.filter(x=>x.level===8)){
 for(const e of l.items){
 assert.equal(e.plans.length,3)
 assert.equal(e.plans[e.answer],l[3])
 }
}

assert.equal(englishLessons.length,lessons.length)
const toEnglish=text=>language.translate(text,'en')
for(const [i,lesson] of lessons.entries()){
 assert.equal(englishLessons[i].length,4)
 for(const [j,text] of lesson.slice(1,5).entries()){
  assert.equal(language.translate(text,'fr'),text)
  assert.ok(toEnglish(text))
  assert.equal(toEnglish(text),englishLessons[i][j])
 }
 for(const ex of lesson.items){
  for(const text of [...(ex.plans||[]),ex.lesson,ex.goal,ex.hint].filter(Boolean))
   assert.notEqual(toEnglish(text),text)
 }
}
for(const g of studies)for(const text of [g.title,...Object.values(g.notes)]){
 assert.ok(toEnglish(text))
 assert.notEqual(toEnglish(text),text)
}
assert.equal(toEnglish('Leçon 3 sur 8'),'Lesson 3 of 8')
assert.equal(toEnglish('Case 32 dame blanche'),'Square 32 white king')
assert.equal(toEnglish('Coup joué · 31–27 (+0,45)'),'Move played · 31–27 (+0.45)')
console.log('Traductions des leçons, des plans et des parties OK')
