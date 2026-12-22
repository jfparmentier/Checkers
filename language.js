// The French text is the source of truth. Only presentation changes when switching
// languages, so an animation, an unfinished jump or a timed review can continue.
const language=(()=>{
 const words=new Map(englishUI.map(line=>line.split('|')))
 lessons.forEach((lesson,i)=>englishLessons[i].forEach((text,j)=>words.set(lesson[j+1],text)))
 studies.forEach((g,i)=>{
  const [title,notes]=englishStudies[i]
  words.set(g.title,title)
  for(const [key,text] of Object.entries(g.notes))words.set(text,notes[key])
 })
 for(const entry of advanced.flatMap(unit=>unit.items.filter(e=>e.topic))){
  const lock=entry.topic==='tenaille'
  words.set(entry.lesson,lock?'Men on 27 and 28 block both exits for the man on 22. Support on 31 and 33 prevents both jumps.':'Men on 26 and 27 control the wing. Support on 31 and 36 maintains pressure on the black group around 22.')
  words.set(entry.goal,lock?'Complete the pincer on 27, 28, 31 and 33 without allowing a capture.':'Complete the merchant of wood formation on 26, 27, 31 and 36 without allowing a capture.')
  words.set(entry.hint,'Find the missing square in the formation. Check that the man on 22 cannot jump.')
 }
 // Match whole phrases first, including those in messages containing move numbers.
 const phrases=[...words.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
 const pattern=new RegExp('(^|[^\\p{L}])('+phrases.join('|')+')(?!\\p{L})','gu')
 function english(text){
  if(words.has(text))return words.get(text)
  text=text.replace(/([+-]?\d+),(\d{2})\b/g,'$1.$2')
  if(!/[a-zÀ-ÿ]/i.test(text))return text
  return text.replace(pattern,(_,prefix,key)=>prefix+words.get(key))
 }
 const originals=new WeakMap()
 let current='fr'
 try{if(localStorage.getItem('damier-language')==='en')current='en'}catch{}
 function translate(text,code=current){return code==='en'?english(text):text}
 // Keep the original text of each translated node to restore French exactly.
 function field(node,name){
  const value=name?node.getAttribute(name):node.nodeValue
  if(!value||!value.trim())return
  const fields=originals.get(node)||{}
  const saved=fields[name]
  const source=saved&&saved.target===value?saved.source:value
  const target=translate(source)
  if(value===target)return
  fields[name]={source,target}
  originals.set(node,fields)
  if(name)node.setAttribute(name,target)
  else node.nodeValue=target
 }
 function localize(root){
  if(current==='fr'&&!switching)return
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  while(walker.nextNode()){
   const node=walker.currentNode
   if(!['SCRIPT','STYLE'].includes(node.parentNode.tagName)&&node.parentNode.id!=='language')field(node,'')
  }
  for(const el of root.querySelectorAll('[title],[aria-label]')){
   field(el,'title');field(el,'aria-label')
  }
 }
 let switching=false
 function set(code){
  current=code==='en'?'en':'fr'
  document.documentElement.lang=current
  document.title=translate('Damier · Apprendre les dames')
  $('language').value=current
  switching=true
  localize(document.body)
  switching=false
 }
 function chooseLanguage(code){
  set(code)
  try{localStorage.setItem('damier-language',current)}catch{$('warning').hidden=false}
 }
 return {init:()=>set(current),choose:chooseLanguage,localize,translate,get locale(){return current==='fr'?'fr-FR':'en-GB'}}
})()
