const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let framed=true;try{framed=window.top!==window}catch(e){}

/* ───────── 단계 ───────── */
const CATS=[
 {id:'cam',short:'카메라',name:'카메라',sub:'바디와 로드 시스템(15mm·19mm), 케이지·탑핸들 같은 카메라 액세서리를 여기서 함께 골라요.'},
 {id:'pwr',short:'전원',name:'배터리·전원',sub:'배터리의 출력 단자(D-tap·USB-C·DC)에 맞춰 장치마다 전원선이 자동으로 정해져요. 원하는 배터리는 아래에서 직접 추가하세요.'},
 {id:'mon',short:'모니터',name:'온보드 모니터',sub:'촬영감독·포커스풀러용. 카메라의 남은 출력과 모니터 루프아웃을 따져 연결해요.'},
 {id:'wl',short:'무선',name:'무선 송수신',sub:'TX는 카메라에, RX는 비디오 빌리지로 가요. 받는 곳을 늘리려면 추가 RX를 더하세요.'},
 {id:'vil',short:'빌리지',name:'디렉터스 모니터',sub:'감독·클라이언트 모니터와 비디오 빌리지 구성품. 모니터 수만큼 RX 출력이 필요해요.'},
 {id:'ctl',short:'컨트롤',name:'포커스·컨트롤',sub:'무선 포커스, 타임코드, 인터컴, 무선 마이크.'},
 {id:'rig',short:'리깅',name:'리깅·지지',sub:'트라이포드, 짐벌, 암처럼 장비를 세우고 붙이는 것들.'},
 {id:'cab',short:'케이블',name:'케이블',sub:'자동으로 들어간 선은 −로 빼고 다른 길이·종류로 바꿀 수 있어요. 연결에 선이 모자라면 경고로 알려줘요.'},
 {id:'list',short:'리스트',name:'최종 리스트',sub:'분류별 수량을 확인하고 PDF로 받으세요.'}];
const KN={cam:'카메라 바디',cacc:'카메라 액세서리',bat:'배터리',chg:'충전기',pacc:'전원 액세서리',mon:'온보드 모니터',set:'송수신 세트 (TX + RX)',rx:'추가 수신기 (RX)',dm:'디렉터스 모니터',sink:'모바일 모니터링',da:'신호 분배',gear:'빌리지 장비',ctl:'컨트롤·오디오',rig:'리깅·지지',cab:'케이블·커넥터'};
const ROD={none:'로드 없음 (케이지만)',15:'15mm LWS',19:'19mm 스튜디오'};

/* ───────── 장비 DB ─────────  m: c=시네 모드 전용, g=일반 모드 전용, 없음=공통 */
const P=[];
const cam=(id,b,n,s,w,sdi,hdmi,pw,m)=>P.push({id,c:'cam',k:'cam',b,n,s,w,sdi,hdmi,pw,m});
cam('alexa35','ARRI','ALEXA 35','12G-SDI ×2 · 24V(V-mount 어댑터) · 약 90W',90,2,null,'v','c');
cam('minilf','ARRI','ALEXA Mini LF','SDI ×2 · 약 75W',75,2,null,'v','c');
cam('venice2','Sony','VENICE 2','SDI ×4 · 약 76W',76,4,null,'v','c');
cam('burano','Sony','BURANO','12G-SDI · HDMI · 약 66W',66,1,'full','v','c');
cam('fx9','Sony','FX9','12G-SDI · HDMI · BP-U · 약 35W',35,1,'full','bpu','c');
cam('vraptor','RED','V-RAPTOR [X]','12G-SDI · Micro V · 약 60W',60,1,null,'v','c');
cam('ursacine','Blackmagic','URSA Cine 12K LF','12G-SDI ×2 · 약 70W',70,2,null,'v','c');
cam('c400','Canon','EOS C400','12G-SDI · HDMI · BP-A · 약 25W',25,1,'full','bpa','c');
cam('fx6','Sony','FX6','12G-SDI · HDMI · BP-U · 약 18W',18,1,'full','bpu');
cam('komodox','RED','KOMODO-X','12G-SDI · Micro V · 약 35W',35,1,null,'v');
cam('c70','Canon','EOS C70','HDMI(풀) · BP-A · 약 15W',15,0,'full','bpa');
cam('pyxis','Blackmagic','PYXIS 6K','12G-SDI · HDMI · NP-F · 약 25W',25,1,'full','npf');
cam('pocket6k','Blackmagic','Pocket 6K Pro','HDMI(풀) · NP-F570 · 약 18W',18,0,'full','npf');
cam('fx3','Sony','FX3 / FX30','HDMI(풀) · NP-FZ100 · 약 8W',8,0,'full','npfz','g');
cam('a7s3','Sony','α7S III','HDMI(풀) · NP-FZ100 · 약 7W',7,0,'full','npfz','g');
cam('a7iv','Sony','α7 IV','HDMI(풀) · NP-FZ100 · 약 7W',7,0,'full','npfz','g');
cam('zve1','Sony','ZV-E1','HDMI(마이크로) · NP-FZ100 · 약 6W',6,0,'micro','npfz','g');
cam('r5c','Canon','EOS R5 C','HDMI(마이크로) · LP-E6NH · 약 12W',12,0,'micro','lpe6','g');
cam('r5m2','Canon','EOS R5 Mark II','HDMI(풀) · LP-E6P · 약 9W',9,0,'full','lpe6','g');
cam('s5iix','Panasonic','LUMIX S5IIX','HDMI(풀) · DMW-BLK22 · 약 9W',9,0,'full','blk22','g');
cam('gh7','Panasonic','LUMIX GH7','HDMI(풀) · DMW-BLK22 · 약 9W',9,0,'full','blk22','g');
cam('xh2s','FUJIFILM','X-H2S','HDMI(풀) · NP-W235 · 약 8W',8,0,'full','npw235','g');
cam('z8','Nikon','Z8','HDMI(풀) · EN-EL15c · 약 9W',9,0,'full','enel15','g');
cam('pocket4k','Blackmagic','Pocket 4K','HDMI(풀) · LP-E6 · 약 16W',16,0,'full','lpe6','g');

const cacc=(id,b,n,s,m,rod)=>P.push({id,c:'cam',k:'cacc',b,n,s,m,rod});
cacc('cage','범용','카메라 케이지','기종 전용');
cacc('tophandle','범용','탑핸들','NATO·ARRI 로제트');
cacc('nato','범용','NATO 사이드 핸들','');
cacc('base15','범용','15mm LWS 베이스플레이트','숄더·트라이포드 겸용',null,'15');
cacc('rods15','범용','15mm 로드 세트','길이별 2쌍',null,'15');
cacc('lens15','범용','15mm 렌즈 서포트','',null,'15');
cacc('matte15','범용','매트박스 (15mm 로드)','4×5.65 필터',null,'15');
cacc('base19','범용','19mm 스튜디오 베이스플레이트','무거운 렌즈·줌용','c','19');
cacc('rods19','범용','19mm 로드 세트','스틸 로드','c','19');
cacc('lens19','범용','19mm 렌즈 서포트','','c','19');
cacc('matte19','범용','매트박스 (19mm 스튜디오)','6.6×6.6 필터','c','19');
cacc('mattecl','범용','클램프온 매트박스','렌즈에 직접 장착',null,'none');
cacc('shoulderpad','범용','숄더 패드','');

const bat=(id,b,n,s,fam,wh,out,m)=>P.push({id,c:'pwr',k:'bat',b,n,s,fam,wh,out:out||{},m});
bat('idx150','IDX','DUO-C150P','V-mount · 143Wh · D-tap ×2','V',143,{dtap:2});
bat('idx98','IDX','DUO-C98','V-mount · 97Wh · D-tap','V',97,{dtap:1});
bat('srvb50','SmallRig','VB50 mini V-mount','V-mount · 50Wh · D-tap · USB-C PD','V',50,{dtap:1,usbc:1});
bat('srvb99','SmallRig','VB99 mini V-mount','V-mount · 99Wh · D-tap · USB-C PD','V',99,{dtap:1,usbc:1});
bat('sr99','SmallRig','VB99 Pro mini V-mount','V-mount · 99Wh · D-tap · USB-C PD','V',99,{dtap:1,usbc:1});
bat('srvb155','SmallRig','VB155 mini V-mount','V-mount · 155Wh · D-tap · USB-C PD','V',155,{dtap:1,usbc:1});
bat('srvb212','SmallRig','VB212 mini V-mount','V-mount · 212Wh · D-tap · USB-C PD','V',212,{dtap:1,usbc:1});
bat('swx98','Core SWX','Hypercore NEO 98 Mini','V-mount · 98Wh · D-tap · USB-C','V',98,{dtap:1,usbc:1});
bat('bebob290','bebob','V290RM-CINE','V-mount · 287Wh · D-tap ×2 · 12/24V','V',287,{dtap:2},'c');
bat('helix360','Core SWX','Helix Max 360','V-mount · 360Wh · D-tap ×2 · USB-C','V',360,{dtap:2,usbc:1},'c');
bat('titon150','Anton/Bauer','Titon 150','골드마운트 · 144Wh','G',144,{dtap:1},'c');
bat('bpu100','Sony','BP-U100','BP-U · 98Wh','BPU',98);
bat('bpa60','Canon','BP-A60','BP-A · 약 63Wh','BPA',63);
bat('npf970','호환','NP-F970','NP-F · 약 47Wh','NPF',47);
bat('npfz100','Sony','NP-FZ100','NP-FZ · 16Wh','NPFZ',16);
bat('lpe6nh','Canon','LP-E6NH','LP-E6 · 약 16Wh','LPE6',16,null,'g');
bat('blk22','Panasonic','DMW-BLK22','BLK22 · 약 16Wh','BLK22',16,null,'g');
bat('npw235','FUJIFILM','NP-W235','NP-W235 · 약 16Wh','NPW235',16,null,'g');
bat('enel15c','Nikon','EN-EL15c','EN-EL15 · 약 16Wh','ENEL15',16,null,'g');
const chg=(id,b,n,s,fam,slots,m)=>P.push({id,c:'pwr',k:'chg',b,n,s,fam,slots,m});
chg('chg_idx','IDX','VL-4X','V-mount 4구 순차 충전','V',4);
chg('chg_v2','SmallRig','V-mount 2구 충전기','V-mount 2구 동시 충전','V',2);
chg('chg_ab','Anton/Bauer','LP4','골드마운트 4구','G',4,'c');
chg('chg_bpu','Sony','BC-U2A','BP-U 2구','BPU',2);
chg('chg_bpa','Canon','CG-A20','BP-A 충전기','BPA',1);
chg('chg_npf','호환','NP-F 2구 충전기','NP-F 2구 · USB-C 입력','NPF',2);
chg('chg_npfz','Sony','NP-FZ100 2구 충전기','NP-FZ 2구','NPFZ',2);
chg('chg_lpe6','호환','LP-E6 2구 충전기','','LPE6',2,'g');
chg('chg_blk22','호환','DMW-BLK22 2구 충전기','','BLK22',2,'g');
chg('chg_npw235','호환','NP-W235 2구 충전기','','NPW235',2,'g');
chg('chg_enel15','호환','EN-EL15 2구 충전기','','ENEL15',2,'g');
const pacc=(id,b,n,s,x,m)=>P.push({id,c:'pwr',k:'pacc',b,n,s,m,...(x||{})});
pacc('vplate','범용','V-mount 플레이트 + D-tap','로드·케이지 마운트 · D-tap ×2',{plate:1,out:{dtap:2}});
pacc('vplate0','범용','V-mount 플레이트 (D-tap 없음)','배터리 출력만 사용 · D-tap은 케이블에서',{plate:1,out:{}});
pacc('hotswap','Core SWX','V-mount 핫스왑 플레이트','교체 중 전원 유지 · D-tap ×2',{plate:1,out:{dtap:2}},'c');
pacc('dhub','범용','D-tap 4구 허브','D-tap 1개 → 4개');
pacc('npfplate','범용','NP-F 어댑터 플레이트','NP-F → DC 12V · USB-C 출력',null,'g');
pacc('vac','범용','V-mount AC 어댑터','220V → V-mount 플레이트 · 빌리지 상시 전원',null,'c');
pacc('station','EcoFlow','휴대용 파워스테이션 1kWh급','야외 빌리지·충전용 AC');

const mon=(id,b,n,s,w,sdi,hdmi,lo,pw,m)=>P.push({id,c:'mon',k:'mon',b,n,s,w,sdi,hdmi,lo,pw,m});
mon('cine7','SmallHD','Cine 7','7″ 1800nit · SDI/HDMI · 루프아웃 · 2pin',20,1,1,['sdi','hdmi'],'lemo2','c');
mon('ultra7','SmallHD','Ultra 7','7″ 2300nit · 12G-SDI/HDMI · 2pin',30,1,1,['sdi','hdmi'],'lemo2','c');
mon('f7h','TVLogic','F-7H mk2','7″ 3600nit · SDI/HDMI · NP-F',25,1,1,['sdi','hdmi'],'npf','c');
mon('indie7','SmallHD','Indie 7','7″ · SDI/HDMI · 루프아웃 · 2pin',15,1,1,['sdi','hdmi'],'lemo2');
mon('shinobi7','Atomos','Shinobi 7','7″ 2200nit · SDI/HDMI · NP-F',14,1,1,['sdi','hdmi'],'npf');
mon('bm7','Portkeys','BM7 III DS','7″ 2200nit · SDI/HDMI · 카메라 컨트롤 · DC',12,1,1,['sdi','hdmi'],'dc');
mon('ninjav','Atomos','Ninja V+','5.2″ 레코더 · HDMI 입출력 · NP-F',12,0,1,['hdmi'],'npf');
mon('shinobi2','Atomos','Shinobi II','5.2″ 1500nit · HDMI 입력 · NP-F',7,0,1,[],'npf','g');
mon('f6plus','FEELWORLD','F6 Plus','5.5″ · HDMI 입출력 · NP-F',7,0,1,['hdmi'],'npf','g');

const io=(w,pw)=>({sdi:1,hdmi:1,w,pw});
const wl=(id,b,n,s,tx,rx,m)=>{P.push({id,c:'wl',k:'set',b,n,s:s+' · TX 1 + RX 1',tx,rx,m});P.push({id:'rx_'+id,c:'wl',k:'rx',parent:id,b,n:n+' 추가 RX',s:'같은 TX 신호를 한 곳 더 받기',rx,m})};
wl('bolt6xt','Teradek','Bolt 6 XT 750','약 230m · 지연 1ms 미만 · 2pin',io(12,'lemo2'),io(14,'lemo2'),'c');
wl('bolt4klt','Teradek','Bolt 4K LT 750','약 230m · 지연 1ms 미만 · 2pin',io(10,'lemo2'),io(12,'lemo2'),'c');
wl('storm3000','Vaxis','Storm 3000 DV','약 900m · 지연 1ms 미만 · 2pin',io(13,'lemo2'),io(13,'lemo2'),'c');
wl('pyros','Hollyland','Pyro S','약 365m · 지연 약 50ms · NP-F',io(8,'npf'),io(8,'npf'));
wl('mars4k','Hollyland','Mars 4K','약 137m · 지연 약 0.08초 · NP-F',io(9,'npf'),io(9,'npf'));
wl('cineview','Accsoon','CineView Master 4K','약 365m · 앱 모니터링 · NP-F',io(9,'npf'),io(9,'npf'));
wl('djisdr','DJI','SDR Transmission','장거리(가시거리 수 km) · 지연 약 35ms · USB-C',io(10,'usbc'),io(10,'usbc'));

const dm=(id,b,n,s,w,pw,m,k='dm',x={})=>P.push({id,c:'vil',k,b,n,s,w,pw,m,sdi:1,hdmi:1,lo:['sdi'],...x});
dm('cine13','SmallHD','Cine 13','13″ 4K · 1500nit · SDI/HDMI · V-mount',45,'v','c');
dm('cine18','SmallHD','Cine 18','18″ 4K HDR · SDI/HDMI · V-mount',90,'v','c');
dm('sumo19','Atomos','Sumo 19SE','19″ 1200nit · 레코더 · V-mount',45,'v','c');
dm('dm241','Flanders Scientific','DM241','24″ 레퍼런스 · AC 전원',120,'ac','c');
dm('pvmx2400','Sony','PVM-X2400','24″ 4K HDR 레퍼런스 · AC 전원',150,'ac','c');
dm('lum171','TVLogic','LUM-171G','17″ 풀HD · SDI/HDMI · V-mount',40,'v');
dm('a11','Lilliput','A11','10.1″ 4K · SDI/HDMI · NP-F',14,'npf','g');
dm('lut11s','FEELWORLD','LUT11S','10.1″ 2000nit · SDI/HDMI · NP-F',18,'npf','g');
dm('serv4k','Teradek','Serv 4K','아이폰·아이패드 모니터링 인코더 · 2pin',12,'lemo2',null,'sink',{lo:[]});
dm('da4k','Blackmagic','Mini Converter SDI Distribution 4K','SDI 1입력 → 8출력 · AC',6,'ac','c','da',{lo:[]});
const gear=(id,b,n,s,m)=>P.push({id,c:'vil',k:'gear',b,n,s,m});
gear('h2s','Blackmagic','Micro Converter HDMI → SDI 12G','USB 전원');
gear('s2h','Blackmagic','Micro Converter SDI → HDMI 12G','USB 전원');
gear('stand','범용','C-스탠드 40″','모니터 거치');
gear('yoke','범용','모니터 요크','13~19″ 모니터용','c');
gear('hood','범용','모니터 선후드','야외 시인성');
gear('cart','범용','비디오 빌리지 카트','모니터·RX 일체 이동','c');
gear('ipadst','범용','아이패드 스탠드 마운트','앱 모니터링용','g');
gear('chair','범용','디렉터스 체어','');
gear('tent','범용','차양 텐트 3×3m','야외 빌리지');

const ctl=(id,b,n,s,w,pw,m)=>P.push({id,c:'ctl',k:'ctl',b,n,s,w,pw,m});
ctl('nucleusm2','Tilta','Nucleus-M II','무선 FIZ 키트 · 모터 2개 · 자체 배터리',0,null);
ctl('hi5','ARRI','Hi-5 + cforce mini RF','무선 렌즈 컨트롤 · 카메라 전원',0,null,'c');
ctl('focuspro','DJI','Focus Pro','LiDAR 오토포커스 · 모터 + 핸드유닛 · USB-C',8,'usbc');
ctl('tentacle','Tentacle Sync','Sync E mkII 세트','타임코드 2개',0,null);
ctl('solidcom','Hollyland','Solidcom C1 Pro','무선 인터컴 4인',0,null);
ctl('dmic2','DJI','Mic 2','무선 마이크 · TX 2 + RX 1',0,null);
ctl('rodepro','RØDE','Wireless PRO','무선 마이크 · TX 2 + RX 1 · 32비트 플로트',0,null);
ctl('slate','범용','타임코드 슬레이트','클래퍼보드',0,null);

const rig=(id,b,n,s,m)=>P.push({id,c:'rig',k:'rig',b,n,s,m});
rig('tripod','Sachtler','Flowtech 100 + FSB 8','트라이포드 세트 · 100mm 볼','c');
rig('tripodg','범용','비디오 트라이포드','75mm 볼 · 플루이드 헤드','g');
rig('rs4pro','DJI','RS 4 Pro','짐벌 · 최대 4.5kg');
rig('rs4mini','DJI','RS 4 Mini','짐벌 · 미러리스용','g');
rig('easyrig','Easyrig','Vario 5','','c');
rig('magic7','범용','매직암 7″','모니터·TX 거치');
rig('noga','Noga','노가 암','');
rig('monmount','범용','모니터 마운트','로드·콜드슈');
rig('apple','범용','애플박스 세트','','c');
rig('sandbag','범용','샌드백','');

const cab=(id,n,s)=>P.push({id,c:'cab',k:'cab',b:'케이블',n,s});
cab('sdi03','12G-SDI BNC 0.3m','카메라 ↔ 온보드 장치');
cab('sdi1','12G-SDI BNC 1m','RX ↔ 모니터');
cab('sdi3','12G-SDI BNC 3m','');
cab('sdi10','12G-SDI BNC 10m','');
cab('sdi30','12G-SDI BNC 30m 드럼','유선 백업 라인');
cab('hdmiff','HDMI 풀 ↔ 풀 코일','0.3~0.6m');
cab('hdmi3','HDMI 풀 ↔ 풀 3m','');
cab('hdmimf','HDMI 마이크로 ↔ 풀 코일','');
cab('hdmimm','HDMI 미니 ↔ 풀 코일','');
cab('dtaplemo2','D-tap → 2pin Lemo','SmallHD·Teradek 등');
cab('dtapdc','D-tap → DC 5.5/2.5','');
cab('dtapusbc','D-tap → USB-C PD','');
cab('dtapnpf','D-tap → NP-F 더미배터리','');
cab('dtapnpfz','D-tap → NP-FZ100 더미배터리','');
cab('dtapbpa','D-tap → BP-A 더미배터리','');
cab('dtapbpu','D-tap → BP-U 더미배터리','');
cab('dtapdummy','D-tap → 더미배터리 (기종 전용)','LP-E6·BLK22·NP-W235 등');
cab('usbcpd','USB-C PD 케이블','USB-C ↔ USB-C');
cab('usbclemo2','USB-C PD → 2pin Lemo','12V 트리거');
cab('usbcdc','USB-C PD → DC 12V','12V 트리거');
cab('usbcnpfz','USB-C PD → NP-FZ100 더미배터리','');
cab('usbcdummy','USB-C PD → 더미배터리 (기종 전용)','');
cab('lemo2lemo2','2pin Lemo ↔ 2pin Lemo','');
cab('dcdc','DC 5.5 ↔ DC 5.5','');
cab('dtapsplit','D-tap 1→3 분배 케이블','D-tap 포트 부족 시');
cab('dtapext','D-tap 연장 1m','');
cab('barrel','BNC 배럴 (F-F)','');
cab('tcbnc','타임코드 케이블 3.5mm → BNC','');
cab('usbc','USB-C 케이블','컨버터·장치 전원');
cab('multitap','멀티탭 6구 5m','');
cab('reel','AC 릴선 30m','');

const BASEP=P.slice();
const BY={};
const index=()=>{for(const k in BY)delete BY[k];P.forEach(p=>BY[p.id]=p)};index();
const OWN={npf:'NPF',npfz:'NPFZ',bpa:'BPA',bpu:'BPU',lpe6:'LPE6',blk22:'BLK22',npw235:'NPW235',enel15:'ENEL15'};
const FAMN={V:'V-mount',G:'골드마운트',NPF:'NP-F',NPFZ:'NP-FZ100',BPA:'BP-A',BPU:'BP-U',LPE6:'LP-E6',BLK22:'DMW-BLK22',NPW235:'NP-W235',ENEL15:'EN-EL15',ETC:'기타'};
const FAMWH={NPF:47,NPFZ:16,BPA:63,BPU:98,LPE6:16,BLK22:16,NPW235:16,ENEL15:16,ETC:50};
const PINN={v:'V-mount',ac:'AC 220V',lemo2:'2pin Lemo',dc:'DC 12V',usbc:'USB-C PD',npf:'NP-F',npfz:'NP-FZ100',bpa:'BP-A',bpu:'BP-U',lpe6:'LP-E6',blk22:'BLK22',npw235:'NP-W235',enel15:'EN-EL15'};
const OUTN={dtap:'D-tap',usbc:'USB-C PD',dc:'DC 12V',lemo2:'2pin Lemo'};

/* ───────── 전원선 매칭 ───────── */
const PREF={lemo2:['lemo2','dtap','usbc'],dc:['dc','dtap','usbc'],usbc:['usbc','dtap']};
const prefOf=pin=>PREF[pin]||['dtap','usbc'];
function cableFor(pin,out){
 if(pin==='lemo2')return{lemo2:'lemo2lemo2',dtap:'dtaplemo2',usbc:'usbclemo2',dc:'dtaplemo2'}[out];
 if(pin==='dc')return{dc:'dcdc',dtap:'dtapdc',usbc:'usbcdc'}[out];
 if(pin==='usbc')return{usbc:'usbcpd',dtap:'dtapusbc'}[out]||'usbcpd';
 if(out==='usbc')return pin==='npfz'?'usbcnpfz':'usbcdummy';
 return{npf:'dtapnpf',npfz:'dtapnpfz',bpa:'dtapbpa',bpu:'dtapbpu'}[pin]||'dtapdummy';
}
const sumPorts=(...a)=>{const o={dtap:0,usbc:0,dc:0,lemo2:0};a.forEach(x=>{for(const k in o)o[k]+=(x&&x[k])||0});return o};
function alloc(blk,pin){const pr=prefOf(pin);let t=pr.find(o=>blk.ports[o]>0);if(t)blk.ports[t]--;else{t=pr.includes('dtap')?'dtap':pr[0];blk.over[t]=(blk.over[t]||0)+1}return cableFor(pin,t)}
const famOf=id=>/^sdi\d/.test(id)?'sdi':(id==='hdmiff'||id==='hdmi3')?'hdmi':(BY[id]&&BY[id].plate)?'plate':id;
const famLabel=f=>({sdi:'SDI 케이블',hdmi:'HDMI 풀↔풀 케이블',plate:'V-mount 플레이트'})[f]||(BY[f]?BY[f].n:f);

/* ───────── 상태 ───────── */
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const PRESETS={
 ad:{m:'cine',name:'광고 1캠 · ALEXA 35 + Bolt 6',rod:'19',pmode:'main',q:{alexa35:1,cage:1,tophandle:1,base19:1,rods19:1,lens19:1,matte19:1,cine7:1,bolt6xt:1,rx_bolt6xt:1,cine13:2,serv4k:1,idx150:6,chg_idx:2,hotswap:1,nucleusm2:1,tentacle:1,stand:2,yoke:2,hood:2,cart:1,chair:2,tripod:1,sandbag:4,apple:1,sdi10:1}},
 docu:{m:'cine',name:'다큐 2캠 · FX6 ×2 + Pyro S',rod:'15',pmode:'main',q:{fx6:2,cage:2,tophandle:2,base15:2,rods15:2,indie7:2,pyros:2,lum171:2,srvb155:6,chg_v2:2,bpu100:4,chg_bpu:1,tentacle:1,solidcom:1,tripod:2,stand:2,yoke:2}},
 gsolo:{m:'gen',name:'원맨 · FX3 + Mars 4K',rod:'none',pmode:'own',q:{fx3:1,cage:1,tophandle:1,ninjav:1,mars4k:1,a11:1,npf970:6,chg_npf:1,npfz100:3,chg_npfz:1,magic7:1,stand:1,tripodg:1,dmic2:1}},
 gvlog:{m:'gen',name:'짐벌 원맨 · α7 IV + RS 4 Mini',rod:'none',pmode:'own',q:{a7iv:1,f6plus:1,rs4mini:1,dmic2:1,npfz100:4,chg_npfz:1,npf970:2,chg_npf:1}},
 g2cam:{m:'gen',name:'인터뷰 2캠 · FX3 ×2 + CineView',rod:'15',pmode:'main',q:{fx3:2,cage:2,tophandle:2,base15:2,rods15:2,ninjav:2,cineview:2,lut11s:2,srvb99:6,chg_v2:2,npf970:4,chg_npf:1,tripodg:2,stand:2,rodepro:1,tentacle:1}},
 emptyc:{m:'cine',name:'빈 세팅에서 시작',rod:'15',pmode:'main',q:{}},
 emptyg:{m:'gen',name:'빈 세팅에서 시작',rod:'none',pmode:'own',q:{}}};
const wsFrom=k=>{const p=PRESETS[k];return{q:{...p.q},rod:p.rod,pmode:p.pmode,step:'cam'}};
const KEY='shootroad-v2';
let S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
if(!S||S.v!==2||!S.q){const w=wsFrom('ad');S={v:2,project:'',date:today(),hours:10,auto:true,spare:false,mode:'cine',...w,ws:{gen:wsFrom('gsolo')},userP:[]}}
S.userP=Array.isArray(S.userP)?S.userP.filter(p=>p&&p.id&&p.c&&p.k):[];
S.userP.forEach(p=>P.push(p));index();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const hrs=()=>Math.min(48,Math.max(.5,parseFloat(S.hours)||10));
const qq=id=>Math.max(0,S.q[id]||0);
const MK=()=>S.mode==='cine'?'c':'g';
const vis=p=>(!p.m||p.m===MK())&&(!p.rod||p.rod===S.rod);
function switchMode(m){if(m===S.mode)return;S.ws=S.ws||{};S.ws[S.mode]={q:S.q,rod:S.rod,pmode:S.pmode,step:S.step};const w=S.ws[m]||wsFrom(m==='cine'?'ad':'gsolo');Object.assign(S,{q:w.q||{},rod:w.rod||'15',pmode:w.pmode||'main',step:w.step||'cam',mode:m});lastStep=null}
const RODSETS=[['base15','base19',null],['rods15','rods19',null],['lens15','lens19',null],['matte15','matte19','mattecl']];
function setRod(r){const ix={15:0,19:1,none:2}[r];RODSETS.forEach(g=>{const n=g.reduce((a,id)=>a+(id?qq(id):0),0);g.forEach(id=>{if(id)delete S.q[id]});const t=g[ix];if(t&&n&&(MK()==='c'||!BY[t].m))S.q[t]=n});S.rod=r}

/* ───────── 연결·전원 계산 ───────── */
function compute(){
 const H=hrs(),main=S.pmode==='main';
 const ex=f=>P.filter(p=>f(p)&&qq(p.id)>0).flatMap(p=>Array.from({length:qq(p.id)},()=>p));
 const auto={},need={},add=(id,n=1)=>{if(!id||!BY[id]||n<=0)return;auto[id]=(auto[id]||0)+n;const f=famOf(id);need[f]=(need[f]||0)+n};
 const N=new Map(),E=new Map(),warn=[],info=[];
 const node=(k,lane,label,sub)=>{let n=N.get(k);if(!n){n={k,lane,label,sub,q:0};N.set(k,n)}n.q++;return n};
 const edge=(a,b,t,cb)=>{const k=a+'|'+b+'|'+t;let e=E.get(k);if(!e){e={a,b,t,n:0};E.set(k,e)}e.n++;if(cb)add(cb)};
 const mainBat=P.filter(p=>p.k==='bat'&&p.fam==='V'&&qq(p.id)>0).sort((a,b)=>qq(b.id)-qq(a.id))[0]||null;
 const batOut=mainBat?mainBat.out||{}:{dtap:1};
 const own=[],blocks=[];let useV=false,useAC=false;
 const mark=k=>{const n=N.get(k);if(n)n.pw=1};
 const onV=(blk,k,pin,w)=>{add(alloc(blk,pin));blk.w+=w;edge('bat',k,'pwr');useV=true;mark(k)};
 const ownPow=(k,name,pin,w)=>{if(!pin)return;if(OWN[pin]){own.push({name,fam:OWN[pin],w});mark(k);return}
  if(PREF[pin]){add('npfplate');add(cableFor(pin,pin==='dc'?'dc':'usbc'));own.push({name,fam:'NPF',w});mark(k)}};
 const ovCheck=(b,dt0)=>{if(b.over.dtap){if(dt0>0){const n=Math.ceil(b.over.dtap/2);add('dtapsplit',n);info.push(`${b.name}: D-tap 출력이 ${b.over.dtap}개 모자라 분배 케이블 ${n}개를 넣었어요.`)}else warn.push(`${b.name}: 배터리·플레이트에 D-tap 출력이 없어요. D-tap 플레이트나 분배 허브를 고르세요.`)}
  if(b.over.usbc)warn.push(`${b.name}: USB-C 출력이 ${b.over.usbc}개 모자라요. USB-C가 있는 배터리나 D-tap 선으로 바꾸세요.`)};

 /* 카메라 리그 */
 const cams=ex(p=>p.k==='cam');
 const rigs=cams.map((c,i)=>({c,dev:[],w:0,rig:1,over:{},name:cams.length>1?String.fromCharCode(65+i)+'캠 리그':'카메라 리그'}));
 const nR=rigs.length;
 cams.forEach(c=>node(c.id,1,c.n,c.b));
 const sets=ex(p=>p.k==='set');
 sets.forEach((s,i)=>{const k='tx:'+s.id;node(k,2,s.n+' TX',s.b);if(nR)rigs[i%nR].dev.push({k,io:s.tx,name:s.n+' TX',lo:[]});else N.get(k).bad=1});
 ex(p=>p.k==='mon').forEach((m,i)=>{node(m.id,2,m.n,m.b);if(nR)rigs[i%nR].dev.push({k:m.id,io:m,name:m.n,lo:m.lo||[]});else N.get(m.id).bad=1});
 ex(p=>p.c==='ctl').forEach((k,i)=>{node(k.id,2,k.n,k.b);if(k.pw&&nR)rigs[i%nR].dev.push({k:k.id,io:{w:k.w,pw:k.pw},name:k.n,lo:[],nv:1})});
 if(!nR&&N.size)warn.push('카메라가 없어서 온보드 장치를 연결할 수 없어요. 1단계에서 카메라를 고르세요.');
 const plates=ex(p=>p.plate);let pi=0;
 rigs.forEach((r,ri)=>{
  const c=r.c;let sdi=c.sdi||0,hd=c.hdmi?1:0;const ok=[],left=[];
  const hcab=c.hdmi==='micro'?'hdmimf':c.hdmi==='mini'?'hdmimm':'hdmiff';
  const vids=r.dev.filter(d=>!d.nv).sort((a,b)=>(b.lo.length?1:0)-(a.lo.length?1:0));
  vids.forEach(d=>{
   if(d.io.sdi&&sdi>0){sdi--;edge(c.id,d.k,'sdi','sdi03');ok.push(d)}
   else if(d.io.hdmi&&hd>0){hd--;edge(c.id,d.k,'hdmi',hcab);ok.push(d)}
   else left.push(d)});
  left.forEach(d=>{const src=ok.find(o=>!o.used&&o.lo.some(t=>d.io[t]));
   if(src){src.used=1;const t=src.lo.find(t=>d.io[t]);edge(src.k,d.k,t,t==='sdi'?'sdi03':'hdmiff');ok.push(d)}
   else{N.get(d.k).bad=1;warn.push(`${r.name}: ${d.name}에 보낼 영상 출력이 부족해요. 루프아웃 모니터나 SDI 분배기를 더하세요.`)}});
  // 전원
  const cons=r.dev.filter(d=>d.io.pw).map(d=>({k:d.k,name:d.name,pin:d.io.pw,w:d.io.w||0}));
  r.total=c.w+cons.reduce((a,x)=>a+x.w,0);
  const vRig=c.pw==='v'||main||(!!mainBat&&cons.some(x=>!OWN[x.pin]));
  let plateOut={};
  if(vRig){if(c.pw==='v'){const pl=plates[pi++];plateOut=pl?{dtap:Math.max(2,(pl.out||{}).dtap||0)}:{dtap:2}}else{const pl=plates[pi++];if(pl)plateOut=pl.out||{};else{add('vplate');plateOut=BY.vplate.out}r.plate=pl||BY.vplate}
   if(ri===0&&qq('dhub'))plateOut={...plateOut,dtap:(plateOut.dtap||0)+3*qq('dhub')}}
  r.ports=vRig?sumPorts(batOut,plateOut):sumPorts();const dt0=r.ports.dtap;
  if(vRig){if(c.pw==='v'){r.w+=c.w;edge('bat',c.id,'pwr');useV=true;mark(c.id)}else if(main)onV(r,c.id,c.pw,c.w);else ownPow(c.id,c.n,c.pw,c.w)}
  else ownPow(c.id,c.n,c.pw,c.w);
  cons.forEach(x=>{if(vRig&&(main||!OWN[x.pin]))onV(r,x.k,x.pin,x.w);else ownPow(x.k,x.name,x.pin,x.w)});
  if(vRig){ovCheck(r,dt0);blocks.push(r)}});
 if(plates.length>pi&&nR)info.push(`V-mount 플레이트가 ${plates.length-pi}개 남아요 (네이티브 V-mount 카메라에는 필요 없어요).`);

 /* 비디오 빌리지 */
 const rx=[];
 sets.forEach(s=>rx.push({k:'rx:'+s.id,p:s,sdi:s.rx.sdi?1:0,hd:s.rx.hdmi?1:0,sinks:[]}));
 ex(p=>p.k==='rx').forEach(x=>{const s=BY[x.parent];if(!s||!qq(s.id)){warn.push(`${x.n}: 짝이 되는 세트(TX)가 없어요.`);return}rx.push({k:'rx:'+s.id,p:s,sdi:1,hd:1,sinks:[]})});
 rx.forEach(r=>{node(r.k,3,r.p.n+' RX',r.p.b);edge('tx:'+r.p.id,r.k,'wl')});
 const das=ex(p=>p.k==='da');let da=null;
 das.forEach(d=>{node(d.id,3,d.n,d.b);edge('ac',d.id,'pwr');useAC=true;mark(d.id)});
 if(das.length&&rx.length){const r0=rx[0];r0.sdi--;edge(r0.k,das[0].id,'sdi','sdi1');da={k:das[0].id,outs:8*das.length,r:r0}}
 const sinks=ex(p=>p.k==='dm'||p.k==='sink').map(p=>({p})),fedS=[];let vn=0;
 sinks.forEach((u,i)=>{
  const s=u.p;node(s.id,3,s.n,s.b);let fed=null;
  for(let j=0;j<rx.length&&!fed;j++){const r=rx[(i+j)%rx.length];
   if(s.sdi&&r.sdi>0){r.sdi--;edge(r.k,s.id,'sdi','sdi1');fed=r}
   else if(s.hdmi&&r.hd>0){r.hd--;edge(r.k,s.id,'hdmi','hdmiff');fed=r}}
  if(!fed&&da&&da.outs>0&&s.sdi){da.outs--;edge(da.k,s.id,'sdi','sdi1');fed=da.r}
  if(!fed){const src=fedS.find(f=>!f.used&&(f.p.lo||[]).some(t=>s[t==='sdi'?'sdi':'hdmi']));if(src){src.used=1;const t=src.p.lo.find(t=>s[t==='sdi'?'sdi':'hdmi']);edge(src.p.id,s.id,t,t==='sdi'?'sdi1':'hdmiff');fed=src.r}}
  if(fed){u.r=fed;fed.sinks.push(u);fedS.push(u)}
  else{N.get(s.id).bad=1;warn.push(rx.length?`${s.n}: 남은 RX 출력이 없어요. 추가 RX나 SDI 분배기를 더하세요.`:`${s.n}: 영상을 받을 RX가 없어요. 4단계에서 무선 송수신 세트를 고르세요.`)}
  if(s.pw==='v'){u.blk={name:`빌리지 ${++vn} · ${s.n}`,w:s.w,over:{},ports:sumPorts(batOut)};edge('bat',s.id,'pwr');useV=true;mark(s.id);blocks.push(u.blk)}
  else if(s.pw==='ac'){edge('ac',s.id,'pwr');useAC=true;mark(s.id)}
  else if(OWN[s.pw])ownPow(s.id,s.n,s.pw,s.w)});
 const powerVillage=(k,name,pin,w,r)=>{if(!pin)return;const h=r?r.sinks.find(u=>u.blk):null;
  if(h&&(main||!OWN[pin]))onV(h.blk,k,pin,w);
  else if(OWN[pin])ownPow(k,name,pin,w);
  else if(r&&r.sinks.some(u=>u.p.pw==='ac')){add('vac');add(cableFor(pin,prefOf(pin).includes('dtap')?'dtap':'usbc'));edge('ac',k,'pwr');useAC=true;mark(k)}
  else ownPow(k,name,pin,w)};
 rx.forEach(r=>powerVillage(r.k,r.p.n+' RX',r.p.rx.pw,r.p.rx.w,r));
 sinks.filter(u=>u.p.pw&&PREF[u.p.pw]).forEach(u=>powerVillage(u.p.id,u.p.n,u.p.pw,u.p.w,u.r));
 if(sinks.some(u=>u.p.k==='sink'))sinks.filter(u=>u.p.k==='sink').forEach(u=>edge(u.p.id,'ipad','wl'));
 blocks.filter(b=>!b.rig).forEach(b=>ovCheck(b,(batOut.dtap||0)));
 if(rx.length&&!sinks.length)info.push('RX가 받은 영상을 띄울 디렉터스 모니터가 아직 없어요.');
 if(useAC)add('multitap');
 add('usbc',qq('h2s')+qq('s2h'));
 if(qq('tentacle'))add('tcbnc',2*qq('tentacle'));
 if(useV&&mainBat)N.set('bat',{k:'bat',lane:0,q:qq(mainBat.id)});

 /* 배터리 계산 */
 const eff=.85;let noC=0,rot=0;
 blocks.forEach(b=>{if(mainBat&&b.w>0){b.r=mainBat.wh*eff/b.w;b.need=Math.ceil(H/b.r);noC+=b.need;rot+=Math.min(b.need,Math.ceil(2.5/b.r)+1)}});
 const vCh=P.some(p=>p.k==='chg'&&p.fam==='V'&&qq(p.id)>0);
 const rec=!mainBat?0:vCh?Math.min(noC,rot+1):noC;
 if(useV&&!mainBat){const g=P.some(p=>p.k==='bat'&&p.fam==='G'&&qq(p.id)>0);warn.push(g?'골드마운트 배터리만 있어요. V-mount 장비에는 V-mount 배터리나 어댑터 플레이트가 필요해요.':'V-mount 배터리를 아직 고르지 않았어요. 2단계에서 메인 배터리를 고르세요.')}
 const ownNeed={};own.forEach(o=>{const sel=P.find(p=>p.k==='bat'&&p.fam===o.fam&&qq(p.id)>0);const wh=sel?sel.wh:FAMWH[o.fam]||16;ownNeed[o.fam]=(ownNeed[o.fam]||0)+Math.ceil(H*o.w/(wh*eff))});
 Object.entries(ownNeed).forEach(([f,n])=>{const have=P.filter(p=>p.k==='bat'&&p.fam===f).reduce((a,p)=>a+qq(p.id),0);(have<n?warn:info).push(`${FAMN[f]||f} 배터리: ${H}시간 무충전 기준 ${n}개 필요 (지금 ${have}개).`)});
 [...new Set(P.filter(p=>p.k==='bat'&&qq(p.id)>0).map(p=>p.fam))].forEach(f=>{if(f!=='ETC'&&!P.some(p=>p.k==='chg'&&p.fam===f&&qq(p.id)>0))info.push(`${FAMN[f]||f} 충전기가 없어요. 하루 촬영이면 함께 챙기세요.`)});

 /* 빠진 선 경고 */
 const tot=id=>Math.max(0,(S.q[id]||0)+(S.auto?auto[id]||0:0));
 const lack=[];
 Object.entries(need).forEach(([f,n])=>{const have=P.filter(p=>famOf(p.id)===f).reduce((a,p)=>a+tot(p.id),0);if(have<n)lack.push({f,n,have})});
 lack.forEach(l=>warn.unshift(`${famLabel(l.f)}: 연결에 ${l.n}개가 필요한데 리스트에는 ${l.have}개예요.`));
 return{N,E,warn,info,auto,need,lack,blocks:blocks.filter(b=>b.w>0),rec,noC,mainBat,H,rigs,ownNeed};
}
const totOf=(R,id)=>Math.max(0,(S.q[id]||0)+(S.auto?R.auto[id]||0:0));

/* ───────── 리스트 데이터 ───────── */
function listData(R){
 const out=[];
 CATS.filter(c=>c.id!=='list').forEach(c=>{
  const rows=[];
  P.filter(p=>p.c===c.id).forEach(p=>{
   const m=S.q[p.id]||0,a=S.auto?(R.auto[p.id]||0):0,base=Math.max(0,m+a),sp=S.spare&&p.c==='cab'&&base>0?1:0,t=base+sp;
   if(t>0)rows.push({id:p.id,b:p.b,n:p.n,s:p.s,m,a,sp,t})});
  if(rows.length)out.push({c,rows,sum:rows.reduce((a,r)=>a+r.t,0)})});
 return out;
}
