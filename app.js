"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const MOVIES=[
 {id:"last-signal",title:"The Last Signal",img:"assets/last-signal.jpg",meta:"2026 · 13+ · 1h 58m",genre:"Action",badges:"Audio description · CC · SUB",text:"A rescue pilot follows a mysterious transmission into the mountains. One signal could bring everyone home."},
 {id:"midnight-tide",title:"Midnight Tide",img:"assets/midnight-tide.jpg",meta:"2025 · 13+ · 1h 46m",genre:"Action",badges:"Audio description · CC",text:"A lighthouse keeper and a ferry captain race a storm to reach a stranded crew."},
 {id:"beyond-orbit",title:"Beyond Orbit",img:"assets/beyond-orbit.jpg",meta:"2026 · 13+ · 2h 04m",genre:"Sci-Fi",badges:"Audio description · CC",text:"An astronaut must choose between the mission and the crew waiting below."},
 {id:"wild-passage",title:"Wild Passage",img:"assets/wild-passage.jpg",meta:"2025 · 12+ · 1h 52m",genre:"Adventure",badges:"Audio description",text:"A mountain guide leads strangers across an ancient stone bridge."},
 {id:"glass-harbor",title:"Glass Harbor",img:"assets/glass-harbor.jpg",meta:"2026 · 12+ · 1h 49m",genre:"Drama",badges:"Audio description · CC",text:"Two estranged sisters inherit a fogbound ferry and one last crossing."},
 {id:"ember-city",title:"Ember City",img:"assets/ember-city.jpg",meta:"2025 · 16+ · 2h 01m",genre:"Thriller",badges:"Audio description · CC · SUB",text:"A night courier carries a package everyone in the city wants."},
 {id:"silent-valley",title:"The Silent Valley",img:"assets/silent-valley.jpg",meta:"2026 · 12+ · 1h 55m",genre:"Drama",badges:"Audio description",text:"A sound recordist returns to the valley that changed her family."},
 {id:"paper-moon",title:"Paper Moon",img:"assets/paper-moon.jpg",meta:"2025 · 7+ · 1h 38m",genre:"Family",badges:"Audio description · CC",text:"A young astronomer builds a telescope to say goodbye to her grandfather."},
 {id:"north-light",title:"North Light",img:"assets/north-light.jpg",meta:"2026 · 12+ · 1h 51m",genre:"Adventure",badges:"Audio description · CC · SUB",text:"A sled team races the aurora to reach a cut-off research station."},
 {id:"deep-current",title:"Deep Current",img:"assets/deep-current.jpg",meta:"2025 · 13+ · 1h 57m",genre:"Thriller",badges:"Audio description · CC",text:"A freediver finds a wreck that was never meant to be found."},
 {id:"golden-hour",title:"Golden Hour",img:"assets/golden-hour.jpg",meta:"2026 · 12+ · 1h 44m",genre:"Romance",badges:"Audio description",text:"Two photographers keep meeting at the same desert overlook."},
 {id:"winter-orchard",title:"Winter Orchard",img:"assets/winter-orchard.jpg",meta:"2025 · 12+ · 1h 50m",genre:"Drama",badges:"Audio description · CC · SUB",text:"A cider maker fights to save the family orchard through one hard winter."},
 {id:"interstellar",title:"Interstellar",img:"assets/interstellar.jpg",meta:"2014 · 12+ · 2h 49m",genre:"Sci-Fi",badges:"Audio description · CC · SUB",text:"Explorers travel through a wormhole to find humanity a new home."},
 {id:"severance",title:"Severance",img:"assets/severance.jpg",meta:"Series · 16+ · 2 seasons",genre:"Sci-Fi",badges:"Audio description · CC · SUB",text:"Work memories and life memories are surgically divided."},
 {id:"martian",title:"The Martian",img:"assets/martian.jpg",meta:"2015 · 12+ · 2h 24m",genre:"Sci-Fi",badges:"Audio description · CC · SUB",text:"Stranded on Mars, one botanist engineers his survival."},
 {id:"last-of-us",title:"The Last of Us",img:"assets/last-of-us.jpg",meta:"Series · 18+ · 2 seasons",genre:"Drama",badges:"Audio description · CC · SUB",text:"A smuggler escorts a teenager across a changed America."},
 {id:"dune-part-two",title:"Dune: Part Two",img:"assets/dune-part-two.jpg",meta:"2024 · 12+ · 2h 46m",genre:"Sci-Fi",badges:"Audio description · CC · SUB",text:"Paul Atreides unites with the Fremen and faces a choice about revenge."},
 {id:"oppenheimer",title:"Oppenheimer",img:"assets/oppenheimer.jpg",meta:"2023 · 15+ · 3h 00m",genre:"Drama",badges:"Audio description · CC",text:"The physicist who led the Manhattan Project faces its consequences."},
 {id:"ted-lasso",title:"Ted Lasso",img:"assets/ted-lasso.jpg",meta:"Series · 13+ · 3 seasons",genre:"Comedy",badges:"Audio description · CC",text:"An American coach brings optimism to an English football club."},
 {id:"fallout",title:"Fallout",img:"assets/fallout.jpg",meta:"Series · 18+ · 1 season",genre:"Sci-Fi",badges:"Audio description · CC · SUB",text:"Two centuries after the apocalypse, vault dwellers face the wasteland."},
 {id:"shogun",title:"Shōgun",img:"assets/shogun.jpg",meta:"Series · 18+ · 1 season",genre:"Drama",badges:"Audio description · CC · SUB",text:"An English pilot washes ashore in feudal Japan."},
 {id:"the-batman",title:"The Batman",img:"assets/the-batman.jpg",meta:"2022 · 15+ · 2h 56m",genre:"Crime",badges:"Audio description · CC",text:"A young Batman follows the Riddler's trail through Gotham."},
 {id:"spider-verse",title:"Spider-Man: Across the Spider-Verse",img:"assets/spider-verse.jpg",meta:"2023 · 7+ · 2h 20m",genre:"Animation",badges:"Audio description · CC · SUB",text:"Miles Morales journeys across the multiverse of Spider-people."},
 {id:"poor-things",title:"Poor Things",img:"assets/poor-things.jpg",meta:"2023 · 18+ · 2h 21m",genre:"Comedy",badges:"Audio description · CC",text:"Bella Baxter discovers the world on her own terms."},
 {id:"bear",title:"The Bear",img:"assets/bear.jpg",meta:"Series · 16+ · 3 seasons",genre:"Comedy",badges:"Audio description",text:"A fine-dining chef inherits a chaotic sandwich shop."},
 {id:"dark",title:"Dark",img:"assets/dark.jpg",meta:"Series · 16+ · 3 seasons",genre:"Sci-Fi",badges:"Audio description",text:"Two children vanish and four families unravel across time."},
 {id:"crown",title:"The Crown",img:"assets/crown.jpg",meta:"Series · 13+ · 6 seasons",genre:"Drama",badges:"Audio description · CC · SUB",text:"The reign and private life of Queen Elizabeth II."},
 {id:"black-mirror",title:"Black Mirror",img:"assets/black-mirror.jpg",meta:"Series · 18+ · 7 seasons",genre:"Sci-Fi",badges:"Audio description",text:"Standalone stories about technology and its discontents."},
 {id:"true-detective",title:"True Detective",img:"assets/true-detective.jpg",meta:"Series · 18+ · 4 seasons",genre:"Crime",badges:"Audio description · CC",text:"Detectives chase cases that follow them home."},
 {id:"chernobyl",title:"Chernobyl",img:"assets/chernobyl.jpg",meta:"Series · 16+ · 1 season",genre:"Drama",badges:"Audio description · CC · SUB",text:"The 1986 disaster and the people who paid to contain it."},
 {id:"fleabag",title:"Fleabag",img:"assets/fleabag.jpg",meta:"Series · 16+ · 2 seasons",genre:"Comedy",badges:"Audio description · CC",text:"A dry-witted Londoner navigates grief, family and a priest."},
 {id:"succession",title:"Succession",img:"assets/succession.jpg",meta:"Series · 16+ · 4 seasons",genre:"Drama",badges:"Audio description · CC",text:"A media family fights over the empire their father built."},
 {id:"andor",title:"Andor",img:"assets/andor.jpg",meta:"Series · 13+ · 2 seasons",genre:"Sci-Fi",badges:"Audio description · CC · SUB",text:"A thief becomes a rebel in the years before the Death Star."},
 {id:"slow-horses",title:"Slow Horses",img:"assets/slow-horses.jpg",meta:"Series · 16+ · 4 seasons",genre:"Thriller",badges:"Audio description · CC",text:"Disgraced spies are exiled to Slough House under Jackson Lamb."},
 {id:"wednesday",title:"Wednesday",img:"assets/wednesday.jpg",meta:"Series · 13+ · 2 seasons",genre:"Comedy",badges:"Audio description · CC · SUB",text:"Wednesday Addams investigates mysteries at Nevermore Academy."},
 {id:"the-pitt",title:"The Pitt",img:"assets/the-pitt.jpg",meta:"Series · 16+ · 1 season",genre:"Drama",badges:"Audio description · CC",text:"One shift in a Pittsburgh emergency room, hour by hour."},
 {id:"wild-robot",title:"The Wild Robot",img:"assets/wild-robot.jpg",meta:"2024 · 7+ · 1h 42m",genre:"Animation",badges:"Audio description",text:"A robot learns to survive, and to care, on a wild island."},
 {id:"inside-out",title:"Inside Out 2",img:"assets/inside-out.jpg",meta:"2024 · 7+ · 1h 37m",genre:"Animation",badges:"Audio description · CC · SUB",text:"New emotions move into headquarters."},
 {id:"coco",title:"Coco",img:"assets/coco.jpg",meta:"2017 · 7+ · 1h 45m",genre:"Animation",badges:"Audio description · CC · SUB",text:"A young musician journeys to the Land of the Dead."},
 {id:"bluey",title:"Bluey",img:"assets/bluey.jpg",meta:"Series · All ages · 3 seasons",genre:"Animation",badges:"Audio description · CC · SUB",text:"Everyday family play, seen through a puppy's eyes."},
 {id:"paddington-2",title:"Paddington 2",img:"assets/paddington-2.jpg",meta:"2017 · All ages · 1h 43m",genre:"Family",badges:"Audio description · CC",text:"Paddington takes odd jobs to buy the perfect birthday gift."},
 {id:"moana-2",title:"Moana 2",img:"assets/moana-2.jpg",meta:"2024 · 7+ · 1h 40m",genre:"Animation",badges:"Audio description · CC · SUB",text:"Moana sails beyond the reef on a dangerous new voyage."},
 {id:"kung-fu-panda-4",title:"Kung Fu Panda 4",img:"assets/kung-fu-panda-4.jpg",meta:"2024 · 7+ · 1h 34m",genre:"Animation",badges:"Audio description · CC",text:"Po must find a successor while facing a shape-shifting villain."},
 {id:"elemental",title:"Elemental",img:"assets/elemental.jpg",meta:"2023 · 7+ · 1h 41m",genre:"Animation",badges:"Audio description · CC · SUB",text:"Fire and water meet in Element City."},
 {id:"migration",title:"Migration",img:"assets/migration.jpg",meta:"2023 · All ages · 1h 23m",genre:"Animation",badges:"Audio description · CC",text:"A duck family leaves the pond for Jamaica, via New York."},
 {id:"wonka",title:"Wonka",img:"assets/wonka.jpg",meta:"2023 · 7+ · 1h 56m",genre:"Family",badges:"Audio description · CC · SUB",text:"A young Willy Wonka dreams of opening a chocolate shop."},
 {id:"matilda-musical",title:"Matilda the Musical",img:"assets/matilda-musical.jpg",meta:"2022 · 7+ · 1h 57m",genre:"Family",badges:"Audio description · CC",text:"A girl with a vivid mind stands up to a fearsome headmistress."},
 {id:"wallace-gromit",title:"Wallace & Gromit: Vengeance Most Fowl",img:"assets/wallace-gromit.jpg",meta:"2024 · 7+ · 1h 19m",genre:"Animation",badges:"Audio description · CC",text:"A smart gnome turns against Wallace, and Feathers McGraw returns."},
 {id:"our-planet",title:"Our Planet",img:"assets/our-planet.jpg",meta:"Documentary · All ages · 2 seasons",genre:"Docuseries",badges:"Audio description · CC · SUB",text:"The natural world in extraordinary detail."},
 {id:"planet-earth",title:"Planet Earth II",img:"assets/planet-earth.jpg",meta:"Documentary · All ages · 1 season",genre:"Docuseries",badges:"Audio description · CC · SUB",text:"Islands, mountains, jungles and cities of the animal world."},
 {id:"beautiful-day",title:"A Beautiful Day in the Neighborhood",img:"assets/beautiful-day.jpg",meta:"2019 · 7+ · 1h 49m",genre:"Drama",badges:"Audio description",text:"A journalist profiles a beloved television neighbour."},
 {id:"queens-gambit",title:"The Queen's Gambit",img:"assets/queens-gambit.jpg",meta:"Series · 16+ · 1 season",genre:"Drama",badges:"Audio description · CC · SUB",text:"A chess prodigy rises through a male-dominated world."},
 {id:"conclave",title:"Conclave",img:"assets/conclave.jpg",meta:"2024 · 12+ · 2h 00m",genre:"Thriller",badges:"Audio description · CC",text:"A cardinal uncovers secrets while electing a new pope."},
 {id:"anora",title:"Anora",img:"assets/anora.jpg",meta:"2024 · 18+ · 2h 19m",genre:"Drama",badges:"Audio description · CC · SUB",text:"A whirlwind marriage collides with a powerful family."},
 {id:"wicked",title:"Wicked",img:"assets/wicked.jpg",meta:"2024 · 7+ · 2h 40m",genre:"Family",badges:"Audio description · CC · SUB",text:"Elphaba and Glinda forge an unlikely friendship in Oz."},
 {id:"nosferatu",title:"Nosferatu",img:"assets/nosferatu.jpg",meta:"2024 · 16+ · 2h 12m",genre:"Terror",badges:"Audio description · CC",text:"A gothic tale of obsession between a woman and a vampire."},
 {id:"the-substance",title:"The Substance",img:"assets/the-substance.jpg",meta:"2024 · 18+ · 2h 21m",genre:"Terror",badges:"Audio description · CC · SUB",text:"A fading star tries a serum that promises a younger self."},
 {id:"a-complete-unknown",title:"A Complete Unknown",img:"assets/a-complete-unknown.jpg",meta:"2024 · 15+ · 2h 21m",genre:"Drama",badges:"Audio description · CC",text:"A young Bob Dylan arrives in New York and changes folk music."},
 {id:"free-solo",title:"Free Solo",img:"assets/free-solo.jpg",meta:"Documentary · 12+ · 1h 40m",genre:"Docuseries",badges:"Audio description · CC",text:"Alex Honnold climbs El Capitan without ropes."},
 {id:"my-octopus-teacher",title:"My Octopus Teacher",img:"assets/my-octopus-teacher.jpg",meta:"Documentary · All ages · 1h 25m",genre:"Docuseries",badges:"Audio description · CC · SUB",text:"A filmmaker befriends an octopus in a kelp forest."}
];
const byId=id=>MOVIES.find(m=>m.id===id);
const icon=(n,cls="")=>`<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${n}"></use></svg>`;
const badgesHTML=b=>b.replace("Audio description",icon("wave","sm")+" Audio description");
const ROWS=[
 ["CLEAR Originals",["last-signal","midnight-tide","beyond-orbit","wild-passage","glass-harbor","ember-city","silent-valley","paper-moon","north-light","deep-current","golden-hour","winter-orchard"]],
 ["Continue Watching",["interstellar","severance","martian","last-of-us","dune-part-two","oppenheimer","ted-lasso","fallout","shogun","the-batman","spider-verse","poor-things"]],
 ["Must-Watch Series",["bear","dark","crown","black-mirror","true-detective","chernobyl","fleabag","succession","andor","slow-horses","wednesday","the-pitt"]],
 ["Explore by Genre",null],
 ["Family & Animation",["wild-robot","inside-out","coco","bluey","paddington-2","moana-2","kung-fu-panda-4","elemental","migration","wonka","matilda-musical","wallace-gromit"]],
 ["Recently Added",["our-planet","planet-earth","beautiful-day","queens-gambit","conclave","anora","wicked","nosferatu","the-substance","a-complete-unknown","free-solo","my-octopus-teacher"]]
];
const GENRES=[
 {name:"Comedy",img:"assets/genre-comedy.jpg",picks:["ted-lasso","bear","fleabag","poor-things","wednesday","paddington-2"]},
 {name:"Terror",img:"assets/genre-terror.jpg",picks:["nosferatu","the-substance","black-mirror","dark","last-of-us","fallout"]},
 {name:"Docuseries",img:"assets/genre-docuseries.jpg",picks:["our-planet","planet-earth","free-solo","my-octopus-teacher"]},
 {name:"Reality TV",img:"assets/genre-reality.jpg",picks:["bluey","bear","ted-lasso","wednesday"]},
 {name:"Drama",img:"assets/genre-drama.jpg",picks:["crown","succession","chernobyl","shogun","anora","the-pitt"]},
 {name:"Sci-Fi",img:"assets/genre-scifi.jpg",picks:["interstellar","dune-part-two","severance","andor","fallout","dark"]},
 {name:"Romance",img:"assets/genre-romance.jpg",picks:["golden-hour","beautiful-day","elemental","anora","coco"]},
 {name:"Thriller",img:"assets/genre-thriller.jpg",picks:["slow-horses","conclave","ember-city","deep-current","true-detective"]},
 {name:"Animation",img:"assets/genre-animation.jpg",picks:["wild-robot","inside-out","spider-verse","moana-2","coco","bluey"]},
 {name:"Crime",img:"assets/genre-crime.jpg",picks:["the-batman","true-detective","succession","slow-horses","dark"]}
];
let prefs={highContrast:true,textSize:"Large",reduceClutter:true,clearFocus:true,subtitles:true,audioDescription:true,spokenFeedback:true,voiceControl:true,voiceGuidance:true,language:"English",remote:"Standard Remote",voiceSpeed:"Normal"};
try{Object.assign(prefs,JSON.parse(localStorage.getItem("clear-prefs")||"{}"))}catch(e){}
let myList=[]; try{myList=JSON.parse(localStorage.getItem("clear-mylist")||"[]")}catch(e){}
let currentView="home", previousView="home", currentMovie=byId("last-signal");
let navStack=[];
let toastTimer=null,lastInput="remote",currentScale=1,lastOpener=null;
function announce(msg){const a=$("#srAnnouncer");if(!a)return;a.textContent="";setTimeout(()=>a.textContent=msg,40)}
function speakEnglish(msg){
 if(!("speechSynthesis" in window))return;
 try{
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(msg);
  u.lang="en-GB";u.rate=1;u.pitch=1;
  const voices=speechSynthesis.getVoices();
  const voice=voices.find(v=>/^en[-_]GB/i.test(v.lang))||voices.find(v=>/^en[-_]/i.test(v.lang))||voices.find(v=>/^en$/i.test(v.lang));
  if(voice)u.voice=voice;
  speechSynthesis.speak(u);
 }catch(e){}
}
if("speechSynthesis" in window){try{speechSynthesis.getVoices();speechSynthesis.addEventListener("voiceschanged",()=>speechSynthesis.getVoices())}catch(e){}}
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3200);if(prefs.spokenFeedback)speakEnglish(msg)}
function saveList(){try{localStorage.setItem("clear-mylist",JSON.stringify(myList))}catch(e){}}
function cardHTML(m){return `<button class="card" data-movie="${m.id}" aria-label="${m.title}, ${m.badges}"><img src="${m.img}" alt=""><span class="card-title">${m.title}</span><span class="badges">${badgesHTML(m.badges)}</span></button>`}
function rowCounter(scroller,total){
 const cards=$$(".card,.genre-wrap",scroller);if(!cards.length)return "1-4 of "+total;
 const left=scroller.scrollLeft+4;let first=0;
 cards.forEach((c,i)=>{if(c.offsetLeft+c.offsetWidth<=left+8)first=i+1});
 first=Math.min(first,Math.max(0,total-4));
 return (first+1)+"-"+Math.min(first+4,total)+" of "+total;
}
function syncRow(row){
 const scroller=$(".cards",row),total=+row.dataset.total;
 $(".row-count",row).textContent=rowCounter(scroller,total);
 const max=scroller.scrollWidth-scroller.clientWidth-4;
 $(".row-arrow.left",row).disabled=scroller.scrollLeft<=4;
 $(".row-arrow.right",row).disabled=scroller.scrollLeft>=max;
}
function scrollRow(row,dir){
 const scroller=$(".cards",row);
 const cards=$$(".card,.genre-wrap",scroller);
 const step=cards.length>4?cards[4].offsetLeft-cards[0].offsetLeft:scroller.clientWidth;
 const max=scroller.scrollWidth-scroller.clientWidth;
 const target=Math.max(0,Math.min(max,Math.round((scroller.scrollLeft+dir*step)/step)*step));
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 scroller.scrollTo({left:target,behavior:reduce?"auto":"smooth"});
 setTimeout(()=>syncRow(row),reduce?30:450);
}
function renderRows(){
 $("#rows").innerHTML=ROWS.map(([title,ids])=>{
  const total=ids?ids.length:GENRES.length;
  const items=ids?ids.map(id=>cardHTML(byId(id))).join(""):GENRES.map(g=>`<div class="genre-wrap"><button class="genre-card" data-genre="${g.name}" aria-label="Explore ${g.name}"><img src="${g.img}" alt=""><span>${g.name.toUpperCase()}</span></button><span class="card-title genre-title">${g.name}</span></div>`).join("");
  return `<div class="row" data-total="${total}"><div class="row-head"><h2>${title}</h2><span class="badges-line"><span class="row-count">1-4 of ${total}</span></span></div><div class="row-wrap"><button class="row-arrow left" data-row-dir="-1" aria-label="Scroll ${title} left" disabled>${icon("chevron-left")}</button><div class="cards" role="group" aria-label="${title}">${items}</div><button class="row-arrow right" data-row-dir="1" aria-label="Scroll ${title} right">${icon("chevron-right")}</button></div></div>`;
 }).join("");
 $$("[data-movie]",$("#rows")).forEach(b=>b.addEventListener("click",()=>openDetail(byId(b.dataset.movie))));
 $$("[data-genre]").forEach(b=>b.addEventListener("click",()=>{const g=GENRES.find(x=>x.name===b.dataset.genre);showResults(g.picks.map(byId).filter(Boolean),`"${g.name} with audio description."`,g.name)}));
 $$("#rows .row").forEach(row=>{
  const scroller=$(".cards",row);
  scroller.addEventListener("scroll",()=>syncRow(row),{passive:true});
  $$(".row-arrow",row).forEach(btn=>btn.addEventListener("click",()=>scrollRow(row,+btn.dataset.rowDir)));
  $$(".card,.genre-card",row).forEach(card=>card.addEventListener("focus",()=>{
   if(lastInput==="mouse")return;
   card.scrollIntoView({block:"nearest",inline:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
   setTimeout(()=>syncRow(row),350);
  }));
  syncRow(row);
 });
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
function pushNav(){navStack.push({view:currentView,detail:$("#detailOverlay").hidden?null:currentMovie.id});if(navStack.length>30)navStack.shift()}
function showView(name,fromBack){
 if(!fromBack&&name!==currentView)pushNav();
 if(name!==currentView)$("#detailOverlay").hidden=true;
 previousView=currentView;currentView=name;
 $$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));
 $$(".navlink").forEach(b=>{const on=b.dataset.nav===name||(name==="results"&&b.dataset.nav==="voice");b.classList.toggle("active",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 announce(VIEW_NAMES[name]||name);
 const target=$(VIEW_FOCUS[name]||`#view-${name} button:not([hidden])`);
 if(target)setTimeout(()=>target.focus({preventScroll:true}),30);
 if(name==="voice")startVoiceSimulation();
 if(name!=="playback")pausePlayback();
}
function openDetail(m){pushNav();currentMovie=m;lastOpener=document.activeElement;$("#detailImg").src=m.img;$("#detailImg").alt=m.title+" artwork";$("#detailTitle").textContent=m.title;$("#detailMeta").textContent=m.meta+" · "+m.genre;$("#detailText").textContent=m.text;$("#detailBadges").innerHTML=badgesHTML(m.badges);syncDetailList();$("#detailOverlay").hidden=false;setTimeout(()=>$("#detailPlay").focus(),30)}
function syncDetailList(){$("#detailList").innerHTML=myList.includes(currentMovie.id)?icon("x")+" Remove from My List":icon("plus")+" Add to My List"}
function closeDetail(){goBack()}
function goBack(){
 const prev=navStack.pop();
 clearVoiceTimers();
 if(!prev){$("#detailOverlay").hidden=true;if(currentView!=="home")showView("home",true);return}
 pausePlayback();
 if(prev.view!==currentView)showView(prev.view,true);
 if(prev.detail){currentMovie=byId(prev.detail);const m=currentMovie;$("#detailImg").src=m.img;$("#detailImg").alt=m.title+" artwork";$("#detailTitle").textContent=m.title;$("#detailMeta").textContent=m.meta+" · "+m.genre;$("#detailText").textContent=m.text;$("#detailBadges").innerHTML=badgesHTML(m.badges);syncDetailList();$("#detailOverlay").hidden=false;setTimeout(()=>$("#detailPlay").focus(),30)}
 else{$("#detailOverlay").hidden=true;if(lastOpener&&document.contains(lastOpener)&&prev.view===currentView)lastOpener.focus({preventScroll:true})}
}
function playMovie(m){pushNav();currentMovie=m;$("#playbackTitle").textContent=m.title;$("#playbackMeta").textContent=m.meta;$("#playbackImg").src=m.id==="last-signal"?"assets/playback-last-signal.jpg":m.img;$("#detailOverlay").hidden=true;showView("playback",true);updatePlaybackUI()}
/* Results */
function showResults(list,query,note){
 if(!list.length)list=MOVIES.slice(0,3);
 $("#resultsQuery").textContent=query;$("#resultsCount").textContent=list.length+(list.length===1?" movie found":" movies found");
 $("#resultsNote").innerHTML=(note||"Action")+" &nbsp; "+icon("wave","sm")+" Audio description available on all "+list.length+" movies";
 $("#resultsGrid").innerHTML=list.map((m,i)=>`<button class="result-card" data-result="${m.id}" aria-label="Play ${m.title}">${i===0?'<span class="selected-tag">Selected · OK to play</span>':""}<img src="${m.img}" alt=""><span class="card-title">${m.title}</span><p class="meta">${m.meta}</p><span class="badges">${badgesHTML(m.badges)}</span></button>`).join("");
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
 {id:"subtitles",label:"Subtitles",options:["English · On","Spanish · On","German · On","Off"]},
 {id:"captions",label:"Captions",options:["Sound cues · On","Sound cues · Off"]},
 {id:"audio",label:"Audio description",options:["On","Off"]},
 {id:"language",label:"Language",options:["English","Spanish","German","Catalan"]},
 {id:"textsize",label:"Text size",options:["Large · 150%","Standard · 100%","Extra Large · 200%"]}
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
   goBack();return
 }
 if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&document.activeElement.closest&&document.activeElement.closest("#rows .cards")){
   const cards=$$(".card,.genre-card",document.activeElement.closest(".cards"));
   const i=cards.indexOf(document.activeElement);
   const next=cards[i+(e.key==="ArrowRight"?1:-1)];
   e.preventDefault();
   if(next){next.focus();next.scrollIntoView({block:"nearest",inline:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
   else{const btn=document.activeElement.closest(".row").querySelector(e.key==="ArrowRight"?".row-arrow.right":".row-arrow.left");if(btn&&!btn.disabled)btn.focus()}
   return;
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
 if(best){best.focus();best.scrollIntoView({block:"nearest",inline:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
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
 $$("[data-nav]").forEach(b=>b.addEventListener("click",()=>{clearVoiceTimers();showView(b.dataset.nav);if(b.dataset.nav==="home")navStack=[]}));
 $$("[data-back]").forEach(b=>b.addEventListener("click",goBack));
 $("#heroPlay").addEventListener("click",()=>playMovie(byId("last-signal")));
 $("#heroInfo").addEventListener("click",()=>openDetail(byId("last-signal")));
 $("#heroList").addEventListener("click",()=>toggleList(byId("last-signal")));
 $("#detailClose").addEventListener("click",closeDetail);
 $("#detailPlay").addEventListener("click",()=>playMovie(currentMovie));
 $("#detailList").addEventListener("click",()=>toggleList(currentMovie));
 $("#micBtn").addEventListener("click",()=>prefs.voiceControl?startVoiceSimulation():toast("Voice Control is off in Accessibility"));
 $("#voiceCancel").addEventListener("click",()=>{setVoiceState("idle");goBack()});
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
 $("#playbackBack").addEventListener("click",goBack);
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
 $$("[data-profile]").forEach(b=>b.addEventListener("click",()=>{showView("mylist");toast("Jamie · your saved titles")}));
 const poster=$("#heroPoster");if(poster)poster.addEventListener("click",()=>openDetail(byId("last-signal")));
 $("#detailOverlay").addEventListener("click",e=>{if(e.target.id==="detailOverlay")closeDetail()});
 initMouse();
 updatePlaybackUI();
}
document.addEventListener("DOMContentLoaded",init);
