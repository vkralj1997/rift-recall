'use strict';

/* OSNOVNE POMOCNE FUNKCIJE I STANJE APLIKACIJE */const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pick=a=>a[Math.random()*a.length|0],norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');const db=JSON.parse(localStorage.getItem('rrV4')||'{}'),EXTRA={},P=Object.assign({name:'',coins:0,games:0,wins:0,correct:0,answers:0,best:0,xp:0,level:1,achievements:[],chestDate:'',owned:['default'],theme:'default',helpers:{hint:0}},db),S={list:[],detail:new Map(),patch:'',mode:'',score:0,streak:0,round:0,target:null,skin:null,guesses:[],angles:[90,-90],mirror:false,lane:{},questionStarted:0};P.loreCorrect=P.loreCorrect||0;P.xp=P.xp||0;P.level=P.level||1;P.achievements=P.achievements||[];P.chestDate=P.chestDate||'';P.redeemedCoupons=P.redeemedCoupons||[];P.achievementData=P.achievementData||{};P.firstTryCount=P.firstTryCount||0;P.fastFiveCount=P.fastFiveCount||0;P.skinBonusCount=P.skinBonusCount||0;P.abilityBonusCount=P.abilityBonusCount||0;P.classicWins=P.classicWins||0;P.questionStartedAt=P.questionStartedAt||0;P.settings=Object.assign({music:false,musicVolume:8,effects:true,effectsVolume:25,cursor:'modern',reducedMotion:false,focusMode:false},P.settings||{});P.helpers=P.helpers||{hint:0};P.helpers.hint=P.helpers.hint||0;P.owned=P.owned||['default'];document.body.dataset.theme=P.theme;/* SPREMANJE PROFILA, STATISTIKE I POSTAVKI */
function save(){localStorage.setItem('rrV4',JSON.stringify(P));ui();statusUI();refreshHintButton()}function statusUI(){const f=$('#floatingStatus');if(!f)return;$('#statusMode').textContent=(S.mode||'-').replace('Endless',' ∞');$('#statusScore').textContent=S.score||0;$('#statusStreak').textContent=S.streak||0;$('#statusRound').textContent=S.round||0;$('#statusWallet').textContent=P.coins+' ✦';const need=xpNeed(P.level);$('#statusLevel').textContent=P.level;$('#statusXp').textContent=P.xp+' / '+need;$('#statusXpBar').style.width=Math.min(100,P.xp/need*100)+'%'}
function xpNeed(l){return 100+(l-1)*25}function refreshHintButton(){const b=$('#useHint');if(!b)return;const n=P.helpers.hint||0;b.textContent=`Use hint (${n} owned)`;b.disabled=n<1}function gainXP(n){P.xp+=n;let levels=0,totalTokens=0;while(P.xp>=xpNeed(P.level)){P.xp-=xpNeed(P.level);P.level++;levels++;const reward=5+P.level*2;P.coins+=reward;totalTokens+=reward;P.helpers.hint++}if(levels){tone('level');$('#floatingStatus').classList.add('level-up');setTimeout(()=>$('#floatingStatus').classList.remove('level-up'),800);$('#statusGain').textContent=`Level ${P.level}! +${totalTokens} tokens · +${levels} hint`}save()}const ACHIEVEMENTS=[
{id:'first_recall',name:'First Recall',desc:'Get your first correct answer.',reward:5,test:()=>P.correct>=1},
{id:'quick_learner',name:'Quick Learner',desc:'Get 10 correct answers.',reward:10,test:()=>P.correct>=10},
{id:'champion_student',name:'Champion Student',desc:'Get 50 correct answers.',reward:20,test:()=>P.correct>=50},
{id:'champion_expert',name:'Champion Expert',desc:'Get 100 correct answers.',reward:50,test:()=>P.correct>=100},
{id:'first_try',name:'First Try!',desc:'Guess correctly on the first attempt.',reward:5,test:()=>P.firstTryCount>=1},
{id:'no_clues',name:'No Clues Needed',desc:'Get 10 first-try answers.',reward:15,test:()=>P.firstTryCount>=10},
{id:'quick_draw',name:'Quick Draw',desc:'Answer correctly within 10 seconds.',reward:5,test:()=>P.quickTen},
{id:'lightning',name:'Lightning Recall',desc:'Answer correctly within 5 seconds.',reward:10,test:()=>P.quickFive},
{id:'flash',name:'Faster Than Flash',desc:'Answer correctly within 3 seconds.',reward:20,test:()=>P.quickThree},
{id:'speed_demon',name:'Speed Demon',desc:'Get 10 correct answers under 5 seconds.',reward:30,test:()=>P.fastFiveCount>=10},
{id:'heating',name:'Heating Up',desc:'Reach a streak of 3.',reward:5,test:()=>P.best>=3||S.streak>=3},
{id:'on_fire',name:'On Fire',desc:'Reach a streak of 5.',reward:10,test:()=>P.best>=5||S.streak>=5},
{id:'unstoppable',name:'Unstoppable',desc:'Reach a streak of 10.',reward:25,test:()=>P.best>=10||S.streak>=10},
{id:'legendary',name:'Legendary',desc:'Reach a streak of 20.',reward:50,test:()=>P.best>=20||S.streak>=20},
{id:'classic_clean',name:'Clean Guess',desc:'Win Champion Classic on the first guess.',reward:8,test:()=>P.classicFirstTry},
{id:'classic_specialist',name:'Classic Specialist',desc:'Win 25 Classic games.',reward:30,test:()=>P.classicWins>=25},
{id:'skin_spotter',name:'Skin Spotter',desc:'Guess a Skin Reveal champion immediately.',reward:8,test:()=>P.skinFirstTry},
{id:'collector_eye',name:"Collector's Eye",desc:'Identify an exact skin.',reward:5,test:()=>P.skinBonusCount>=1},
{id:'iconic',name:'Iconic',desc:'Guess an ability champion before any reveal.',reward:10,test:()=>P.abilityFirstTry},
{id:'spellbook',name:'Spellbook',desc:'Identify the exact ability.',reward:5,test:()=>P.abilityBonusCount>=1},
{id:'lorekeeper',name:'Lorekeeper',desc:'Get your first Lore Guess correct.',reward:5,test:()=>P.loreCorrect>=1},
{id:'historian',name:'Rift Historian',desc:'Get 25 Lore Guess answers correct.',reward:30,test:()=>P.loreCorrect>=25},
{id:'level5',name:'Getting Started',desc:'Reach profile level 5.',reward:10,test:()=>P.level>=5},
{id:'level10',name:'Rift Regular',desc:'Reach profile level 10.',reward:25,test:()=>P.level>=10}
];function ensureToastStack(){let s=$('#toastStack');if(!s){document.body.insertAdjacentHTML('beforeend','<div id="toastStack" class="toast-stack" aria-live="polite"></div>');s=$('#toastStack')}return s}function toastAchievement(a){const stack=ensureToastStack(),el=document.createElement('div');el.className='achievement-toast';el.innerHTML=`<small>ACHIEVEMENT UNLOCKED</small><strong>${a.name}</strong><span>${a.desc}</span><b>+${a.reward} tokens</b>`;stack.appendChild(el);while(stack.children.length>3)stack.firstElementChild.remove();tone('level');setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),300)},5200)}function unlockAchievements(){for(const a of ACHIEVEMENTS){if(a.test()&&!P.achievementData[a.id]){P.achievementData[a.id]={unlocked:true,unlockedAt:new Date().toISOString(),rewardClaimed:true};if(!P.achievements.includes(a.name))P.achievements.push(a.name);P.coins+=a.reward;toastAchievement(a)}}save()}function startQuestionTimer(){S.questionStarted=performance.now()}function registerCorrect(attempt=1,kind='general'){const seconds=(performance.now()-S.questionStarted)/1000;if(attempt===1)P.firstTryCount++;if(seconds<=10)P.quickTen=true;if(seconds<=5){P.quickFive=true;P.fastFiveCount++}if(seconds<=3)P.quickThree=true;if(kind==='classic'){P.classicWins++;if(attempt===1)P.classicFirstTry=true}if(kind==='skin'&&attempt===1)P.skinFirstTry=true;if(kind==='ability'&&attempt===1)P.abilityFirstTry=true;P.best=Math.max(P.best,S.streak);unlockAchievements()}
function today(){const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`}function openChest(){if(P.chestDate===today())return;const roll=Math.random();let msg;if(roll<.02){P.coins+=50;msg='+50 tokens'}else if(roll<.10){P.helpers.hint++;msg='+1 hint'}else if(roll<.30){P.coins+=10;msg='+10 tokens'}else{const n=3+Math.floor(Math.random()*3);P.coins+=n;msg=`+${n} tokens`}P.chestDate=today();save();profile();setTimeout(()=>alert('Daily Chest: '+msg),50)}function ui(){$('#wallet').textContent=P.coins;$('#profileBox').textContent=P.name?`Playing as ${P.name} · ${P.games} games · ${P.wins} wins`:'Create a local profile from Profile. No email required.'}function show(id){setTimeout(applySettings,0);$('#floatingStatus').classList.toggle('hidden',id!=='play');['home','play','result'].forEach(x=>$('#'+x).classList.toggle('hidden',x!==id));scrollTo(0,0)}function add(n,label){S.score+=n;$('#score').textContent=S.score;$('#gain').textContent=`+${n} points · ${label||''}`;$('#statusGain').textContent=`+${n} points · ${label||''}`;save();statusUI()}function tokens(n,label){P.coins+=n;$('#statusGain').textContent=`+${n} token${n===1?'':'s'} · ${label||''}`;$('#wallet').classList.add('token-pop');setTimeout(()=>$('#wallet').classList.remove('token-pop'),450);save()}function panel(x){$('#game').innerHTML=`<div class="panel">${x}</div>`;$('.answer-reveal')?.remove()}function form(){return `<form class="answer"><input class="champion-input" placeholder="Type champion name" autocomplete="off" required><div class="champion-suggestions" role="listbox"></div><button>Guess</button></form><div class="feedback hidden"></div>`}/* AUTOCOMPLETE ZA IMENA CHAMPIONA */
function bindChampionAutocomplete(){const input=$('.champion-input'),box=$('.champion-suggestions');if(!input||!box)return;let active=-1;const draw=()=>{box.hidden=false;const q=input.value.trim().toLowerCase();active=-1;if(!q){box.innerHTML='';return}const matches=S.list.filter(c=>c.name.toLowerCase().startsWith(q)).sort((a,b)=>a.name.localeCompare(b.name)).slice(0,12);box.innerHTML=matches.map(c=>`<button type="button" class="champion-suggestion" role="option" data-name="${c.name}"><mark>${c.name.slice(0,q.length)}</mark>${c.name.slice(q.length)}</button>`).join('');$$('.champion-suggestion').forEach(b=>b.onclick=()=>{input.value=b.dataset.name;box.innerHTML='';box.hidden=true;input.blur()})};input.addEventListener('input',draw);input.addEventListener('focus',draw);input.closest('form').addEventListener('submit',()=>{box.innerHTML='';box.hidden=true});input.addEventListener('blur',()=>setTimeout(()=>{box.innerHTML='';box.hidden=true},160));document.addEventListener('pointerdown',e=>{if(!e.target.closest('.answer')){box.innerHTML='';box.hidden=true}});input.addEventListener('keydown',e=>{const opts=$$('.champion-suggestion');if(e.key==='ArrowDown'&&opts.length){e.preventDefault();active=(active+1)%opts.length}else if(e.key==='ArrowUp'&&opts.length){e.preventDefault();active=(active-1+opts.length)%opts.length}else if(e.key==='Enter'&&active>=0){e.preventDefault();input.value=opts[active].dataset.name;box.innerHTML='';box.hidden=true;input.blur();return}else if(e.key==='Escape'){box.innerHTML='';return}else return;opts.forEach((o,i)=>o.classList.toggle('active',i===active));opts[active]?.scrollIntoView({block:'nearest'})})}function champ(v){return S.list.find(c=>norm(c.name)===norm(v))}function clean(h){let d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ')}async function detail(c){if(S.detail.has(c.id))return S.detail.get(c.id);let j=await fetch(`https://ddragon.leagueoflegends.com/cdn/${S.patch}/data/en_US/champion/${c.id}.json`).then(r=>r.json()),d=j.data[c.id];S.detail.set(c.id,d);return d}function region(c){return EXTRA[c.id]?.region||'Runeterra'}function lane(c){if(EXTRA[c.id]?.lane)return EXTRA[c.id].lane;const t=c.tags||[];return t.includes('Support')?'Support':t.includes('Marksman')?'Bottom':t.includes('Assassin')||t.includes('Mage')?'Mid':t.includes('Tank')?'Top':'Top'}function range(c){return c.stats.attackrange>=400?'Ranged':'Melee'}function feedback(t,ok){tone(ok?'good':'bad');let f=$('.feedback');f.className=`feedback ${ok?'good':'bad'}`;f.textContent=t}let audioStarted=false,audioContext=null;/* ZVUK, EFEKTI, KURSOR I PRISTUPACNOST */
function applySettings(){const a=$('#ambientAudio'),st=P.settings;document.body.classList.remove('cursor-modern','cursor-legacy','cursor-system','reduce-motion','focus-mode');document.body.classList.add('cursor-'+st.cursor);if(st.reducedMotion)document.body.classList.add('reduce-motion');if(st.focusMode&&$('#play')&&!$('#play').classList.contains('hidden'))document.body.classList.add('focus-mode');a.volume=Math.max(0,Math.min(1,st.musicVolume/100));if(!st.music){a.pause()}else if(audioStarted){a.play().catch(()=>{})}let exit=$('#focusExit');if(exit)exit.classList.toggle('hidden',!document.body.classList.contains('focus-mode'))}function startAudioAfterGesture(){if(audioStarted)return;audioStarted=true;if(P.settings.music)$('#ambientAudio').play().catch(()=>{});document.removeEventListener('pointerdown',startAudioAfterGesture);document.removeEventListener('keydown',startAudioAfterGesture)}function tone(kind){if(!P.settings.effects)return;try{audioContext=audioContext||new(window.AudioContext||window.webkitAudioContext)();const o=audioContext.createOscillator(),g=audioContext.createGain(),now=audioContext.currentTime;o.type=kind==='bad'?'sawtooth':'sine';o.frequency.setValueAtTime(kind==='bad'?180:kind==='level'?440:330,now);if(kind!=='bad')o.frequency.exponentialRampToValueAtTime(kind==='level'?880:520,now+.16);g.gain.setValueAtTime(0.0001,now);g.gain.exponentialRampToValueAtTime(Math.max(.001,P.settings.effectsVolume/100*.08),now+.02);g.gain.exponentialRampToValueAtTime(.0001,now+.22);o.connect(g);g.connect(audioContext.destination);o.start(now);o.stop(now+.24)}catch(e){}}function settings(){const st=P.settings;$('#modalTitle').textContent='Settings';$('#modalBody').innerHTML=`<div class="settings-grid"><div class="audio-note">Music starts after the first click because browsers block automatic audio. The included track is original ambient audio, not Riot music.</div><div class="setting-row"><label><strong>Background music</strong><span>Quiet ambient loop</span></label><div class="switch"><input id="musicOn" type="checkbox" ${st.music?'checked':''}><span>On</span></div></div><div class="setting-row"><label><strong>Music volume</strong><span><b id="musicValue">${st.musicVolume}%</b></span></label><input id="musicVolume" type="range" min="0" max="30" value="${st.musicVolume}"></div><div class="setting-row"><label><strong>Sound effects</strong><span>Correct, wrong and level-up sounds</span></label><div class="switch"><input id="effectsOn" type="checkbox" ${st.effects?'checked':''}><span>On</span></div></div><div class="setting-row"><label><strong>Effects volume</strong><span><b id="effectsValue">${st.effectsVolume}%</b></span></label><input id="effectsVolume" type="range" min="0" max="100" value="${st.effectsVolume}"></div><div class="setting-row"><label><strong>Mouse cursor</strong><span>Custom cursors disable automatically on touch devices</span></label><select id="cursorStyle"><option value="modern" ${st.cursor==='modern'?'selected':''}>Modern crystal</option><option value="legacy" ${st.cursor==='legacy'?'selected':''}>Legacy gauntlet</option><option value="system" ${st.cursor==='system'?'selected':''}>System cursor</option></select></div><div class="setting-row"><label><strong>Reduce motion</strong><span>Minimizes animations and transitions</span></label><div class="switch"><input id="reduceMotion" type="checkbox" ${st.reducedMotion?'checked':''}><span>Enabled</span></div></div><div class="setting-row"><label><strong>Focus Mode</strong><span>Hides header/footer while playing</span></label><div class="switch"><input id="focusMode" type="checkbox" ${st.focusMode?'checked':''}><span>Enabled</span></div></div></div>`;$('#modal').showModal();const update=()=>{st.music=$('#musicOn').checked;st.musicVolume=+$('#musicVolume').value;st.effects=$('#effectsOn').checked;st.effectsVolume=+$('#effectsVolume').value;st.cursor=$('#cursorStyle').value;st.reducedMotion=$('#reduceMotion').checked;st.focusMode=$('#focusMode').checked;$('#musicValue').textContent=st.musicVolume+'%';$('#effectsValue').textContent=st.effectsVolume+'%';save();applySettings()};['musicOn','musicVolume','effectsOn','effectsVolume','cursorStyle','reduceMotion','focusMode'].forEach(id=>$('#'+id).addEventListener('input',update))}function setTabAudio(){const a=$('#ambientAudio');if(document.hidden){a.volume=P.settings.musicVolume/100*.25}else a.volume=P.settings.musicVolume/100}async function init(){let v=await fetch('https://ddragon.leagueoflegends.com/api/versions.json').then(r=>r.json());S.patch=v[0];let j=await fetch(`https://ddragon.leagueoflegends.com/cdn/${S.patch}/data/en_US/champion.json`).then(r=>r.json());S.list=Object.values(j.data);$('#champions').innerHTML=S.list.map(c=>`<option value="${c.name}">`).join('');try{Object.assign(EXTRA,await fetch('champion-extra.json').then(r=>r.json()))}catch(e){console.warn('Bundled champion metadata failed to load',e)}$$('[data-mode]').forEach(b=>b.disabled=false);ui()}
function start(mode){Object.assign(S,{mode,score:0,streak:0,round:0,guesses:[]});$('#score').textContent=0;$('#gain').textContent='Ready';$('#statusGain').textContent='Ready';show('play');statusUI();if(mode.startsWith('classic'))classic();else if(mode==='skin')skin();else if(mode.startsWith('ability'))ability();else if(mode.startsWith('lore'))lore();else quiz(mode)}function rowCell(l,v,c=''){return `<div class="cell ${c}"><small>${l}</small><b>${v}</b></div>`}function classic(){S.target=pick(S.list);S.guesses=[];panel(`<h1>Find the hidden champion</h1><p class="sub">Region and most-played lane use the bundled champion metadata included with this build.</p>${form()}<div class="table"></div>`);addHint('classic');startQuestionTimer();bindChampionAutocomplete();$('.answer').onsubmit=e=>{e.preventDefault();let c=champ(e.target[0].value);if(!c)return feedback('Choose from the list',0);if(S.guesses.includes(c.id))return feedback('Already guessed',0);S.guesses.push(c.id);S.round++;P.answers++;statusUI();let t=S.target,exact=c.id===t.id,eq=(a,b)=>a===b?'exact':'',near=(a,b,n)=>a===b?'exact':Math.abs(a-b)<=n?'near':'',ar=(a,b)=>a===b?'':a<b?' ↑':' ↓';$('.table').insertAdjacentHTML('afterbegin',`<div class="row">${rowCell('Champion',c.name,exact?'exact':'')}${rowCell('Region',region(c),eq(region(c),region(t)))}${rowCell('Most played lane',lane(c),eq(lane(c),lane(t)))}${rowCell('Class',c.tags.join('/'),c.tags.some(x=>t.tags.includes(x))?'near':'')}${rowCell('Resource',c.partype,eq(c.partype,t.partype))}${rowCell('Range',range(c),eq(range(c),range(t)))}${rowCell('Move speed',c.stats.movespeed+ar(c.stats.movespeed,t.stats.movespeed),near(c.stats.movespeed,t.stats.movespeed,10))}${rowCell('Attack range',c.stats.attackrange+ar(c.stats.attackrange,t.stats.attackrange),near(c.stats.attackrange,t.stats.attackrange,50))}</div>`);e.target.reset();if(exact){P.correct++;P.wins++;S.streak++;registerCorrect(S.round,'classic');add(Math.max(100,1100-S.round*100),'Champion found');tokens(2,'Correct guess');gainXP(10);v6NextButton(()=>S.mode==='classicEndless'?classic():finish(1))}else if(S.mode==='classic'&&S.round>=10){feedback(`It was ${t.name}`,0);setTimeout(()=>finish(0),1000)}}}
// V6.10: koristi samo osnovne skinove. Chroma varijante se ne nude kao odgovori.
function cleanChromaName(name){
  const chromaWords='Amethyst|Aquamarine|Catseye|Citrine|Emerald|Obsidian|Pearl|Peridot|Rose Quartz|Ruby|Sapphire|Tanzanite|Turquoise|Meteorite|Reckoning|Night Blossom|Golden Tiger|Brilliant|Crimson|Granite|Sandstone|Chrono|Formal|Prestige Chroma';
  return String(name||'')
    .replace(/\s*[-–—:]?\s*chromas?\b.*$/i,'')
    .replace(/\bchromas?\b/gi,'')
    .replace(new RegExp(`\\s*\\((?:${chromaWords})\\)\\s*$`,'i'),'')
    .replace(/\s{2,}/g,' ')
    .trim();
}

function displaySkinName(skin){
  const base=skin?.name==='default'?'Classic':skin?.name;
  return cleanChromaName(base);
}

function normalizeSkinName(value){
  return norm(cleanChromaName(value));
}

const ESPORTS_SKIN_PATTERNS=[
  /\bT1\b/i,/\bSKT(?:\s*T1)?\b/i,/\bSSG\b/i,/Samsung White/i,/Samsung Galaxy/i,
  /\bDRX\b/i,/\bDWG\b/i,/DAMWON/i,/\bFPX\b/i,/FunPlus Phoenix/i,
  /Invictus Gaming/i,/\biG\b/i,/\bEDG\b/i,/Edward Gaming/i,/\bFnatic\b/i,
  /\bG2\b/i,/Royal Never Give Up/i,/\bRNG\b/i,/Taipei Assassins/i,/\bTPA\b/i,
  /Worlds?\s*20\d{2}/i,/World Championship/i,/Championship/i,/Conqueror/i,
  /Challenger/i,/Victorious/i,/MSI/i
];

// Ručno održavana denylista za splash artove na kojima drugi championi jasno
// dominiraju kadrom. Ključ je ChampionId, a vrijednosti su brojevi skinova.
// Lista je namjerno konzervativna; novi problematični splash može se lako dodati.
const MULTI_CHAMPION_SPLASH_DENYLIST={
  Xayah:[],Rakan:[]
};

function hasCrowdedSplash(detailData,skin){
  return (MULTI_CHAMPION_SPLASH_DENYLIST[detailData.id]||[]).includes(skin.num);
}

function isEsportsSkin(skin){
  const name=displaySkinName(skin);
  return ESPORTS_SKIN_PATTERNS.some(pattern=>pattern.test(name));
}

function playableSkins(detailData){
  const seen=new Set();
  return (detailData.skins||[]).filter(skin=>{
    const name=displaySkinName(skin);
    const key=norm(name);
    if(isEsportsSkin(skin)||hasCrowdedSplash(detailData,skin)||!key||seen.has(key))return false;
    // Data Dragonov "chromas" flag znači da osnovni skin ima chroma varijante,
    // ali sam zapis je i dalje standardni parent skin te ga zadržavamo samo jednom.
    seen.add(key);
    return true;
  });
}

async function validSkin(){for(let i=0;i<8;i++){let c=pick(S.list),d=await detail(c),sk=pick(playableSkins(d).filter(x=>x.num>0))||playableSkins(d)[0],url=`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${c.id}_${sk.num}.jpg`,ok=await new Promise(r=>{let im=new Image;im.onload=()=>r(1);im.onerror=()=>r(0);im.src=url});if(ok)return[c,d,sk,url]}}async function skin(){panel(`<h1>Which champion owns this skin?</h1><div class="skin loading"></div>${form()}`);let [c,d,sk,url]=await validSkin();S.target=c;S.skin=sk;addHint('skin');$('.skin').classList.remove('loading');$('.skin').innerHTML=`<img src="${url}">`;let tries=0;function reveal(){
  // Prikazuje izrezani dio splash arta umjesto jakog zamućenja.
  const stages=[[3.25,0],[2.75,0],[2.30,0],[1.90,0],[1.45,0],[1,0]];
  const stage=stages[Math.min(tries,stages.length-1)];
  const image=$('.skin img');
  if(!image)return;
  if(!image.dataset.cropX){
    // Slučajna pozicija čini svaku rundu drukčijom, ali slika ostaje jasna.
    image.dataset.cropX=String(28+Math.floor(Math.random()*45));
    image.dataset.cropY=String(25+Math.floor(Math.random()*45));
  }
  image.style.transform=`scale(${stage[0]})`;
  image.style.transformOrigin=`${image.dataset.cropX}% ${image.dataset.cropY}%`;
  image.style.filter='saturate(.95) contrast(1.05)';
}reveal();startQuestionTimer();bindChampionAutocomplete();$('.answer').onsubmit=e=>{e.preventDefault();let g=champ(e.target[0].value);if(!g)return feedback('Choose from list',0);P.answers++;tries++;S.round=tries;statusUI();if(g.id===c.id){P.correct++;registerCorrect(tries,'skin');add(400,'Champion correct');tokens(2,'Correct guess');gainXP(10);$('.skin img').style='';showSkinBonus(d,sk)}else{e.target.reset();reveal();feedback('Not this champion',0);if(tries>=6){feedback(`It was ${c.name}`,0);setTimeout(()=>finish(0),900)}}}}
function showSkinBonus(d,correct){
  $('.answer').remove();
  $('#useHint')?.remove();
  $('.answer-reveal')?.remove();
  const allowedSkins=playableSkins(d);
  const suggestions=allowedSkins
    .map(skin=>({skin,name:displaySkinName(skin),label:displaySkinName(skin)==='Classic'?`Classic ${d.name}`:`${displaySkinName(skin)} ${d.name}`}))
    .sort((a,b)=>a.label.localeCompare(b.label));

  const feedbackBox=$('.feedback');
  feedbackBox.className='feedback good';
  feedbackBox.textContent=`Correct champion: ${d.name}. Type the exact skin name for +1 bonus token:`;
  feedbackBox.insertAdjacentHTML('afterend',`<div class="skin-name-bonus"><form id="skinBonusForm" class="answer"><input id="skinNameInput" class="champion-input" placeholder="Type skin name" autocomplete="off" required><div id="skinSuggestions" class="champion-suggestions" role="listbox"></div><button>Guess skin</button></form><div id="skinBonusResult" class="skin-bonus-result" aria-live="polite"></div><button id="skipSkinBonus" type="button">Skip bonus</button></div>`);

  const input=$('#skinNameInput'),box=$('#skinSuggestions'),formElement=$('#skinBonusForm');
  let active=-1,current=[];
  const close=()=>{box.innerHTML='';box.hidden=true;active=-1};
  const draw=()=>{
    const query=input.value.trim().toLowerCase();
    active=-1;
    if(!query){close();return}
    current=suggestions.filter(item=>item.label.toLowerCase().includes(query)).slice(0,20);
    box.innerHTML=current.map(item=>`<button type="button" class="champion-suggestion skin-suggestion" role="option" data-skin-name="${item.label.replace(/"/g,'&quot;')}">${item.label}</button>`).join('');
    box.hidden=!current.length;
    $$('.skin-suggestion').forEach(button=>button.onclick=()=>{input.value=button.dataset.skinName;close();input.focus()});
  };
  input.addEventListener('input',draw);
  input.addEventListener('focus',draw);
  input.addEventListener('keydown',event=>{
    const options=[...box.querySelectorAll('.skin-suggestion')];
    if((event.key==='Tab'||event.key==='ArrowDown'||event.key==='ArrowUp')&&options.length){
      event.preventDefault();
      const backwards=event.key==='ArrowUp'||(event.key==='Tab'&&event.shiftKey);
      active=backwards?(active<=0?options.length-1:active-1):(active+1)%options.length;
      options.forEach((option,index)=>option.classList.toggle('active',index===active));
      input.value=options[active].dataset.skinName;
    }else if(event.key==='Enter'&&active>=0){event.preventDefault();input.value=options[active].dataset.skinName;close();formElement.requestSubmit()}
    else if(event.key==='Escape')close();
  });

  const finishBonus=correctGuess=>{
    formElement.remove();$('#skipSkinBonus')?.remove();
    if(correctGuess){
      P.skinBonusCount++;add(150,'Skin bonus');tokens(1,'Optional skin bonus');gainXP(5);unlockAchievements();
      $('#skinBonusResult').textContent='Correct skin! +1 bonus token.';
    }else $('#skinBonusResult').textContent=`Wrong skin. Correct answer: ${displaySkinName(correct)}.`;
    v6NextButton(()=>finish(1));
  };
  formElement.onsubmit=event=>{
    event.preventDefault();
    const typed=normalizeSkinName(input.value);
    if(!typed)return;
    const correctBase=normalizeSkinName(displaySkinName(correct));
    const correctFull=normalizeSkinName(`${displaySkinName(correct)} ${d.name}`);
    finishBonus(typed===correctBase||typed===correctFull);
  };
  $('#skipSkinBonus').onclick=()=>{formElement.remove();$('#skipSkinBonus').remove();$('#skinBonusResult').textContent=`Skin was ${displaySkinName(correct)}.`;v6NextButton(()=>finish(1))};
}

async function ability(){let c=pick(S.list),d=await detail(c),all=[{slot:'Passive',...d.passive},...d.spells.map((x,i)=>({slot:['Q','W','E','R'][i],...x}))],a=pick(all),angle=pick([90,-90,180]),mir=Math.random()<.5;S.target=c;S.ability={d,a,all};panel(`<h1>Which champion owns this ability?</h1><img class="ability-icon" src="https://ddragon.leagueoflegends.com/cdn/${S.patch}/img/${a.slot==='Passive'?'passive':'spell'}/${a.image.full}" style="transform:rotate(${angle}deg) scaleX(${mir?-1:1});filter:grayscale(1) brightness(.6)"><p class="sub">Color, orientation and description unlock after mistakes.</p>${form()}`);let n=0;addHint('ability');startQuestionTimer();bindChampionAutocomplete();$('.answer').onsubmit=e=>{e.preventDefault();let g=champ(e.target[0].value);if(!g)return feedback('Choose from list',0);P.answers++;if(g.id===c.id){P.correct++;registerCorrect(n+1,'ability');add(Math.max(150,500-n*75),'Champion correct');tokens(2,'Correct guess');gainXP(10);spellBonus();return}n++;S.round=n;statusUI();e.target.reset();let im=$('.ability-icon');if(n===1)im.style.filter='none';if(n===2)im.style.transform='none';if(n===3)$('.sub').textContent=clean(a.description);if(n>=4){feedback(`It was ${c.name}`,0);setTimeout(spellBonus,700)}else feedback('Wrong champion',0)}}function spellBonus(){let q=S.ability;$('.answer')?.remove();$('.feedback').className='feedback good';$('.feedback').textContent=`Optional: identify the ability, or continue.`;$('.feedback').insertAdjacentHTML('afterend',`<div class="spell-grid">${q.all.map(x=>`<button data-slot="${x.slot}"><small>${x.slot}</small><b>${x.name}</b></button>`).join('')}</div><div class="choices"><button id="next">Next</button></div>`);$$('[data-slot]').forEach(b=>b.onclick=()=>{if(b.dataset.slot===q.a.slot){P.abilityBonusCount++;add(150,'Ability bonus');tokens(1,'Optional ability bonus');gainXP(5);unlockAchievements()} else $('#gain').textContent=`It was ${q.a.slot}: ${q.a.name}`;nextAbility()});$('#next').onclick=nextAbility}function nextAbility(){S.mode==='abilityEndless'?ability():finish(1)}
async function lore(){let c=pick(S.list),d=await detail(c),words=clean(d.lore||d.blurb).replace(new RegExp(c.name,'gi'),'████').split(' '),tries=0;S.target=c;S.round++;panel(`<h1>Who is this champion?</h1><p id="loreText" class="sub">“${words.slice(0,18).join(' ')}…”</p><p id="loreClue" class="sub">Short lore description</p>${form()}`);addHint('classic');startQuestionTimer();bindChampionAutocomplete();$('.answer').onsubmit=e=>{e.preventDefault();let g=champ(e.target[0].value);if(!g)return feedback('Choose from the list',0);P.answers++;tries++;if(g.id===c.id){P.correct++;P.loreCorrect++;S.streak++;registerCorrect(tries,'lore');add(Math.max(100,400-tries*50),'Lore solved');tokens(2,'Correct guess');gainXP(10);if(tries===1){tokens(1,'First-try lore bonus');gainXP(5)}unlockAchievements();setTimeout(()=>S.mode==='loreEndless'?lore():finish(1),700);return}e.target.reset();if(tries===1)$('#loreClue').textContent=`Region: ${region(c)}`;if(tries===2)$('#loreClue').textContent=`Region: ${region(c)} · Class: ${c.tags.join(' / ')} · Lane: ${lane(c)}`;if(tries===3)$('#loreClue').textContent=`Name starts with ${c.name[0]} · ${c.name.length} letters`;if(tries>=4){feedback(`It was ${c.name}`,0);setTimeout(()=>S.mode==='loreEndless'?lore():finish(0),900)}else feedback('Not this champion. A new clue was revealed.',0)}}
async function quiz(mode){let c=pick(S.list),d=await detail(c);if(mode==='higher'){let b=pick(S.list),key=pick(['hp','movespeed','attackrange','armor','attackdamage']);panel(`<h1>Does ${b.name} have higher or lower ${key} than ${c.name} (${Math.round(c.stats[key])})?</h1><div class="choices"><button data-v="hi">Higher</button><button data-v="lo">Lower</button></div><div class="feedback hidden"></div>`);$$('[data-v]').forEach(x=>x.onclick=()=>{let ok=(x.dataset.v==='hi')===(b.stats[key]>=c.stats[key]);P.answers++;if(ok){P.correct++;S.streak++;S.round++;statusUI();add(100+S.streak*10,'Streak');tokens(2,'Correct guess');gainXP(10);setTimeout(()=>quiz('higher'),500)}else finish(0)});return}let clue=pick([d.title,clean(d.lore).replace(new RegExp(c.name,'gi'),'████').split(' ').slice(0,22).join(' '),d.partype+' · '+d.tags.join('/')]);S.target=c;panel(`<h1>“${clue}”</h1><p class="sub">Which champion is this?</p>${form()}`);startQuestionTimer();bindChampionAutocomplete();$('.answer').onsubmit=e=>{e.preventDefault();let g=champ(e.target[0].value);P.answers++;if(g&&g.id===c.id){P.correct++;S.streak++;S.round++;statusUI();add(100+S.streak*15,'Correct');tokens(2,'Correct guess');gainXP(10);setTimeout(()=>quiz(mode),500)}else finish(0)}}
function addHint(type){
  const host=$('.panel');
  if(!host||$('#useHint'))return;
  const answerForm=host.querySelector('.answer');
  const hintMarkup='<div class="inline-hint-area"><button id="useHint" class="hint-button" type="button">Use hint</button><div id="inlineHintText" class="inline-hint-text" hidden aria-live="polite"></div></div>';
  if(answerForm)answerForm.insertAdjacentHTML('afterend',hintMarkup);
  else host.insertAdjacentHTML('beforeend',hintMarkup);

  $('#useHint').onclick=()=>{
    const inlineText=$('#inlineHintText');
    if((P.helpers.hint||0)<1){
      inlineText.hidden=false;
      inlineText.className='inline-hint-text hint-empty';
      inlineText.textContent='No hints owned. Buy one in the Shop for 25 tokens.';
      refreshHintButton();
      return;
    }

    P.helpers.hint--;
    let text='';
    if(type==='classic')text=`Target class: ${S.target.tags.join(' / ')}`;
    if(type==='skin')text=`Champion name starts with ${S.target.name[0]}`;
    if(type==='ability')text=`Champion class: ${S.target.tags.join(' / ')}`;

    inlineText.hidden=false;
    inlineText.className='inline-hint-text hint-revealed';
    inlineText.innerHTML=`<strong>HINT:</strong> <b>${text}</b>`;
    $('#statusGain').textContent='Hint revealed below the answer box';
    $('#useHint').remove();
    save();
    inlineText.scrollIntoView({block:'nearest',behavior:P.settings.reducedMotion?'auto':'smooth'});
  };
  refreshHintButton();
}
function finish(win){P.games++;if(win)P.wins++;P.best=Math.max(P.best,S.streak);unlockAchievements();save();$('#resultTitle').textContent=win?'Victory':'Run complete';$('#resultScore').textContent=S.score;$('#resultMeta').textContent=`Wallet: ${P.coins} ✦ · Correct answers: ${P.correct}`;show('result')}const PROFILE_FORMAT=1,PROFILE_SECRET='RiftRecall-local-backup-v1-2026';function b64(bytes){let s='';bytes.forEach(x=>s+=String.fromCharCode(x));return btoa(s)}function unb64(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}async function profileKey(){const data=new TextEncoder().encode(PROFILE_SECRET);return crypto.subtle.importKey('raw',data,{name:'HMAC',hash:'SHA-256'},false,['sign','verify'])}function stableProfile(){return JSON.parse(JSON.stringify(P))}async function exportProfile(){const payload={format:PROFILE_FORMAT,app:'Rift Recall',exportedAt:new Date().toISOString(),profile:stableProfile()},body=JSON.stringify(payload),key=await profileKey(),sig=await crypto.subtle.sign('HMAC',key,new TextEncoder().encode(body)),file={type:'RIFTRPROFILE',payload:b64(new TextEncoder().encode(body)),signature:b64(new Uint8Array(sig))},blob=new Blob([JSON.stringify(file)],{type:'application/json'}),a=document.createElement('a'),safe=(P.name||'Player').replace(/[^a-z0-9_-]/gi,'_');a.href=URL.createObjectURL(blob);a.download=`RiftRecall-${safe}-Level${P.level}.rrprofile`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);const m=$('#transferMessage');if(m)m.textContent='Profile backup downloaded.'}function validInt(v,min=0,max=1e9){return Number.isInteger(v)&&v>=min&&v<=max}function validateImported(x){if(!x||typeof x!=='object')return'Profile is missing.';if(typeof x.name!=='string'||x.name.length>20)return'Invalid player name.';if(!validInt(x.coins))return'Invalid token balance.';if(!validInt(x.level,1,10000))return'Invalid level.';if(!validInt(x.xp,0,xpNeed(x.level)-1))return'Invalid XP.';for(const k of ['games','wins','correct','answers','best'])if(!validInt(x[k]||0))return`Invalid ${k}.`;if((x.wins||0)>(x.games||0))return'Wins cannot exceed games.';if((x.correct||0)>(x.answers||0))return'Correct answers cannot exceed answers.';if(!x.helpers||!validInt(x.helpers.hint||0))return'Invalid hints.';if(!Array.isArray(x.owned)||!x.owned.includes('default'))return'Invalid owned designs.';if(!Array.isArray(x.redeemedCoupons||[]))return'Invalid coupon history.';return''}async function readProfileFile(file){const raw=await file.text(),wrapper=JSON.parse(raw);if(wrapper.type!=='RIFTRPROFILE'||!wrapper.payload||!wrapper.signature)throw new Error('Not a Rift Recall profile backup.');const body=new TextDecoder().decode(unb64(wrapper.payload)),key=await profileKey(),ok=await crypto.subtle.verify('HMAC',key,unb64(wrapper.signature),new TextEncoder().encode(body));if(!ok)throw new Error('Backup was modified or its signature is invalid.');const data=JSON.parse(body);if(data.format!==PROFILE_FORMAT||data.app!=='Rift Recall')throw new Error('Unsupported profile format.');const err=validateImported(data.profile);if(err)throw new Error(err);return data.profile}async function previewImport(file){const msg=$('#transferMessage');try{const profile=await readProfileFile(file);window.pendingImportedProfile=profile;$('#importPreview').innerHTML=`<h3>Replace current profile?</h3><div class="import-summary"><div><small>Current</small><b>${P.name||'Player'} · Level ${P.level}</b><span>${P.coins} tokens · ${P.helpers.hint||0} hints</span></div><div><small>Imported</small><b>${profile.name||'Player'} · Level ${profile.level}</b><span>${profile.coins} tokens · ${profile.helpers.hint||0} hints</span></div></div><div class="import-confirm"><button id="confirmImport">Replace profile</button> <button id="cancelImport">Cancel</button></div>`;$('#confirmImport').onclick=confirmImport;$('#cancelImport').onclick=()=>{$('#importPreview').innerHTML='';window.pendingImportedProfile=null};msg.textContent='Signature and profile values are valid.'}catch(e){window.pendingImportedProfile=null;$('#importPreview').innerHTML='';msg.textContent=e.message||'Profile import failed.'}}function confirmImport(){const x=window.pendingImportedProfile;if(!x)return;const backup=JSON.stringify(P);localStorage.setItem('rrV4-before-import',backup);for(const k of Object.keys(P))delete P[k];Object.assign(P,x);save();document.body.dataset.theme=P.theme||'default';window.pendingImportedProfile=null;profile();setTimeout(()=>{const m=$('#transferMessage');if(m)m.textContent='Profile imported. Previous local profile was saved as an automatic rollback backup.'},0)}
function profile(){let acc=P.answers?Math.round(P.correct/P.answers*100):0;$('#modalTitle').textContent='Local profile';$('#modalBody').innerHTML=`<form class="profile-form"><input value="${P.name}" maxlength="20" placeholder="Player name"><button>Save name</button></form><p>No email or password. This profile stays in this browser.</p><div class="profile-transfer"><h3>Profile backup</h3><p>Export your local profile and import it in another browser. Modified backup files are rejected.</p><div class="transfer-actions"><button id="exportProfile">Export profile</button><button id="importProfile">Import profile</button><input id="importProfileFile" type="file" accept=".rrprofile,application/json" hidden></div><div id="transferMessage" class="transfer-message"></div><div id="importPreview"></div></div><div class="chest"><h3>Daily Chest</h3><p>${P.chestDate===today()?'Already opened today':'Free reward available'}</p><button id="chestBtn" ${P.chestDate===today()?'disabled':''}>${P.chestDate===today()?'Come back tomorrow':'Open chest'}</button></div><div class="stats"><div><b>${P.level}</b><span>Level</span></div><div><b>${P.xp}/${xpNeed(P.level)}</b><span>XP</span></div><div><b>${P.games}</b><span>Games</span></div><div><b>${P.wins}</b><span>Wins</span></div><div><b>${acc}%</b><span>Accuracy</span></div><div><b>${P.best}</b><span>Best streak</span></div></div><div class="achievement-list">${ACHIEVEMENTS.map(a=>`<div class="achievement-row ${P.achievementData[a.id]?'unlocked':''}"><span><b>${a.name}</b><small>${a.desc} · ${a.reward} tokens</small></span><b>${P.achievementData[a.id]?'Unlocked':'Locked'}</b></div>`).join('')}</div>`;$('#modal').showModal();$('#chestBtn')?.addEventListener('click',openChest);$('#exportProfile').onclick=exportProfile;$('#importProfile').onclick=()=>$('#importProfileFile').click();$('#importProfileFile').onchange=e=>{const f=e.target.files[0];if(f)previewImport(f)};$('.profile-form').onsubmit=e=>{e.preventDefault();P.name=e.target[0].value.trim()||'Player';save();$('#modal').close()}}
const COUPONS={VOID2027:20000};function redeemCoupon(code){const key=code.trim().toUpperCase(),msg=$('#couponMessage');if(!COUPONS[key]){msg.textContent='Invalid coupon code.';return}if(P.redeemedCoupons.includes(key)){msg.textContent='This coupon was already redeemed on this local profile.';return}P.redeemedCoupons.push(key);P.coins+=COUPONS[key];save();shop();setTimeout(()=>{const m=$('#couponMessage');if(m)m.textContent=`Coupon accepted: +${COUPONS[key].toLocaleString()} tokens.`},0)}const items=[['hint','Hint token',25,'helper'],['spirit','Spirit Blossom design',500,'theme'],['darkstar','Dark Star design',3000,'theme'],['mythic','Mythic Gold design',10000,'theme']];function shop(){$('#modalTitle').textContent='Rift Shop';$('#modalBody').innerHTML=`<p>Balance: <b>${P.coins} ✦</b>. A hint costs 25 tokens. Designs are permanent and can be activated again at any time. You own ${P.helpers.hint||0} hint token(s).</p><div class="coupon-box"><h3>Redeem coupon</h3><form id="couponForm"><input id="couponInput" placeholder="Enter coupon code" maxlength="32" autocomplete="off"><button>Redeem</button></form><div id="couponMessage" class="coupon-message"></div></div><div class="shop">${items.map(([id,n,c,t])=>`<div class="shop-item ${P.owned.includes(id)?'owned':''}"><h3>${n}</h3><p>${t==='theme'?'Permanent visual design':'Reveals one useful clue during a game'}</p><button data-buy="${id}">${P.owned.includes(id)?'Use':c+' ✦'}</button></div>`).join('')}</div>`;$('#modal').showModal();$('#couponForm').onsubmit=e=>{e.preventDefault();redeemCoupon($('#couponInput').value)};$$('[data-buy]').forEach(b=>b.onclick=()=>buy(b.dataset.buy))}function buy(id){let [_,n,c,t]=items.find(x=>x[0]===id);if(P.owned.includes(id)&&t==='theme'){P.theme=id;document.body.dataset.theme=id;save();shop();return}if(P.coins<c)return alert('Not enough points');P.coins-=c;if(t==='theme'){P.owned.push(id);P.theme=id;document.body.dataset.theme=id}else P.helpers.hint++;save();shop()}
$$('[data-mode]').forEach(b=>{b.disabled=true;b.onclick=()=>start(b.dataset.mode)});$$('[data-home]').forEach(b=>b.onclick=()=>show('home'));$('#again').onclick=()=>start(S.mode);$('#statsBtn').onclick=profile;$('#shopBtn').onclick=shop;$('#settingsBtn').onclick=settings;$('#close').onclick=()=>$('#modal').close();$('#statusToggle').onclick=()=>{const f=$('#floatingStatus');f.classList.toggle('minimized');$('#statusToggle').textContent=f.classList.contains('minimized')?'+':'−'};document.body.insertAdjacentHTML('beforeend','<button id="focusExit" class="focus-exit hidden">Exit Focus Mode</button>');$('#focusExit').onclick=()=>{P.settings.focusMode=false;save();applySettings()};document.addEventListener('pointerdown',startAudioAfterGesture,{once:true});document.addEventListener('keydown',startAudioAfterGesture,{once:true});document.addEventListener('visibilitychange',setTabAudio);ui();statusUI();applySettings();init();

/* ===== Rift Recall V6 additions ===== */
S.quizLives=3;S.quizBestStreak=0;S.loreDifficulty='medium';
function v6SplashUrl(c,skinNum=0){return `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${c.id}_${skinNum}.jpg`}
let v6BgFlip=false,v6BgTimer=null;
function v6BackgroundNext(){if(!S.list.length)return;const c=pick(S.list),layers=$$('.bg-splash'),next=layers[v6BgFlip?1:0],old=layers[v6BgFlip?0:1];next.style.backgroundImage=`url("${v6SplashUrl(c)}")`;next.classList.add('show');next.classList.remove('hide');old.classList.add('hide');old.classList.remove('show');v6BgFlip=!v6BgFlip}
function v6StartBackground(){v6BackgroundNext();clearInterval(v6BgTimer);v6BgTimer=setInterval(v6BackgroundNext,12000)}
async function v6RevealChampion(c){try{const d=await detail(c),skins=(d.skins||[]).filter(x=>x.num>=0),sk=pick(skins)||{num:0,name:'Classic'};$('.answer-reveal')?.remove();const host=$('.panel');if(!host)return;host.insertAdjacentHTML('beforeend',`<div class="answer-reveal"><img src="${v6SplashUrl(c,sk.num)}" alt="${c.name} ${sk.name} splash art"><div><b>${c.name}</b><small>${sk.name==='default'?'Classic':sk.name}</small></div></div>`)}catch(e){console.warn('Reveal image unavailable',e)}}
function v6ModeLabel(){if(S.mode.startsWith('lore'))return `Lore ${S.loreDifficulty}`;return S.mode}
async function lore(){const c=pick(S.list),d=await detail(c),difficulty=S.loreDifficulty||'medium';S.target=c;S.round++;statusUI();let words={easy:38,medium:24,hard:13}[difficulty],max={easy:6,medium:5,hard:3}[difficulty],text=clean(d.lore).replace(new RegExp(c.name,'gi'),'████').split(' ').slice(0,words).join(' '),tries=0;panel(`<div class="lore-difficulty">${difficulty.toUpperCase()} · ENDLESS</div><h1>“${text}…”</h1><p id="loreClue" class="sub">Who is this champion? ${max} guesses available.</p>${form()}`);addHint('lore');startQuestionTimer();bindChampionAutocomplete();$('.answer').onsubmit=async e=>{e.preventDefault();const g=champ(e.target[0].value);if(!g)return feedback('Choose a champion from the list',0);P.answers++;tries++;if(g.id===c.id){P.correct++;P.loreCorrect++;S.streak++;registerCorrect(tries,'lore');add(({easy:100,medium:170,hard:260}[difficulty])+S.streak*10,'Lore solved');tokens(difficulty==='hard'?4:difficulty==='medium'?3:2,'Correct lore guess');gainXP(difficulty==='hard'?15:10);unlockAchievements();v6NextButton(lore);return}S.streak=0;e.target.reset();const clues=[`Region: ${region(c)}`,`Class: ${c.tags.join(' / ')} · Lane: ${lane(c)}`,`Starts with ${c.name[0]} · ${c.name.length} letters`];$('#loreClue').classList.add('clue-revealed');$('#loreClue').innerHTML=`<strong>CLUE REVEALED:</strong> <b>${clues[Math.min(tries-1,2)]}</b><span> · ${max-tries} guesses left</span>`;if(tries>=max){feedback(`It was ${c.name}`,0);v6NextButton(lore)}else feedback('Not this champion. New clue revealed.',0)}}
function v6Shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function v6Options(correct,others){return v6Shuffle([correct,...v6Shuffle(others.filter(x=>x!==correct)).slice(0,3)])}
async function endlessQuiz(){if(S.quizLives<=0){P.best=Math.max(P.best,S.score);save();return finish(0)}S.round++;S.quizBestStreak=Math.max(S.quizBestStreak,S.streak);statusUI();const c=pick(S.list),d=await detail(c),types=['lore','ability','region','stat'],type=pick(types),difficulty=S.round<=5?'Easy':S.round<=15?'Medium':'Hard';let question='',options=[],correct='';if(type==='lore'){question=`Who matches this lore: “${clean(d.lore).replace(new RegExp(c.name,'gi'),'████').split(' ').slice(0,difficulty==='Easy'?30:difficulty==='Medium'?20:12).join(' ')}…”`;correct=c.name;options=v6Options(correct,S.list.map(x=>x.name))}else if(type==='ability'){const spells=[...(d.spells||[])];const sp=pick(spells);question=`Which champion owns the ability “${sp.name}”?`;correct=c.name;options=v6Options(correct,S.list.map(x=>x.name))}else if(type==='region'){question=`Which region is ${c.name} associated with?`;correct=region(c);options=v6Options(correct,[...new Set(Object.values(EXTRA).map(x=>x.region).filter(Boolean))])}else{const other=pick(S.list),key=pick(['hp','movespeed','attackrange','armor','attackdamage']);question=`Who has the higher base ${key.replace('attackrange','attack range').replace('attackdamage','attack damage')}: ${c.name} or ${other.name}?`;correct=c.stats[key]>=other.stats[key]?c.name:other.name;options=[c.name,other.name]}S.target=c;panel(`<div class="quiz-top"><span class="quiz-pill">❤ ${S.quizLives}</span><span class="quiz-pill">Round ${S.round}</span><span class="quiz-pill">${difficulty}</span><span class="quiz-pill">Streak ${S.streak}</span></div><h1>${question}</h1><div class="quiz-options">${options.map(x=>`<button data-quiz-answer="${x.replace(/"/g,'&quot;')}">${x}</button>`).join('')}</div><div class="feedback hidden"></div>`);startQuestionTimer();$$('[data-quiz-answer]').forEach(b=>b.onclick=async()=>{if(b.disabled)return;$$('[data-quiz-answer]').forEach(x=>x.disabled=true);P.answers++;if(b.dataset.quizAnswer===correct){P.correct++;S.streak++;add(100+S.streak*15,'Quiz correct');tokens(2,'Correct answer');gainXP(10);feedback('Correct!',1);v6NextButton(endlessQuiz)}else{S.quizLives--;S.streak=0;feedback(`Wrong. Correct answer: ${correct}`,0);v6NextButton(()=>S.quizLives>0?endlessQuiz():finish(0))}save();statusUI()})}
function start(mode){Object.assign(S,{mode,score:0,streak:0,round:0,guesses:[]});if(mode==='endlessQuiz'){S.quizLives=3;S.quizBestStreak=0}if(mode.startsWith('lore'))S.loreDifficulty=mode.replace('lore','').toLowerCase()||'medium';$('#score').textContent=0;$('#gain').textContent='Ready';$('#statusGain').textContent='Ready';show('play');statusUI();if(mode.startsWith('classic'))classic();else if(mode==='skin')skin();else if(mode.startsWith('ability'))ability();else if(mode.startsWith('lore'))lore();else if(mode==='endlessQuiz')endlessQuiz();else quiz(mode)}
const v6OldInit=init;init=async function(){await v6OldInit();v6StartBackground()};
// Start the V6 background after the original asynchronous bootstrap has loaded Data Dragon.
(function waitForV6Data(){if(S.list.length){v6StartBackground()}else setTimeout(waitForV6Data,250)})();
// Add the random solved-champion skin card to the existing Classic, Skin and Ability modes too.
const v6OldRegisterCorrect=registerCorrect;registerCorrect=function(tries,game){return v6OldRegisterCorrect(tries,game)};


/* V6.1 reliable images, manual Next flow and highlighted clues */
function v6NextButton(action){
  document.querySelectorAll('.v6-next').forEach(x=>x.remove());
  const host=document.querySelector('.panel');
  if(!host)return;
  host.insertAdjacentHTML('beforeend','<div class="v6-next"><button type="button">Next</button></div>');
  host.querySelector('.v6-next button').onclick=action;
}
function v6SafeImage(img){
  if(!img||img.dataset.safeBound)return;
  img.dataset.safeBound='1';
  img.addEventListener('error',()=>{
    const target=S.target;
    if(target && !img.dataset.fallbackTried){
      img.dataset.fallbackTried='1';
      img.src=v6SplashUrl(target,0);
      return;
    }
    img.removeAttribute('src');
    img.alt='Image temporarily unavailable';
    img.classList.add('image-unavailable');
    const box=img.closest('.skin,.answer-reveal');
    if(box)box.classList.add('image-fallback');
  });
}
const v6ImageObserver=new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{
  if(n.nodeType!==1)return;
  if(n.matches?.('img'))v6SafeImage(n);
  n.querySelectorAll?.('img').forEach(v6SafeImage);
})));
v6ImageObserver.observe(document.documentElement,{childList:true,subtree:true});
document.querySelectorAll('img').forEach(v6SafeImage);


/* ========================================================================== 
   V6.3 - JEZIK, TIPKOVNICA I PRISTUPACNOST
   Ova cjelina upravlja izborom jezika te navigacijom kroz prijedloge pomocu
   tipki Tab i Enter. Jezik i izbor korisnika spremaju se u localStorage.
   ========================================================================== */

// Tekstovi su organizirani po jezicima. Engleski je zadani, a hrvatski/srpski
// koristi latinicu kako bi isti prijevod bio razumljiv objema publikama.
// Aplikacija je trenutno samo na engleskom jeziku.
// Tab prolazi kroz prijedloge, a Enter potvrđuje označeni prijedlog i šalje
// odgovor. Shift+Tab ide unatrag. Ovaj capture listener radi prije starog.
document.addEventListener('keydown', event => {
  const input = event.target.closest?.('.champion-input');
  if (!input || !['Tab', 'Enter'].includes(event.key)) return;
  const formElement = input.closest('form');
  const options = [...formElement.querySelectorAll('.champion-suggestion')];
  if (!options.length) return;

  let activeIndex = options.findIndex(option => option.classList.contains('active'));
  if (event.key === 'Tab') {
    event.preventDefault();
    event.stopImmediatePropagation();
    activeIndex = event.shiftKey
      ? (activeIndex <= 0 ? options.length - 1 : activeIndex - 1)
      : (activeIndex + 1) % options.length;
    options.forEach((option, index) => option.classList.toggle('active', index === activeIndex));
    input.value = options[activeIndex].dataset.name;
    options[activeIndex].scrollIntoView({ block: 'nearest' });
    return;
  }

  if (event.key === 'Enter' && activeIndex >= 0) {
    event.preventDefault();
    event.stopImmediatePropagation();
    input.value = options[activeIndex].dataset.name;
    formElement.querySelector('.champion-suggestions').hidden = true;
    formElement.requestSubmit();
  }
}, true);


/* ========================================================================== 
   V6.7 - NAVIGACIJA PREGLEDNIKA
   Back i Forward sada rade unutar aplikacije dok je igra otvorena.
   ========================================================================== */
let v67ApplyingHistory=false;
const v67OriginalShow=show;
show=function(pageId){
  v67OriginalShow(pageId);
  if(v67ApplyingHistory)return;
  const current=history.state?.riftPage;
  if(current!==pageId){
    const url=pageId==='home' ? location.pathname+location.search : `#${pageId}`;
    history.pushState({riftPage:pageId},'',url);
  }
};

// Početni ekran zamjenjuje početno history stanje, bez dodavanja duplikata.
if(!history.state?.riftPage){
  history.replaceState({riftPage:'home'},'',location.pathname+location.search);
}

window.addEventListener('popstate',event=>{
  const pageId=event.state?.riftPage||'home';
  v67ApplyingHistory=true;
  v67OriginalShow(['home','play','result'].includes(pageId)?pageId:'home');
  v67ApplyingHistory=false;
});


/* ========================================================================== 
   V6.10 - MODAL, KURSOR I SKIN REVEAL UX
   ========================================================================== */
function closeRiftModal(){
  const modal=$('#modal');
  if(modal?.open)modal.close();
  requestAnimationFrame(applySettings);
}

// X uvijek zatvara prozor bez promjene odabranog kursora.
$('#close').onclick=closeRiftModal;

// Klik samo na tamni backdrop zatvara modal. Klik unutar sadržaja ostaje aktivan.
$('#modal').addEventListener('pointerdown',event=>{
  const rect=event.currentTarget.getBoundingClientRect();
  const inside=event.clientX>=rect.left&&event.clientX<=rect.right&&event.clientY>=rect.top&&event.clientY<=rect.bottom;
  if(!inside)closeRiftModal();
});

// Native Escape zatvara dialog; nakon zatvaranja ponovno primijeni spremljeni kursor.
$('#modal').addEventListener('cancel',event=>{
  event.preventDefault();
  closeRiftModal();
});
$('#modal').addEventListener('close',()=>requestAnimationFrame(applySettings));


/* ========================================================================== 
   V6.13 - KNOWN BUGS PANEL
   Mali lijevi panel obavještava igrače o trenutno poznatim problemima.
   ========================================================================== */
const knownBugsPanel=$('#knownBugs');
const knownBugsToggle=$('#knownBugsToggle');
const knownBugsCollapsed=localStorage.getItem('rrKnownBugsCollapsed')==='1';
knownBugsPanel?.classList.toggle('collapsed',knownBugsCollapsed);
if(knownBugsToggle)knownBugsToggle.textContent=knownBugsCollapsed?'+':'−';
knownBugsToggle?.addEventListener('click',()=>{
  const collapsed=knownBugsPanel.classList.toggle('collapsed');
  knownBugsToggle.textContent=collapsed?'+':'−';
  knownBugsToggle.setAttribute('aria-label',collapsed?'Expand known bugs':'Minimize known bugs');
  localStorage.setItem('rrKnownBugsCollapsed',collapsed?'1':'0');
});
