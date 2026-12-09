// Film range data. Numbers come from the IKOOL spec sheets (newest version of each).
// s: [shade, VLT %, IRR %, UVR %, TSER %]
(function(){
var FILMS=[
 {id:'uv',ft:49,pk:'3,599',name:'UV Ultra Ceramic',code:'UV',img:'film-uv-v1.jpg',warr:7,mil:2,tint:'#3d4247',def:1,
  th:'คุ้มค่าที่สุด โทนเทาธรรมชาติ เลือกได้ตั้งแต่ใสมากถึงเข้ม',en:'Best value. Natural grey, from very light to dark.',
  s:[[20,47.5,94.2,99.7,55],[40,37,88,99.9,66],[60,26.6,90.7,98.6,72],[80,6.7,91,100,78]]},
 {id:'pm',ft:59,pk:'4,599',name:'Premier Nano Ceramic',code:'PM',promo:1,img:'film-pm-v1.jpg',warr:7,mil:2,tint:'#3a3f44',def:1,pop:1,
  th:'รุ่นยอดนิยม สมดุลระหว่างความเย็น ความเป็นส่วนตัว และราคา',en:'Most popular. A balance of cooling, privacy and price.',
  s:[[40,32.8,90,99.8,68],[60,16.7,94.6,99.9,74],[80,6.4,91,99.9,80]]},
 {id:'ch',ft:79,pk:'5,990',name:'Charcoal Ultra',code:'CH',promo:1,img:'film-ch-v1.jpg',warr:10,mil:2,tint:'#3b3631',def:1,
  th:'กันร้อนสูง เข้ากับบ้านสไตล์มินิมอลและโทนเอิร์ธโทน',en:'High heat rejection. Suits minimal, earth-tone interiors.',
  s:[[40,38.2,94.4,99.7,76],[60,20,96.4,99.7,88],[80,7.5,99.2,100,93]]},
 {id:'bs',ft:89,pk:'6,990',name:'Blue Sapphire',code:'BS',img:'film-bs-v1.jpg',warr:10,mil:2,tint:'#1e2b44',def:1,
  th:'เซรามิกสีดำแกมฟ้า ดูหรูหรา มองวิวชัด สบายตา',en:'Blue-black ceramic. Premium look, clear and easy on the eyes.',
  s:[[40,38,96,99.8,78],[60,20,97.1,99.8,86],[80,6.4,98.2,100,95]]},
 {id:'ds',ft:150,pk:'9,990',name:'Top Diamond',code:'DS',img:'film-ds-v1.jpg',warr:12,mil:2,tint:'#2d3034',def:1,
  th:'นาโนเซรามิกระดับพรีเมียม กันร้อนสูง ภายในสว่าง เคลียร์ชัด',en:'Premium nano ceramic. High heat rejection, bright clear view.',
  s:[[40,38.2,98,99.9,75],[60,22.9,98.5,99.9,86],[80,11.6,99.9,100,93]]},
 {id:'tps',ft:150,pk:'9,990',name:'Titanium Prime Ultra',code:'TPS',img:'film-tps-v1.jpg',warr:12,mil:3,tint:'#2a2d31',def:1,
  th:'ฟิล์มหนา 3 mil กึ่งนิรภัย ช่วยยึดเศษกระจกเมื่อแตก รับประกันยาวที่สุด',en:'Thicker 3 mil semi-safety film. Helps hold broken glass, longest warranty.',
  s:[[40,39.6,96,99.9,75],[60,17.8,97,99.9,88],[80,8.3,98.9,99.9,90]]}
];
var OTHERS=[
 ['Emerald Green / Aquamarine','ฟิล์มใสเคลียร์ชัด สำหรับหน้าร้าน คาเฟ่ โชว์รูม ยังเห็นบรรยากาศภายใน · รับประกัน 7 ปี · 69 บาท/ตร.ฟุต','Clear film for shopfronts, cafés and showrooms. 7-year warranty. 69 THB/sq ft.'],
 ['Safety Film','ฟิล์มนิรภัย 2 / 4 / 8 mil ยึดเศษกระจกไม่ให้กระจายเมื่อแตก · 130-180 บาท/ตร.ฟุต','Safety film, 2 / 4 / 8 mil, holds broken glass together. 130-180 THB/sq ft.'],
 ['Matt (ฟิล์มฝ้า)','ฟิล์มฝ้าตกแต่ง บังสายตา สำหรับห้องน้ำและสำนักงาน · 55-79 บาท/ตร.ฟุต','Frosted decorative film for bathrooms and offices. 55-79 THB/sq ft.'],
 ['Super Blackout','ทึบแสง 100% สำหรับห้องที่ต้องการความมืดสนิท · 60 บาท/ตร.ฟุต','Blocks 100% of light, for rooms that need full darkness. 60 THB/sq ft.'],
 ['Silver Ultra','ฟิล์มปรอทมองทางเดียว สำหรับอาคารและสำนักงาน · 69-89 บาท/ตร.ฟุต','One-way mirror film for buildings and offices. 69-89 THB/sq ft.']
];
var P='quote.html?film=';
function card(f){
 var chips=f.s.map(function(r,i){return '<button type="button" role="radio" aria-checked="'+(i===f.def?'true':'false')+'" data-i="'+i+'">'+f.code+r[0]+'</button>'}).join('');
 return '<article class="fcard" data-id="'+f.id+'">'+
  '<figure class="fphoto"><img src="assets/'+f.img+'" alt="งานติดตั้งจริงฟิล์ม '+f.name+'" loading="lazy" width="960" height="720">'+
  '<figcaption data-en="Real installation">งานติดตั้งจริง</figcaption>'+(f.pop?'<span class="fpop" data-en="Most popular">ยอดนิยม</span>':'')+'</figure>'+
  '<div class="fbody"><h3>'+f.name+'</h3><p class="fsub" data-en="'+f.en+'">'+f.th+'</p>'+
  '<div class="fw"><span><b>'+f.warr+'</b> <i data-en="yr film warranty">ปี ประกันฟิล์ม</i></span><span><b>'+f.mil+'</b> <i>mil</i></span><span><b>99%+</b> <i data-en="UV blocked">กัน UV</i></span></div>'+
  '<div class="fshade"><span class="fsw" aria-hidden="true"></span><div class="fchips" role="radiogroup" aria-label="ความเข้ม">'+chips+'</div></div>'+
  '<dl class="fspec">'+row('ลดความร้อนรวม (TSER)','Heat rejection (TSER)','hot')+row('ป้องกันรังสีอินฟราเรด (IRR)','Infrared rejection (IRR)','')+row('แสงส่องผ่าน (VLT)','Light let in (VLT)','vlt')+'</dl>'+
  '<div class="fprice"><div><span data-en="Regular price">ราคาปกติ</span><b>'+f.ft+'</b> <small data-en="THB / sq ft">บาท/ตร.ฟุต</small></div><div><span data-en="Condo size S from">คอนโดไซซ์ S เริ่ม</span><b>'+f.pk+'</b> <small data-en="THB">บาท</small></div></div>'+
  (f.promo?'<p class="fpromo" data-en="Promotion to 5 Jan 2027: packages from 4,399 THB, PM or CH, 7-year film warranty">โปรถึง 5 ม.ค. 70: แพ็กเกจเริ่ม 4,399 บาท เลือก PM หรือ CH รับประกันฟิล์ม 7 ปี</p>':'')+
  '<a class="btn fq" href="'+P+f.code+'" data-en="Quote for this film">ขอราคารุ่นนี้</a></div></article>';
}
function row(t,en,c){return '<div class="'+c+'"><dt data-en="'+en+'">'+t+'</dt><dd><b></b><span class="fbar"><i></i></span></dd></div>'}
function fill(el,f,i){
 var r=f.s[i],v=[r[4],r[2],r[1]];
 [].forEach.call(el.querySelectorAll('.fspec dd'),function(d,j){d.querySelector('b').textContent=v[j]+'%';d.querySelector('i').style.width=v[j]+'%'});
 var sw=el.querySelector('.fsw');sw.style.setProperty('--tint',f.tint);sw.style.setProperty('--a',Math.min(.96,1-r[1]/100).toFixed(2));
 sw.title=f.code+r[0]+' · VLT '+r[1]+'%';
 el.querySelector('.fq').href=P+f.code+r[0];
}
var g=document.getElementById('fgrid');if(!g)return;
g.innerHTML=FILMS.map(card).join('');
[].forEach.call(g.querySelectorAll('.fcard'),function(el,k){
 var f=FILMS[k];fill(el,f,f.def);
 el.querySelector('.fchips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  [].forEach.call(this.children,function(c){c.setAttribute('aria-checked',c===b?'true':'false')});fill(el,f,+b.dataset.i)});
});
var o=document.getElementById('fothers');
if(o)o.innerHTML=OTHERS.map(function(x){return '<div class="ocard"><h3>'+x[0]+'</h3><p data-en="'+x[2]+'">'+x[1]+'</p><a class="more" href="quote.html" data-en="Ask for a price">สอบถามราคา</a></div>'}).join('');
})();
