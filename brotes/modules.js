const LN={fr:['Français','fr-FR'],es:['Español','es-ES'],en:['English','en-US']};
const CAT={ANIMALS:'🐾 الحيوانات',COLORS:'🎨 الألوان',NUMBERS:'🔢 الأرقام',FAMILY:'👨‍👩‍👧 العائلة',SCHOOL:'📚 المدرسة',FOOD:'🍎 الطعام',NATURE:'🌻 الطبيعة',EVERYDAY:'🪑 أشياء'};
const rnd=n=>Math.floor(Math.random()*n),shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let LD;
function prog(k,n=1){try{const p=JSON.parse(localStorage.brotes||'{}');p[k]=(p[k]||0)+n;localStorage.brotes=JSON.stringify(p)}catch(e){}}
function quiz(qs,box){
  let i=0,sc=0;
  (function r(){
    if(i>=qs.length){box.innerHTML=`<div class="card c"><h2>⭐ ${sc} / ${qs.length}</h2></div>`;prog('stars',sc);return}
    const q=qs[i];
    box.innerHTML=`<div class="card" dir="auto"><h3>${q.prompt}</h3>${q.options.map((o,k)=>`<button class="pill opt" data-k="${k}">${o}</button>`).join('')}<p class="fb"></p></div>`;
    box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      const ok=+b.dataset.k==q.correctIndex;b.style.background=ok?'#27ae60':'#e74c3c';
      box.querySelector('.fb').textContent=ok?'✅ أحسنت!':'❌ '+q.explanation;
      if(ok)sc++;box.querySelectorAll('.opt').forEach(x=>x.disabled=true);setTimeout(()=>{i++;r()},1600)});
  })();
}
/* اللغات */
async function langMod(c,sec='abc',a){
  if(!LD)LD=await fetch('lang.json').then(r=>r.json());
  const D=LD[c],lg=LN[c][1],S=(t)=>`data-say="${esc(t)}" data-lang="${lg}"`;
  const secs=[['abc','الأبجدية','alphabet'],['syl','المقاطع','syllables'],['voc','المفردات','vocabulary'],['txt','النصوص','readingTexts'],['sto','القصص','stories']].filter(s=>D[s[2]].length);
  let h=`<div class="row" style="flex-wrap:wrap;justify-content:center">${secs.map(s=>`<button class="pill" style="${s[0]==sec?'':'opacity:.55'}" onclick="langMod('${c}','${s[0]}')">${s[1]}</button>`).join('')}</div><div dir="ltr">`;
  if(sec=='abc'){
    h+=`<div class="grid">${D.alphabet.map((l,i)=>`<button class="tile" onclick="langMod('${c}','abc',${i})">${l.upper}${l.lower}</button>`).join('')}</div>`;
    if(a!=null){const l=D.alphabet[a];h+=`<div class="card c"><div class="big">${l.upper} ${l.lower}</div><h3>${l.letterName} · ${l.phoneticSound}</h3><p style="font-size:3rem;margin:4px">${l.exampleEmoji}</p><p>${l.exampleWord} <small>(${l.exampleMeaning})</small></p><button class="pill" ${S(l.speechText)}>🔊 ${l.upper}</button><button class="pill" ${S(l.exampleWord)}>🔊 ${l.exampleWord}</button>${l.specialNote?`<p><small>${l.specialNote}</small></p>`:''}</div>`}
  }else if(sec=='syl'){
    h+=D.syllables.map(s=>`<div class="card"><button class="sent" ${S(s.pattern.replace(/ - /g,', '))}><b>${s.emoji}</b><span>${s.pattern}<br><small>${s.hint} · ${s.exampleWord} (${s.exampleMeaning})</small></span></button></div>`).join('');
  }else if(sec=='voc'){
    const cats=[...new Set(D.vocabulary.map(v=>v.category))],cur=a||cats[0];
    h+=`<div class="row" style="flex-wrap:wrap;justify-content:center">${cats.map(k=>`<button class="pill" style="${k==cur?'':'opacity:.55'}" onclick="langMod('${c}','voc','${k}')">${CAT[k]||k}</button>`).join('')}</div><div class="words">${D.vocabulary.filter(v=>v.category==cur).map(v=>`<button class="word" ${S(v.word)}><span>${v.emoji}</span><b>${v.word}</b><small>${v.translation}</small></button>`).join('')}</div>`;
  }else{
    const L2=D[sec=='txt'?'readingTexts':'stories'];
    if(a==null)h+=L2.map((t,i)=>`<div class="card"><button class="scard" onclick="langMod('${c}','${sec}',${i})"><b style="font-size:2.4rem">${t.emoji||t.coverEmoji}</b><div><h3>${t.title}</h3><p>${t.label||t.lengthLabel||''}</p></div></button></div>`).join('');
    else{const t=L2[a],ss=t.sentences||t.pages.map(p=>p.text);
      h+=`<div class="card"><h2>${t.emoji||t.coverEmoji} ${t.title}</h2><button class="pill" ${S(ss.join(' '))}>🔊 ▶</button>${ss.map(x=>`<p class="txt" style="font-size:1.3rem"><button class="sent" style="font-size:1.3rem" ${S(x)}>${x}</button></p>`).join('')}${t.moral?`<p>💡 ${t.moral}</p>`:''}</div><div id="qz"></div>`}
  }
  app.innerHTML=h+'</div>';
  if(sec=='abc'&&a!=null){say(D.alphabet[a].speechText,lg);$('.big')?.scrollIntoView?.({block:'center'})}
  if($('#qz'))quiz((sec=='txt'?D.readingTexts:D.stories)[a].questions,$('#qz'));
}
/* الرياضيات */
let MD=20,MQ=0,MS=0;
function mathQ(){
  const t=rnd(4),a=rnd(MD+1);let p,r,b;
  if(t==0){b=rnd(MD-a+1);p=`${a} + ${b} = ؟`;r=a+b}
  else if(t==1){b=rnd(a+1);p=`${a} − ${b} = ؟`;r=a-b}
  else if(t==2){p=`${a} + 1 = ؟ (العدد الذي بعد ${a})`;r=a+1}
  else{p=`${a} − 1 = ؟ (العدد الذي قبل ${a})`;r=Math.max(a-1,0);if(!a)p='0 + 0 = ؟'}
  const o=new Set([r]);while(o.size<4)o.add(Math.max(0,r+[-10,-2,-1,1,2,3,10][rnd(7)]));
  return{p,r,o:shuf([...o])};
}
function math(n=0){
  if(n==0){MQ=0;MS=0}
  if(MQ>=10){prog('math',MS);app.innerHTML=`<div class="card c"><h2>⭐ ${MS} / 10</h2><button class="pill" onclick="math()">🔁 من جديد</button></div>`;return}
  const q=mathQ();
  app.innerHTML=`<div class="row" style="justify-content:center">${[[20,'سهل'],[99,'متوسط'],[999,'متقدم']].map(d=>`<button class="pill" style="${d[0]==MD?'':'opacity:.55'}" onclick="MD=${d[0]};math()">${d[1]}</button>`).join('')}</div>
  <div class="card c"><p>${MQ+1} / 10</p><div class="big" dir="ltr" style="font-size:2.6rem">${q.p}</div>${q.o.map(o=>`<button class="pill opt" data-v="${o}" style="font-size:1.4rem">${o}</button>`).join('')}<p class="fb"></p></div>`;
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=+b.dataset.v==q.r;b.style.background=ok?'#27ae60':'#e74c3c';app.querySelector('.fb').textContent=ok?'✅ أحسنت!':'❌ الجواب: '+q.r;if(ok)MS++;app.querySelectorAll('.opt').forEach(x=>x.disabled=true);MQ++;setTimeout(()=>math(1),1200)});
}
/* الكتابة */
let WI=0;
function writing(i=0){
  WI=(i+L.length)%L.length;const ch=L[WI].char;
  app.innerHTML=`<div class="card c"><h3>اكتب الحرف: ${L[WI].name}</h3><canvas id="cv" width="320" height="320" style="touch-action:none;border:2px dashed var(--pri);border-radius:18px;max-width:100%"></canvas><div><button class="pill" onclick="writing(${WI-1})">▶ السابق</button><button class="pill" onclick="writing(${WI})">🧽 مسح</button><button class="pill" onclick="writing(${WI+1})">التالي ◀</button></div></div>`;
  const cv=$('#cv'),x=cv.getContext('2d');
  x.font='260px "Segoe UI",Tahoma,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#9993';x.fillText(ch,160,170);
  x.strokeStyle='#e67e22';x.lineWidth=10;x.lineCap='round';x.lineJoin='round';let d=false;
  const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*320/r.height]};
  cv.onpointerdown=e=>{d=true;const[a,b]=pt(e);x.beginPath();x.moveTo(a,b)};
  cv.onpointermove=e=>{if(d){const[a,b]=pt(e);x.lineTo(a,b);x.stroke()}};
  cv.onpointerup=cv.onpointerleave=()=>d=false;
}
/* لعبة الذاكرة */
function memory(){
  const em=shuf([...new Set(L.flatMap(l=>l.words.map(w=>w.emoji)))]).slice(0,6),cards=shuf([...em,...em]);let open=[],lock=false,found=0,mv=0;
  app.innerHTML=`<div class="card c"><h3>🧠 لعبة الذاكرة</h3><p id="mv">الحركات: 0</p><div class="grid" id="mg">${cards.map((c,i)=>`<button class="tile" data-i="${i}">❓</button>`).join('')}</div></div>`;
  $('#mg').onclick=e=>{const b=e.target.closest('.tile');if(!b||lock||b.dataset.done||open.includes(b))return;
    b.textContent=cards[b.dataset.i];open.push(b);
    if(open.length==2){mv++;$('#mv').textContent='الحركات: '+mv;const[p,q]=open;
      if(cards[p.dataset.i]==cards[q.dataset.i]){p.dataset.done=q.dataset.done=1;open=[];if(++found==6){prog('stars',3);$('#mv').textContent=`🎉 أحسنت! ${mv} حركة`}}
      else{lock=true;setTimeout(()=>{p.textContent=q.textContent='❓';open=[];lock=false},800)}}};
}
/* التقدم */
function dash(){
  let p={};try{p=JSON.parse(localStorage.brotes||'{}')}catch(e){}
  app.innerHTML=`<div class="card c"><h2>📊 التقدم</h2><p style="font-size:1.6rem">⭐ النجوم: ${p.stars||0}</p><p style="font-size:1.6rem">🧮 إجابات الرياضيات الصحيحة: ${p.math||0}</p><button class="pill" onclick="if(confirm('مسح التقدم؟')){localStorage.removeItem('brotes');dash()}">🗑️ مسح</button></div>`;
}
Object.assign(TABS,{fr:'Français',es:'Español',en:'English',math:'الرياضيات',writing:'الكتابة',games:'الألعاب',dash:'التقدم'});
Object.assign(ROUTES,{fr:()=>langMod('fr'),es:()=>langMod('es'),en:()=>langMod('en'),math:()=>math(),writing:()=>writing(0),games:games,memory:memory,dash:dash});
/* الألعاب */
const GAMES=[['rec','🔤','تعرّف على الحرف'],['img','🖼️','حرف الصورة'],['lis','🎧','استمع واختر'],['wb','🧩','تركيب الكلمة'],['syl','🔗','دمج المقاطع'],['mis','❓','الحرف الناقص'],['ord','📝','ترتيب الجملة'],['mem','🧠','بطاقات الذاكرة'],['hid','🔍','الحرف المخبأ']];
function games(){
  app.innerHTML=`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">${GAMES.map(g=>`<button class="tile" style="aspect-ratio:auto;padding:16px;font-size:1.1rem;color:var(--ink)" onclick="play('${g[0]}',0,0)"><div style="font-size:2.4rem"><img src="content/games/${g[0]}.webp" alt="" style="width:100%;max-width:120px;aspect-ratio:1;object-fit:contain;border-radius:22px;display:block;margin:0 auto" onerror="this.outerHTML='${g[1]}'"></div>${g[2]}</button>`).join('')}</div>`;
}
const pick=(c,pool,n=4)=>shuf([c,...shuf([...new Set(pool)].filter(x=>x!=c)).slice(0,n-1)]);
const cl=x=>x.match(/[^\u064B-\u0652\u0670][\u064B-\u0652\u0670]*/g)||[];
function play(k,r=0,s=0){
  if(k=='mem')return memory();
  if(r>=5){prog('stars',Math.ceil(s/10));app.innerHTML=`<div class="card c"><h2>🏆 ${s} نقطة</h2><button class="pill" onclick="play('${k}',0,0)">🔁 من جديد</button><button class="pill" onclick="go('games')">☰ الألعاب</button></div>`;return}
  const hd=`<div class="row"><b>الجولة ${r+1} / 5</b><b>⭐ ${s}</b></div>`,
    next=ok=>setTimeout(()=>play(k,r+1,s+(ok?10:0)),1300),
    l=L[rnd(L.length)],w=l.words[rnd(l.words.length)],chars=L.map(x=>x.char);
  const choice=(p,big,opts,ans,extra='')=>{
    app.innerHTML=`${hd}<div class="card c"><p>${p}</p><div class="big" style="font-size:4.5rem">${big}</div>${extra}<div>${opts.map(o=>`<button class="pill opt" style="font-size:1.8rem;margin:6px" data-v="${esc(o)}">${o}</button>`).join('')}</div><p class="fb"></p></div>`;
    app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=b.dataset.v==ans;b.style.background=ok?'#27ae60':'#e74c3c';app.querySelector('.fb').textContent=ok?'✅ أحسنت! +10':'❌ الجواب: '+ans;app.querySelectorAll('.opt').forEach(x=>x.disabled=true);next(ok)});
  };
  const order=(p,big,items,target,sep)=>{
    const sh=shuf(items.map((t,i)=>[i,t]));let got=[];
    const draw=()=>{
      app.innerHTML=`${hd}<div class="card c"><p>${p}</p><div style="font-size:3rem">${big}</div><div class="txt" style="min-height:3em;border-bottom:3px dashed var(--acc)">${got.map(x=>x[1]).join(sep)}</div><div>${sh.filter(x=>!got.includes(x)).map(x=>`<button class="pill piece" data-i="${x[0]}" style="font-size:1.5rem">${x[1]}</button>`).join('')}</div><button class="pill" id="undo">↩️ تراجع</button><p class="fb"></p></div>`;
      app.querySelectorAll('.piece').forEach(b=>b.onclick=()=>{
        got.push(sh.find(x=>x[0]==b.dataset.i));
        if(got.length<items.length)return draw();
        const ok=got.map(x=>x[1]).join(sep)==target;draw();
        app.querySelector('.fb').textContent=ok?'✅ أحسنت! +10':'❌ الصحيح: '+target;
        app.querySelectorAll('button').forEach(x=>x.disabled=true);next(ok)});
      $('#undo').onclick=()=>{got.pop();draw()};
    };draw();
  };
  if(k=='hid'){
    const cells=shuf([l.char,l.char,l.char,...shuf(chars.filter(c=>c!=l.char)).slice(0,9)]);let f=0,bad=false;
    app.innerHTML=`${hd}<div class="card c"><p>جد جميع حروف «${l.char}» (${l.name}) المخبأة (3)</p><div class="grid">${cells.map(c=>`<button class="tile">${c}</button>`).join('')}</div><p class="fb"></p></div>`;
    app.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{
      if(b.textContent==l.char){b.style.background='#27ae60';b.disabled=true;if(++f==3){app.querySelector('.fb').textContent='✅ أحسنت!'+(bad?'':' +10');next(!bad)}}
      else{bad=true;b.style.background='#e74c3c'}});
    return;
  }
  if(k=='rec')return choice('اضغط على حرف: '+l.name,'❔',pick(l.char,chars),l.char);
  if(k=='img')return choice('بأي حرف تبدأ هذه الكلمة؟',w.emoji,pick(l.char,chars),l.char);
  if(k=='lis'){say(l.name);return choice('استمع واختر الحرف المطابق','🎧',pick(l.char,chars),l.char,`<button class="pill" data-say="${esc(l.name)}">🔊 أعد</button>`)}
  if(k=='mis'){const a=[...strip(w.word)],i=rnd(a.length),ans=a[i];a[i]='＿';return choice('أي حرف ناقص؟ '+w.emoji,a.join(' '),pick(ans,chars),ans)}
  if(k=='syl'){const c=cl(w.word),m=Math.ceil(c.length/2);return choice('ادمج المقطعين '+w.emoji,c.slice(0,m).join('')+' + '+c.slice(m).join(''),pick(w.word,L.flatMap(x=>x.words.map(y=>y.word))),w.word)}
  if(k=='wb')return order('رتب الحروف لتكوين الكلمة',w.emoji,[...strip(w.word)],strip(w.word),'');
  if(k=='ord'){const t=T[rnd(T.length)];return order('رتب الكلمات لتكوين الجملة',t.emoji,t.text.split(' '),t.text,' ')}
}
