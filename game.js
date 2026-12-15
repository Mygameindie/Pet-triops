const $=s=>document.querySelector(s), canvas=$('canvas'), c=canvas.getContext('2d')
let start=Date.now(), state={pond:[start-38000,start-21000,start-12000],stock:0,eaten:0,last:0}
try{state=JSON.parse(localStorage.eatTriops)||state}catch{}
const age=b=>(Date.now()-b)/1000
function show(msg){
 $('p').textContent=msg
 try{localStorage.eatTriops=JSON.stringify(state)}catch{$('p').textContent+=' • Saving unavailable'}
 update()
}
function update(){
 const a=state.pond.map(age), best=Math.max(0,...a), ready=a.filter(x=>x>=60).length
 const wait=Math.max(0,Math.ceil((state.last+5000-Date.now())/1000))
 $('#count').textContent=a.length+' / 8 in pond'
 $('#ready').textContent=ready+' ready'
 $('#stage').textContent=!a.length?'Empty pond':'Oldest · '+(ready?'Adult':best>=25?'Juvenile':best>=5?'Hatchling':'Egg')
 $('#percent').textContent=($('progress').value=Math.min(100,Math.floor(best*100/60)))+'%'
 $('#stock').textContent=state.stock
 $('#score').textContent=state.eaten
 $('#hatch').disabled=a.length>=8
 $('#collect').disabled=!ready
 $('#eat').disabled=!state.stock
 $('#feed').disabled=!!wait||!a.some(x=>x>=5&&x<60)
 $('#feed').textContent=wait?'Feed '+wait+'s':'Feed'
}
$('#help').onclick=()=>$('dialog').showModal()
$('#hatch').onclick=()=>{state.pond.push(Date.now());show('Egg added! It hatches in 5 seconds.')}
$('#feed').onclick=()=>{
 state.last=Date.now()
 state.pond=state.pond.map(b=>age(b)>=5&&age(b)<60?b-10000:b)
 show('Fed the pond! +10 seconds of growth.')
}
$('#collect').onclick=()=>{
 state.pond.splice(state.pond.indexOf(Math.min(...state.pond)),1)
 state.stock++;show('Adult moved to your collection.')
}
$('#eat').onclick=()=>{state.stock--;state.eaten++;show('Crunch! +1 eaten.')}
show('Feed your Triops to help them grow faster.')
setInterval(update,200)

function box(x,y,w,h,color){
 c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)
}
const ink='#163447'
function shrimp(t,i,a){
 const hue=['#ff8052','#ffae45','#ff7979'][i%3]
 if(a<5){box(-4,-6,8,10,ink);box(-3,-5,6,8,'#ffe39d');box(-2,-4,2,3,'white');return}
 const scale=.65+Math.min(60,a)/55
 c.scale(scale,scale)
 for(let j=0;j<20;j++){
  let y=Math.round(2*Math.sin(t*5+j/5))
  for(let side of [-1,1])box(-13-j,y+side*Math.floor(j/4),2,1,ink)
 }
 for(let j=7;j>=0;j--){
  let y=Math.round(Math.sin(t*5+j/3)*2),h=6-Math.floor(j/2)
  box(-j*2-3,y-h,5,h*2,ink);box(-j*2-2,y-h+1,3,h*2-2,hue)
  box(-j*2-2,y+h,1,2+Math.round(Math.sin(t*10+j)),ink)
 }
 const rows=[6,10,14,16,18,19,20,20,20,19,18,16,14,10,6]
 rows.forEach((w,k)=>{
  let x=5-Math.floor(w/2)
  box(x,k-8,w,1,ink)
  if(k&&k<14)box(x+2,k-8,w-4,1,k<3?'#ffda8a':k>10?'#d9513e':hue)
 })
 for(let y of [-5,0]){box(7,y,4,4,ink);box(9,y,1,1,'white')}
 box(3,-2,2,2,ink);box(-1,-5,3,1,'#fff1ba')
 if(a>=60){box(4,-17,2,7,'#fff58a');box(2,-15,6,2,'#fff58a')}
}
function draw(){
 const t=performance.now()/1000,W=Math.round(canvas.clientWidth*184/canvas.clientHeight)
 if(canvas.width!==W)canvas.width=W
 let g=c.createLinearGradient(0,0,0,184)
 ;['#9af8e4','#42c8ce','#1384a6','#13557c'].forEach((v,i)=>g.addColorStop(i/3,v))
 box(0,0,W,184,g)
 for(let y=0;y<155;y+=2)for(let x=-100;x<W;x+=90)box(x+y*.45+6*Math.sin(t),y,32,2,'#ffffdf12')
 for(let j=0;j<70;j++)box((j*79+t*4)%W,j*13%16,4+j%19,1,'#edffec88')
 for(let x=0;x<W;x+=3){
  let y=151+Math.sin(x/31)*5+Math.sin(x/7)*2
  box(x,y-16-10*Math.cos(x/15),3,60,'#126687')
  box(x,y,3,40,'#c78256');box(x,y,3,19,'#f6be78');box(x,y,3,5,'#ffdf92')
 }
 for(let i=0;i<140;i++)box(i*137%W,158+i*23%26,2+i%3,2,i%2?'#ae674e':'#ffe399')
 for(let side of [0,1])for(let j=0;j<9;j++){
  let x=side?W-j*6:j*6
  for(let k=0;k<76-j*6+13*Math.sin(j*13);k+=2){
   let p=x+5*Math.sin(k/12+j+t*.6),w=3+Math.round(2*Math.sin(k/5))
   box(p-w,156-k,w*2,3,j%2?'#136964':'#124d59')
   box(p-w+1,156-k,w,2,j%2?'#7adb77':'#29af84')
  }
 }
 for(let i=0;i<24;i++){
  let x=i*71%W+4*Math.sin(t+i),y=155-(i*33+t*10)%155
  c.strokeStyle='#caffff99';c.beginPath();c.arc(x,y,1+i%3,0,7);c.stroke()
  box(x-1,y-1,1,1,'white')
 }
 if(age(state.last)<3)for(let i=0;i<20;i++)box(i*53%W,age(state.last)*50+i%9,3,3,'#965032')
 state.pond.forEach((b,i)=>{
  let a=age(b),phase=t*.36+i*2.2
  c.save()
  c.translate(W/2+(W/2-39)*Math.sin(phase),a<5?146:49+i%4*25+8*Math.sin(t+i))
  c.scale(Math.cos(phase)<0?-1:1,1)
  shrimp(t,i,a);c.restore()
 })
 requestAnimationFrame(draw)
}
draw()

// Block Safari pinch gestures while keeping single-finger scrolling.
document.addEventListener('gesturestart', e=>e.preventDefault(), {passive:false})
document.addEventListener('touchmove', e=>{
 if(e.touches.length>1 && e.cancelable) e.preventDefault()
}, {passive:false})

// Cancel the browser's tap gesture, forwarding only stationary button taps.
let tap
const touchOptions={capture:true,passive:false}
document.addEventListener('touchstart',e=>{
 const t=e.touches[0]
 tap=e.touches.length===1?{x:t.clientX,y:t.clientY,button:e.target.closest('button')}:null
},touchOptions)
function moved(t){
 return Math.hypot(t.clientX-tap.x,t.clientY-tap.y)>12
}
document.addEventListener('touchmove',e=>{
 if(tap && moved(e.touches[0])) tap=null
},touchOptions)
document.addEventListener('touchcancel',()=>{tap=null},touchOptions)
document.addEventListener('touchend',e=>{
 const t=e.changedTouches[0]
 const button=tap && !moved(t) && tap.button
 tap=null
 if(!e.cancelable || e.defaultPrevented) return
 e.preventDefault()
 if(button && !button.disabled && button.contains(document.elementFromPoint(t.clientX,t.clientY))) button.click()
},touchOptions)
document.addEventListener('dblclick',e=>e.preventDefault(),true)
