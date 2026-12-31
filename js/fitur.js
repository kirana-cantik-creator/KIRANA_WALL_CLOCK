const KOTA={Jakarta:[-6.2,106.82],Bandung:[-6.91,107.61],Semarang:[-6.97,110.42],Yogyakarta:[-7.8,110.36],Surabaya:[-7.25,112.75],Denpasar:[-8.65,115.22],Medan:[3.59,98.67],Palembang:[-2.99,104.76],Pontianak:[-0.03,109.34],Banjarmasin:[-3.32,114.59],Makassar:[-5.15,119.43],Manado:[1.49,124.84],Jayapura:[-2.53,140.72]};
const rad=Math.PI/180,sin=x=>Math.sin(x*rad),cos=x=>Math.cos(x*rad);
const lokasi=()=>S.gps||KOTA[S.kota]||KOTA.Jakarta;
function sholat(date,[lat,lon]){const y=date.getFullYear(),m=date.getMonth(),t=date.getDate(),d=Date.UTC(y,m,t,12)/864e5-10957.5-lon/360,g=357.529+.98560028*d,q=280.459+.98564736*d,L=q+1.915*sin(g)+.02*sin(2*g),e=23.439-36e-8*d,ra=Math.atan2(cos(e)*sin(L),cos(L))/rad/15,dec=Math.asin(sin(e)*sin(L))/rad,eq=((q/15-ra)%24+36)%24-12,noon=12-lon/15-eq,
T=h=>Math.acos((sin(h)-sin(lat)*sin(dec))/(cos(lat)*cos(dec)))/rad/15,asr=Math.atan(1/(1+Math.tan(Math.abs(lat-dec)*rad)))/rad;
return[['Subuh',noon-T(-20),2],['Terbit',noon-T(-.833),-2],['Dhuha',noon-T(4.5),2],['Dzuhur',noon,2],['Ashar',noon+T(asr),2],['Maghrib',noon+T(-.833),2],['Isya',noon+T(-18),2]].map(([n,h,i])=>({n,at:new Date(Math.ceil((Date.UTC(y,m,t)+h*36e5+i*6e4)/6e4)*6e4)}))}
const kiblat=([a,o])=>(Math.atan2(sin(39.8262-o),cos(a)*Math.tan(21.4225*rad)-sin(a)*cos(39.8262-o))/rad+360)%360;
const hm=d=>P(d.getHours())+':'+P(d.getMinutes());
V.Sholat=()=>{const k=kiblat(lokasi());return `<div class="card"><h2>Jadwal sholat</h2><select data-k="kota">${Object.keys(KOTA).map(x=>`<option${x===(S.kota||'Jakarta')?' selected':''}>${x}</option>`).join('')}</select>${B('gps',S.gps?'Lokasi HP dipakai':'Pakai lokasi HP')}${sholat(new Date(),lokasi()).map(x=>`<label><b>${x.n}</b><span>${hm(x.at)}</span></label>`).join('')}<small>Hitungan offline (Subuh 20°, Isya 18°), jam mengikuti zona waktu HP. Cocokkan dengan jadwal resmi Kemenag.</small><br>${B('ingat',S.ingat?'Pengingat nyala':'Pengingat mati')}</div><div class="card"><h3>Kiblat ${k.toFixed(1)}° dari utara</h3><svg viewBox="-50 -50 100 100" style="width:160px"><circle r="46" fill="none" stroke="var(--num)"/><text y="-34" text-anchor="middle" font-size="10" fill="var(--num)">U</text><path d="M0-30L7 8H-7Z" fill="var(--ac)" transform="rotate(${k})"/></svg><br><small>Arahkan huruf U ke utara memakai kompas.</small></div>`};
const today=()=>new Date(new Date().setHours(0,0,0,0));
function sisa(e){let d=new Date(e.d+'T00:00');if(e.y){d.setFullYear(today().getFullYear());if(d<today())d.setFullYear(d.getFullYear()+1)}return Math.round((d-today())/864e5)}
function hijri(bln){const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'});for(let i=0;i<400;i++){const p=f.formatToParts(new Date(Date.now()+i*864e5)),g=t=>+p.find(x=>x.type===t).value;if(g('month')===bln&&g('day')===1)return i}}
V.Hitung=()=>`<div class="card"><h2>Hari penting</h2><p>1 Ramadan: sekitar ${hijri(9)} hari lagi<br>1 Syawal (Lebaran): sekitar ${hijri(10)} hari lagi</p><small>Perkiraan kalender Ummul Qura. Ikuti keputusan sidang isbat.</small></div><div class="card"><input id="en" placeholder="Nama acara"><input id="ed" type="date"><label>Ulangi tiap tahun<input type="checkbox" id="ey"></label>${B('evadd','Simpan acara')}</div>${(S.events||[]).map((e,i)=>`<div class="card"><b>${esc(e.n)}</b><br>${sisa(e)<0?'Sudah lewat':sisa(e)?sisa(e)+' hari lagi':'Hari ini'}<br>${B('evdel','Hapus',i)}</div>`).join('')||'<p>Belum ada acara.</p>'}`;
let po={rest:false,end:0,left:15e5};
const poSisa=()=>{const s=Math.ceil(Math.max(0,po.end?po.end-Date.now():po.left)/1000);return P(s/60|0)+':'+P(s%60)};
V.Fokus=()=>`<div class="card"><h2>${po.rest?'Istirahat':'Belajar'}</h2><div class="dg" id="po">${poSisa()}</div>${B('pogo',po.end?'Jeda':'Mulai')}${B('poreset','Reset')}<p><small>25 menit belajar, 5 menit istirahat.</small></p></div>`;
const tone=new Audio();idb('readonly',s=>s.get('tone')).then(d=>{if(d)tone.src=d}).catch(()=>{});
const beep0=beep;beep=(f,d)=>{if(!(d<.3)&&tone.src&&!$('#ring').hidden){tone.volume=S.vol;tone.play().catch(()=>beep0(f,d))}else beep0(f,d)};
const ring0=ring;ring=(n,a)=>{$('#ring').hidden=false;ring0(n,a)};
document.addEventListener('click',e=>{if(['stop','snz'].includes(e.target.id)){tone.pause();tone.currentTime=0}},true);
document.addEventListener('change',e=>{const x=e.target;if(x.dataset.k==='kota'){delete S.gps;save();native();render()}if(x.id!=='tone'||!x.files[0])return;if(x.files[0].size>3e6)return alert('Pilih file di bawah 3 MB');const r=new FileReader();r.onload=()=>{tone.src=r.result;idb('readwrite',s=>s.put(r.result,'tone')).then(()=>alert('Nada tersimpan')).catch(()=>alert('Nada gagal disimpan'))};r.readAsDataURL(x.files[0])});
Object.assign(A,{gps:()=>navigator.geolocation.getCurrentPosition(p=>{S.gps=[p.coords.latitude,p.coords.longitude];save();native();render()},()=>alert('Lokasi tidak bisa dibaca. Pilih kota saja.')),
ingat:()=>{S.ingat=!S.ingat;native()},
evadd:()=>{const n=$('#en').value.trim(),d=$('#ed').value;if(!n||!d)return alert('Isi nama dan tanggal');(S.events??=[]).push({n,d,y:$('#ey').checked})},evdel:v=>{if(confirm('Hapus acara?'))S.events.splice(v,1)},
pogo:()=>{if(po.end){po.left=po.end-Date.now();po.end=0}else po.end=Date.now()+po.left},poreset:()=>po={rest:false,end:0,left:15e5},
notone:()=>{tone.removeAttribute('src');idb('readwrite',s=>s.delete('tone'));alert('Memakai nada bawaan')}});
const native0=native;native=async()=>{await native0();if(!N||!S.ingat)return;const L=[];for(let i=0;i<7;i++)sholat(new Date(Date.now()+i*864e5),lokasi()).forEach((x,j)=>{if(j!==1&&j!==2&&x.at>Date.now())L.push({id:1000+i*10+j,title:'Waktu '+x.n,body:hm(x.at),schedule:{at:x.at,allowWhileIdle:true}})});try{await N.schedule({notifications:L})}catch(e){alert('Pengingat gagal: '+e.message)}};
let menit='',malam;
function tiap(){if(po.end&&Date.now()>=po.end){po={rest:!po.rest,end:0,left:po.rest?15e5:3e5};ring(po.rest?'Saatnya istirahat':'Saatnya belajar');if(page==='Fokus'&&!focus)render()}if($('#po'))$('#po').textContent=poSisa();
const n=new Date(),t=hm(n),dalam=(a,b)=>a<=b?t>=a&&t<b:t>=a||t<b;
if(S.auto){const m=dalam(S.m1||'21:00',S.m2||'05:00');if(m!==malam){malam=m;S.night=m;save();document.body.classList.toggle('night',m)}}else malam=undefined;
if(t===menit)return;menit=t;
if(S.lonceng&&!n.getMinutes()&&!dalam(S.q1||'21:00',S.q2||'06:00')){beep0(660,.6);setTimeout(()=>beep0(523,.8),700)}
if(S.ingat&&!N)sholat(n,lokasi()).forEach((x,j)=>{if(j!==1&&j!==2&&hm(x.at)===t)ring('Waktu '+x.n)})}
setInterval(tiap,500);
const atur1=V.Atur,jam=(k,t,v)=>`<label>${t}<input type="time" data-k="${k}" value="${S[k]||v}"></label>`,ya=(k,t)=>`<label>${t}<select data-k="${k}"><option value="false">Mati</option><option value="true"${S[k]?' selected':''}>Nyala</option></select></label>`;
V.Atur=()=>atur1()+`<div class="card">${ya('lonceng','Lonceng tiap jam')}${jam('q1','Jam tenang mulai','21:00')}${jam('q2','Jam tenang selesai','06:00')}${ya('auto','Mode malam otomatis')}${jam('m1','Malam mulai','21:00')}${jam('m2','Malam selesai','05:00')}<label>Nada alarm sendiri<input type="file" id="tone" accept="audio/*"></label>${B('notone','Pakai nada bawaan')}</div>`;
if(S.ingat)native();render();
