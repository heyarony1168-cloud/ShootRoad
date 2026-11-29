/* ───────── 일러스트 (둥근 블록 스타일) ───────── */
const SYS='"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif';
const cw=ch=>{const c=ch.codePointAt(0);return c>0x2e80?13.4:/[A-Z0-9]/.test(ch)?8.6:/[ilj.,'·:|]/.test(ch)?3.9:' '===ch?3.6:7.3};
const tw=s=>[...s].reduce((a,c)=>a+cw(c),0);
const fit=(s,max)=>{let w=0,o='';for(const ch of s){w+=cw(ch);if(w>max)return o.replace(/\s+$/,'')+'…';o+=ch}return o};
const C={bd:'#D3D1C7',dk:'#B4B2A9',dd:'#888780',mon:'#85B7EB',scr:'#B5D4F4',pw:'#F09595',wl:'#FAC775',sdi:'#378ADD',hdmi:'#1D9E75',red:'#E24B4A',wlc:'#BA7517'};
const rr=(x,y,w,h,r,f,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${ex}/>`;
const ln=(d,c,w,ex='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${ex}/>`;
const ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const badge=(x,y,n)=>{if(!(n>1))return'';const t='×'+n,w=tw(t)+14;return rr(x-w/2,y-10,w,20,10,'#5F5E5A')+`<text x="${x}" y="${y+4.6}" text-anchor="middle" class="bq">${t}</text>`};
const lbl=(x,y,t,a='middle',cls='sl',max=150)=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${cls}">${esc(fit(t,max))}</text>`;
const BAD=' stroke="#E24B4A" stroke-width="2.5" stroke-dasharray="5 4"';
const camType=c=>c.w>=50?'cine':c.w>=15?'mid':'mini';
const CAMD={cine:[128,80,46,52],mid:[104,66,40,44],mini:[84,54,34,38]};
const vcol=t=>t==='hdmi'?C.hdmi:C.sdi;
function etype(R,a,b){for(const t of['sdi','hdmi'])if(R.E.has(a+'|'+b+'|'+t))return t;return null}
const isBad=(R,k)=>!!(R.N.get(k)&&R.N.get(k).bad);
const anyQ=ids=>ids.some(id=>qq(id)>0);

function rigPanel(R){
 let g='<rect class="pnl" x=".5" y=".5" width="379" height="299" rx="16"/>'+lbl(16,26,'카메라 리그','start','sm');
 const cams=P.filter(p=>p.k==='cam'&&qq(p.id)>0);
 if(!cams.length)return{g:g+rr(120,96,140,84,16,'none',' stroke="#B4B2A9" stroke-width="2" stroke-dasharray="6 5"')+lbl(190,214,'1단계에서 카메라를 고르면','middle','sm',320)+lbl(190,236,'여기에 리그가 조립돼요','middle','sm',320),tx:null};
 const c=cams[0],nCam=cams.reduce((a,p)=>a+qq(p.id),0),[bw,bh,lw,lh]=CAMD[camType(c)],bx=170-bw/2,by=206-bh;
 const hd=qq('tophandle')?12:0,cage=qq('cage')>0,lx=bx+bw,ly=by+(bh-lh)/2;
 const mons=P.filter(p=>p.k==='mon'&&qq(p.id)>0),sets=P.filter(p=>p.k==='set'&&qq(p.id)>0);
 const mw=80,mh=50,mx=Math.min(bx-14,bx+bw-52-mw),my=by-hd-22-mh;
 const tx=sets.length?{x:bx+bw-46,y:by-hd-22,w:34,h:22}:null;
 const r0=R.rigs[0],vBat=!!r0&&R.blocks.includes(r0);
 const batX=bx-26,batY=by+bh/2-27;
 const tripod=anyQ(['tripod','tripodg']),gimbal=anyQ(['rs4pro','rs4mini'])&&!tripod,rods=anyQ(['base15','base19','rods15','rods19']);
 g+=ln('M20 272H360',C.bd,2);
 if(gimbal)g+=ln(`M${bx-24} ${by+bh/2}V${by+bh+18}H170V246`,C.dk,7)+ci(bx-24,by+bh/2,10,C.dd)+rr(158,240,24,32,9,C.dd);
 else g+=ln('M170 214L128 272M170 214V272M170 214L212 272',C.dk,5,tripod?'':' opacity=".45"')+rr(148,206,44,10,5,C.dk);
 // 케이블
 if(mons.length){const t=etype(R,c.id,mons[0].id);if(t)g+=ln(`M${bx+16} ${by}C${bx+6} ${by-18} ${mx+mw-6} ${my+mh+16} ${mx+mw-16} ${my+mh}`,vcol(t),3.5)}
 if(tx){const k='tx:'+sets[0].id;let t=etype(R,c.id,k);if(t)g+=ln(`M${bx+bw-24} ${by}C${bx+bw-24} ${by-8} ${tx.x+17} ${tx.y+tx.h+8} ${tx.x+17} ${tx.y+tx.h}`,vcol(t),3.5);
  else if(mons.length&&(t=etype(R,mons[0].id,k)))g+=ln(`M${mx+mw} ${my+mh/2}C${mx+mw+14} ${my+mh/2} ${tx.x-10} ${tx.y+tx.h/2} ${tx.x} ${tx.y+tx.h/2}`,vcol(t),3.5)}
 if(vBat&&mons.length&&R.N.get(mons[0].id)&&R.N.get(mons[0].id).pw&&R.E.has('bat|'+mons[0].id+'|pwr'))g+=ln(`M${batX+8} ${batY}C${batX} ${batY-30} ${mx-8} ${my+mh-6} ${mx} ${my+mh-12}`,C.red,3);
 // 로드·렌즈·매트박스
 if(rods)g+=ln(`M${bx+4} ${by+bh+4}H${lx+lw+30}`,C.dd,4)+rr(bx+8,by+bh-2,bw-16,8,3,C.dk);
 if(hd)g+=rr(bx+16,by-12,bw-32,8,4,C.dk)+ln(`M${bx+24} ${by-4}V${by}M${bx+bw-24} ${by-4}V${by}`,C.dk,4);
 g+=rr(lx-6,ly,lw+6,lh,10,C.dk);
 if(anyQ(['lens15','lens19']))g+=rr(lx+lw/2-6,ly+lh,12,by+bh+4-(ly+lh),3,C.dd);
 if(anyQ(['matte15','matte19','mattecl'])){const m=lx+lw;g+=`<path d="M${m} ${ly+6}L${m+24} ${ly-8}V${ly+lh+8}L${m} ${ly+lh-6}Z" fill="${C.dd}"/>`}
 if(['nucleusm2','focuspro','hi5'].some(id=>qq(id)))g+=ci(lx+lw/2,ly+lh+(rods?-2:13),10,C.dd)+ci(lx+lw/2,ly+lh+(rods?-2:13),4,C.bd);
 // 배터리·바디
 if(vBat){const mb=R.mainBat;g+=rr(batX,batY,24,54,8,C.pw,mb?'':BAD)+rr(batX+6,batY-5,12,6,3,C.dd)+badge(batX+12,batY+70,mb?qq(mb.id):0)}
 g+=rr(bx,by,bw,bh,16,C.bd)+ci(bx+18,by+18,5,C.dk)+badge(bx+bw-18,by+16,nCam);
 if(!vBat)g+=rr(bx+10,by+bh-20,18,13,4,C.pw);
 if(cage)g+=rr(bx-5,by-5,bw+10,bh+10,19,'none',` stroke="${C.dd}" stroke-width="3"`);
 // 온보드 모니터·송신기
 if(mons.length){const n=mons.reduce((a,p)=>a+qq(p.id),0);g+=ln(`M${mx+30} ${my+mh}V${by-hd}`,C.dk,5)+rr(mx,my,mw,mh,12,C.mon,isBad(R,mons[0].id)?BAD:'')+rr(mx+7,my+7,mw-14,mh-14,7,C.scr)+badge(mx+mw-8,my+8,n)+lbl(mx,my-10,mons[0].n+(mons.length>1?' 외':''),'start','sl',mw+30)}
 if(tx){const n=sets.reduce((a,p)=>a+qq(p.id),0);g+=ln(`M${tx.x+8} ${tx.y}v-10M${tx.x+tx.w-8} ${tx.y}v-10`,C.dd,3)+rr(tx.x,tx.y,tx.w,tx.h,8,C.wl,isBad(R,'tx:'+sets[0].id)?BAD:'')+badge(tx.x+tx.w+4,tx.y-12,n)+lbl(tx.x+tx.w+12,tx.y+16,sets[0].n+' TX','start','sm',366-(tx.x+tx.w+12))}
 g+=lbl(170,292,c.n+(cams.length>1?' 외':''),'middle','sl',300);
 return{g,tx:tx?{x:tx.x+tx.w/2,y:tx.y-14}:null};
}

function vilPanel(R){
 let g='<rect class="pnl" x=".5" y=".5" width="379" height="299" rx="16"/>'+lbl(16,26,'비디오 빌리지','start','sm');
 const sinks=P.filter(p=>p.k==='dm'&&qq(p.id)>0),serv=qq('serv4k')>0,sets=P.filter(p=>p.k==='set'&&qq(p.id)>0);
 const rxN=sets.reduce((a,p)=>a+qq(p.id),0);
 if(!sinks.length&&!rxN&&!serv)return{g:g+lbl(190,140,'4·5단계에서 RX와 모니터를 고르면','middle','sm',320)+lbl(190,162,'빌리지가 채워져요','middle','sm',320),rx:null};
 g+=ln('M20 272H360',C.bd,2);
 if(qq('tent'))g+=ln('M26 272V80M354 272V80',C.dk,4)+`<path d="M14 82L190 42L366 82Z" fill="${C.bd}"/>`;
 const units=[];sinks.forEach(p=>{for(let j=0;j<qq(p.id)&&units.length<2;j++)units.push({p,j})});
 const cart=qq('cart')>0,cxs=units.length===2?[128,272]:[196];let rxPt=null,acAt=null,rxLb=false;
 if(cart&&units.length)g+=ln('M74 196V256M318 196V256',C.dk,5)+rr(66,190,262,12,6,C.dk)+rr(66,236,262,9,4,C.dk)+ci(74,262,9,C.dd)+ci(318,262,9,C.dd);
 const drawRx=(x,y,set)=>{g+=ln(`M${x+8} ${y}v-8M${x+26} ${y}v-8`,C.dd,3)+rr(x,y,34,22,8,C.wl);if(!rxLb){rxLb=true;g+=lbl(x+42,y+16,set.n+' RX','start','sm',units.length===2?90:150)}if(!rxPt)rxPt={x:x+17,y:y-12}};
 units.forEach((u,i)=>{const s=u.p;
  const[mw,mh]=s.w<=45?[104,64]:s.w<=90?[118,72]:[132,80],cx=cxs[i],base=cart?190:178,mx=cx-mw/2,my=base-mh;
  if(!cart)g+=ln(`M${cx} ${base}V272M${cx} 258L${cx-24} 272M${cx} 258L${cx+24} 272`,C.dk,4);
  if(s.pw==='v')g+=rr(mx+mw-4,my+mh/2-17,15,34,5,C.pw);
  else if(OWN[s.pw])g+=rr(mx+mw-4,my+mh/2-10,12,20,4,C.pw);
  if(s.pw==='ac'){g+=ln(`M${mx+mw-12} ${my+mh}C${mx+mw} ${base+40} ${cx+44} 250 ${cx+48} 258`,C.red,2.5);acAt=acAt??cx}
  if(qq('hood'))g+=ln(`M${mx-7} ${my+mh*.55}V${my-7}H${mx+mw+7}V${my+mh*.55}`,C.dd,4);
  const shown=units.filter(v=>v.p===s).length,more=qq(s.id)-shown;
  g+=rr(mx,my,mw,mh,12,C.mon,isBad(R,s.id)?BAD:'')+rr(mx+7,my+7,mw-14,mh-14,7,C.scr)+(more>0&&u.j===shown-1?badge(mx+mw-12,my+10,more+1):'');
  if(u.j===0||units.length<2)g+=lbl(cx,my-(qq('hood')?14:10),s.n,'middle','sl',mw+30);
  const fe=[...R.E.values()].find(e=>e.b===s.id&&e.a.startsWith('rx:'));
  if(fe&&u.j<fe.n){const set=BY[fe.a.slice(3)],rx={x:cx-17,y:cart?208:base+10};g+=ln(`M${cx} ${rx.y}V${base}`,vcol(fe.t),3.5);drawRx(rx.x,rx.y,set)}});
 if(!units.length&&rxN){g+=ln('M196 200V272M196 258L172 272M196 258L220 272',C.dk,4);drawRx(179,178,sets[0])}
 if(acAt!=null)g+=rr(acAt+40,256,40,12,6,C.dd);
 if(serv)g+=rr(14,240,44,26,8,C.wl)+rr(24,186,24,40,7,C.mon)+rr(28,191,16,28,4,C.scr)+ln('M36 240V228',C.wlc,2.5,' stroke-dasharray="3 3"')+lbl(36,292,'Serv 4K','middle','sm',70);
 if(qq('chair'))g+=rr(334,206,30,18,4,C.dd)+ln('M330 236H368',C.dk,5)+ln('M334 236L364 270M364 236L334 270',C.dk,4)+badge(349,194,qq('chair'));
 return{g,rx:rxPt};
}

function sceneSVG(R,W){
 const narrow=W<640,rig=rigPanel(R),vil=vilPanel(R),o2=narrow?[0,320]:[400,0],VW=narrow?380:780,VH=narrow?620:300;
 let wlp='';
 if(rig.tx&&vil.rx){const a=rig.tx,b={x:vil.rx.x+o2[0],y:vil.rx.y+o2[1]};
  wlp=narrow?`M${a.x} ${a.y}C372 ${a.y+40} 372 ${b.y-60} ${b.x} ${b.y}`:`M${a.x} ${a.y}C${a.x+70} ${a.y-90} ${b.x-60} ${b.y-110} ${b.x} ${b.y}`;
  wlp=ln(wlp,C.wlc,3,' stroke-dasharray="7 7" class="wlx"')}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VW} ${VH}" width="100%" role="img" aria-label="카메라 리그와 비디오 빌리지 세팅 일러스트"><g>${rig.g}</g><g transform="translate(${o2[0]} ${o2[1]})">${vil.g}</g>${wlp}</svg>`;
}

/* PDF용 장비 플랫레이 */
const GEN=()=>rr(30,20,60,44,10,C.bd);
const SH={
 cam:p=>{const[bw,bh,lw,lh]=CAMD[camType(p)],s=Math.min(.8,108/(bw+lw)),x=(120-(bw+lw)*s)/2,y=(84-bh*s)/2;return rr(x+bw*s-4,y+(bh-lh)*s/2,lw*s+4,lh*s,8,C.dk)+rr(x,y,bw*s,bh*s,12,C.bd)},
 cacc:p=>({cage:rr(24,18,72,50,10,'none',` stroke="${C.dk}" stroke-width="7"`),tophandle:ln('M24 50V34H96V50',C.dk,8),nato:ln('M30 20V70',C.dk,12)+rr(22,40,16,10,3,C.dd),base15:rr(24,48,72,14,5,C.dk)+ln('M10 40H110M10 70H110',C.dd,4),base19:rr(24,46,72,16,5,C.dk)+ln('M10 38H110M10 72H110',C.dd,6),rods15:ln('M10 34H110M10 52H110',C.dd,4),rods19:ln('M10 34H110M10 54H110',C.dd,6),lens15:rr(48,22,24,30,6,C.dk)+ln('M40 60H80',C.dd,4),lens19:rr(48,22,24,30,6,C.dk)+ln('M40 60H80',C.dd,6),shoulderpad:ln('M18 60C40 30 80 30 102 60',C.dk,10)}[p.id]||`<path d="M30 30L84 14V74L30 58Z" fill="${C.dd}"/>`),
 bat:p=>['V','G','BPU'].includes(p.fam)?rr(52,6,16,8,3,C.dd)+rr(44,12,32,62,8,C.pw):rr(34,28,52,30,8,C.pw),
 chg:p=>rr(12,30,96,40,10,C.bd)+Array.from({length:Math.min(4,p.slots||1)},(_,i)=>rr(20+i*22,22,16,20,4,C.pw)).join(''),
 pacc:p=>p.id==='station'?rr(16,24,88,54,12,C.dd)+ln('M40 24V14H80V24',C.dk,5):p.id==='vac'?rr(22,26,54,32,8,C.dk)+ln('M76 42C92 42 92 62 104 62',C.dd,4):p.id==='dhub'?rr(32,30,56,26,8,C.dk)+[0,1,2,3].map(i=>ci(42+i*12,43,3,C.pw)).join(''):p.id==='npfplate'?rr(30,24,60,40,8,C.dk)+rr(38,32,44,24,6,C.pw):rr(36,12,48,62,8,C.dk)+(p.out&&p.out.dtap?ci(60,58,4,C.pw)+ci(60,28,4,C.pw):''),
 mon:()=>rr(54,62,12,14,3,C.dk)+rr(20,10,80,54,10,C.mon)+rr(27,17,66,40,6,C.scr),
 set:()=>ln('M22 36v-10M44 36v-10M74 36v-10M96 36v-10',C.dd,3)+rr(14,36,38,28,8,C.wl)+rr(66,36,38,28,8,C.wl),
 rx:()=>ln('M48 36v-10M72 36v-10',C.dd,3)+rr(40,36,40,28,8,C.wl),
 dm:()=>rr(50,68,20,8,3,C.dk)+rr(34,74,52,7,3,C.dk)+rr(8,6,104,64,10,C.mon)+rr(15,13,90,50,6,C.scr),
 sink:()=>rr(10,40,52,30,8,C.wl)+rr(78,16,28,52,7,C.mon)+ln('M62 52H76',C.wlc,2.5,' stroke-dasharray="3 3"'),
 da:()=>rr(14,28,92,32,8,C.dk)+[0,1,2,3,4,5].map(i=>ci(26+i*14,44,3.5,C.sdi)).join(''),
 ctl:p=>p.id==='tentacle'?rr(26,30,30,24,7,C.wl)+rr(64,30,30,24,7,C.wl):(p.id==='dmic2'||p.id==='rodepro')?rr(18,30,22,26,7,C.bd)+rr(46,30,22,26,7,C.bd)+rr(78,26,26,34,7,C.dk):p.id==='solidcom'?ln('M36 56V44a24 24 0 0 1 48 0V56',C.dk,6)+rr(28,50,16,24,6,C.dd)+rr(76,50,16,24,6,C.dd):p.id==='slate'?rr(22,30,76,44,6,C.dd)+rr(22,18,76,12,3,C.bd):p.u?GEN():ci(46,42,24,C.dd)+ci(46,42,9,C.bd)+rr(78,28,26,40,8,C.bd),
 rig:p=>({tripod:ln('M60 14L30 78M60 14V78M60 14L90 78',C.dk,6),tripodg:ln('M60 14L34 78M60 14V78M60 14L86 78',C.dk,5),rs4pro:ln('M40 74V24H86V54',C.dk,8)+ci(40,24,9,C.dd),rs4mini:ln('M44 74V30H80V52',C.dk,6)+ci(44,30,7,C.dd),magic7:ln('M16 70L50 30L100 46',C.dk,7)+ci(50,30,7,C.dd),noga:ln('M16 70L50 30L100 46',C.dd,7)+ci(50,30,7,C.dk),easyrig:ln('M30 80V20C30 10 90 10 96 26',C.dk,7),apple:rr(18,52,84,24,4,C.bd)+rr(30,30,60,22,4,C.dk),sandbag:`<ellipse cx="60" cy="54" rx="44" ry="20" fill="${C.dd}"/>`,monmount:rr(48,26,24,32,6,C.dk)}[p.id]||GEN()),
 gear:p=>({stand:ln('M60 6V78M60 66L34 78M60 66L86 78M60 14H104',C.dk,5),yoke:ln('M24 18V62H96V18M60 62V80',C.dk,7),hood:ln('M18 66V16H102V66',C.dd,7),cart:rr(14,34,92,12,6,C.dk)+ln('M26 46V66M94 46V66',C.dk,5)+ci(26,72,8,C.dd)+ci(94,72,8,C.dd),chair:rr(40,10,40,20,4,C.dd)+ln('M34 40H86',C.dk,6)+ln('M38 40L82 78M82 40L38 78',C.dk,5),tent:`<path d="M10 40L60 10L110 40Z" fill="${C.bd}"/>`+ln('M16 40V80M104 40V80',C.dk,4),ipadst:rr(36,8,48,62,8,C.mon)+ln('M60 70V80',C.dk,5),h2s:rr(36,30,48,26,7,C.dk)+rr(20,38,16,10,3,C.hdmi)+rr(84,38,16,10,3,C.sdi),s2h:rr(36,30,48,26,7,C.dk)+rr(20,38,16,10,3,C.sdi)+rr(84,38,16,10,3,C.hdmi)}[p.id]||GEN()),
 cab:p=>{const c=/^sdi/.test(p.id)?C.sdi:/^hdmi/.test(p.id)?C.hdmi:/^(dtap|usbc|lemo|dcdc)/.test(p.id)?C.red:p.id==='tcbnc'?C.wlc:C.dd;return p.id==='barrel'?rr(40,34,40,16,6,C.dd):`<circle cx="60" cy="42" r="30" fill="none" stroke="${c}" stroke-width="7"/><circle cx="60" cy="42" r="17" fill="none" stroke="${c}" stroke-width="7"/>`}
};
function flatSVG(L){
 const its=L.flatMap(g=>g.rows),cols=7,W=1072,cw2=(W-40)/cols,th=146,rows=Math.max(1,Math.ceil(its.length/cols)),H=rows*th+36;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`+`<style>.q{font:700 19px ${SYS};fill:#2C2C2A}.n{font:500 15px ${SYS};fill:#444441}</style>`+rr(0,0,W,H,24,'#F1EFE8');
 for(let i=1;i<cols;i++)s+=ln(`M${20+i*cw2} 20V${H-20}`,'#E3E0D6',1);
 its.forEach((r,i)=>{const x=20+(i%cols)*cw2,y=18+Math.floor(i/cols)*th,p=BY[r.id];
  const sh=p?(SH[p.k]||GEN)(p):GEN();
  s+=`<g transform="translate(${x+(cw2-120)/2} ${y+6})">${sh}</g><text x="${x+cw2/2}" y="${y+112}" text-anchor="middle" class="q">×${r.t}</text><text x="${x+cw2/2}" y="${y+134}" text-anchor="middle" class="n">${esc(fit(r.n,(cw2-16)*13/15))}</text>`});
 return s+'</svg>';
}

/* ───────── 렌더 ───────── */
let R=null,lastStep=null,search='',lastW=0;
const fig=$('#fig');
const hfmt=h=>h>=1?`${h.toFixed(1)}시간`:`${Math.round(h*60)}분`;
function totals(L){return{kinds:L.reduce((a,g)=>a+g.rows.length,0),sum:L.reduce((a,g)=>a+g.sum,0)}}
function drawSim(){const W=Math.round(fig.clientWidth)||600;lastW=W;fig.innerHTML=sceneSVG(R,W)}
function renderAll(){
 R=compute();const L=listData(R),T=totals(L);
 document.querySelectorAll('[data-act=mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.mode));
 $('#mdesc').textContent=S.mode==='cine'?'시네 카메라 · V-mount 분배 · SDI 중심으로 디테일하게 잡아요.':'미러리스 · NP-F · HDMI 중심의 가벼운 세팅이에요.';
 $('#road').innerHTML=CATS.map((c,i)=>{const n=c.id==='list'?T.sum:(L.find(g=>g.c.id===c.id)?.sum||0);
  return `<li data-s="${c.id}" class="st${n&&c.id!=='list'?' done':''}${S.step===c.id?' cur':''}"><button data-act="step" data-step="${c.id}" aria-current="${S.step===c.id?'step':'false'}"><span class="dot">${i+1}</span><span class="sl2">${c.name}</span><span class="sl3">${c.short}</span>${n?`<span class="cnt">${n}</span>`:''}</button></li>`}).join('');
 drawSim();
 const rb=R.blocks.filter(b=>b.rig),mb=R.mainBat,have=mb?qq(mb.id):0,rt=R.rigs.map(r=>Math.round(r.total)+'W');
 const c0=R.rigs[0]&&R.rigs[0].c,cf=c0&&OWN[c0.pw],cb=cf&&(P.find(p=>p.k==='bat'&&p.fam===cf&&qq(p.id)>0)||{wh:FAMWH[cf]});
 const on=Object.entries(R.ownNeed),onSum=on.reduce((a,[,n])=>a+n,0);
 $('#stats').innerHTML=[
  ['카메라 리그 전력',rt.length?rt.join(' · '):'—',rb.length?`메인 V-mount 분배 ${rb.map(b=>Math.round(b.w)+'W').join(' · ')}`:'장치별 자체 배터리'],
  mb&&rb[0]?.r?['V-mount 1개 런타임',hfmt(rb[0].r),`${mb.n} ${mb.wh}Wh 기준`]:cb&&c0.w?['카메라 배터리 1개',hfmt(cb.wh*.85/c0.w),`${FAMN[cf]} ${cb.wh}Wh 기준`]:['배터리 1개 런타임','—','배터리를 고르면 계산해요'],
  R.rec?['V-mount 권장 수량',R.rec+'개',`${R.H}시간 · 무충전 ${R.noC}개 · 지금 ${have}개`,R.rec!==have?`<button data-act="applybat">${R.rec}개로 맞추기</button>`:'']:['자체 배터리 권장',onSum?onSum+'개':'—',onSum?`${R.H}시간 · `+on.map(([f,n])=>`${FAMN[f]||f} ${n}`).join(' · '):'배터리를 고르면 계산해요'],
  ['총 수량',T.sum+'개',`${T.kinds}종 · 케이블 자동 ${S.auto?'켜짐':'꺼짐'}`]
 ].map(([a,b,c,d])=>`<div class="sc"><span>${a}</span><b>${b}</b><small>${esc(c)}</small>${d||''}</div>`).join('');
 $('#warn').innerHTML=R.warn.map(w=>`<li class="w">${esc(w)}</li>`).join('')+R.info.map(w=>`<li class="i">${esc(w)}</li>`).join('');
 renderPick(L,T);
 $('#tabCnt').textContent=T.sum?T.sum:'';
 const vw=S.view==='sim'?'sim':S.step==='list'?'list':'pick';document.documentElement.dataset.view=vw;
 document.querySelectorAll('#tabs [data-act=view]').forEach(b=>b.setAttribute('aria-current',b.dataset.v===vw?'page':'false'));
 if(DEV==='phone'&&vw==='pick')$('#mini').innerHTML=sceneSVG(R,780)+'<span class="mcap">세팅 그림 크게 보기 →</span>';
 if(sheetId&&!$('#modal').hidden)sheetRender();
 save();
}
function renderPick(L,T){
 const ae=document.activeElement,keep=ae&&ae.closest&&ae.closest('#items')&&ae.dataset.id?`#items [data-act="${ae.dataset.act}"][data-id="${ae.dataset.id}"]`+(ae.classList.contains('im')?'.im':':not(.im)'):null;
 const i=CATS.findIndex(c=>c.id===S.step),c=CATS[i];
 if(S.step!==lastStep){lastStep=S.step;search='';
  $('#phead').innerHTML=`<div class="ph"><p class="kick">${i+1}단계 / ${CATS.length} · ${S.mode==='cine'?'시네 모드':'일반 모드'}</p><h2>${c.name}</h2><p>${c.sub}</p>${c.id!=='list'?`<input class="srch" id="srch" type="search" placeholder="${c.name}에서 찾기 (브랜드·모델)" autocomplete="off"><p class="kbd">↑↓ 키로 이동 · + / − 키로 수량 조절</p>`:''}</div>`}
 $('#items').innerHTML=c.id==='list'?listHTML(L,T):itemsHTML(c);
 $('#pnav').innerHTML=`${i>0?`<button class="btn" data-act="step" data-step="${CATS[i-1].id}">← ${CATS[i-1].name}</button>`:'<span></span>'}${i<CATS.length-1?`<button class="btn pri" data-act="step" data-step="${CATS[i+1].id}">${CATS[i+1].name} →</button>`:`<button class="btn red" data-act="pdf">PDF 받기</button>`}`;
 if(keep){const el=document.querySelector(keep);if(el)el.focus({preventScroll:true})}
}
function rodHTML(){const opts=MK()==='c'?['none','15','19']:['none','15'];return `<div class="rodbox"><p class="rl">로드 마운트 시스템</p><div class="rod" role="group" aria-label="로드 마운트 시스템">${opts.map(o=>`<button data-act="rod" data-v="${o}" aria-pressed="${S.rod===o}">${ROD[o]}</button>`).join('')}</div></div>`}
function itemsHTML(c){
 const s=search.trim().toLowerCase();
 const its=P.filter(p=>p.c===c.id&&vis(p)&&(!s||(p.b+' '+p.n+' '+p.s).toLowerCase().includes(s)));
 const gs=[];its.forEach(p=>{let g=gs.find(g=>g.k===p.k);if(!g)gs.push(g={k:p.k,a:[]});g.a.push(p)});
 if(c.id==='cam'&&!gs.some(g=>g.k==='cacc'))gs.push({k:'cacc',a:[]});
 const card=p=>{const m=S.q[p.id]||0,a=S.auto?(R.auto[p.id]||0):0,t=Math.max(0,m+a);
  const note=a?`<span class="ia">자동 ${a}개${m<0?` · ${Math.min(a,-m)}개 뺌`:m>0?` · 직접 +${m}`:''}</span>`:'';
  return `<div class="it${t?' on':''}${a&&m<0?' cut':''}"><button class="im" data-act="inc" data-id="${p.id}"${DEV==='desk'&&p.s?` title="${esc(p.s)}"`:''}><span class="ib">${esc(p.b)}</span><span class="in">${esc(p.n)}</span>${p.s?`<span class="is">${esc(p.s)}</span>`:''}${note}</button><div class="qs">${p.u?`<button class="xdel" data-act="udel" data-id="${p.id}">삭제</button>`:''}<button data-act="dec" data-id="${p.id}" aria-label="${esc(p.n)} 빼기"${t?'':' disabled'}>−</button><output>${t}</output><button data-act="inc" data-id="${p.id}" aria-label="${esc(p.n)} 더하기">+</button></div></div>`};
 let h=(c.id==='cam'?rodHTML():'')+(gs.length?gs.map(g=>`<h3 class="gh">${KN[g.k]||'장비'}</h3>${g.a.length?`<div class="grid">${g.a.map(card).join('')}</div>`:''}`).join(''):'<p class="empty">찾는 장비가 없어요. 아래에서 직접 추가할 수 있어요.</p>');
 return h+`<h3 class="gh">직접 추가</h3>`+cform(c.id);
}
const SEL=(id,opts)=>`<select id="${id}">${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`;
const NUM=(id,v,min=0,max=99)=>`<input id="${id}" type="number" inputmode="numeric" min="${min}" max="${max}" value="${v}">`;
const PW_CAM=[['v','V-mount 플레이트 (본체)'],['npfz','NP-FZ100'],['npf','NP-F'],['bpu','BP-U'],['bpa','BP-A'],['lpe6','LP-E6'],['blk22','DMW-BLK22'],['npw235','NP-W235'],['enel15','EN-EL15'],['usbc','USB-C PD'],['dc','DC 12V'],['lemo2','2pin Lemo']];
const PW_DEV=[['lemo2','2pin Lemo'],['dc','DC 12V'],['usbc','USB-C PD'],['npf','NP-F 배터리'],['','전원 없음']];
const PW_VIL=[['v','V-mount 배터리'],['ac','AC 220V'],['npf','NP-F 배터리'],['lemo2','2pin Lemo'],['dc','DC 12V'],['usbc','USB-C PD']];
function cform(c){
 let f='',open='';
 if(c==='pwr'){open=' open';f=`<div class="row"><label>종류${SEL('u-kind',[['bat','배터리'],['pacc','기타 전원 액세서리']])}</label><label>마운트${SEL('u-fam',[['V','V-mount'],['G','골드마운트'],['NPF','NP-F'],['BPU','BP-U'],['ETC','기타']])}</label><label>용량 (Wh)${NUM('u-wh',99,1,2000)}</label></div><p class="cfh">출력 단자 개수 — 여기에 맞춰 장치별 전원선이 자동으로 골라져요</p><div class="row"><label>D-tap${NUM('u-dtap',1,0,8)}</label><label>USB-C PD${NUM('u-usbc',1,0,8)}</label><label>DC 12V${NUM('u-dc',0,0,8)}</label><label>2pin Lemo${NUM('u-lemo2',0,0,8)}</label></div>`}
 else if(c==='cam')f=`<div class="row"><label>SDI 출력 수${NUM('u-sdi',0,0,4)}</label><label>HDMI 출력${SEL('u-hdmi',[['full','풀 사이즈'],['micro','마이크로'],['mini','미니'],['','없음']])}</label><label>전원 입력${SEL('u-pw',PW_CAM)}</label><label>소비전력 (W)${NUM('u-w',10,0,500)}</label></div>`;
 else if(c==='mon'||c==='vil')f=`<div class="row"><label class="chk"><input type="checkbox" id="u-sdi" checked>SDI 입력</label><label class="chk"><input type="checkbox" id="u-hdmi" checked>HDMI 입력</label><label class="chk"><input type="checkbox" id="u-lo">루프아웃</label></div><div class="row"><label>전원 입력${SEL('u-pw',c==='vil'?PW_VIL:PW_DEV)}</label><label>소비전력 (W)${NUM('u-w',c==='vil'?30:12,0,500)}</label></div>`;
 else if(c==='wl')f=`<div class="row"><label class="chk"><input type="checkbox" id="u-sdi" checked>SDI 입출력</label><label class="chk"><input type="checkbox" id="u-hdmi" checked>HDMI 입출력</label></div><div class="row"><label>전원 입력${SEL('u-pw',PW_DEV)}</label><label>TX·RX 각 소비전력 (W)${NUM('u-w',10,0,100)}</label></div>`;
 return `<form class="cf" id="cadd" novalidate><label>장비 이름<input id="cname" maxlength="60" placeholder="${c==='pwr'?'SmallRig VB99 mini':c==='cab'?'SDI 0.5m':'목록에 없는 장비'}" autocomplete="off"></label>${f?`<details${open}><summary>입출력 설정</summary>${f}</details>`:''}<p class="err" id="cerr" hidden>장비 이름을 입력하세요.</p><button class="btn" type="submit">추가</button></form>`;
}
const outStr=o=>Object.entries(o).filter(([,n])=>n>0).map(([k,n])=>OUTN[k]+(n>1?' ×'+n:''));
function addUser(c){
 const v=id=>{const e=$('#'+id);return e?(e.type==='checkbox'?e.checked:e.value):null},n=(v('cname')||'').trim();
 if(!n){$('#cerr').hidden=false;$('#cname').focus();return}
 const int=(id,lo,hi,d)=>{const x=parseInt(v(id),10);return isNaN(x)?d:Math.min(hi,Math.max(lo,x))};
 const p={id:'u'+Date.now().toString(36),c,b:'직접 추가',n:n.slice(0,60),s:'',u:1};
 if(c==='pwr'){if(v('u-kind')==='bat'){const out={dtap:int('u-dtap',0,8,0),usbc:int('u-usbc',0,8,0),dc:int('u-dc',0,8,0),lemo2:int('u-lemo2',0,8,0)};Object.assign(p,{k:'bat',fam:v('u-fam')||'V',wh:int('u-wh',1,2000,99),out});p.s=[FAMN[p.fam],p.wh+'Wh',...outStr(out)].join(' · ')}else p.k='pacc'}
 else if(c==='cam'){Object.assign(p,{k:'cam',sdi:int('u-sdi',0,4,0),hdmi:v('u-hdmi')||null,pw:v('u-pw')||'v',w:int('u-w',0,500,10)});p.s=[p.sdi?`SDI ×${p.sdi}`:'',p.hdmi?`HDMI(${{full:'풀',micro:'마이크로',mini:'미니'}[p.hdmi]})`:'',PINN[p.pw],p.w+'W'].filter(Boolean).join(' · ')}
 else if(c==='mon'||c==='vil'){const sdi=v('u-sdi')?1:0,hdmi=v('u-hdmi')?1:0;Object.assign(p,{k:c==='mon'?'mon':'dm',sdi,hdmi,lo:v('u-lo')?[...(sdi?['sdi']:[]),...(hdmi?['hdmi']:[])]:[],pw:v('u-pw')||null,w:int('u-w',0,500,12)});p.s=[sdi?'SDI':'',hdmi?'HDMI':'',p.lo.length?'루프아웃':'',p.pw?PINN[p.pw]:'',p.w+'W'].filter(Boolean).join(' · ')}
 else if(c==='wl'){const x={sdi:v('u-sdi')?1:0,hdmi:v('u-hdmi')?1:0,w:int('u-w',0,100,10),pw:v('u-pw')||null};Object.assign(p,{k:'set',tx:x,rx:{...x}});p.s=[x.sdi?'SDI':'',x.hdmi?'HDMI':'',x.pw?PINN[x.pw]:'','TX 1 + RX 1'].filter(Boolean).join(' · ')}
 else p.k={ctl:'ctl',rig:'rig',cab:'cab'}[c]||'gear';
 S.userP.push(p);P.push(p);index();S.q[p.id]=1;renderAll();toast(`${p.n}을(를) 추가했어요`);
}
function listHTML(L,T){
 if(!L.length)return '<p class="empty">아직 고른 장비가 없어요. 1단계 카메라부터 시작해 보세요.</p>';
 const row=r=>`<tr><td><b>${esc(r.n)}</b><small>${esc(r.b)}</small></td><td>${esc(r.s)}${r.a?` <em>자동 ${r.a}${r.m<0?` · ${Math.min(r.a,-r.m)} 뺌`:''}</em>`:''}${r.sp?' <em>예비 +1</em>':''}</td><td class="qn"><div class="qs"><button data-act="dec" data-id="${r.id}" aria-label="빼기">−</button><output>${r.t}</output><button data-act="inc" data-id="${r.id}" aria-label="더하기">+</button></div></td></tr>`;
 return `<div class="lact"><button class="btn red" data-act="pdf">PDF 받기</button><button class="btn" data-act="copy">텍스트로 복사</button><button class="btn ghost" data-act="reset" id="resetBtn">모두 비우기</button></div><p class="lsum">${S.mode==='cine'?'시네 모드':'일반 모드'} · ${T.kinds}종 · 총 ${T.sum}개${R.warn.length?` · 확인할 점 ${R.warn.length}건`:''}</p>`+
  L.map(g=>`<section class="lg"><h3>${g.c.name}<span>${g.rows.length}종 · ${g.sum}개</span></h3><table class="stack"><thead><tr><th>제품</th><th>사양·비고</th><th>수량</th></tr></thead><tbody>${g.rows.map(row).join('')}</tbody></table></section>`).join('');
}
