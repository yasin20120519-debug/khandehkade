const $=i=>document.getElementById(i),S={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const K={xp:'ak_xp',lv:'ak_level',st:'ak_streak',ls:'ak_last',ach:'ak_ach',cd:'ak_cards',ch:'ak_ch',td:'ak_todo',nt:'ak_notes'};
function need(l){return 100+(l-1)*40}
function gXP(){return S.get(K.xp,0)}function gLV(){return S.get(K.lv,1)}
function rXP(){const x=gXP(),l=gLV(),n=need(l);$('lv').textContent='Lv '+l;$('xpT').textContent=x+'/'+n+' XP';$('xpF').style.width=Math.min(100,x/n*100)+'%'}
function addXP(n,w){let x=gXP()+n,l=gLV(),nd=need(l),up=0;while(x>=nd){x-=nd;l++;nd=need(l);up=1}S.set(K.xp,x);S.set(K.lv,l);rXP();toast((w||'+')+' · +'+n+' XP');if(up){toast('Lv '+l+'!');burst()}uChk()}
const ACH=[{id:'ff',e:'🎯',t:'تمرکز'},{id:'s3',e:'🔥',t:'استریک۳'},{id:'s7',e:'💥',t:'استریک۷'},{id:'g17',e:'🏅',t:'معدل۱۷'},{id:'p80',e:'📈',t:'درصد۸۰'},{id:'c5',e:'🧠',t:'۵کارت'},{id:'ch',e:'⚡',t:'چالش'},{id:'l5',e:'👑',t:'Lv۵'},{id:'rs',e:'🧘',t:'استراحت'},{id:'t5',e:'✅',t:'۵کار'}];
function gA(){return S.get(K.ach,{})}
function unlock(id){const a=gA();if(a[id])return;a[id]=1;S.set(K.ach,a);rAch();toast('دستاورد: '+(ACH.find(x=>x.id===id)||{}).t);burst();addXP(18,'دستاورد')}
function rAch(){const a=gA();$('ag').innerHTML=ACH.map(x=>'<div class="a '+(a[x.id]?'on':'')+'"><span class="e">'+x.e+'</span>'+x.t+'</div>').join('')}
function uChk(){if(gLV()>=5)unlock('l5');const s=S.get(K.st,0);if(s>=3)unlock('s3');if(s>=7)unlock('s7');if(S.get(K.cd,[]).length>=5)unlock('c5')}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function mark(){const last=S.get(K.ls),t=today();if(last===t)return;let st=S.get(K.st,0);const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');st=last===ys?st+1:1;S.set(K.st,st);S.set(K.ls,t);rSt();uChk();addXP(10,'جلسه')}
function rSt(){const s=S.get(K.st,0);$('stT').textContent='استریک: '+s+' روز';$('stS').textContent=s?'ادامه بده':'امروز جلسه تموم کن'}
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast._);toast._=setTimeout(()=>t.classList.remove('on'),2000)}
function burst(){const b=$('cf');b.innerHTML='';for(let i=0;i<20;i++){const p=document.createElement('i');p.style.cssText=`position:absolute;top:-6px;left:${Math.random()*100}%;width:6px;height:6px;border-radius:50%;background:hsl(${Math.random()*360},90%,65%);animation:f ${1+Math.random()}s linear forwards`;b.appendChild(p)}setTimeout(()=>b.innerHTML='',1000)}
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'@keyframes f{to{transform:translateY(100vh) rotate(360deg);opacity:0}}'}));
const Q=[['موفقیت مجموع تلاش‌های کوچک روزانه است.','رابرت کالیر'],['استراحت بخشی از تمرین است.','—'],['یک صفحه امروز > صد صفحه فردا.','—']];
const q=Q[Math.floor(Math.random()*Q.length)];$('qt').innerHTML=q[0]+'<small>— '+q[1]+'</small>';
let fI,fR,fT;function pF(){const m=Math.floor(fR/60),s=fR%60;$('fCk').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');$('fBr').style.width=(fT?fR/fT*100:0)+'%'}
$('fStart').onclick=()=>{fR=(Math.floor(+$('fMin').value)||25)*60;fT=fR;$('fgL').textContent='هدف: '+($('fGo').value.trim()||'تمرکز');$('fov').classList.add('on');pF();clearInterval(fI);fI=setInterval(()=>{fR--;pF();if(fR<=0){clearInterval(fI);$('fov').classList.remove('on');mark();unlock('ff');$('fRes').className='res ok';$('fRes').textContent='تموم شد!';burst()}},1000)};
$('fEnd').onclick=()=>{clearInterval(fI);$('fov').classList.remove('on');$('fRes').textContent='زود تمام شد'};
let tR=1500,tT=1500,tI,tM=25;function pT(){const m=Math.floor(tR/60),s=tR%60;$('clk').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');$('tBar').style.width=(tT?tR/tT*100:0)+'%'}
document.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{document.querySelectorAll('.pill').forEach(x=>x.classList.remove('on'));p.classList.add('on');tM=+p.dataset.m;tR=tM*60;tT=tR;clearInterval(tI);tI=null;pT()});
$('tGo').onclick=()=>{if(tI)return;if(tR<=0){tR=tM*60;tT=tR;pT()}tI=setInterval(()=>{tR=Math.max(0,tR-1);pT();if(tR===0){clearInterval(tI);tI=null;$('tSt').textContent='زمان تمام شد ✓';if(tM>=20)mark();burst()}},1000);$('tSt').textContent='در حال اجرا'};
$('tPa').onclick=()=>{if(tI){clearInterval(tI);tI=null;$('tSt').textContent='متوقف شد'}};
$('tRe').onclick=()=>{clearInterval(tI);tI=null;tR=tM*60;tT=tR;pT();$('tSt').textContent='آماده شروع'};pT();
const tips=['۲ دقیقه راه برو و آب بنوش','گردن را ۱۰ بار بچرخان','به دوردست نگاه کن (۲۰-۲۰-۲۰)','۴ نفس عمیق','میز را ۳۰ ثانیه مرتب کن','دست‌ها را بکش','چشم‌ها را ۲۰ ثانیه ببند','لبخند بزن!'];
const rx=['الان امتحانی در جریان نیست.','مغز مثل عضله است؛ استراحت = قدرت.','نفس بکش. شانه‌ها را شل کن.'];
$('rNew').onclick=()=>{$('rTip').textContent=tips[Math.floor(Math.random()*tips.length)];unlock('rs');addXP(3,'استراحت')};
$('rxB').onclick=()=>{$('rxT').textContent=rx[Math.floor(Math.random()*rx.length)];unlock('rs');addXP(3,'ریلکس')};
let bI,bP=0;$('brGo').onclick=()=>{clearInterval(bI);bP=0;const c=$('brC');const cy=()=>{if(bP%2===0){c.textContent='دم';c.classList.add('g');$('brS').textContent='دم'}else{c.textContent='بازدم';c.classList.remove('g');$('brS').textContent='بازدم'}bP++};cy();bI=setInterval(cy,4000);addXP(3,'تنفس');unlock('rs')};
$('brSp').onclick=()=>{clearInterval(bI);$('brC').classList.remove('g');$('brC').textContent='دم'};
let brI,brR=300;function pB(){const m=Math.floor(brR/60),s=brR%60;$('bClk').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}
$('bGo').onclick=()=>{brR=(Math.floor(+$('bMin').value)||5)*60;pB();clearInterval(brI);brI=setInterval(()=>{brR--;pB();if(brR<=0){clearInterval(brI);$('bSt').textContent='برگرد به درس';toast('استراحت تموم');unlock('rs')}},1000);$('bSt').textContent='در حال استراحت'};
$('bSp').onclick=()=>clearInterval(brI);pB();
function cards(){return S.get(K.cd,[])}function saveC(c){S.set(K.cd,c);uChk()}
let rv=[],ri=0,fl=0;
$('fAdd').onclick=()=>{const f=$('ff').value.trim(),b=$('fb').value.trim();if(!f||!b){$('fSt').textContent='هر دو طرف';return}const c=cards();c.push({f,b,due:Date.now(),e:0});saveC(c);$('ff').value='';$('fb').value='';$('fSt').textContent=c.length+' کارت';if(c.length>=5)unlock('c5');addXP(3,'کارت')};
$('fRev').onclick=()=>{const now=Date.now();rv=cards().map((c,i)=>({...c,i})).filter(c=>c.due<=now);if(!rv.length)rv=cards().map((c,i)=>({...c,i}));if(!rv.length){$('fSt').textContent='اول کارت بساز';return}ri=0;fl=0;showC()};
function showC(){const c=rv[ri];if(!c)return;$('fCd').style.display='grid';$('fRt').style.display='none';$('fTx').textContent=c.f;$('fHi').textContent='کلیک=جواب';$('fSt').textContent=(ri+1)+'/'+rv.length;fl=0}
$('fCd').onclick=()=>{if(!rv.length)return;if(!fl){fl=1;$('fTx').textContent=rv[ri].b;$('fHi').textContent='جواب';$('fRt').style.display='flex'}};
function rate(h){const cs=cards(),c=rv[ri];if(!c)return;const it=cs[c.i];if(h){it.e=Math.max(0,(it.e||0)-1);it.due=Date.now()+6e5}else{it.e=(it.e||0)+1;it.due=Date.now()+Math.pow(2,it.e)*36e5}saveC(cs);ri++;if(ri>=rv.length){$('fCd').style.display='none';$('fRt').style.display='none';$('fSt').textContent='تموم';addXP(8,'مرور');mark()}else showC()}
$('fHd').onclick=()=>rate(1);$('fEz').onclick=()=>rate(0);
const CH=['۱۵ دقیقه بدون موبایل درس بخوان','یک صفحه خلاصه بنویس','۱۰ فلش‌کارت مرور کن','۲۰ تست بزن','میز را مرتب کن و ۲۵ دقیقه تمرکز','۵ دقیقه تنفس در منطقه استراحت'];
function loadCh(){const d=S.get(K.ch,{}),day=today();if(d.day!==day){const text=CH[Math.floor(Math.random()*CH.length)];S.set(K.ch,{day,text,done:0});return{text,done:0}}return d}
function rCh(){const c=loadCh();$('chT').textContent=c.text;if(c.done){$('chS').className='res ok';$('chS').textContent='انجام شد ✅'}}
$('chOk').onclick=()=>{const c=loadCh();if(c.done){toast('قبلاً');return}S.set(K.ch,{...c,done:1});unlock('ch');addXP(22,'چالش');mark();rCh()};
$('chSk').onclick=()=>toast('فردا جدید');
$('mkCard').onclick=()=>{const cv=$('cv'),ctx=cv.getContext('2d'),W=720,H=400;cv.width=W;cv.height=H;cv.style.display='block';const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1e1b4b');g.addColorStop(1,'#0f172a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.fillStyle='#c7d2fe';ctx.font='600 26px Vazirmatn,Tahoma';ctx.textAlign='center';ctx.fillText($('shTi').value||'نتیجه',W/2,80);ctx.fillStyle='#fff';ctx.font='800 88px Vazirmatn,Tahoma';ctx.fillText($('shSc').value||'—',W/2,210);ctx.fillStyle='#a5b4fc';ctx.font='600 22px Vazirmatn,Tahoma';ctx.fillText($('shSu').value||'',W/2,280);ctx.fillStyle='rgba(255,255,255,.4)';ctx.font='500 16px Vazirmatn,Tahoma';ctx.fillText('ابزارکده دانش‌آموزی',W/2,360);$('shS').textContent='راست‌کلیک → ذخیره';addXP(5,'کارت')};
function addSub(n='',g=''){const d=document.createElement('div');d.className='subj';d.innerHTML=`<input placeholder="درس" value="${n}"><input type="number" min=0 max=20 step=.01 placeholder="نمره" value="${g}"><input type="number" min=.01 step=.1 value="1"><button class="rm" type="button">×</button>`;$('subs').appendChild(d)}
$('addS').onclick=()=>addSub();$('subs').onclick=e=>{if(e.target.classList.contains('rm')&&$('subs').children.length>1)e.target.parentElement.remove()};
addSub('ریاضی');addSub('علوم');
$('cGpa').onclick=()=>{let s=0,w=0;for(const r of $('subs').children){const i=r.querySelectorAll('input');const g=+i[1].value,c=+i[2].value;if(i[1].value===''||!(c>0)||g<0||g>20){$('gRes').textContent='نامعتبر';$('gRes').className='res bad';return}s+=g*c;w+=c}const a=s/w;$('gRes').className='res ok';$('gRes').textContent='معدل: '+a.toFixed(2);if(a>=17){unlock('g17');addXP(12,'معدل')}else addXP(4,'معدل')};
$('cPct').onclick=()=>{const c=+$('co').value,w=+$('wr').value,b=+$('bl').value,t=+$('totalQ').value;if(c+w+b!==t||t<=0){$('pRes').textContent='مجموع≠کل';$('pRes').className='res bad';return}const p=((c-w/3)/t)*100;$('pRes').className='res ok';$('pRes').textContent='درصد: '+p.toFixed(2)+'٪';if(p>=80){unlock('p80');addXP(10,'درصد')}else addXP(3,'درصد')};
$('cReq').onclick=()=>{const cur=+$('cg').value,cw=+$('cw').value,tg=+$('tg').value;if(!(cw>0&&cw<100)){$('rRes').textContent='نامعتبر';return}const need=(tg*100-cur*cw)/(100-cw);$('rRes').className='res ok';$('rRes').textContent=need>20?'غیرممکن ('+need.toFixed(2)+')':need<0?'رسیدی!':'لازم: '+need.toFixed(2);addXP(3,'لازم')};
$('toP').onclick=()=>{const v=+$('s20').value;$('sp').value=(v/20*100).toFixed(1);$('cRes').textContent=v+' → '+(v/20*100).toFixed(1)+'٪'};
$('to2').onclick=()=>{const v=+$('sp').value;$('s20').value=(v/100*20).toFixed(2);$('cRes').textContent=v+'٪ → '+(v/100*20).toFixed(2)};
function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function todos(){return S.get(K.td,[])}function saveT(t){S.set(K.td,t);rTd()}
function rTd(){const t=todos();$('tdL').innerHTML=t.map((x,i)=>`<div class="ti ${x.d?'done':''}"><button data-i="${i}" style="width:18px;height:18px;border:2px solid var(--p);border-radius:5px;background:${x.d?'var(--p)':'0'};color:#fff;font-size:.7rem">${x.d?'✓':''}</button><span class="tt">${escapeHtml(x.t)}</span><button data-d="${i}" style="background:0;color:var(--muted);margin-right:auto">×</button></div>`).join('');const d=t.filter(x=>x.d).length;$('tdS').textContent=t.length?d+'/'+t.length:'خالی';if(d>=5)unlock('t5')}
$('tdA').onclick=()=>{const v=$('tdI').value.trim();if(!v)return;const t=todos();t.push({t:v,d:0});saveT(t);$('tdI').value='';addXP(2,'کار')};
$('tdL').onclick=e=>{const t=todos();if(e.target.dataset.i!=null){t[+e.target.dataset.i].d^=1;saveT(t);if(t[+e.target.dataset.i].d)addXP(2,'انجام')}if(e.target.dataset.d!=null){t.splice(+e.target.dataset.d,1);saveT(t)}};rTd();
$('nt').value=S.get(K.nt,'')||'';$('nt').oninput=()=>{S.set(K.nt,$('nt').value);$('ntS').textContent='ذخیره ✓'};$('ntS').textContent=$('nt').value?'بارگذاری شد':'خالی';
$('cCD').onclick=()=>{const d=$('eD').value,tm=$('eT').value||'09:00';if(!d){$('cdR').textContent='تاریخ؟';return}const diff=new Date(d+'T'+tm)-new Date();if(diff<=0){$('cdR').textContent='گذشته';$('cdU').style.display='none';return}const days=Math.floor(diff/864e5),hrs=Math.floor(diff%864e5/36e5),mins=Math.floor(diff%36e5/6e4);$('cdR').className='res ok';$('cdR').textContent=($('eN').value.trim()?$('eN').value+' · ':'')+'باقی‌مانده';$('cdU').style.display='flex';$('cdU').innerHTML=`<div class="cu"><b>${days}</b><span>روز</span></div><div class="cu"><b>${hrs}</b><span>ساعت</span></div><div class="cu"><b>${mins}</b><span>دقیقه</span></div>`;addXP(2,'شمارش')};
$('cAt').onclick=()=>{const t=+$('tS').value,a=+$('aS').value;if(!(t>0)||a<0||a>t){$('aR').textContent='نامعتبر';$('aR').className='res bad';return}$('aR').className='res ok';$('aR').textContent='حضور: '+(a/t*100).toFixed(1)+'٪'};
$('pk1').onclick=()=>{const items=$('pkL').value.split(/\n/).map(s=>s.trim()).filter(Boolean);if(items.length<2){$('pkS').textContent='حداقل ۲';return}$('pkR').style.display='block';$('pkR').textContent=items[Math.floor(Math.random()*items.length)];$('pkS').textContent='از '+items.length};
$('rn').onclick=()=>{$('pkR').style.display='block';$('pkR').textContent=String(1+Math.floor(Math.random()*30));$('pkS').textContent='۱–۳۰'};
$('ct').oninput=()=>{const t=$('ct').value,w=t.trim()?t.trim().split(/\s+/).length:0;$('ts').innerHTML=`<span class="chip">کاراکتر: <b>${t.length}</b></span><span class="chip">کلمه: <b>${w}</b></span>`};
rXP();rAch();rSt();rCh();uChk();$('fSt').textContent=cards().length?cards().length+' کارت':'کارتی نداری';
