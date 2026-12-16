(function () {
  'use strict';

  const INDS = window.IndicatorData.indicators;

  const SECTORS = [
    { key:'energy',  label:'Clean Energy & Grids',          icon:'bolt',              color:'#0071bc', lev:4.2, co2:14500, ben:0.040, jobs:0.40 },
    { key:'water',   label:'Water & Sanitation',            icon:'water_drop',        color:'#26bde2', lev:2.1, co2:1200,  ben:0.060, jobs:0.25 },
    { key:'agri',    label:'Agriculture & Food Systems',    icon:'agriculture',       color:'#dda63a', lev:3.5, co2:8200,  ben:0.050, jobs:0.50 },
    { key:'health',  label:'Health & Education',            icon:'health_and_safety', color:'#4c9f38', lev:2.8, co2:300,   ben:0.070, jobs:0.20 },
    { key:'jobs',    label:'Jobs, MSMEs & Finance',         icon:'work',              color:'#a21942', lev:3.6, co2:2600,  ben:0.030, jobs:0.90 },
    { key:'infra',   label:'Infrastructure & Connectivity', icon:'construction',      color:'#fd6925', lev:3.4, co2:4200,  ben:0.020, jobs:0.55 },
    { key:'climate', label:'Climate & Nature',              icon:'eco',               color:'#3f7e44', lev:3.8, co2:12000, ben:0.020, jobs:0.35 }
  ];

  const DEFAULT_ALLOC = { energy:30, water:15, agri:15, health:10, jobs:10, infra:10, climate:10 };

  const DOMAIN_SECTOR = {
    'Water & Sanitation':'water',
    'Energy Access':'energy',
    'Climate & Sustainability':'climate',
    'Agriculture & Food':'agri',
    'Health & Education':'health',
    'Jobs & Enterprise':'jobs',
    'Infrastructure':'infra',
    'Climate & Environment':'climate'
  };
  const SECTOR_DOMAINS = Object.keys(DOMAIN_SECTOR);
  const CLASS_LABELS = {
    impact:'Impact Indicator',
    subprogramme:'Subprogramme Indicator',
    'non-subprogramme':'Non-Subprogramme Indicator'
  };

  const DRIVER_NOTES = {
    'Capital Mobilization':'Driven by total envelope size and catalytic leverage.',
    'Financial Sustainability':'Driven by private mobilization and delivery capacity.',
    'Operations Efficiency':'Driven by delivery capacity and long horizons.',
    'Portfolio Quality':'Improves with conservatism, erodes with ambition.',
    'Governance & Safeguards':'Responds steadily to delivery capacity.',
    'Knowledge & Capability':'Grows with delivery capacity and large envelopes.',
    'Development Impact':'Tracks total beneficiaries projected by the mix.',
    'Inclusion':'Lifted by concessional share plus agriculture & enterprise spending.'
  };

  const STATUS_META = {
    'completed':{ label:'Completed', color:'#0078d4', bg:'#eff6fc' },
    'on-track' :{ label:'On Track',  color:'#107c10', bg:'#dff6dd' },
    'at-risk'  :{ label:'At Risk',   color:'#ca5010', bg:'#fdf3ec' },
    'behind'   :{ label:'Behind',    color:'#d13438', bg:'#fdf3f4' }
  };

  const HORIZON_FACTOR = { 1:0.55, 3:1.0, 5:1.4, 10:1.8 };

  const RISK_CFG = {
    conservative:{ eff:0.82, lev:0.85, quality:6 },
    balanced:{ eff:1.0, lev:1.0, quality:-2 },
    ambitious:{ eff:1.16, lev:1.28, quality:-12 }
  };

  const REGION_NAMES = {
    'east-africa':'East Africa (EAC)',
    'west-africa':'West Africa (ECOWAS)',
    'southern-africa':'Southern Africa (SADC)',
    'horn-of-africa':'Horn of Africa (HOA)'
  };

  const BRANCH_COLORS = ['#118dff','#038387','#e66c37','#6b007b','#107c10','#d9b300','#a21942','#00689d','#dd1367','#fd6925','#56c02b','#12239e','#ca5010','#4c9f38','#5b2d8e'];

  const SDG_COLORS = {1:'#E5243B',2:'#DDA63A',3:'#4C9F38',4:'#C5192D',5:'#FF3A21',6:'#26BDE2',7:'#FCC30B',8:'#A21942',9:'#FD6925',10:'#DD1367',11:'#FD9D24',12:'#BF8B2E',13:'#3F7E44',14:'#0A97D9',15:'#56C02B',16:'#00689D',17:'#19486A'};

  const STORE_KEY = 'wb-pow-sim-scenario-v1';
  const ACHV_KEY = 'wb-pow-sim-achievements-v1';

  const CODE_ADJ = {
    energy:['Solar','Geothermal','Rift','Photon','Turbine'],
    water:['Azure','Hydro','Aquifer','Monsoon','Tidal'],
    agri:['Harvest','Terrace','Seedling','Amber','Grain'],
    health:['Vital','Neonatal','Lifeline','Wellness','Guardian'],
    jobs:['Enterprise','Foundry','Ledger','Prosperity','Workshop'],
    infra:['Corridor','Backbone','Viaduct','Keystone','Gantry'],
    climate:['Mangrove','Carbon','Evergreen','Savanna','Canopy']
  };
  const CODE_NOUN = {
    conservative:['Protocol','Compact','Anchor','Covenant'],
    balanced:['Horizon','Equation','Symphony','Concord'],
    ambitious:['Supernova','Moonshot','Big Bang','Blitz']
  };

  const PRESETS = {
    balanced:{ label:'Balanced Impact',        alloc:{energy:30,water:15,agri:15,health:10,jobs:10,infra:10,climate:10}, inst:{conc:45,eq:20,priv:35}, horizon:3, risk:'balanced',     capacity:80, regions:['east-africa','west-africa','southern-africa','horn-of-africa'] },
    climate: { label:'Climate Max',            alloc:{energy:35,water:0,agri:0,health:0,jobs:0,infra:5,climate:60},      inst:{conc:30,eq:25,priv:45}, horizon:5, risk:'ambitious',    capacity:85, regions:['east-africa','horn-of-africa'] },
    food:    { label:'Food Security First',    alloc:{energy:0,water:15,agri:55,health:5,jobs:10,infra:0,climate:15},    inst:{conc:60,eq:10,priv:30}, horizon:3, risk:'balanced',     capacity:80, regions:['east-africa','horn-of-africa'] },
    human:   { label:'Human Capital',          alloc:{energy:5,water:15,agri:10,health:45,jobs:20,infra:5,climate:0},    inst:{conc:65,eq:10,priv:25}, horizon:5, risk:'conservative', capacity:90, regions:['east-africa','west-africa'] },
    infra:   { label:'Infrastructure Blitz',   alloc:{energy:30,water:10,agri:0,health:0,jobs:10,infra:45,climate:5},    inst:{conc:35,eq:25,priv:40}, horizon:5, risk:'ambitious',    capacity:75, regions:['east-africa','west-africa','southern-africa'] },
    jobs:    { label:'Jobs & Enterprise',      alloc:{energy:10,water:5,agri:10,health:10,jobs:50,infra:15,climate:0},   inst:{conc:40,eq:25,priv:35}, horizon:3, risk:'balanced',     capacity:85, regions:['west-africa','east-africa'] }
  };

  const ACHIEVEMENTS = [
    { id:'first-steps',  icon:'flag',                name:'First Allocation', desc:'Deploy your first capital envelope.', test:m=>m.total>0 },
    { id:'big-spender',  icon:'diamond',             name:'Whale Watch',      desc:'Push the envelope beyond $500M.', test:m=>m.total>=500 },
    { id:'crowd-puller', icon:'attractions',         name:'Crowd-Puller',     desc:'Mobilize over $1.5B in private capital.', test:m=>m.privateM>=1500 },
    { id:'carbon-killer',icon:'co2',                 name:'Carbon Killer',    desc:'Abate 2M tonnes of CO2e per year.', test:m=>m.co2>=2000000 },
    { id:'people-person',icon:'diversity_3',         name:'People Person',    desc:'Reach 12M beneficiaries at horizon.', test:m=>m.ben>=12 },
    { id:'sdg-supremacy',icon:'military_tech',       name:'SDG Supremacy',    desc:'Project portfolio average attainment at 100%+.', test:m=>avgProj(m)>=100 },
    { id:'all-aboard',   icon:'group_work',          name:'All Aboard',       desc:'Spread capital across all seven sectors.', test:m=>SECTORS.every(s=>m.alloc[s.key]>0) },
    { id:'laser-focus',  icon:'center_focus_strong', name:'Laser Focus',      desc:'Put 90%+ of the envelope into a single sector.', test:m=>m.total>0 && Math.max.apply(null, SECTORS.map(s=>m.shares[s.key]))>=0.9 },
    { id:'safe-hands',   icon:'shield',              name:'Safe Hands',       desc:'Stay conservative with every subprogramme domain at 85%+.', test:m=>state.risk==='conservative' && m.projections.filter(p=>DOMAIN_SECTOR[p.ind.domain]).every(p=>p.proj>=85) },
    { id:'dice-roller',  icon:'casino',              name:'Feeling Lucky',    desc:'Roll the Surprise Me dice.', manual:true }
  ];

  const state = {
    horizon:3,
    risk:'balanced',
    regions:['east-africa','west-africa','southern-africa','horn-of-africa'],
    fClass:'all', fStatus:'all', fDomain:'all', q:'', sort:'proj-desc', barMode:'indicators',
    tab:'bars',
    mmFocus:null,
    mm:{ k:1, tx:0, ty:0 }
  };

  let model = null;
  const prevHud = {};
  let unlocked = loadUnlocked();

  function $(id){ return document.getElementById(id); }
  function clamp(v,a,b){ return Math.min(b,Math.max(a,v)); }
  function trunc(s,n){ return s.length>n ? s.slice(0,n-1)+'…' : s; }
  function avgProj(m){ return m.projections.reduce((a,p)=>a+p.proj,0)/m.projections.length; }

  function fmtMoney(m){ return m>=1000 ? '$'+(m/1000).toFixed(2)+'B' : '$'+Math.round(m)+'M'; }
  function fmtCo2(n){ return n>=1e6 ? (n/1e6).toFixed(2)+' Mt/yr' : Math.round(n/1000)+'k t/yr'; }
  function fmtBen(n){ return n.toFixed(2)+'M'; }
  function fmtJobs(k){ return k>=1000 ? (k/1000).toFixed(1)+'M' : k+'k'; }
  function statusFor(p){ return p>=100?'completed':p>=85?'on-track':p>=70?'at-risk':'behind'; }

  function showToast(msg){
    const c=$('toast-root'); if(!c) return;
    const t=document.createElement('div');
    t.className='toast';
    t.innerHTML='<span>'+msg+'</span>';
    c.appendChild(t);
    setTimeout(()=>t.remove(),3800);
  }

  function countUp(id, to, fmt){
    const el=$(id); if(!el) return;
    const from = prevHud[id] !== undefined ? prevHud[id] : to;
    prevHud[id]=to;
    if(from===to){ el.textContent=fmt(to); return; }
    const t0=performance.now(), dur=450;
    function frame(t){
      const p=Math.min(1,(t-t0)/dur);
      const e=1-Math.pow(1-p,3);
      el.textContent=fmt(from+(to-from)*e);
      if(p<1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function hashCode(str){
    let h=0;
    for(let i=0;i<str.length;i++){ h=((h<<5)-h+str.charCodeAt(i))|0; }
    return Math.abs(h);
  }

  function compareIndicatorIds(a, b){
    const key = id => {
      const impact = id.match(/^I(\d+)$/);
      if(impact) return [0, Number(impact[1]), 0];
      const nonSubprogramme = id.match(/^NS(\d+)$/);
      if(nonSubprogramme) return [2, Number(nonSubprogramme[1]), 0];
      const subprogramme = id.match(/^(\d+)\.(\d+)$/);
      if(subprogramme) return [1, Number(subprogramme[1]), Number(subprogramme[2])];
      return [3, 0, 0];
    };
    const left=key(a), right=key(b);
    return left[0]-right[0] || left[1]-right[1] || left[2]-right[2];
  }

  function loadUnlocked(){
    try{ return new Set(JSON.parse(localStorage.getItem(ACHV_KEY)||'[]')); }catch(e){ return new Set(); }
  }
  function saveUnlocked(){
    try{ localStorage.setItem(ACHV_KEY, JSON.stringify(Array.from(unlocked))); }catch(e){}
  }

  function buildSectorSliders(){
    $('sector-sliders').innerHTML = SECTORS.map(s=>`
      <div class="slider-container">
        <div class="slider-label-row">
          <span class="sec-name"><span class="material-symbols-outlined icon-sm" style="color:${s.color}">${s.icon}</span>${s.label}</span>
          <span style="font-family:var(--font-mono); color:${s.color}" id="val-${s.key}">$${DEFAULT_ALLOC[s.key]}M</span>
        </div>
        <input type="range" min="0" max="150" step="5" value="${DEFAULT_ALLOC[s.key]}" class="custom-range-slider" data-sector="${s.key}" id="slide-${s.key}" aria-label="${s.label} allocation" />
        <div class="slider-sub">
          <div class="share-track"><div class="share-fill" id="sh-${s.key}" style="background:${s.color}; width:${DEFAULT_ALLOC[s.key]}%"></div></div>
          <span class="share-pct" id="shp-${s.key}">${DEFAULT_ALLOC[s.key]}% of envelope</span>
        </div>
      </div>`).join('');
  }

  function populateDomainSelect(){
    const domains=[...new Set(INDS.map(i=>i.domain))].sort();
    const sel=$('res-domain');
    domains.forEach(d=>{
      const o=document.createElement('option');
      o.value=d; o.textContent=d;
      sel.appendChild(o);
    });
  }

  function persist(){
    try{
      const alloc={};
      SECTORS.forEach(s=>alloc[s.key]=+$('slide-'+s.key).value);
      localStorage.setItem(STORE_KEY, JSON.stringify({
        alloc,
        inst:{ conc:+$('inst-conc').value, eq:+$('inst-eq').value, priv:+$('inst-priv').value },
        horizon:state.horizon, risk:state.risk, capacity:+$('cap-slide').value, regions:state.regions
      }));
    }catch(e){}
  }

  function loadSaved(){
    try{
      const raw=localStorage.getItem(STORE_KEY);
      if(!raw) return false;
      const s=JSON.parse(raw);
      SECTORS.forEach(sec=>{ if(s.alloc && s.alloc[sec.key]!==undefined) $('slide-'+sec.key).value=s.alloc[sec.key]; });
      if(s.inst){ $('inst-conc').value=s.inst.conc; $('inst-eq').value=s.inst.eq; $('inst-priv').value=s.inst.priv; }
      if(s.horizon) state.horizon=s.horizon;
      if(s.risk) state.risk=s.risk;
      if(s.capacity) $('cap-slide').value=s.capacity;
      if(Array.isArray(s.regions) && s.regions.length) state.regions=s.regions.slice();
      return true;
    }catch(e){ return false; }
  }

  function computeModel(){
    const alloc={}; let total=0;
    SECTORS.forEach(s=>{ alloc[s.key]=+$('slide-'+s.key).value; total+=alloc[s.key]; });
    const shares={};
    SECTORS.forEach(s=>shares[s.key]= total>0 ? alloc[s.key]/total : 0);

    const cw=+$('inst-conc').value, ew=+$('inst-eq').value, pw=+$('inst-priv').value;
    const iw=(cw+ew+pw)||1;
    const cN=cw/iw, eN=ew/iw, pN=pw/iw;

    const H=HORIZON_FACTOR[state.horizon];
    const risk=RISK_CFG[state.risk];
    const cap=+$('cap-slide').value;
    const capF=0.62+(cap/100)*0.48;
    const regionBonus=1+(4-state.regions.length)*0.04;
    const eff=H*risk.eff*capF*regionBonus;
    const scale= total>0 ? Math.min(1.45, Math.sqrt(total/250)) : 0;

    let avgLev=0, co2Raw=0, benRaw=0, jobsRaw=0;
    SECTORS.forEach(s=>{
      avgLev+=shares[s.key]*s.lev;
      co2Raw+=alloc[s.key]*s.co2;
      benRaw+=alloc[s.key]*s.ben;
      jobsRaw+=alloc[s.key]*s.jobs;
    });

    const multiplier= total>0 ? avgLev*(0.45+pN*1.55)*risk.lev : 0;
    const privateM=Math.round(total*multiplier);
    const co2=Math.round(co2Raw*(0.7+state.horizon*0.15));
    const ben=+(benRaw*(0.6+state.horizon*0.2)).toFixed(2);
    const jobsK=Math.round(jobsRaw);

    const projections=INDS.map(ind=>{
      let gain;
      if(DOMAIN_SECTOR[ind.domain]){
        gain=Math.round(shares[DOMAIN_SECTOR[ind.domain]]*eff*scale*70);
      }else{
        let g=0;
        switch(ind.domain){
          case 'Capital Mobilization': g=(total/650)*16+Math.max(0,multiplier-2.4)*7; break;
          case 'Financial Sustainability': g=(privateM/950)*13+(capF-1)*22; break;
          case 'Operations Efficiency': g=(capF-1)*44+(state.horizon>=5?4:0); break;
          case 'Portfolio Quality': g=risk.quality+(capF-1)*10; break;
          case 'Governance & Safeguards': g=2+(capF-1)*16; break;
          case 'Knowledge & Capability': g=2+(capF-1)*32+(total>380?3:0); break;
          case 'Development Impact': g=Math.min(30,ben*2.1); break;
          case 'Inclusion': g=cN*16+(shares.agri+shares.jobs)*22; break;
        }
        g*=(0.5+H*0.5);
        gain=clamp(Math.round(g),-20,34);
      }
      const proj=clamp(ind.progress+gain,2,128);
      return { ind, gain, proj, status:statusFor(proj) };
    });

    return { alloc,total,shares,cN,eN,pN,multiplier,privateM,co2,ben,jobsK,capF,regionBonus,projections };
  }

  function filteredList(){
    const q=state.q.toLowerCase().trim();
    const list=model.projections.filter(p=>{
      const i=p.ind;
      return (state.fClass==='all'||i.cls===state.fClass)
        && (state.fStatus==='all'||p.status===state.fStatus)
        && (state.fDomain==='all'||i.domain===state.fDomain)
        && (!q || [i.name,i.id,i.domain,i.method,i.owner].join(' ').toLowerCase().includes(q));
    });
    const s=state.sort;
    list.sort((a,b)=>
      s==='proj-desc' ? b.proj-a.proj :
      s==='delta-desc'? b.gain-a.gain :
      s==='name'      ? a.ind.name.localeCompare(b.ind.name) :
                        compareIndicatorIds(a.ind.id,b.ind.id));
    return list;
  }

  function renderConfig(m){
    SECTORS.forEach(s=>{
      const v=m.alloc[s.key];
      $('val-'+s.key).textContent='$'+v+'M';
      const pct=m.total>0 ? Math.round(v/m.total*100) : 0;
      $('sh-'+s.key).style.width=pct+'%';
      $('shp-'+s.key).textContent=pct+'% of envelope';
    });
    $('iv-conc').textContent=$('inst-conc').value+'%';
    $('iv-eq').textContent=$('inst-eq').value+'%';
    $('iv-priv').textContent=$('inst-priv').value+'%';
    [['ip-conc',m.cN],['ip-eq',m.eN],['ip-priv',m.pN]].forEach(pair=>{
      $(pair[0]).style.width=(pair[1]*100)+'%';
      $(pair[0]).textContent=pair[1]>=0.14 ? Math.round(pair[1]*100)+'%' : '';
    });
    document.querySelectorAll('#seg-horizon button').forEach(b=>b.classList.toggle('active', +b.dataset.h===state.horizon));
    document.querySelectorAll('#seg-risk button').forEach(b=>b.classList.toggle('active', b.dataset.risk===state.risk));
    $('iv-cap').textContent=$('cap-slide').value+'%';
    document.querySelectorAll('#region-chips .chip').forEach(c=>c.classList.toggle('active', state.regions.includes(c.dataset.region)));
  }

  function renderHud(m){
    countUp('hud-total', m.total, v=>fmtMoney(v));
    countUp('hud-private', m.privateM, v=>fmtMoney(v));
    countUp('hud-mult', m.multiplier, v=>v.toFixed(1)+'x');
    countUp('hud-co2', m.co2, v=>fmtCo2(v));
    countUp('hud-ben', m.ben, v=>fmtBen(v));
    countUp('hud-jobs', m.jobsK, v=>fmtJobs(Math.round(v)));
    const foot=$('hud-total-foot');
    if(m.total===0){ foot.textContent='No capital allocated'; foot.style.color='#f87171'; }
    else { foot.textContent='IDA concessional base deployed'; foot.style.color=''; }
    $('hud-mult-foot').textContent = m.total===0 ? 'Awaiting allocation' : 'Blended leverage ratio';
  }

  function updateCodename(m){
    let dom='energy', best=-1;
    SECTORS.forEach(s=>{ if(m.shares[s.key]>best){ best=m.shares[s.key]; dom=s.key; } });
    const seed=hashCode(JSON.stringify([m.alloc, [$('inst-conc').value,$('inst-eq').value,$('inst-priv').value], state.horizon, state.risk, $('cap-slide').value, state.regions]));
    const adj = best<=0 ? {k:'Blank'} : null;
    const adjWord = adj ? 'Blank' : CODE_ADJ[dom][seed%CODE_ADJ[dom].length];
    const noun = CODE_NOUN[state.risk][(seed>>3)%CODE_NOUN[state.risk].length];
    $('scenario-codename').textContent = m.total===0
      ? 'OPERATION: EMPTY ENVELOPE'
      : 'OPERATION '+adjWord.toUpperCase()+' '+noun.toUpperCase()+' · '+fmtMoney(m.total)+' @ '+state.horizon+'YR';
  }

  function renderAchievements(){
    const row=$('achv-row');
    row.innerHTML='<div class="section-label" style="margin-bottom:8px"><span class="material-symbols-outlined icon-sm" style="color:#d9b300">emoji_events</span> Scenario Achievements · '+unlocked.size+'/'+ACHIEVEMENTS.length+' unlocked <span style="color:var(--clr-ink-muted); font-weight:600; margin-left:6px">hover for how to earn</span></div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap">'
      + ACHIEVEMENTS.map(a=>{
          const got=unlocked.has(a.id);
          return '<span class="achv-chip'+(got?' got':'')+'" title="'+a.desc+'"><span class="material-symbols-outlined icon-sm">'+a.icon+'</span>'+a.name+'</span>';
        }).join('')
      +'</div>';
  }

  function checkAchievements(m){
    ACHIEVEMENTS.forEach(a=>{
      if(a.manual || unlocked.has(a.id)) return;
      if(a.test(m)){
        unlocked.add(a.id);
        saveUnlocked();
        showToast('<span class="material-symbols-outlined icon-sm" style="vertical-align:middle;color:#ffd700">emoji_events</span> Achievement unlocked: <strong>&nbsp;'+a.name+'</strong>');
        confetti(150);
        renderAchievements();
      }
    });
  }

  let confettiCanvas=null, confettiParts=[], confettiRunning=false;
  function confetti(n){
    if(!confettiCanvas){
      confettiCanvas=document.createElement('canvas');
      confettiCanvas.className='confetti-canvas';
      document.body.appendChild(confettiCanvas);
    }
    const c=confettiCanvas, ctx=c.getContext('2d');
    c.width=innerWidth; c.height=innerHeight;
    const colors=['#118dff','#107c10','#d9b300','#e66c37','#6b007b','#26bde2'];
    for(let i=0;i<n;i++){
      confettiParts.push({
        x:innerWidth/2+(Math.random()-0.5)*260,
        y:innerHeight*0.32,
        vx:(Math.random()-0.5)*11,
        vy:-(Math.random()*13+4),
        g:0.34,
        s:Math.random()*7+5,
        r:Math.random()*Math.PI,
        vr:(Math.random()-0.5)*0.28,
        col:colors[i%colors.length],
        life:110
      });
    }
    if(!confettiRunning){ confettiRunning=true; requestAnimationFrame(stepConfetti); }
  }
  function stepConfetti(){
    const c=confettiCanvas, ctx=c.getContext('2d');
    ctx.clearRect(0,0,c.width,c.height);
    confettiParts=confettiParts.filter(p=>--p.life>0 && p.y<c.height+40);
    confettiParts.forEach(p=>{
      p.x+=p.vx; p.vy+=p.g; p.y+=p.vy; p.r+=p.vr;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.r);
      ctx.fillStyle=p.col;
      ctx.globalAlpha=Math.min(1,p.life/40);
      ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);
      ctx.restore();
    });
    if(confettiParts.length){ requestAnimationFrame(stepConfetti); }
    else { confettiRunning=false; ctx.clearRect(0,0,c.width,c.height); }
  }

  function renderBrief(m){
    const card=$('brief-card');
    card.style.display='block';
    if(m.total===0){
      card.innerHTML='<div class="section-label"><span class="material-symbols-outlined icon-sm">auto_awesome</span> Executive Mission Brief</div><p class="brief-body">The envelope is empty. Fund a few sectors on the left and this briefing will write itself.</p>';
      return;
    }
    const sorted=[...m.projections].sort((a,b)=>b.gain-a.gain);
    const top=sorted[0], worst=sorted[sorted.length-1];
    const statuses={ completed:0,'on-track':0,'at-risk':0,'behind':0 };
    m.projections.forEach(p=>statuses[p.status]++);
    const anchors=SECTORS.filter(s=>m.shares[s.key]>=0.25).map(s=>s.label);
    const tone=m.multiplier>=4?'an aggressive leverage posture':m.multiplier>=3?'a healthy blended balance':'a cautious, grant-heavy stance';
    const regionTxt=state.regions.length===4?'pan-African coverage':state.regions.length===1?'a single-region bet on '+REGION_NAMES[state.regions[0]]:state.regions.length+' focused regions ('+state.regions.map(r=>REGION_NAMES[r]).join(', ')+')';
    card.innerHTML='<div class="section-label"><span class="material-symbols-outlined icon-sm">auto_awesome</span> Executive Mission Brief <span style="color:var(--clr-ink-muted); font-weight:600">&bull; auto-generated</span></div>'
      +'<p class="brief-body">Deploying <strong>'+fmtMoney(m.total)+'</strong> across '+regionTxt+' with '+tone+', the facility crowds in <strong style="color:var(--wb-blue)">'+fmtMoney(m.privateM)+'</strong> of private capital at a <strong>'+m.multiplier.toFixed(1)+'x</strong> catalytic multiplier. '
      +(anchors.length?'With '+anchors.join(' & ')+' as the anchor thesis, ':'')
      +'the simulation lifts <strong style="color:var(--clr-success)">'+top.ind.name+'</strong> most (+'+top.gain+' pts to '+top.proj+'%'
      +(statuses.completed?', '+statuses.completed+' indicator'+(statuses.completed>1?'s':'')+' reaching full completion':'')
      +'), while <strong style="color:'+(worst.gain<0?'var(--clr-danger)':'var(--clr-ink-secondary)')+'">'+worst.ind.name+'</strong> '
      +(worst.gain<0?('slips '+Math.abs(worst.gain)+' pts under the chosen risk posture'):('gains least (+'+worst.gain+' pts)'))
      +'. Annual CO2e abatement reaches <strong style="color:var(--clr-success)">'+fmtCo2(m.co2)+'</strong>, benefiting <strong>'+fmtBen(m.ben)+'</strong> people with roughly <strong>'+fmtJobs(m.jobsK)+'</strong> direct jobs created.</p>';
  }

  function renderBars(){
    const list=filteredList();
    $('res-count').textContent=list.length+' / '+INDS.length+' indicators shown';
    if(state.barMode==='indicators'){
      $('bars-list').style.display='block';
      $('bars-domains').style.display='none';
      $('bars-list').innerHTML=list.length?list.map(p=>{
        const i=p.ind, meta=STATUS_META[p.status];
        const w=Math.min(100,(p.proj/130)*100);
        const dc=p.gain>0?'delta-up':p.gain<0?'delta-down':'delta-flat';
        const arrow=p.gain>0?'▲ +':p.gain<0?'▼ ':'• ';
        return '<div class="bar-row">'
          +'<div class="bar-meta"><span class="bar-id">'+i.id+' · '+trunc(i.domain,30)+'</span><span class="bar-nm" title="'+i.name+'">'+i.name+'</span></div>'
          +'<div class="bar-track"><div class="bar-fill" style="width:'+w+'%; background:'+meta.color+'"></div><div class="bar-target-mark" style="left:'+(100/130*100)+'%"></div></div>'
          +'<div class="bar-val" style="color:'+meta.color+'">'+p.proj+'%</div>'
          +'<div class="bar-delta '+dc+'">'+arrow+Math.abs(p.gain)+'</div>'
          +'</div>';
      }).join(''):'<div style="padding:48px;text-align:center;color:var(--clr-ink-muted)">No indicators match the current filters.</div>';
    }else{
      $('bars-list').style.display='none';
      $('bars-domains').style.display='block';
      const byDom={};
      list.forEach(p=>{ (byDom[p.ind.domain]=byDom[p.ind.domain]||[]).push(p.proj); });
      const rows=Object.keys(byDom).sort().map(d=>({ d, n:byDom[d].length, avg:Math.round(byDom[d].reduce((a,b)=>a+b,0)/byDom[d].length) }));
      const maxH=230;
      $('bars-domains').innerHTML=rows.length
        ?'<div class="domain-cols">'+rows.map(r=>{
            const meta=STATUS_META[statusFor(r.avg)];
            const h=Math.max(4,Math.round((r.avg/130)*maxH));
            return '<div class="domain-col" title="'+r.d+' — '+r.n+' indicators, average projected attainment '+r.avg+'%"><div class="domain-col-bar" style="height:'+h+'px;background:'+meta.color+'"><span>'+r.avg+'%</span></div></div>';
          }).join('')+'</div>'
          +'<div class="domain-labels">'+rows.map(r=>'<span>'+r.d+'</span>').join('')+'</div>'
        :'<div style="padding:48px;text-align:center;color:var(--clr-ink-muted)">No indicators match the current filters.</div>';
    }
  }

  function renderLine(){
    const cur=model.projections.reduce((a,p)=>a+p.ind.progress,0)/model.projections.length;
    const end=model.projections.reduce((a,p)=>a+p.proj,0)/model.projections.length;
    const improved=model.projections.filter(p=>p.gain>0).length;
    const declined=model.projections.filter(p=>p.gain<0).length;
    const flat=model.projections.length-improved-declined;
    $('line-stats').innerHTML=[
      ['Average Today', cur.toFixed(1)+'%', '#605e5c'],
      ['Projected Average', end.toFixed(1)+'%', end>=cur?'#107c10':'#d13438'],
      ['Improved', improved+' ▲', '#107c10'],
      ['Declined', declined+' ▼', declined?'#d13438':'#605e5c'],
      ['Unchanged', flat+' •', '#605e5c']
    ].map(row=>'<div class="pbi-kpi-block" style="min-width:130px"><div class="pbi-kpi-label">'+row[0]+'</div><div style="font-family:var(--font-metric);font-size:1.25rem;font-weight:700;color:'+row[2]+'">'+row[1]+'</div></div>').join('');

    const N=9, vals=[];
    for(let t=0;t<N;t++){
      const x=t/(N-1);
      const ease=1-Math.pow(1-x,3);
      const wob=(t>0&&t<N-1)?Math.sin(t*2.2)*0.7:0;
      vals.push(cur+(end-cur)*ease+wob);
    }
    const lo=Math.floor((Math.min(cur,end)-8)/10)*10;
    const hi=Math.ceil((Math.max(cur,end)+8)/10)*10;
    const W=780,Ht=320,L=52,R=18,T=18,B=36;
    const px=i=>L+i*((W-L-R)/(N-1));
    const py=v=>T+(Ht-T-B)*(1-(v-lo)/(hi-lo));
    const stepQ=(hi-lo)/4;
    let grid='';
    for(let k=0;k<=4;k++){
      const tv=lo+stepQ*k;
      grid+='<line x1="'+L+'" y1="'+py(tv)+'" x2="'+(W-R)+'" y2="'+py(tv)+'" stroke="#ececec"/>'
        +'<text x="'+(L-8)+'" y="'+(py(tv)+3)+'" text-anchor="end" font-size="10" fill="#a19f9d" font-family="Roboto Mono">'+Math.round(tv)+'%</text>';
    }
    let xlab='';
    for(let t=0;t<N;t++) xlab+='<text x="'+px(t)+'" y="'+(Ht-B+18)+'" text-anchor="middle" font-size="9.5" fill="#a19f9d">'+(t===0?'Now':'+'+t+'Q')+'</text>';
    const pts=vals.map((v,i)=>px(i).toFixed(1)+','+py(v).toFixed(1));
    const area='M '+pts[0]+' L '+pts.join(' L ')+' L '+px(N-1)+','+(Ht-B)+' L '+px(0)+','+(Ht-B)+' Z';
    const lineCol=end>=cur?'#107c10':'#d13438';
    $('line-chart').innerHTML='<svg viewBox="0 0 '+W+' '+Ht+'" style="width:100%;display:block">'
      +'<defs><linearGradient id="lc-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+lineCol+'" stop-opacity="0.22"/><stop offset="100%" stop-color="'+lineCol+'" stop-opacity="0.02"/></linearGradient></defs>'
      +grid
      +'<line x1="'+L+'" y1="'+py(100)+'" x2="'+(W-R)+'" y2="'+py(100)+'" stroke="#d13438" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.65"/>'
      +'<text x="'+(W-R)+'" y="'+(py(100)-5)+'" text-anchor="end" font-size="9.5" fill="#d13438" font-weight="700">TARGET 100%</text>'
      +'<path d="'+area+'" fill="url(#lc-fill)"/>'
      +'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+lineCol+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
      +vals.map((v,i)=>'<circle cx="'+px(i)+'" cy="'+py(v)+'" r="'+(i===N-1?5:3.4)+'" fill="#ffffff" stroke="'+lineCol+'" stroke-width="2"/>').join('')
      +xlab
      +'</svg>';
  }

  function polar(cx,cy,r,a){ return [cx+r*Math.cos(a), cy+r*Math.sin(a)]; }
  function ringSlice(cx,cy,R,r,a0,a1){
    const span=a1-a0;
    if(span>=Math.PI*2-0.0001){
      const half=Math.PI;
      return ringSlice(cx,cy,R,r,a0,a0+half)+' '+ringSlice(cx,cy,R,r,a0+half,a0+span);
    }
    const large=span>Math.PI?1:0;
    const p0=polar(cx,cy,R,a0), p1=polar(cx,cy,R,a1), pi1=polar(cx,cy,r,a1), pi0=polar(cx,cy,r,a0);
    return 'M '+p0[0].toFixed(2)+' '+p0[1].toFixed(2)
      +' A '+R+' '+R+' 0 '+large+' 1 '+p1[0].toFixed(2)+' '+p1[1].toFixed(2)
      +' L '+pi1[0].toFixed(2)+' '+pi1[1].toFixed(2)
      +' A '+r+' '+r+' 0 '+large+' 0 '+pi0[0].toFixed(2)+' '+pi0[1].toFixed(2)+' Z';
  }
  function donutSvg(slices,opts){
    opts=opts||{};
    const size=opts.size||176, thick=opts.thick||30;
    const c=size/2, R=c-2, r=R-thick;
    const totalVal=slices.reduce((a,s)=>a+s.value,0)||1;
    let a=-Math.PI/2, paths='';
    slices.forEach(s=>{
      const span=(s.value/totalVal)*Math.PI*2;
      paths+='<path d="'+ringSlice(c,c,R,r,a,a+span)+'" fill="'+s.color+'" stroke="#ffffff" stroke-width="1.5"><title>'+s.label+': '+(s.fmt?s.fmt(s.value):s.value)+' ('+Math.round(s.value/totalVal*100)+'%)</title></path>';
      a+=span;
    });
    const ct=opts.centerTop||'', cb=opts.centerSub||'';
    return '<svg class="donut-svg" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'">'+paths
      +'<text x="'+c+'" y="'+(cb?c:c+5)+'" text-anchor="middle" font-family="Barlow Semi Condensed" font-weight="700" font-size="19" fill="#002244">'+ct+'</text>'
      +(cb?'<text x="'+c+'" y="'+(c+17)+'" text-anchor="middle" font-family="Roboto Mono" font-size="8" letter-spacing="1" fill="#a19f9d">'+cb+'</text>':'')
      +'</svg>';
  }
  function donutCard(title,slices,opts,legendFmt){
    const totalVal=slices.reduce((a,s)=>a+s.value,0)||1;
    return '<div class="donut-card"><h4>'+title+'</h4><div class="donut-flex">'+donutSvg(slices,opts)
      +'<div class="donut-legend">'+slices.map(s=>'<div class="donut-leg-row"><span class="legend-swatch" style="background:'+s.color+'"></span>'+s.label+'<strong>'+(legendFmt?legendFmt(s.value):s.value)+' · '+Math.round(s.value/totalVal*100)+'%</strong></div>').join('')+'</div>'
      +'</div></div>';
  }

  function renderPies(){
    const secSlices=SECTORS.filter(s=>model.alloc[s.key]>0).map(s=>({label:s.label,value:model.alloc[s.key],color:s.color}));
    const pieCap=donutCard('Capital Allocation by Sector', secSlices.length?secSlices:[{label:'Unallocated',value:1,color:'#e0e0e0'}], {centerTop:fmtMoney(model.total), centerSub:'TOTAL ENVELOPE'}, v=>'$'+v+'M');

    const instSlices=[
      {label:'IDA Concessional', value:model.cN*100, color:'#002244'},
      {label:'PoW Indicators Equity', value:model.eN*100, color:'#118dff'},
      {label:'Private Commercial', value:model.pN*100, color:'#107c10'}
    ];
    const pieInst=donutCard('Blended Instrument Mix', instSlices, {centerTop:'STACK', centerSub:'NORMALIZED'}, v=>Math.round(v)+'%');

    const counts={completed:0,'on-track':0,'at-risk':0,'behind':0};
    model.projections.forEach(p=>counts[p.status]++);
    const stSlices=['completed','on-track','at-risk','behind'].map(k=>({label:STATUS_META[k].label,value:counts[k],color:STATUS_META[k].color}));
    const pieSt=donutCard('Projected Status Mix · All 41 Indicators', stSlices, {centerTop:'41', centerSub:'INDICATORS'}, v=>v+' ind.');

    const sdgCount={};
    model.projections.forEach(p=>(p.ind.sdgs||[]).forEach(g=>sdgCount[g]=(sdgCount[g]||0)+1));
    const sdgArr=Object.keys(sdgCount).map(Number).sort((a,b)=>sdgCount[b]-sdgCount[a]);
    const sdgSlices=sdgArr.slice(0,9).map(g=>({label:'SDG '+g,value:sdgCount[g],color:SDG_COLORS[g]}));
    const otherN=sdgArr.slice(9).reduce((a,g)=>a+sdgCount[g],0);
    if(otherN>0) sdgSlices.push({label:'Other SDGs',value:otherN,color:'#a19f9d'});
    const pieSdg=donutCard('SDG Footprint of the Framework', sdgSlices, {centerTop:String(sdgArr.length), centerSub:'SDGS TOUCHED'}, v=>v+' ind.');

    $('pie-grid').innerHTML=pieCap+pieInst+pieSt+pieSdg;
  }

  const MM_R1=235, MM_R2=475;

  function buildBranches(){
    const byDomain={};
    model.projections.forEach(p=>{ (byDomain[p.ind.domain]=byDomain[p.ind.domain]||[]).push(p); });
    const corp=Object.keys(byDomain).filter(d=>!SECTOR_DOMAINS.includes(d)).sort((a,b)=>byDomain[b].length-byDomain[a].length);
    return SECTOR_DOMAINS.concat(corp).map((name,idx)=>({ name, color:BRANCH_COLORS[idx%BRANCH_COLORS.length], items:byDomain[name]||[] }));
  }

  function applyMMTransform(){
    const vp=$('mm-vp');
    if(vp) vp.setAttribute('transform','translate('+state.mm.tx+' '+state.mm.ty+') scale('+state.mm.k+')');
  }

  function renderMap(){
    const svg=$('mm-svg');
    let vp=document.getElementById('mm-vp');
    if(!vp){
      svg.insertAdjacentHTML('beforeend','<defs><radialGradient id="mm-center-grad" cx="35%" cy="35%"><stop offset="0%" stop-color="#118dff"/><stop offset="100%" stop-color="#001428"/></radialGradient></defs><g id="mm-vp"></g>');
      vp=document.getElementById('mm-vp');
    }
    const branches=buildBranches();
    const matched=new Set(filteredList().map(p=>p.ind.id));
    const totalW=branches.reduce((a,b)=>a+b.items.length+0.55,0);
    const unit=(Math.PI*2*0.985)/totalW;
    let cursor=-Math.PI/2;
    let edges='', branchNodes='', leaves='';

    branches.forEach(br=>{
      const span=unit*(br.items.length+0.55);
      const mid=cursor+span/2;
      const bx=MM_R1*Math.cos(mid), by=MM_R1*Math.sin(mid);
      const pxo=-(by/MM_R1)*16, pyo=(bx/MM_R1)*16;
      edges+='<path d="M 0 0 Q '+(bx*0.62+pxo).toFixed(1)+' '+(by*0.62+pyo).toFixed(1)+' '+bx.toFixed(1)+' '+by.toFixed(1)+'" stroke="'+br.color+'" stroke-width="3.5" fill="none" opacity="0.55"/>';

      br.items.forEach((p,j)=>{
        const pad=unit*0.18;
        const la=cursor+pad+((j+0.5)/br.items.length)*(span-2*pad);
        const lx=MM_R2*Math.cos(la), ly=MM_R2*Math.sin(la);
        const cm=mid+(la-mid)*0.5;
        const cr=MM_R1+(MM_R2-MM_R1)*0.58;
        const cx=cr*Math.cos(cm), cy=cr*Math.sin(cm);
        edges+='<path d="M '+bx.toFixed(1)+' '+by.toFixed(1)+' Q '+cx.toFixed(1)+' '+cy.toFixed(1)+' '+lx.toFixed(1)+' '+ly.toFixed(1)+'" stroke="'+br.color+'" stroke-width="1.6" fill="none" opacity="0.42"/>';

        const dim=!matched.has(p.ind.id)?0.15:1;
        const meta=STATUS_META[p.status];
        const anchor=Math.cos(la)>0.08?'start':Math.cos(la)<-0.08?'end':'middle';
        const sel=state.mmFocus===p.ind.id;
        const txOff=anchor==='start'?13:anchor==='end'?-13:0;
        leaves+='<g class="mm-node" data-ind="'+p.ind.id+'" opacity="'+dim+'">'
          +'<circle cx="'+lx.toFixed(1)+'" cy="'+ly.toFixed(1)+'" r="'+(sel?11:7.5)+'" fill="'+meta.color+'" stroke="'+(sel?'#002244':br.color)+'" stroke-width="'+(sel?3:2.2)+'"/>'
          +'<text x="'+(lx+txOff).toFixed(1)+'" y="'+(ly+(Math.sin(la)<0?-6:14)).toFixed(1)+'" text-anchor="'+anchor+'" font-size="12.5" font-weight="'+(sel?800:600)+'" fill="'+(sel?'#002244':'#252423')+'">'+trunc(p.ind.name,34)+'</text>'
          +'<text x="'+(lx+txOff).toFixed(1)+'" y="'+(ly+(Math.sin(la)<0?7:27)).toFixed(1)+'" text-anchor="'+anchor+'" font-size="10" font-family="Roboto Mono" fill="#a19f9d">'+p.ind.id+' · '+p.proj+'%</text>'
          +'</g>';
      });

      const dimBr=!br.items.some(p=>matched.has(p.ind.id))?0.2:1;
      const lanch=Math.cos(mid)>0.08?'start':Math.cos(mid)<-0.08?'end':'middle';
      const lx2=(MM_R1+46)*Math.cos(mid), ly2=(MM_R1+46)*Math.sin(mid);
      branchNodes+='<g class="mm-node" data-domain="'+br.name+'" opacity="'+dimBr+'">'
        +'<circle cx="'+bx.toFixed(1)+'" cy="'+by.toFixed(1)+'" r="26" fill="'+br.color+'" stroke="#ffffff" stroke-width="3"/>'
        +'<text x="'+bx.toFixed(1)+'" y="'+(by+4.5).toFixed(1)+'" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">'+br.items.length+'</text>'
        +'<text x="'+lx2.toFixed(1)+'" y="'+ly2.toFixed(1)+'" text-anchor="'+lanch+'" font-size="13.5" font-weight="800" fill="'+br.color+'">'+br.name+'</text>'
        +'</g>';
      cursor+=span;
    });

    vp.innerHTML=edges+branchNodes+leaves
      +'<g><circle cx="0" cy="0" r="66" fill="url(#mm-center-grad)" stroke="#ffffff" stroke-width="3"/>'
      +'<text x="0" y="-8" text-anchor="middle" font-family="Barlow Semi Condensed" font-weight="700" font-size="21" fill="#ffffff">'+fmtMoney(model.total)+'</text>'
      +'<text x="0" y="8" text-anchor="middle" font-size="8" letter-spacing="1.5" fill="#8ec9ff">SCENARIO ENVELOPE</text>'
      +'<text x="0" y="24" text-anchor="middle" font-family="Roboto Mono" font-weight="700" font-size="11" fill="#38bdf8">'+model.multiplier.toFixed(1)+'x LEVERAGE</text></g>';

    applyMMTransform();
  }

  function bindMapControls(){
    const svg=$('mm-svg'), stage=$('mm-stage');

    svg.addEventListener('wheel',e=>{
      e.preventDefault();
      const rect=svg.getBoundingClientRect();
      const vb=svg.viewBox.baseVal;
      const sx=vb.width/rect.width;
      const mx=vb.x+(e.clientX-rect.left)*sx;
      const my=vb.y+(e.clientY-rect.top)*sx;
      const k2=clamp(state.mm.k*Math.exp(-e.deltaY*0.0012),0.45,3);
      state.mm.tx=mx-(mx-state.mm.tx)*(k2/state.mm.k);
      state.mm.ty=my-(my-state.mm.ty)*(k2/state.mm.k);
      state.mm.k=k2;
      applyMMTransform();
    },{passive:false});

    let drag=null;
    svg.addEventListener('pointerdown',e=>{
      drag={x:e.clientX,y:e.clientY,tx:state.mm.tx,ty:state.mm.ty};
      stage.classList.add('grabbing');
      try{ svg.setPointerCapture(e.pointerId); }catch(err){}
    });
    svg.addEventListener('pointermove',e=>{
      if(!drag) return;
      const rect=svg.getBoundingClientRect();
      const sx=svg.viewBox.baseVal.width/rect.width;
      state.mm.tx=drag.tx+(e.clientX-drag.x)*sx;
      state.mm.ty=drag.ty+(e.clientY-drag.y)*sx;
      applyMMTransform();
    });
    const endDrag=()=>{ drag=null; stage.classList.remove('grabbing'); };
    svg.addEventListener('pointerup',endDrag);
    svg.addEventListener('pointercancel',endDrag);

    const zoomCenter=f=>{
      const vb=svg.viewBox.baseVal;
      const mx=vb.x+vb.width/2, my=vb.y+vb.height/2;
      const k2=clamp(state.mm.k*f,0.45,3);
      state.mm.tx=mx-(mx-state.mm.tx)*(k2/state.mm.k);
      state.mm.ty=my-(my-state.mm.ty)*(k2/state.mm.k);
      state.mm.k=k2;
      applyMMTransform();
    };
    $('mm-zoom-in').addEventListener('click',()=>zoomCenter(1.3));
    $('mm-zoom-out').addEventListener('click',()=>zoomCenter(1/1.3));
    $('mm-zoom-reset').addEventListener('click',()=>{ state.mm={k:1,tx:0,ty:0}; applyMMTransform(); });

    svg.addEventListener('click',e=>{
      const leaf=e.target.closest('[data-ind]');
      if(leaf){
        const id=leaf.getAttribute('data-ind');
        state.mmFocus=state.mmFocus===id?null:id;
        renderMap(); renderDetail();
        return;
      }
      const dom=e.target.closest('[data-domain]');
      if(dom){
        state.fDomain=dom.getAttribute('data-domain');
        $('res-domain').value=state.fDomain;
        refreshFiltered();
        setTab('bars');
        showToast('Filtered lab to domain: '+state.fDomain);
      }
    });

    const tip=$('global-tooltip');
    svg.addEventListener('mousemove',e=>{
      const leaf=e.target.closest('[data-ind]');
      const dom=e.target.closest('[data-domain]');
      let html='';
      if(leaf){
        const p=model.projections.find(x=>x.ind.id===leaf.getAttribute('data-ind'));
        html='<strong>'+p.ind.name+'</strong><br>'+p.ind.id+' · '+STATUS_META[p.status].label+'<br>Attainment '+p.ind.progress+'% → <strong>'+p.proj+'%</strong> ('+(p.gain>=0?'+':'')+p.gain+')';
      }else if(dom){
        html=dom.getAttribute('data-domain');
      }
      if(html){
        tip.innerHTML=html;
        tip.style.display='block';
        tip.style.left=(e.clientX+14)+'px';
        tip.style.top=(e.clientY+14)+'px';
      }else{
        tip.style.display='none';
      }
    });
    svg.addEventListener('mouseleave',()=>{ tip.style.display='none'; });
  }

  function sparkSvg(values,color,w,h){
    w=w||250; h=h||54;
    const max=Math.max.apply(null,values), min=Math.min.apply(null,values);
    const range=(max-min)||1;
    const pts=values.map((v,i)=>[(i*(w-8))/(values.length-1)+4, h-6-((v-min)/range)*(h-14)]);
    const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
    const last=pts[pts.length-1];
    return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" style="max-width:100%"><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="2.4" stroke-linecap="round"/><circle cx="'+last[0]+'" cy="'+last[1]+'" r="3.6" fill="'+color+'"/></svg>';
  }

  function renderDetail(){
    const box=$('mm-detail');
    if(!state.mmFocus){
      box.innerHTML='<div style="text-align:center;padding:32px 8px;color:var(--clr-ink-muted)">'
        +'<span class="material-symbols-outlined" style="font-size:42px">touch_app</span>'
        +'<div style="font-family:var(--font-display);font-weight:800;margin-top:8px;color:var(--clr-ink-secondary)">Select any indicator node</div>'
        +'<div style="font-size:11.5px;margin-top:4px;line-height:1.5">Click a dot on the mind map to open its forecast dossier. Click again to deselect. Click a colored domain bubble to filter the whole lab.</div></div>';
      return;
    }
    const p=model.projections.find(x=>x.ind.id===state.mmFocus);
    const i=p.ind, meta=STATUS_META[p.status];
    const secKey=DOMAIN_SECTOR[i.domain];
    const driver=secKey
      ? 'Funded via the '+SECTORS.find(s=>s.key===secKey).label+' allocation (currently '+Math.round(model.shares[secKey]*100)+'% of the envelope).'
      : (DRIVER_NOTES[i.domain]||'');
    box.innerHTML='<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">'
      +'<span class="font-mono" style="font-size:11px;font-weight:800;color:var(--wb-blue)">'+i.id+'</span>'
      +'<span class="badge" style="background:'+meta.bg+';color:'+meta.color+';border:1px solid '+meta.color+'33">'+meta.label+'</span></div>'
      +'<h4 style="font-family:var(--font-display);font-weight:800;font-size:1.05rem;color:var(--wb-navy);line-height:1.25;margin:0 0 4px">'+i.name+'</h4>'
      +'<div style="font-size:11px;color:var(--clr-ink-muted);margin-bottom:10px">'+CLASS_LABELS[i.cls]+' · '+i.domain+'</div>'
      +'<div style="display:flex;align-items:baseline;gap:8px;margin-bottom:2px;flex-wrap:wrap">'
      +'<span style="font-family:var(--font-metric);font-size:1.6rem;font-weight:700;color:var(--clr-ink-secondary)">'+i.progress+'%</span>'
      +'<span class="material-symbols-outlined" style="color:'+meta.color+'">east</span>'
      +'<span style="font-family:var(--font-metric);font-size:2rem;font-weight:800;color:'+meta.color+'">'+p.proj+'%</span>'
      +'<span class="bar-delta '+(p.gain>=0?'delta-up':'delta-down')+'" style="font-size:13px">'+(p.gain>=0?'+':'')+p.gain+' pts</span></div>'
      +sparkSvg(i.trend.concat([p.proj]), meta.color)
      +'<div class="pbi-kpi-block" style="margin-top:10px"><div class="pbi-kpi-label"><span class="material-symbols-outlined icon-sm" style="color:var(--pow-purple)">bolt</span> Scenario Driver</div><div style="font-size:11.5px;line-height:1.5;margin-top:3px">'+driver+'</div></div>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px">'
      +'<div class="pbi-kpi-block"><div class="pbi-kpi-label">Baseline</div><div class="font-mono" style="font-size:12px;font-weight:700">'+i.baseline+'</div></div>'
      +'<div class="pbi-kpi-block"><div class="pbi-kpi-label">Target</div><div class="font-mono" style="font-size:12px;font-weight:700;color:var(--wb-blue)">'+i.target+'</div></div>'
      +'<div class="pbi-kpi-block"><div class="pbi-kpi-label">Current</div><div class="font-mono" style="font-size:12px;font-weight:800">'+i.current+'</div></div>'
      +'<div class="pbi-kpi-block"><div class="pbi-kpi-label">Frequency</div><div style="font-size:11.5px;font-weight:700">'+i.frequency+'</div></div></div>'
      +'<p style="font-size:11px;color:var(--clr-ink-secondary);line-height:1.55;margin-top:10px">'+i.definition+'</p>'
      +'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:8px">'+(i.sdgs||[]).map(s=>'<span class="sdg-pill sdg-'+s+'" style="font-size:9.5px;padding:2px 6px">SDG '+s+'</span>').join('')+'</div>';
  }

  function renderTable(){
    const list=filteredList();
    $('proj-tbody').innerHTML=list.map(p=>{
      const i=p.ind, meta=STATUS_META[p.status];
      const dcls=p.gain>0?'delta-up':p.gain<0?'delta-down':'delta-flat';
      return '<tr>'
        +'<td class="font-mono" style="font-weight:800;color:var(--wb-blue);white-space:nowrap">'+i.id+'</td>'
        +'<td style="font-weight:700;color:var(--wb-navy)">'+i.name+'</td>'
        +'<td style="font-size:11px;color:var(--clr-ink-muted)">'+CLASS_LABELS[i.cls]+'</td>'
        +'<td style="color:var(--clr-ink-secondary)">'+i.domain+'</td>'
        +'<td class="font-mono" style="white-space:nowrap">'+i.current+'</td>'
        +'<td><span class="font-mono" style="font-size:11px;margin-right:6px">'+i.progress+'%</span><span class="mini-bar-cell"><span style="width:'+Math.min(i.progress,100)+'%;background:#8a8886"></span></span></td>'
        +'<td><span class="font-mono" style="font-size:11.5px;font-weight:800;margin-right:6px;color:'+meta.color+'">'+p.proj+'%</span><span class="mini-bar-cell"><span style="width:'+(Math.min(p.proj,130)/1.3).toFixed(1)+'%;background:'+meta.color+'"></span></span></td>'
        +'<td class="bar-delta '+dcls+'">'+(p.gain>0?'+':'')+p.gain+'</td>'
        +'<td><span class="badge" style="background:'+meta.bg+';color:'+meta.color+';border:1px solid '+meta.color+'33">'+meta.label+'</span></td>'
        +'</tr>';
    }).join('');
  }

  function setTab(tab){
    state.tab=tab;
    document.querySelectorAll('[data-rtab]').forEach(b=>b.classList.toggle('active', b.dataset.rtab===tab));
    ['bars','line','pies','map','table'].forEach(t=>$('sec-'+t).classList.toggle('active', t===tab));
    $('res-toolbar').style.display=['bars','map','table'].includes(tab)?'flex':'none';
  }

  function refreshFiltered(){
    renderBars();
    renderTable();
    renderMap();
  }

  function exportCsv(){
    const list=filteredList();
    const rows=[['ID','Indicator','Class','Domain','Current Attainment %','Projected Attainment %','Delta (pts)','Projected Status']];
    list.forEach(p=>rows.push([p.ind.id,p.ind.name,p.ind.cls,p.ind.domain,p.ind.progress,p.proj,(p.gain>0?'+':'')+p.gain,STATUS_META[p.status].label]));
    const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
    const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;
    a.download='impact-scenario-forecast.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Forecast exported — '+list.length+' indicators to CSV.');
  }

  function applyPreset(key, silent){
    const p=PRESETS[key]; if(!p) return;
    SECTORS.forEach(s=>$('slide-'+s.key).value=p.alloc[s.key]);
    $('inst-conc').value=p.inst.conc;
    $('inst-eq').value=p.inst.eq;
    $('inst-priv').value=p.inst.priv;
    state.horizon=p.horizon;
    state.risk=p.risk;
    $('cap-slide').value=p.capacity;
    state.regions=p.regions.slice();
    document.querySelectorAll('#preset-row [data-preset]').forEach(b=>b.classList.toggle('active', b.dataset.preset===key));
    updateAll();
    if(!silent) showToast('Preset loaded: '+p.label);
  }

  function rollDice(){
    const keys=SECTORS.map(s=>s.key);
    let use=keys.filter(()=>Math.random()<0.72);
    if(!use.length) use=[keys[Math.floor(Math.random()*keys.length)]];
    const alloc={};
    keys.forEach(k=>alloc[k]=0);
    const U=10+Math.floor(Math.random()*61);
    const weights=use.map(()=>Math.random()+0.25);
    const wSum=weights.reduce((a,b)=>a+b,0);
    let acc=0;
    use.forEach((k,idx)=>{
      if(idx===use.length-1) alloc[k]=(U-acc)*5;
      else { const u=Math.max(0,Math.round(U*weights[idx]/wSum)); acc+=u; alloc[k]=u*5; }
    });
    SECTORS.forEach(s=>$('slide-'+s.key).value=alloc[s.key]);
    const conc=Math.round(20+Math.random()*50);
    const priv=Math.round(15+Math.random()*50);
    $('inst-conc').value=conc;
    $('inst-priv').value=priv;
    $('inst-eq').value=clamp(100-conc-priv,5,55);
    state.horizon=[1,3,5,10][Math.floor(Math.random()*4)];
    state.risk=['conservative','balanced','ambitious'][Math.floor(Math.random()*3)];
    $('cap-slide').value=50+5*Math.floor(Math.random()*11);
    const regs=Object.keys(REGION_NAMES).filter(()=>Math.random()<0.75);
    state.regions=regs.length?regs:['east-africa'];
    document.querySelectorAll('#preset-row [data-preset]').forEach(b=>b.classList.remove('active'));
    unlocked.add('dice-roller');
    saveUnlocked();
    renderAchievements();
    updateAll();
    showToast('The deal gods have spoken — scenario randomized!');
    confetti(90);
  }

  function updateAll(save){
    model=computeModel();
    renderConfig(model);
    renderHud(model);
    updateCodename(model);
    renderBrief(model);
    renderBars();
    renderLine();
    renderPies();
    renderMap();
    renderDetail();
    renderTable();
    checkAchievements(model);
    if(save!==false) persist();
  }

  function bindEvents(){
    SECTORS.forEach(s=>$('slide-'+s.key).addEventListener('input',()=>updateAll()));
    ['inst-conc','inst-eq','inst-priv'].forEach(id=>$(id).addEventListener('input',()=>updateAll()));
    $('cap-slide').addEventListener('input',()=>updateAll());

    document.querySelectorAll('#seg-horizon button').forEach(b=>b.addEventListener('click',()=>{ state.horizon=+b.dataset.h; updateAll(); }));
    document.querySelectorAll('#seg-risk button').forEach(b=>b.addEventListener('click',()=>{ state.risk=b.dataset.risk; updateAll(); }));

    document.querySelectorAll('#region-chips .chip').forEach(c=>c.addEventListener('click',()=>{
      const r=c.dataset.region;
      if(state.regions.includes(r)){
        if(state.regions.length===1){ showToast('Keep at least one active region.'); return; }
        state.regions=state.regions.filter(x=>x!==r);
      }else{
        state.regions.push(r);
      }
      updateAll();
    }));

    document.querySelectorAll('#preset-row [data-preset]').forEach(b=>b.addEventListener('click',()=>applyPreset(b.dataset.preset)));
    $('sim-reset').addEventListener('click',()=>{
      try{ localStorage.removeItem(STORE_KEY); }catch(e){}
      applyPreset('balanced', true);
      showToast('Scenario reset to defaults.');
    });
    $('sim-dice').addEventListener('click',rollDice);

    document.querySelectorAll('[data-rtab]').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.rtab)));

    document.querySelectorAll('#seg-barmode button').forEach(b=>b.addEventListener('click',()=>{
      state.barMode=b.dataset.barmode;
      document.querySelectorAll('#seg-barmode button').forEach(x=>x.classList.toggle('active', x===b));
      renderBars();
    }));

    $('res-search').addEventListener('input',e=>{ state.q=e.target.value; refreshFiltered(); });

    document.querySelectorAll('[data-fclass]').forEach(b=>b.addEventListener('click',()=>{
      state.fClass=b.dataset.fclass;
      document.querySelectorAll('[data-fclass]').forEach(x=>x.classList.toggle('active', x===b));
      refreshFiltered();
    }));
    document.querySelectorAll('[data-fstatus]').forEach(b=>b.addEventListener('click',()=>{
      state.fStatus=b.dataset.fstatus;
      document.querySelectorAll('[data-fstatus]').forEach(x=>x.classList.toggle('active', x===b));
      refreshFiltered();
    }));

    $('res-domain').addEventListener('change',e=>{ state.fDomain=e.target.value; refreshFiltered(); });
    $('res-sort').addEventListener('change',e=>{ state.sort=e.target.value; renderBars(); renderTable(); });
    $('btn-csv').addEventListener('click',exportCsv);

    bindMapControls();

    window.addEventListener('resize',()=>{
      if(confettiCanvas){ confettiCanvas.width=innerWidth; confettiCanvas.height=innerHeight; }
    });
  }

  function init(){
    buildSectorSliders();
    populateDomainSelect();
    loadSaved();
    bindEvents();
    renderAchievements();
    updateAll(false);
    setTab('bars');
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
