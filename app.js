"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const MOVIES=[
 {id:"last-signal",title:"The Last Signal",img:"assets/orig-0.jpg",meta:"2026 - 13+ - 1h 58m",genre:"Action",badges:"Audio description - CC - SUB",text:"A rescue pilot follows a mysterious transmission into the mountains. One signal could bring everyone home."},
 {id:"midnight-tide",title:"Midnight Tide",img:"assets/orig-1.jpg",meta:"2025 - 13+ - 1h 46m",genre:"Action",badges:"Audio description - CC",text:"A lighthouse keeper and a ferry captain race a storm to reach a stranded crew."},
 {id:"beyond-orbit",title:"Beyond Orbit",img:"assets/orig-2.jpg",meta:"2026 - 13+ - 2h 04m",genre:"Action",badges:"Audio description - CC",text:"An astronaut must choose between the mission and the crew waiting below."},
 {id:"wild-passage",title:"Wild Passage",img:"assets/orig-3.jpg",meta:"2025 - 12+ - 1h 52m",genre:"Adventure",badges:"Audio description",text:"A mountain guide leads strangers across an ancient stone bridge."},
 {id:"interstellar",title:"Interstellar",img:"assets/cont-0.jpg",meta:"2014 - 12+ - 2h 49m",genre:"Sci-Fi",badges:"Audio description - CC - SUB",text:"Explorers travel through a wormhole to find humanity a new home."},
 {id:"severance",title:"Severance",img:"assets/cont-1.jpg",meta:"Series - 16+ - 2 seasons",genre:"Drama",badges:"Audio description - CC - SUB",text:"Work memories and life memories are surgically divided."},
 {id:"martian",title:"The Martian",img:"assets/cont-2.jpg",meta:"2015 - 12+ - 2h 24m",genre:"Sci-Fi",badges:"Audio description - CC - SUB",text:"Stranded on Mars, one botanist engineers his survival."},
 {id:"last-of-us",title:"The Last of Us",img:"assets/cont-3.jpg",meta:"Series - 18+ - 2 seasons",genre:"Drama",badges:"Audio description - CC - SUB",text:"A smuggler escorts a teenager across a changed America."},
 {id:"bear",title:"The Bear",img:"assets/series-0.jpg",meta:"Series - 16+ - 3 seasons",genre:"Comedy",badges:"Audio description",text:"A fine-dining chef inherits a chaotic sandwich shop."},
 {id:"dark",title:"Dark",img:"assets/series-1.jpg",meta:"Series - 16+ - 3 seasons",genre:"Sci-Fi",badges:"Audio description",text:"Two children vanish and four families unravel across time."},
 {id:"crown",title:"The Crown",img:"assets/series-2.jpg",meta:"Series - 13+ - 6 seasons",genre:"Drama",badges:"Audio description - CC - SUB",text:"The reign and private life of Queen Elizabeth II."},
 {id:"black-mirror",title:"Black Mirror",img:"assets/series-3.jpg",meta:"Series - 18+ - 7 seasons",genre:"Sci-Fi",badges:"Audio description",text:"Standalone stories about technology and its discontents."},
 {id:"wild-robot",title:"The Wild Robot",img:"assets/family-0.jpg",meta:"2024 - 7+ - 1h 42m",genre:"Family",badges:"Audio description",text:"A robot learns to survive, and to care, on a wild island."},
 {id:"inside-out",title:"Inside Out 2",img:"assets/family-1.jpg",meta:"2024 - 7+ - 1h 37m",genre:"Family",badges:"Audio description - CC - SUB",text:"New emotions move into headquarters."},
 {id:"coco",title:"Coco",img:"assets/family-2.jpg",meta:"2017 - 7+ - 1h 45m",genre:"Family",badges:"Audio description - CC - SUB",text:"A young musician journeys to the Land of the Dead."},
 {id:"bluey",title:"Bluey",img:"assets/family-3.jpg",meta:"Series - All ages",genre:"Family",badges:"Audio description - CC - SUB",text:"Everyday family play, seen through a puppy's eyes."},
 {id:"our-planet",title:"Our Planet",img:"assets/recent-0.jpg",meta:"Documentary - All ages",genre:"Docuseries",badges:"Audio description - CC - SUB",text:"The natural world in extraordinary detail."},
 {id:"planet-earth",title:"Planet Earth II",img:"assets/recent-1.jpg",meta:"Documentary - All ages",genre:"Docuseries",badges:"Audio description - CC - SUB",text:"Islands, mountains, jungles and cities of the animal world."},
 {id:"beautiful-day",title:"A Beautiful Day in the Neighborhood",img:"assets/recent-2.jpg",meta:"2019 - 7+ - 1h 49m",genre:"Drama",badges:"Audio description",text:"A journalist profiles a beloved television neighbour."},
 {id:"queens-gambit",title:"The Queen's Gambit",img:"assets/recent-3.jpg",meta:"Series - 16+ - 1 season",genre:"Drama",badges:"Audio description - CC - SUB",text:"A chess prodigy rises through a male-dominated world."}
];
const byId=id=>MOVIES.find(m=>m.id===id);
const icon=(n,cls="")=>`<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${n}"></use></svg>`;
const badgesHTML=b=>b.replace("Audio description",icon("wave","sm")+" Audio description");
const ROWS=[
 ["CLEAR Originals","1-4 of 12",["last-signal","midnight-tide","beyond-orbit","wild-passage"]],
 ["Continue Watching","1-4 of 12",["interstellar","severance","martian","last-of-us"]],
 ["Must-Watch Series","1-4 of 12",["bear","dark","crown","black-mirror"]],
 ["Explore by Genre","1-4 of 10",null],
 ["Family & Animation","1-4 of 12",["wild-robot","inside-out","coco","bluey"]],
 ["Recently Added","1-4 of 12",["our-planet","planet-earth","beautiful-day","queens-gambit"]]
];
const GENRES=["Comedy","Terror","Docuseries","Reality TV"];
let prefs={highContrast:true,textSize:"Large",reduceClutter:true,clearFocus:true,subtitles:true,audioDescription:true,spokenFeedback:true,voiceControl:true,voiceGuidance:true,language:"English",remote:"Standard Remote",voiceSpeed:"Normal"};
try{Object.assign(prefs,JSON.parse(localStorage.getItem("clear-prefs")||"{}"))}catch(e){}
let myList=[]; try{myList=JSON.parse(localStorage.getItem("clear-mylist")||"[]")}catch(e){}
let currentView="home", previousView="home", currentMovie=byId("last-signal");
let toastTimer=null,lastInput="remote",currentScale=1,lastOpener=null;
function announce(msg){const a=$("#srAnnouncer");if(!a)return;a.textContent="";setTimeout(()=>a.textContent=msg,40)}
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3200);if(prefs.spokenFeedback&&"speechSynthesis" in window){try{speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(msg))}catch(e){}}}
function saveList(){try{localStorage.setItem("clear-mylist",JSON.stringify(myList))}catch(e){}}
function cardHTML(m){return `<button class="card" data-movie="${m.id}" aria-label="${m.title}, ${m.badges}"><img src="${m.img}" alt=""><span class="card-title">${m.title}</span><span class="badges">${badgesHTML(m.badges)}</span></button>`}
function renderRows(){
 $("#rows").innerHTML=ROWS.map(([title,count,ids])=>`<div class="row"><div class="row-head"><h2>${title}</h2><span class="badges-line">${count} ${icon("arrow-right","sm")}</span></div><div class="cards">${
  ids?ids.map(id=>cardHTML(byId(id))).join(""):GENRES.map(g=>`<div><button class="genre-card" data-genre="${g}" aria-label="Explore ${g}">${g.toUpperCase()}</button><span class="card-title" style="display:block;font-size:26px;margin-top:12px">${g}</span></div>`).join("")
 }</div></div>`).join("");
 $$("[data-movie]",$("#rows")).forEach(b=>b.addEventListener("click",()=>openDetail(byId(b.dataset.movie))));
 $$("[data-genre]").forEach(b=>b.addEventListener("click",()=>showResults(MOVIES.filter(m=>m.genre===b.dataset.genre||(b.dataset.genre==="Terror"&&m.id==="black-mirror")),`"${b.dataset.genre} with audio description."`,b.dataset.genre)));
}
function renderMyList(){
 const grid=$("#myListGrid");grid.innerHTML=myList.map(id=>byId(id)).filter(Boolean).map(m=>`<div>${cardHTML(m)}<button class="btn ghost" data-remove="${m.id}" style="margin-top:14px">${icon("x")} Remove</button></div>`).join("");
 $("#myListEmpty").hidden=myList.length>0;
 $$("[data-movie]",grid).forEach(b=>b.addEventListener("click",()=>openDetail(byId(b.dataset.movie))));
 $$("[data-remove]",grid).forEach(b=>b.addEventListener("click",()=>{myList=myList.filter(x=>x!==b.dataset.remove);saveList();renderMyList();toast("Removed from My List");const next=$("#myListGrid [data-movie]")||$("#view-mylist [data-nav=home]:not(.logo-btn)");if(next)next.focus()}));
 $("#heroList").innerHTML=myList.includes("last-signal")?icon("check")+" In My List":icon("plus")+" My List";
}
function toggleList(m){if(myList.includes(m.id)){myList=myList.filter(x=>x!==m.id);toast(m.title+" removed from My List")}else{myList.push(m.id);toast(m.title+" added to My List")}saveList();renderMyList();syncDetailList()}
const VIEW_FOCUS={home:"#heroPlay",mylist:"#myListGrid [data-movie], #view-mylist .page .btn",voice:"#micBtn",results:"#resultsGrid .result-card",playback:"#playPauseBtn",accessibility:"#a11yGrid .setting, #savePrefs"};
const VIEW_NAMES={home:"Home",mylist:"My List",voice:"Voice search",results:"Search results",playback:"Playback",accessibility:"Accessibility settings"};
function showView(name){
 previousView=currentView;currentView=name;
 $$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));
 $$(".navlink").forEach(b=>{const on=b.dataset.nav===name||(name==="results"&&b.dataset.nav==="voice");b.classList.toggle("active",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 announce(VIEW_NAMES[name]||name);
 const target=$(VIEW_FOCUS[name]||`#view-${name} button:not([hidden])`);
 if(target)setTimeout(()=>target.focus({preventScroll:true}),30);
 if(name==="voice")startVoiceSimulation();
 if(name!=="playback")pausePlayback();
}
function openDetail(m){currentMovie=m;lastOpener=document.activeElement;$("#detailImg").src=m.img;$("#detailImg").alt=m.title+" artwork";$("#detailTitle").textContent=m.title;$("#detailMeta").textContent=m.meta+" - "+m.genre;$("#detailText").textContent=m.text;$("#detailBadges").innerHTML=badgesHTML(m.badges);syncDetailList();$("#detailOverlay").hidden=false;setTimeout(()=>$("#detailPlay").focus(),30)}
function syncDetailList(){$("#detailList").innerHTML=myList.includes(currentMovie.id)?icon("x")+" Remove from My List":icon("plus")+" Add to My List"}
function closeDetail(){$("#detailOverlay").hidden=true;if(lastOpener&&document.contains(lastOpener))lastOpener.focus({preventScroll:true})}
function playMovie(m){currentMovie=m;$("#playbackTitle").textContent=m.title;$("#playbackMeta").textContent=m.meta;$("#playbackImg").src=m.id==="last-signal"?"assets/playback-bg.jpg":m.img;closeDetail();showView("playback");updatePlaybackUI()}
/* Results */
function showResults(list,query,note){
 if(!list.length)list=MOVIES.slice(0,3);
 $("#resultsQuery").textContent=query;$("#resultsCount").textContent=list.length+(list.length===1?" movie found":" movies found");
 $("#resultsNote").innerHTML=(note||"Action")+" &nbsp; "+icon("wave","sm")+" Audio description available on all "+list.length+" movies";
 $("#resultsGrid").innerHTML=list.map((m,i)=>`<button class="result-card" data-result="${m.id}" aria-label="Play ${m.title}">${i===0?'<span class="selected-tag">Selected - OK to play</span>':""}<img src="${m.img}" alt=""><span class="card-title">${m.title}</span><p class="meta">${m.meta}</p><span class="badges">${badgesHTML(m.badges)}</span></button>`).join("");
 $$("[data-result]").forEach(b=>{b.addEventListener("click",()=>playMovie(byId(b.dataset.result)));
  const mark=()=>{const tag=$("#resultsGrid .selected-tag");if(tag&&tag.parentElement!==b)b.prepend(tag)};
  b.addEventListener("pointerenter",mark);b.addEventListener("focus",mark)});
 announce(list.length+(list.length===1?" movie found. ":" movies found. ")+list.map(m=>m.title).join(", "));
 showView("results");
}
/* Voice search */
let voiceTimers=[];
function clearVoiceTimers(){voiceTimers.forEach(clearTimeout);voiceTimers=[]}
function setVoiceState(state){
 $$("#statusCards .status-card").forEach(c=>{const on=c.dataset.state===state;c.classList.toggle("active",on);c.setAttribute("aria-pressed",on)});
 const label={idle:"Ready",listening:"Listening...",processing:"Processing...",success:"Results ready",error:"Sorry, I did not catch that"}[state];
 $("#voiceStateLabel").textContent=label;$("#wave").style.opacity=state==="listening"?"1":".25";$("#micBtn").setAttribute("aria-pressed",state==="listening");announce("Voice search: "+label);
}
function speedFactor(){return prefs.voiceSpeed==="Fast"?.55:prefs.voiceSpeed==="Slow"?1.6:1}
function startVoiceSimulation(){
 clearVoiceTimers();setVoiceState("listening");
 $("#transcript").textContent='"Find action movies with audio description."';
 const f=speedFactor();
 voiceTimers.push(setTimeout(()=>{if(currentView!=="voice")return;setVoiceState("processing");$("#transcript").textContent="Finding action movies with audio description..."},2400*f));
 voiceTimers.push(setTimeout(()=>{if(currentView!=="voice")return;setVoiceState("success");showResults(MOVIES.slice(0,3),'"Find action movies with audio description."',"Action")},3600*f));
}
function voiceError(){clearVoiceTimers();setVoiceState("error");$("#transcript").textContent="Sorry, I did not catch that. Try again."}
/* Playback */
let playSeconds=32*60+18;const DURATION=118*60;let playing=false,playTimer=null;
const settings=[
 {id:"subtitles",label:"Subtitles",options:["English - On","Spanish - On","German - On","Off"]},
 {id:"captions",label:"Captions",options:["Sound cues - On","Sound cues - Off"]},
 {id:"audio",label:"Audio description",options:["On","Off"]},
 {id:"language",label:"Language",options:["English","Spanish","German","Catalan"]},
 {id:"textsize",label:"Text size",options:["Large - 150%","Standard - 100%","Extra Large - 200%"]}
];
let settingIndex={subtitles:0,captions:0,audio:0,language:0,textsize:0};
function fmt(s){s=Math.max(0,Math.min(DURATION,s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(sec).padStart(2,"0")}
function updatePlaybackUI(){
 $("#timeNow").textContent=fmt(playSeconds);
 const left=DURATION-playSeconds;$("#timeLeft").textContent=Math.floor(left/3600)+"h "+String(Math.floor(left%3600/60)).padStart(2,"0")+"m remaining";
 const pct=Math.round(playSeconds/DURATION*100);$("#progressFill").style.width=pct+"%";$("#progressKnob").style.left=pct+"%";$("#progressBar").setAttribute("aria-valuenow",pct);$("#progressBar").setAttribute("aria-valuetext",fmt(playSeconds)+" of "+fmt(DURATION));
 $("#playPauseBtn").innerHTML=icon(playing?"pause":"play")+(playing?" Pause":" Play");$("#playPauseBtn").setAttribute("aria-label",playing?"Pause playback":"Play playback");
 const subsOn=prefs.subtitles&&settings[0].options[settingIndex.subtitles]!=="Off";
 $("#cueMain").style.display=subsOn?"inline-block":"none";
 $("#cueSmall").style.display=subsOn&&settingIndex.captions===0?"inline-block":"none";
 const size=[38,28,50][settingIndex.textsize];$("#cueMain").style.fontSize=size+"px";
 const adOn=prefs.audioDescription&&settingIndex.audio===0;$("#adBadge").innerHTML=icon("wave")+"<span>"+(adOn?"Audio description on":"Audio description off")+"</span>";
 const lang=settings[3].options[settingIndex.language];
 const lines={English:"If anyone can hear this, follow the light.",Spanish:"Si alguien puede oir esto, sigue la luz.",German:"Wenn mich jemand hoert, folgt dem Licht.",Catalan:"Si algu em pot sentir, seguiu la llum."};
 $("#cueMain").textContent=lines[lang]||lines.English;
 $$("#selectors .selector").forEach((el,i)=>{const val=settings[i].options[settingIndex[settings[i].id]];el.querySelector("strong").textContent=val;el.setAttribute("aria-label",settings[i].label+", currently "+val+". Activate to change.")});
}
function renderSelectors(){
 $("#selectors").innerHTML=settings.map((s,i)=>`<button class="selector" data-setting="${i}" aria-label="${s.label}, currently ${s.options[settingIndex[s.id]]}. Press OK to change."><span>${s.label}</span><strong>${s.options[settingIndex[s.id]]}</strong>${icon("chevron-down","selector-chevron")}</button>`).join("");
 $$("#selectors .selector").forEach(b=>b.addEventListener("click",()=>{const s=settings[+b.dataset.setting];settingIndex[s.id]=(settingIndex[s.id]+1)%s.options.length;if(s.id==="language"){prefs.language=s.options[settingIndex.language];renderA11y()}updatePlaybackUI();toast(s.label+": "+s.options[settingIndex[s.id]])}));
}
function pausePlayback(){playing=false;clearInterval(playTimer);updatePlaybackUI()}
function togglePlay(){playing=!playing;clearInterval(playTimer);if(playing){playTimer=setInterval(()=>{playSeconds=Math.min(DURATION,playSeconds+1);if(playSeconds>=DURATION)pausePlayback();updatePlaybackUI()},1000)}updatePlaybackUI()}
/* Voice mode in playback */
let voiceMode=false,voicePanelTimers=[];
function setVoicePanel(state){
 const orb=$("#voiceOrb"),label=$("#voicePanelState"),btn=$("#voicePanelBtn");
 orb.classList.toggle("error",state==="error");
 orb.innerHTML=icon(state==="error"?"warning":"mic","orb-icon");
 if(state==="listening"){label.textContent="Listening...";label.style.color="";btn.innerHTML=icon("x")+" Stop Listening";btn.dataset.action="stop";$("#voicePanelTranscript").textContent='"Change Language to German"'}
 if(state==="error"){label.textContent="Sorry, I did not catch that. Try again.";label.style.color="#f2a49c";btn.innerHTML=icon("rewind")+" Try again";btn.dataset.action="retry";$("#voicePanelTranscript").textContent="..."}
 if(state==="applied"){label.textContent="Language changed to German";btn.innerHTML=icon("x")+" Stop Listening";btn.dataset.action="stop"}
}
function startVoicePanel(){
 $("#voicePanel").hidden=false;voiceMode=true;$("#voiceModeBtn").innerHTML=icon("keyboard")+" Use remote instead";setVoicePanel("listening");
 voicePanelTimers.forEach(clearTimeout);voicePanelTimers=[];
 voicePanelTimers.push(setTimeout(()=>{if(!voiceMode)return;settingIndex.language=2;prefs.language="German";renderA11y();updatePlaybackUI();setVoicePanel("applied");toast("Language changed to German")},2800*speedFactor()));
}
function stopVoicePanel(){$("#voicePanel").hidden=true;voiceMode=false;$("#voiceModeBtn").innerHTML=icon("mic")+" Use Voice Control instead";voicePanelTimers.forEach(clearTimeout)}
/* Accessibility */
const A11Y=[
 ["Visual","eye",[
  {key:"highContrast",label:"High Contrast Mode",type:"switch"},
  {key:"textSize",label:"Text Size",type:"segmented",options:["Standard","Large","Extra Large"]},
  {key:"reduceClutter",label:"Reduce Visual Clutter",type:"switch"},
  {key:"clearFocus",label:"Clear Focus Indicators",type:"switch"}]],
 ["Audio & Captions","captions",[
  {key:"subtitles",label:"Subtitles & Closed Captions",type:"switch"},
  {key:"audioDescription",label:"Audio Description",type:"switch"},
  {key:"spokenFeedback",label:"Spoken Interface Feedback",type:"switch"},
  {key:"language",label:"Preferred Language",type:"cycle",options:["English","Spanish","German","Catalan"]}]],
 ["Interaction","gamepad",[
  {key:"voiceControl",label:"Voice Control",type:"switch"},
  {key:"voiceGuidance",label:"Voice Guidance",type:"switch"},
  {key:"remote",label:"Remote Navigation",type:"cycle",options:["Standard Remote","Simplified Remote"]},
  {key:"voiceSpeed",label:"Voice Response Speed",type:"cycle",options:["Normal","Fast","Slow"]}]]
];
function applyPrefs(){
 const s=$("#screen");s.classList.toggle("high-contrast",!!prefs.highContrast);
 s.classList.toggle("reduce-clutter",!!prefs.reduceClutter);
 s.classList.toggle("clear-focus",!!prefs.clearFocus);
 document.documentElement.style.setProperty("--scale-text",prefs.textSize==="Standard"?.9:prefs.textSize==="Extra Large"?1.14:1);
 const li=settings[3].options.indexOf(prefs.language);if(li>=0)settingIndex.language=li;
 updatePlaybackUI();
}
function renderA11y(){
 $("#a11yGrid").innerHTML=A11Y.map(([title,colIcon,items])=>`<div class="a11y-col"><h2>${icon(colIcon)} ${title}</h2>${items.map(it=>{
  if(it.type==="switch")return `<button class="setting" role="switch" aria-checked="${!!prefs[it.key]}" data-pref="${it.key}"><span>${it.label}</span><span class="switch">${prefs[it.key]?"ON":"OFF"}<span class="track" aria-hidden="true"></span></span></button>`;
  if(it.type==="segmented")return `<div class="setting" style="display:block"><span>${it.label}</span><div class="segmented" role="radiogroup" aria-label="${it.label}">${it.options.map(o=>`<button role="radio" aria-checked="${prefs[it.key]===o}" data-pref="${it.key}" data-value="${o}">${prefs[it.key]===o?icon("check","sm")+" ":""}${o}</button>`).join("")}</div></div>`;
  return `<button class="setting" data-pref="${it.key}" data-cycle="1" aria-label="${it.label}, currently ${prefs[it.key]}. Press OK to change."><span>${it.label}<span class="value">${prefs[it.key]}</span></span>${icon("chevron-right")}</button>`;
 }).join("")}</div>`).join("");
 $$("#a11yGrid [data-pref]").forEach(b=>b.addEventListener("click",()=>{
  const key=b.dataset.pref;
  if(b.dataset.value!==undefined)prefs[key]=b.dataset.value;
  else if(b.dataset.cycle){const it=A11Y.flatMap(c=>c[2]).find(x=>x.key===key);prefs[key]=it.options[(it.options.indexOf(prefs[key])+1)%it.options.length]}
  else prefs[key]=!prefs[key];
  applyPrefs();renderA11y();
  announce(b.textContent.trim().replace(/\s+/g," ")+" updated");
  const el=b.dataset.value!==undefined?$(`#a11yGrid [data-pref="${key}"][data-value="${b.dataset.value}"]`):$(`#a11yGrid [data-pref="${key}"]`);
  if(el)el.focus({preventScroll:true});
 }));
}
/* Keyboard on screen */
function renderKeys(){
 const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("");
 $("#keys").innerHTML=chars.map(c=>`<button data-key="${c}" aria-label="Type ${c}">${c}</button>`).join("")+`<button data-key=" " aria-label="Space">Space</button><button data-key="back" aria-label="Delete last character">${icon("backspace")} Delete</button>`;
 $$("#keys button").forEach(b=>b.addEventListener("click",()=>{const inp=$("#searchInput");if(b.dataset.key==="back")inp.value=inp.value.slice(0,-1);else inp.value+=b.dataset.key;inp.focus()}));
}
function searchByText(q){
 q=(q||"").trim().toLowerCase();
 let list=q?MOVIES.filter(m=>(m.title+" "+m.genre+" "+m.badges).toLowerCase().includes(q)):MOVIES.slice(0,3);
 if(!list.length){toast("No titles found for "+q);list=MOVIES.slice(0,3)}
 showResults(list.slice(0,6),'"'+(q||"Find action movies with audio description.")+'"',"Search");
}
/* Scaling TV frame */
function fit(){const s=Math.min((innerWidth-32)/1940,(innerHeight-90)/1100);currentScale=s;$("#tv").style.transform=`scale(${s})`;$("#tv").style.margin=`${(1080*s-1080)/2}px ${(1920*s-1920)/2}px`}
addEventListener("resize",fit);
/* Spatial arrow navigation */
function focusables(){const root=$("#detailOverlay").hidden?$(`#view-${currentView}`):$("#detailOverlay");return $$("button,input",root).filter(el=>!el.hidden&&el.offsetParent!==null)}
document.addEventListener("keydown",e=>{
 lastInput="remote";$$(".hover-focus").forEach(el=>el.classList.remove("hover-focus"));
 if(!$("#detailOverlay").hidden&&e.key==="Tab"){const els=focusables();if(els.length){const i=els.indexOf(document.activeElement);e.preventDefault();els[(i+(e.shiftKey?-1:1)+els.length)%els.length].focus()}return}
 if(document.activeElement===$("#progressBar")&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();playSeconds=Math.max(0,Math.min(DURATION,playSeconds+(e.key==="ArrowRight"?10:-10)));updatePlaybackUI();announce("Playback position "+fmt(playSeconds));return}
 if(e.key==="Escape"||e.key==="Backspace"&&document.activeElement.tagName!=="INPUT"){
   if(!$("#detailOverlay").hidden){closeDetail();return}
   if(currentView==="playback"){pausePlayback();showView("results");return}
   if(currentView!=="home"){clearVoiceTimers();showView("home");return}
 }
 if(!e.key.startsWith("Arrow"))return;
 if(document.activeElement.tagName==="INPUT"&&(e.key==="ArrowLeft"||e.key==="ArrowRight"))return;
 e.preventDefault();
 const els=focusables();if(!els.length)return;
 const cur=document.activeElement;if(!els.includes(cur)){els[0].focus();return}
 const r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 let best=null,bestScore=1e18;
 els.forEach(el=>{if(el===cur)return;const b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,dx=x-cx,dy=y-cy;
  let ok=false,primary=0,secondary=0;
  if(e.key==="ArrowRight"&&dx>10){ok=true;primary=dx;secondary=Math.abs(dy)}
  if(e.key==="ArrowLeft"&&dx<-10){ok=true;primary=-dx;secondary=Math.abs(dy)}
  if(e.key==="ArrowDown"&&dy>10){ok=true;primary=dy;secondary=Math.abs(dx)}
  if(e.key==="ArrowUp"&&dy<-10){ok=true;primary=-dy;secondary=Math.abs(dx)}
  if(ok){const score=primary+secondary*2.2;if(score<bestScore){bestScore=score;best=el}}});
 if(best){best.focus();best.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
});

/* Mouse: hover mirrors remote focus, drag to scroll, seek bar */
function initMouse(){
 const screen=$("#screen");
 screen.addEventListener("pointerover",e=>{
  if(e.pointerType!=="mouse")return;lastInput="mouse";
  const btn=e.target.closest("button");if(!btn||btn.disabled)return;
  $$(".hover-focus").forEach(el=>{if(el!==btn)el.classList.remove("hover-focus")});
  btn.classList.add("hover-focus");
  if(document.activeElement!==btn)btn.focus({preventScroll:true});
 });
 screen.addEventListener("pointerleave",()=>$$(".hover-focus").forEach(el=>el.classList.remove("hover-focus")));
 /* Drag to scroll long pages; a real drag must not trigger a click */
 let drag=null,suppressClick=false;
 $$(".home-scroll,.page,.voice-page,.playback").forEach(scroller=>{
  scroller.addEventListener("pointerdown",e=>{
   if(e.pointerType!=="mouse"||e.button!==0||e.target.closest("input,.progress"))return;
   drag={scroller,y:e.clientY,top:scroller.scrollTop,moved:false};
  });
 });
 addEventListener("pointermove",e=>{
  if(!drag)return;const dy=(e.clientY-drag.y)/Math.max(currentScale,.1);
  if(Math.abs(dy)>8)drag.moved=true;
  if(drag.moved)drag.scroller.scrollTop=drag.top-dy;
 });
 addEventListener("pointerup",()=>{if(drag&&drag.moved){suppressClick=true;setTimeout(()=>suppressClick=false,60)}drag=null});
 screen.addEventListener("click",e=>{if(suppressClick){e.preventDefault();e.stopPropagation()}},true);
 /* Seek by clicking or dragging the progress bar */
 const bar=$("#progressBar");let seeking=false;
 const seek=e=>{const r=bar.getBoundingClientRect();const ratio=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));playSeconds=Math.round(ratio*DURATION);updatePlaybackUI()};
 bar.addEventListener("pointerdown",e=>{seeking=true;bar.setPointerCapture(e.pointerId);seek(e);e.preventDefault()});
 bar.addEventListener("pointermove",e=>{if(seeking)seek(e)});
 bar.addEventListener("pointerup",()=>{if(seeking){seeking=false;announce("Playback position "+fmt(playSeconds))}});
}
/* Wire up */
function init(){
 $("#wave").innerHTML=Array.from({length:14},(_,i)=>`<span style="animation-delay:${i*0.08}s"></span>`).join("");
 $$(".wave.small").forEach(w=>w.innerHTML=Array.from({length:12},(_,i)=>`<span style="animation-delay:${i*0.08}s"></span>`).join(""));
 renderRows();renderMyList();renderSelectors();renderA11y();renderKeys();applyPrefs();fit();
 $$(".navlink").forEach(b=>{if(b.dataset.nav==="home"&&b.closest("#view-home"))b.setAttribute("aria-current","page")});
 $$("#statusCards .status-card").forEach(c=>c.setAttribute("aria-pressed",c.classList.contains("active")));
 $("#micBtn").setAttribute("aria-pressed","false");
 $$("[data-nav]").forEach(b=>b.addEventListener("click",()=>{clearVoiceTimers();showView(b.dataset.nav)}));
 $("#heroPlay").addEventListener("click",()=>playMovie(byId("last-signal")));
 $("#heroInfo").addEventListener("click",()=>openDetail(byId("last-signal")));
 $("#heroList").addEventListener("click",()=>toggleList(byId("last-signal")));
 $("#detailClose").addEventListener("click",closeDetail);
 $("#detailPlay").addEventListener("click",()=>playMovie(currentMovie));
 $("#detailList").addEventListener("click",()=>toggleList(currentMovie));
 $("#micBtn").addEventListener("click",()=>prefs.voiceControl?startVoiceSimulation():toast("Voice Control is off in Accessibility"));
 $("#voiceCancel").addEventListener("click",()=>{clearVoiceTimers();setVoiceState("idle");showView("home")});
 $$("#statusCards .status-card").forEach(c=>c.addEventListener("click",()=>{
   if(c.dataset.state==="error")voiceError();
   else if(c.dataset.state==="success")showResults(MOVIES.slice(0,3),'"Find action movies with audio description."',"Action");
   else startVoiceSimulation();
 }));
 $("#keyboardBtn").addEventListener("click",()=>{clearVoiceTimers();setVoiceState("idle");$("#keyboard").hidden=false;$("#searchInput").focus()});
 $("#keyboardClose").addEventListener("click",()=>{$("#keyboard").hidden=true;startVoiceSimulation()});
 $("#keyboardClear").addEventListener("click",()=>{$("#searchInput").value="";$("#searchInput").focus()});
 $("#keyboardSearch").addEventListener("click",()=>searchByText($("#searchInput").value));
 $("#searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")searchByText(e.target.value)});
 $("#realMicBtn").addEventListener("click",()=>{
   const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
   if(!SR){toast("Microphone recognition is not available here, using simulation");startVoiceSimulation();return}
   try{const rec=new SR();rec.lang="en-GB";setVoiceState("listening");
    rec.onresult=ev=>{const text=ev.results[0][0].transcript;$("#transcript").textContent='"'+text+'"';setVoiceState("success");setTimeout(()=>searchByText(text.replace(/find|movies|with audio description/gi,"")),600)};
    rec.onerror=()=>voiceError();rec.start();
   }catch(e){voiceError()}
 });
 $("#editRemoteBtn").addEventListener("click",()=>{showView("voice");clearVoiceTimers();$("#keyboard").hidden=false;setTimeout(()=>$("#searchInput").focus(),60)});
 $("#playbackBack").addEventListener("click",()=>{pausePlayback();showView("results")});
 $("#playPauseBtn").addEventListener("click",togglePlay);
 $("#rewBtn").addEventListener("click",()=>{playSeconds=Math.max(0,playSeconds-10);updatePlaybackUI()});
 $("#fwdBtn").addEventListener("click",()=>{playSeconds=Math.min(DURATION,playSeconds+10);updatePlaybackUI()});
 $("#voiceModeBtn").addEventListener("click",()=>{
   if(!prefs.voiceControl){toast("Voice Control is off in Accessibility");return}
   voiceMode?stopVoicePanel():startVoicePanel();
 });
 $("#voicePanelBtn").addEventListener("click",()=>{
   if($("#voicePanelBtn").dataset.action==="retry")startVoicePanel();else stopVoicePanel();
 });
 $("#voiceErrorBtn").addEventListener("click",()=>{voicePanelTimers.forEach(clearTimeout);setVoicePanel("error")});
 $("#savePrefs").addEventListener("click",()=>{try{localStorage.setItem("clear-prefs",JSON.stringify(prefs))}catch(e){}applyPrefs();toast("Preferences saved")});
 $$("[data-profile]").forEach(b=>b.addEventListener("click",()=>{showView("mylist");toast("Jamie - your saved titles")}));
 const poster=$("#heroPoster");if(poster)poster.addEventListener("click",()=>openDetail(byId("last-signal")));
 $("#detailOverlay").addEventListener("click",e=>{if(e.target.id==="detailOverlay")closeDetail()});
 initMouse();
 updatePlaybackUI();
}
document.addEventListener("DOMContentLoaded",init);
