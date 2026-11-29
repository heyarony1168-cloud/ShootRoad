/* ───────── 토스트·모달 ───────── */
let tT;
function toast(m,undo){const t=$('#toast');t.innerHTML=`<span>${esc(m)}</span>${undo?'<button data-act="undo">되돌리기</button>':''}`;t.hidden=false;clearTimeout(tT);tT=setTimeout(()=>t.hidden=true,undo?6000:3200)}
let undoState=null;
const snap=()=>JSON.parse(JSON.stringify(S));
function modal(title,html){$('#mt').textContent=title;$('#mb').innerHTML=html;$('#modal').hidden=false}

/* ───────── 텍스트 복사 ───────── */
function listText(){
 const L=listData(R),T=totals(L);
 let t=`[${S.project||'촬영 장비 리스트'}] ${S.date||''} · 촬영 ${hrs()}시간\n총 ${T.kinds}종 ${T.sum}개\n`;
 L.forEach(g=>{t+=`\n■ ${g.c.name} (${g.sum}개)\n`;g.rows.forEach(r=>t+=`- ${r.b&&r.b!=='케이블'&&r.b!=='직접 추가'?r.b+' ':''}${r.n} ×${r.t}\n`)});
 if(R.warn.length)t+='\n확인할 점\n'+R.warn.map(w=>'· '+w).join('\n')+'\n';
 return t;
}

/* ───────── PDF ───────── */
let DL=null;
(async()=>{try{if(window.claude&&typeof claude.use==='function')DL=await claude.use('downloads')}catch(e){DL=null}})();
function svgImage(str){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(str)})}
const jpeg=c=>new Promise((res,rej)=>{try{c.toBlob(b=>b?b.arrayBuffer().then(a=>res({bytes:new Uint8Array(a),w:c.width,h:c.height}),rej):rej(new Error('blob')),'image/jpeg',.9)}catch(e){rej(e)}});
function buildPDF(imgs){
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;
 const push=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 const obj=(id,body)=>{offs[id]=len;push(`${id} 0 obj\n${body}\nendobj\n`)};
 push('%PDF-1.4\n%âãÏÓ\n');
 const n=imgs.length;
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,`<< /Type /Pages /Count ${n} /Kids [${imgs.map((_,i)=>(3+3*i)+' 0 R').join(' ')}] >>`);
 imgs.forEach((im,i)=>{const p=3+3*i,cs=`q 595.28 0 0 841.89 0 0 cm /Im${i} Do Q`;
  obj(p,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im${i} ${p+2} 0 R >> >> /Contents ${p+1} 0 R >>`);
  obj(p+1,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
  offs[p+2]=len;push(`${p+2} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`);push(im.bytes);push('\nendstream\nendobj\n')});
 const total=3+3*n,xr=len;let x=`xref\n0 ${total}\n0000000000 65535 f \n`;
 for(let i=1;i<total;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
 push(x+`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
 return new Blob(parts,{type:'application/pdf'});
}
async function renderPages(img){
 const L=listData(R),T=totals(L),PW=1240,PH=1754,M=84,FF=`"IBM Plex Sans KR",${SYS}`;
 const pages=[];let x,y;
 const np=()=>{const c=document.createElement('canvas');c.width=PW;c.height=PH;x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,PW,PH);pages.push(c);y=M};
 const F=(w,s,col)=>{x.font=`${w} ${s}px ${FF}`;x.fillStyle=col||'#111622'};
 const wrap=(t,mw)=>{const out=[];let line='';for(const ch of String(t)){if(x.measureText(line+ch).width>mw&&line){const sp=line.lastIndexOf(' ');if(sp>line.length*.5){out.push(line.slice(0,sp));line=line.slice(sp+1)+ch}else{out.push(line);line=ch}}else line+=ch}if(line)out.push(line);return out.length?out:['']};
 const room=h=>{if(y+h>PH-M-30){np();return true}return false};
 np();
 x.fillStyle='#1f3fd1';x.fillRect(0,0,PW,250);
 F(600,22,'#c9d3ff');x.fillText('촬영 세팅 로드맵 · 장비 리스트',M,78);
 F(700,50,'#fff');x.fillText(wrap(S.project||'이름 없는 프로젝트',PW-2*M)[0],M,148);
 F(400,24,'#e2e7ff');x.fillText([S.date,`촬영 ${hrs()}시간`,S.mode==='cine'?'시네 모드':'일반 모드',S.pmode==='main'?'메인 V-mount 분배':'장치별 자체 배터리'].filter(Boolean).join('   ·   '),M,200);
 y=290;
 const rb=R.blocks.filter(b=>b.rig);
 const box=[[`${T.kinds}종`,'품목'],[`${T.sum}개`,'총 수량'],[rb.length?rb.map(b=>Math.round(b.w)+'W').join(' · '):'—','카메라 리그 전력'],[R.rec?R.rec+'개':'—','V-mount 권장']];
 const bw=(PW-2*M-3*18)/4;
 box.forEach(([v,l],i)=>{const bx=M+i*(bw+18);x.strokeStyle='#d8dde6';x.lineWidth=2;x.beginPath();x.roundRect?x.roundRect(bx,y,bw,118,14):x.rect(bx,y,bw,118);x.stroke();F(500,19,'#596274');x.fillText(l,bx+20,y+38);F(700,v.length>8?30:38,'#111622');x.fillText(v,bx+20,y+90)});
 y+=150;
 if(R.blocks.length&&R.mainBat){F(700,24);x.fillText('전원 계획',M,y);y+=12;F(400,19,'#3a4252');
  R.blocks.forEach(b=>{y+=32;x.fillText(`· ${b.name}  ${Math.round(b.w)}W  —  ${R.mainBat.n} 1개당 약 ${hfmt(b.r)}, ${R.H}시간 무충전 기준 ${b.need}개`,M,y)});y+=44}
 if(img){const w=PW-2*M;let h=img.height*(w/img.width),dw=w;if(h>900){dw=w*900/h;h=900}room(h+60);F(700,24);x.fillText('장비 플랫레이',M,y);y+=18;x.drawImage(img,M+(w-dw)/2,y,dw,h);y+=h+40}
 if(R.warn.length){room(80);F(700,24,'#d9322a');x.fillText('확인할 점',M,y);y+=10;F(400,19,'#3a4252');R.warn.forEach(w=>wrap('· '+w,PW-2*M).forEach(l=>{room(30);y+=30;x.fillText(l,M,y)}));y+=40}
 const cN=M+60,cS=M+580,qx=PW-M-8,nW=500,sW=440;
 const catHead=(g,cont)=>{F(700,25,'#1f3fd1');x.fillStyle='#eef1fd';x.fillRect(M,y,PW-2*M,52);F(700,25,'#1f3fd1');x.fillText(g.c.name+(cont?' (계속)':''),M+18,y+35);F(500,19,'#3a4b9c');x.textAlign='right';x.fillText(`${g.rows.length}종 · ${g.sum}개`,PW-M-18,y+34);x.textAlign='left';y+=52;
  F(600,16,'#7a8293');x.fillText('확인',M+8,y+28);x.fillText('제품',cN,y+28);x.fillText('사양·비고',cS,y+28);x.textAlign='right';x.fillText('수량',qx,y+28);x.textAlign='left';y+=40};
 L.forEach(g=>{
  room(170);y+=12;catHead(g,false);
  g.rows.forEach(r=>{
   F(600,21);const nl=wrap(r.n,nW);F(400,18);const note=[r.s,r.a?`자동 ${r.a} 포함`:'',r.sp?'예비 +1':''].filter(Boolean).join(' · ');const sl=wrap(note||'—',sW);
   const rh=Math.max(nl.length*28+26,sl.length*26)+20;
   if(room(rh)){catHead(g,true)}
   x.strokeStyle='#9aa3b3';x.lineWidth=2;x.strokeRect(M+10,y+14,24,24);
   F(600,21);nl.forEach((l,k)=>x.fillText(l,cN,y+33+k*28));F(400,16,'#7a8293');x.fillText(r.b,cN,y+33+nl.length*28-2);
   F(400,18,'#3a4252');sl.forEach((l,k)=>x.fillText(l,cS,y+32+k*26));
   F(700,26);x.textAlign='right';x.fillText(String(r.t),qx,y+36);x.textAlign='left';
   y+=rh;x.strokeStyle='#e5e8ee';x.lineWidth=1.5;x.beginPath();x.moveTo(M,y);x.lineTo(PW-M,y);x.stroke()});
  y+=18});
 pages.forEach((c,i)=>{const g=c.getContext('2d');g.font=`400 16px ${FF}`;g.fillStyle='#8a93a5';g.fillText('촬영 세팅 로드맵에서 생성 · 사양·소비전력은 참고용 근사치',M,PH-44);g.textAlign='right';g.fillText(`${i+1} / ${pages.length}`,PW-M,PH-44);g.textAlign='left'});
 const imgs=[];for(const c of pages)imgs.push(await jpeg(c));
 return {imgs,pages};
}
async function makePDF(){
 try{const txt=listText()+'촬영세팅로드맵장비리스트품목총수량카메라리그전력권장확인제품사양비고계속전원계획배선도선색파랑청록주황점선무선빨강개종시간분이름없는프로젝트메인분배장치별자체배터리생성참고용근사치포함예비자동기준무충전약';
  await Promise.race([Promise.all(['400','500','600','700'].map(w=>document.fonts.load(`${w} 20px "IBM Plex Sans KR"`,txt))),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 let img=null;try{img=await svgImage(flatSVG(listData(R)))}catch(e){img=null}
 let out;try{out=await renderPages(img)}catch(e){if(!img)throw e;out=await renderPages(null)}
 return {blob:buildPDF(out.imgs),pages:out.pages};
}
let busy=false;
async function doPDF(){
 if(busy)return;busy=true;const bs=[...document.querySelectorAll('[data-act=pdf]')];bs.forEach(b=>{b.disabled=true;b.dataset.t=b.textContent;b.textContent='만드는 중…'});
 try{
  const {blob,pages}=await makePDF();
  const name=`${(S.project||'촬영장비리스트').replace(/[\\/:*?"<>|]+/g,'_').slice(0,60)}_${S.date||today()}.pdf`;
  let ok=false;
  if(DL){try{await DL.save({filename:name,data:blob});ok=true;toast('PDF를 저장했어요')}catch(e){const c=e&&e.code;if(c==='declined'){ok=true;toast('저장을 취소했어요')}else if(c==='rate_limited'){ok=true;toast('저장 창이 이미 열려 있어요. 잠시 후 다시 눌러 주세요')}else if(c==='host_unavailable'){toast('이 앱에선 파일 저장이 안 돼요. 브라우저나 컴퓨터에서 열어 주세요')}}}
  if(!ok&&!framed&&navigator.canShare&&/iPhone|iPad|Android/i.test(navigator.userAgent)){try{const f=new File([blob],name,{type:'application/pdf'});if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});ok=true}}catch(e){if(e&&e.name==='AbortError')ok=true}}
  if(!ok){try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}catch(e){}
   if(!framed)toast('PDF를 내려받았어요');else modal('PDF 미리보기',`<p class="fine" style="margin-top:0">저장 창이 뜨지 않으면 이 화면에서 파일 저장이 막혀 있는 거예요. claude.ai에서 페이지를 직접 열어 다시 누르거나, 아래 페이지 이미지를 길게 눌러 저장하세요.</p>${pages.map(c=>`<img alt="PDF 페이지" src="${c.toDataURL('image/jpeg',.85)}">`).join('')}`)}
 }catch(e){toast('PDF를 만들지 못했어요: '+(e&&e.message||e))}
 finally{busy=false;bs.forEach(b=>{b.disabled=false;b.textContent=b.dataset.t||'PDF 받기'})}
}

/* ───────── 이벤트 ───────── */

/* ───────── 기기 구분 ───────── */
let DEV='',sheetId=null,rzT=0;
function devOf(){const w=innerWidth,touch=matchMedia('(pointer:coarse)').matches;if(w<640)return'phone';if(w>=1200||(!touch&&w>=1000))return'desk';return'tablet'}
function setHH(){document.documentElement.style.setProperty('--hh',$('#band').offsetHeight+'px')}
function applyDev(first){const d=devOf();if(d===DEV)return;DEV=d;document.documentElement.dataset.dev=d;
 const f=$('#fields'),sm=$('#sample');if(d==='desk'){$('#railcfg').append(f,sm);$('#cfgwrap').hidden=true}else{$('#cfgwrap').append(f,sm)}
 lastStep=null;setHH();if(!first&&R)renderAll()}
function sheetRender(){const p=BY[sheetId];if(!p){$('#modal').hidden=true;sheetId=null;return}
 const m=S.q[p.id]||0,a=S.auto?(R.auto[p.id]||0):0,t=Math.max(0,m+a);
 $('#mb').innerHTML=`<div class="sheet"><span class="ib">${esc(p.b)}</span><span class="in">${esc(p.n)}</span>${p.s?`<span class="is">${esc(p.s)}</span>`:''}${a?`<span class="ia">자동으로 ${a}개 들어갔어요${m<0?` · ${Math.min(a,-m)}개 뺌`:m>0?` · 직접 +${m}`:''}</span>`:''}<div class="qs"><button data-act="dec" data-id="${p.id}" aria-label="빼기"${t?'':' disabled'}>−</button><output>${t}</output><button data-act="inc" data-id="${p.id}" aria-label="더하기">+</button></div>${p.u?`<button class="xdel" data-act="udel" data-id="${p.id}">직접 추가한 장비 삭제</button>`:''}</div>`}

/* ───────── 이벤트 ───────── */
const setQ=(id,v)=>{v=Math.max(-99,Math.min(99,v));if(v)S.q[id]=v;else delete S.q[id]};
let resetArm=0,resetT;
function presetOpts(){$('#f-preset').innerHTML='<option value="">세팅 불러오기…</option>'+Object.entries(PRESETS).filter(([,p])=>p.m===S.mode).map(([k,p])=>`<option value="${k}">${p.name}</option>`).join('')}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,id=b.dataset.id;
 if(a==='inc'&&b.classList.contains('im')&&DEV==='phone'){sheetId=id;$('#mt').textContent='장비 정보';sheetRender();$('#modal').hidden=false}
 else if(a==='inc'){setQ(id,(S.q[id]||0)+1);renderAll()}
 else if(a==='dec'){if(totOf(R,id)>0){setQ(id,(S.q[id]||0)-1);renderAll()}}
 else if(a==='udel'){if(sheetId){$('#modal').hidden=true;sheetId=null}undoState=snap();const p=BY[id];S.userP=S.userP.filter(x=>x.id!==id);const i=P.indexOf(p);if(i>=0)P.splice(i,1);index();delete S.q[id];Object.values(S.ws||{}).forEach(w=>w&&w.q&&delete w.q[id]);renderAll();toast('직접 추가한 장비를 지웠어요',1)}
 else if(a==='step'){S.step=b.dataset.step;if(S.step!=='list')S.lastStep=S.step;S.view='pick';renderAll();if(DEV==='phone')scrollTo(0,0);else if(DEV==='tablet'&&matchMedia('(orientation:portrait)').matches)$('.pick').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});else if(DEV==='desk')$('.pick').scrollTop=0;
  const cur=document.querySelector('.st.cur');if(cur)cur.scrollIntoView({block:'nearest',inline:'center'})}
 else if(a==='mode'){if(b.dataset.v!==S.mode){switchMode(b.dataset.v);syncForm();renderAll();toast(S.mode==='cine'?'시네 모드로 바꿨어요':'일반 모드로 바꿨어요')}}
 else if(a==='rod'){if(b.dataset.v!==S.rod){undoState=snap();setRod(b.dataset.v);renderAll();toast(`${ROD[S.rod]}로 바꿨어요`,1)}}
 else if(a==='view'){const v=b.dataset.v;if(v==='list'){if(S.step!=='list')S.lastStep=S.step;S.step='list';S.view='pick'}else if(v==='pick'){if(S.step==='list')S.step=S.lastStep||'cam';S.view='pick'}else S.view='sim';renderAll();scrollTo(0,0)}
 else if(a==='cfg'){const w=$('#cfgwrap');w.hidden=!w.hidden;b.setAttribute('aria-expanded',!w.hidden);setHH()}
 else if(a==='pdf')doPDF();
 else if(a==='applybat'&&R.mainBat){undoState=snap();setQ(R.mainBat.id,R.rec);renderAll();toast(`${R.mainBat.n} ${R.rec}개로 맞췄어요`,1)}
 else if(a==='undo'&&undoState){S=undoState;undoState=null;P.length=0;BASEP.forEach(p=>P.push(p));S.userP.forEach(p=>P.push(p));index();syncForm();lastStep=null;renderAll();$('#toast').hidden=true}
 else if(a==='copy'){const t=listText();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('리스트를 복사했어요')).catch(()=>{modal('리스트 텍스트','<textarea readonly id="ta"></textarea>');$('#ta').value=t;$('#ta').select()})}
 else if(a==='reset'){if(!resetArm){resetArm=1;b.textContent='한 번 더 누르면 비워져요';clearTimeout(resetT);resetT=setTimeout(()=>{resetArm=0;const r=$('#resetBtn');if(r)r.textContent='모두 비우기'},3000)}else{resetArm=0;undoState=snap();S.q={};renderAll();toast('모두 비웠어요',1)}}
 else if(a==='close'){$('#modal').hidden=true;sheetId=null}
});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'){$('#modal').hidden=true;sheetId=null}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){$('#modal').hidden=true;sheetId=null;return}
 const ae=document.activeElement;if(DEV!=='desk'||!ae||!ae.classList||!ae.classList.contains('im'))return;
 const all=[...document.querySelectorAll('#items .im')],i=all.indexOf(ae),id=ae.dataset.id;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=all[i+(e.key==='ArrowDown'?1:-1)];if(n)n.focus()}
 else if(e.key==='+'||e.key==='='){e.preventDefault();setQ(id,(S.q[id]||0)+1);renderAll()}
 else if(e.key==='-'||e.key==='_'){e.preventDefault();if(totOf(R,id)>0){setQ(id,(S.q[id]||0)-1);renderAll()}}});
document.addEventListener('submit',e=>{if(e.target.id!=='cadd')return;e.preventDefault();addUser(S.step)});
document.addEventListener('input',e=>{if(e.target.id==='srch'){search=e.target.value;const c=CATS.find(c=>c.id===S.step);$('#items').innerHTML=itemsHTML(c)}else if(e.target.id==='cname'){const er=$('#cerr');if(er)er.hidden=true}});
function syncForm(){$('#f-project').value=S.project||'';$('#f-date').value=S.date||'';$('#f-hours').value=S.hours;$('#f-mode').value=S.pmode;$('#f-auto').checked=!!S.auto;$('#f-spare').checked=!!S.spare;presetOpts()}
$('#f-project').addEventListener('input',e=>{S.project=e.target.value;save()});
$('#f-date').addEventListener('change',e=>{S.date=e.target.value;save()});
$('#f-hours').addEventListener('change',e=>{S.hours=e.target.value;S.hours=hrs();e.target.value=S.hours;renderAll()});
$('#f-mode').addEventListener('change',e=>{S.pmode=e.target.value;renderAll()});
$('#f-auto').addEventListener('change',e=>{S.auto=e.target.checked;renderAll()});
$('#f-spare').addEventListener('change',e=>{S.spare=e.target.checked;renderAll()});
$('#f-preset').addEventListener('change',e=>{const k=e.target.value,p=PRESETS[k];if(!p)return;undoState=snap();const w=wsFrom(k);Object.assign(S,{q:w.q,rod:w.rod,pmode:w.pmode,step:Object.keys(w.q).length?'list':'cam'});lastStep=null;syncForm();renderAll();toast(Object.keys(w.q).length?'프리셋을 불러왔어요':'빈 세팅으로 시작해요',1)});
syncForm();applyDev(true);renderAll();
addEventListener('resize',()=>{cancelAnimationFrame(rzT);rzT=requestAnimationFrame(()=>{applyDev();setHH()})});
const ro=new ResizeObserver(()=>{if(Math.round(fig.clientWidth)!==lastW&&R)drawSim()});ro.observe(fig);
if(!framed&&'serviceWorker' in navigator&&location.protocol==='https:'){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
