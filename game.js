const $=id=>document.getElementById(id),room=(new URL(location.href).searchParams.get('room')||'').trim().toUpperCase(),sound=new Audio('song.mp3')
let cfg=JSON.parse(localStorage.winterParty||'null')||{title:'冬日派對',theme:0,time:15,prize:'跨年福袋',tasks:['用三種語氣拜年','跳舞十秒','講一個冷笑話','擺出最帥的姿勢','用娃娃音自我介紹','稱讚左邊的人']}
sound.loop=true;sound.volume=.32
music.onclick=async()=>{if(sound.paused)await sound.play().catch(()=>alert('請更換音樂檔案'));else sound.pause();music.textContent=sound.paused?'♫ 音樂':'♫ 暫停'}
let custom=false
function art(){
 let w=sky.width=Math.max(196,Math.round(innerWidth/3)),h=sky.height=Math.round(innerHeight*w/innerWidth),c=sky.getContext('2d')
 if(custom)return
 let r=(x,y,a,b,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),a,b)},g=c.createLinearGradient(0,0,0,h),pink='#ff339d',blue='#21edff',gold='#ffcc49'
 g.addColorStop(0,'#040519');g.addColorStop(.65,cfg.theme?'#501443':'#171451');g.addColorStop(1,'#7027a2');r(0,0,w,h,g)
 let seed=7,R=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<w;i++){let x=R()*w,y=R()*h;r(x,y,1,1,'#8a93f2');if(i%14==0){r(x-1,y,3,1,blue);r(x,y-1,1,3,'white')}}
 for(let [x,y,k,z] of [[.14,.28,pink,1],[.86,.32,blue,1],[.22,.13,gold,.45],[.93,.15,pink,.43],[.06,.5,blue,.54],[.78,.52,gold,.46]]){
 let size=Math.min(w*.115,h*.16)*z
 for(let i=0;i<24;i++){let a=i*Math.PI/12;for(let j=2;j<10;j++){let d=size*j/10*(i%2?.7:1);if(j==7)continue;r(x*w+Math.cos(a)*d,y*h+Math.sin(a)*d+d*d/size*.18,1,1,j<4?'#fff':j==9?gold:k)}}
 }
 for(let l=0;l<2;l++)for(let x=0;x<w;){let b=7+Math.floor(R()*17),y=h*(.94-R()*(l?.18:.29));r(x,y,b,h,l?'#070921':'#211858');r(x,y,b,1,pickColor());if(R()>.65){r(x+b/2,y-8,1,8,'#5952af');r(x+b/2,y-9,1,1,pink)}
 for(let j=y+3;j<h;j+=4)for(let i=x+2;i<x+b-2;i+=4)if(R()>.55)r(i,j,2,2,pickColor());x+=b+1}
 function pickColor(){return [blue,pink,'#4343bd','#6856ff',gold][Math.floor(R()*5)]}
 for(let sign of [-1,1]){let x=sign==1?w*.92:w*.08,y=h*.85;r(x-4,y-39,9,48,'#100b34');r(x-1,y-56,3,18,'#5755aa');r(x,y-65,1,12,pink)
 for(let i=0;i<8;i++){r(x-6,y-40+i*6,13,5,'#201665');r(x-6,y-40+i*6,13,1,i%2?blue:pink);r(x-5,y-39+i*6,2,3,'#8e5cff')}}
}
onresize=art;art()
const colors=['ff338c','22ebff','ffd644','79ff93','bb77ff','ff6439','52a4ff','ff8ed6','23ffcd','fa4054','d5ff32','fda359','99a5ff','fff7da']
function pixel(i){
 let s=document.createElement('canvas');s.width=24;s.height=26;let c=s.getContext('2d'),k='#'+colors[i],a='#'+colors[(i+2)%14],dark='#13102d',snow='#eafcff',skin=['#ffd5ab','#e69c6c','#fff0cf','#ac644d'][i%4]
 function r(x,y,w,h,t){c.fillStyle=t;c.fillRect(x,y,w,h)}
 r(5,22,5,3,dark);r(14,22,5,3,dark);r(4,24,6,2,a);r(14,24,6,2,a)
 r(5,15,14,8,k);r(7,16,10,6,'#45327c');r(11,17,2,6,a)
 r(2,16,4,5,k);r(1,20,5,3,snow);r(18,15,4,5,k);r(20,12,4,5,a)
 r(4,6,16,9,dark);r(6,8,12,7,i%5==4?snow:skin);r(8,10,2,3,dark);r(14,10,2,3,dark);r(11,13,2,1,'#be4254')
 r(5,15,14,2,a);r(7,17,3,4,a);r(4,5,16,4,k);r(6,3,12,3,k)
 switch(i%7){
 case 0:r(10,0,5,4,snow);r(3,7,18,2,a);break
 case 1:r(4,0,4,6,k);r(16,0,4,6,k);r(5,1,2,4,a);r(17,1,2,4,a);break
 case 2:r(4,1,2,6,a);r(18,1,2,6,a);r(2,3,3,2,a);r(19,3,3,2,a);break
 case 3:r(3,1,4,5,k);r(17,1,4,5,k);r(10,5,4,3,snow);break
 case 4:r(7,0,10,6,dark);r(2,6,20,2,a);r(11,12,3,1,'orange');break
 case 5:r(3,7,18,2,a);r(16,1,5,5,k);r(19,0,4,3,snow);break
 case 6:r(2,8,4,6,a);r(18,8,4,6,a);r(8,1,8,3,k);break}
 if(i>=7){r(5,9,14,4,dark);r(6,10,5,2,a);r(13,10,5,2,a)}
 return s.toDataURL()
}
const portraits=colors.map((_,i)=>pixel(i))



















settings.hidden=!!room
settings.onclick=()=>{titleIn.value=cfg.title;theme.selectedIndex=cfg.theme;seconds.value=cfg.time;prize.value=cfg.prize;tasks.value=cfg.tasks.join('\n');panel.showModal()}
save.onclick=()=>{let a=tasks.value.split('\n').map(x=>x.trim().slice(0,45)).filter(Boolean).slice(0,10);if(a.length<2)return alert('至少兩項任務')
cfg={title:titleIn.value.trim()||'冬日派對',theme:theme.selectedIndex,time:Math.min(60,Math.max(5,Math.round(+seconds.value))),prize:prize.value||'驚喜獎',tasks:a};localStorage.winterParty=JSON.stringify(cfg);art()
if(bg.files[0])custom=true,sky.style.background='center/cover url('+URL.createObjectURL(bg.files[0])+')',sky.getContext('2d').clearRect(0,0,sky.width,sky.height)
if(track.files[0]){sound.src=URL.createObjectURL(track.files[0]);music.onclick()}
panel.close();if($('title'))$('title').textContent=cfg.title}
let peer,link,players=[],url,busy=false,phase='等待主持人開始',end=0,won=new Set(),last=0
const box=s=>app.innerHTML='<div class=box>'+s+'<p id=note></p></div>',note=s=>$('note').textContent=s,pick=a=>a[Math.floor(Math.random()*a.length)],prefix='matsuri14-v2-'
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const codeValid=v=>v.length===4&&[...v].every(c=>alphabet.includes(c))
function goRoom(){
 let v=$('roomCode').value.trim().toUpperCase()
 if(!codeValid(v)){note('請輸入大螢幕上的四碼房間代碼');return}
 location.search='?room='+v
}
const roles=['雪球','冰兔','金鹿','青熊','雪人','火花','電音','桃子','極光','紅鹿','萊姆','雪爵','星塵','銀河']
function avatar(i){return '<img alt="'+roles[i]+'" src="'+portraits[i]+'" style="image-rendering:pixelated">'}


let role=0
function selectRole(i){
 role=i
 document.querySelectorAll('.role').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
function home(){app.innerHTML='<div class=hero><small>✦ NEW YEAR’S EVE ✦</small><h1 id=title></h1><div class=team>'+[2,1,0,8,4].map(avatar).join('')+'</div><button id=start onclick="host()">▶　建立房間</button><form onsubmit="goRoom();return false"><input id=roomCode aria-label="四碼房間代碼" maxlength=4 placeholder="房間碼" autocomplete=off><button>加入房間</button></form><div id=note></div><p style="text-shadow:1px 2px 3px #211333">搖搖競速　✦　幸運抽獎　✦　懲罰轉盤</p></div>';$('title').textContent=cfg.title}
function fail(s){box('<h2>連線中斷</h2><button onclick="location.reload()">重新連線</button><p><a href="./">更換房間</a></p>');note(s)}
function host(){
box('正在建立房間…');let code=Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>alphabet[x%32]).join('');url=location.href.split(/[?#]/)[0]+'?room='+code
peer=new Peer(prefix+code)
peer.on('error',e=>{if(!peer.open)fail('請確認網路後重試')})
peer.on('open',()=>{box('<h2 id=title></h2><div class=grid><div>房間碼<strong class=code>'+code+'</strong><div id=qr></div><p>掃碼加入 · <span id=count></span></p><button class=dark id=copy>複製邀請連結</button></div><div id=list></div></div><h2 id=status></h2><div id=spin></div><div id=actions><button onclick="race()">搖搖競速</button><button onclick="draw()">幸運抽獎</button><button onclick="spinWheel()">懲罰轉盤</button></div><button class=dark id=reset>重置抽獎</button>')
$('title').textContent=cfg.title;let q=qrcode(0,'M');q.addData(url);q.make();qr.innerHTML=q.createSvgTag(5,20);qr.querySelector("svg").style.height="auto"
copy.onclick=()=>navigator.clipboard.writeText(url).then(()=>note('已複製')).catch(()=>prompt('邀請網址',url))
reset.onclick=()=>{won.clear();note('所有人可重新抽獎')};render()})
peer.on('connection',p=>{
p.on('data',d=>{if(!players.includes(p)){
if(typeof d?.name!='string'||!d.name.trim()||!Number.isInteger(d.role)||!roles[d.role])return
let n=d.name.trim().slice(0,10)
if(players.length>=14||busy||players.some(x=>x.nick===n))return p.send({error:'房間已滿、遊戲中或暱稱重複，請稍後重試或換名字'})
p.role=d.role;p.nick=n;p.score=0;p.t=0;players.push(p);render()
}else if(d===1&&Date.now()<end&&Date.now()-p.t>=95){p.score++;p.t=Date.now()}})
p.on('close',()=>{players=players.filter(x=>x!==p);render()})})
}
function render(){
if(!$('list'))return
$('count').textContent=players.length+'/14';$('status').textContent=phase
list.replaceChildren();players.sort((a,b)=>b.score-a.score)
players.forEach((p,i)=>{let el=document.createElement('div');el.textContent=(i+1)+' '+p.nick+' · '+p.score;el.insertAdjacentHTML("afterbegin",avatar(p.role));list.append(el);if(p.open)p.send({phase,score:p.score,active:Date.now()<end})})
if(!players.length)list.textContent='等待朋友掃碼加入…'
actions.hidden=reset.hidden=settings.hidden=busy}
function ready(){if(!players.length){note('請先讓朋友掃碼加入');return false}spin.replaceChildren();note('');return true}
function race(){if(!ready())return;busy=true;players.forEach(p=>p.score=0);let start=Date.now()+3000,finish=start+cfg.time*1000
function tick(){let t=Date.now();if(t<start)phase='握穩手機！ '+Math.ceil((start-t)/1000)
else if(t<finish){end=finish;phase='快搖！剩 '+Math.ceil((finish-t)/1000)+' 秒'}
else{clearInterval(timer);busy=false;end=0;let best=Math.max(...players.map(p=>p.score));phase=best>0?'冠軍 ✦ '+players.filter(p=>p.score===best).map(p=>p.nick).join('、'):'本局無得分'}render()}
let timer=setInterval(tick,180);tick()}
function draw(){if(!ready())return;let p=pick(players.filter(x=>!won.has(x.nick)));if(!p)return note('全部已中獎，請重置抽獎');won.add(p.nick);phase='恭喜 '+p.nick+' 抽中「'+cfg.prize+'」';render()}
function spinWheel(){if(!ready())return;busy=true;let a=cfg.tasks,i=pick(a.map((_,j)=>j)),s=360/a.length,n=pick(players).nick
phase=n+' 的懲罰轉盤';render();spin.innerHTML='▼<div id=wheel></div><p id=legend></p>';let disk=$('wheel');disk.style.background='conic-gradient('+a.map((_,j)=>'hsl('+j*s+' 69% 54%) '+j*s+'deg '+(j+1)*s+'deg').join(',')+')'
legend.textContent=a.map((t,j)=>(j+1)+'. '+t).join('　');disk.innerHTML=a.map((_,j)=>'<span style="transform:rotate('+(j+.5)*s+'deg) translateY(-60px)">'+(j+1)+'</span>').join('')
disk.offsetWidth;disk.style.transform='rotate('+(1800-(i+.5)*s)+'deg)';setTimeout(()=>{phase=n+' ✦ '+a[i];busy=false;render()},3100)}
let active=false
function hit(){if(active&&link.open&&Date.now()-last>115){last=Date.now();link.send(1)}}
async function join(){
let n=nickname.value.trim();if(!n)return note('請輸入暱稱')
$('joinBtn').disabled=true
try{if(window.DeviceMotionEvent?.requestPermission)await DeviceMotionEvent.requestPermission()}catch{}
note('正在加入…');peer=new Peer();let timeout=setTimeout(()=>fail('房間未開啟或無法連線，請嘗試同一個 Wi-Fi'),18000)
peer.on('error',()=>{clearTimeout(timeout);fail('請確認主持人已開房並檢查網路')})
peer.on('open',()=>{link=peer.connect(prefix+room,{reliable:true});link.on('open',()=>link.send({name:n,role}));link.on('close',()=>fail('請重新掃描房間 QR Code'))
link.on('data',d=>{clearTimeout(timeout);if(d.error)return fail(d.error)
if(!$('tap')){box('<h2 id=me></h2><div class=mine>'+avatar(role)+'</div>'+'<h2 id=state></h2><button id=tap disabled>連點</button>');me.textContent=roles[role]+' · '+n;tap.onpointerdown=hit;note('握穩手機輕搖，或連點按鈕')}
active=d.active;tap.disabled=!active;tap.textContent=(active?'連點 · ':'')+d.score+' 分';state.textContent=d.phase})})
let prev;addEventListener('devicemotion',e=>{let a=e.accelerationIncludingGravity;if(!a)return;if(prev&&Math.hypot(a.x-prev.x,a.y-prev.y,a.z-prev.z)>8)hit();prev=a})}
if(codeValid(room)){
 box('<small>房間 '+room+'</small><br><input id=nickname maxlength=10 placeholder="你的暱稱" autocomplete=off><h3>選擇你的跨年角色</h3><div class=roles>'+roles.map((name,i)=>'<button class=role onclick="selectRole('+i+')">'+avatar(i)+name+'</button>').join('')+'</div><button id=joinBtn onclick="join()">加入房間</button><p>允許動作感應即可搖手機，也可以連點遊玩。</p><a href="./">返回首頁</a>')
 selectRole(0)
}else home()
function countdown(){
 const d=new Date(),y=d.getFullYear(),sec=Math.ceil((new Date(y+1,0,1)-d)/1000),fmt=v=>String(Math.floor(v)).padStart(2,'0')
 $('clock').textContent=d.getMonth()===0&&d.getDate()===1?'✦ '+y+' 新年快樂 ✦':(y+1)+' 倒數 '+Math.floor(sec/86400)+' 天 '+fmt(sec/3600%24)+':'+fmt(sec/60%60)+':'+fmt(sec%60)
}
countdown();setInterval(countdown,1000)
