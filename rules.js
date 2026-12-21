const range=n=>Array.from({length:n},(_,i)=>i+1)
const row=n=>Math.floor((n-1)/5), col=n=>2*((n-1)%5)+1-row(n)%2
function step(n,y,x){
 const r=row(n)+y,c=col(n)+x
 return r<0||r>9||c<0||c>9?0:r*5+Math.floor(c/2)+1
}
function position(w,b){
 const a=Array(51).fill(0)
 for(const i of w)a[Math.abs(i)]=i<0?2:1
 for(const i of b)a[Math.abs(i)]=i<0?-2:-1
 return a
}
const squares=range(50), dirs=[[-1,-1],[-1,1],[1,-1],[1,1]]
function moves(a,s=1){
 let list=[],max=0
 for(const i of squares){
  if(a[i]*s<=0)continue
  const king=Math.abs(a[i])===2
  function visit(n,path,taken){
   for(const [y,x] of dirs){
    let target=0,j=n
    while(j=step(j,y,x)){
     const v=j===i?0:a[j]
     if(v){
      if(target||v*s>0||taken.includes(j))break
      target=j
     }else{
      if(target){
       const t=taken.concat(target),p=path.concat(j)
       if(t.length>max){list=[];max=t.length}
       if(t.length===max)list.push({p,t})
       visit(j,p,t)
      }else if(!max&&!taken.length&&(king||y===-s))list.push({p:[i,j],t:[]})
      if(!king)break
     }
    }
   }
  }
  visit(i,[i],[])
 }
 return list
}
function play(a,m){
 const b=a.slice(),i=m.p[0],j=m.p.at(-1),v=a[i]
 b[i]=0
 for(const k of m.t)b[k]=0
 b[j]=v===1&&j<=5?2:v===-1&&j>=46?-2:v
 return b
}
const notation=m=>m.p.join(m.t.length?'×':'–')
const same=(a,b)=>a.join()===b.join()
