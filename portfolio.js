// Portfolio projects. Photos: real Advancei installations (cropped from review posts).
(function(){
var L={b:['ก่อน','Before'],a:['หลัง','After'],d:['กลางวัน','Day'],n:['กลางคืน','Night'],i:['ภายใน','Inside'],o:['ภายนอก','Outside'],ba:['ก่อน | หลัง','Before | After'],'':['','']};
var T={house:['บ้าน','Homes'],condo:['คอนโด','Condos'],shop:['ร้านค้า','Shops']};
var P=[
 ['ds60','house','Top Diamond DS60',['บ้านเดี่ยว · ห้องกระจกริมสวน','Detached house · garden room'],['ภายในยังเห็นสวนชัด ส่วนภายนอกเข้มจนมองไม่เห็นข้างใน','Inside still looks out clearly onto the garden; from outside the glass turns dark and private.'],['b','a','b','a']],
 ['uv40','house','UV Ultra Ceramic UV40',['บ้านเดี่ยวสไตล์โมเดิร์น','Modern detached house'],['กระจกบานสูงรอบบ้าน ดูเรียบหรูทั้งกลางวันและกลางคืน','Floor-to-ceiling glass all round, clean and elegant by day and night.'],['d','d','n','n']],
 ['corner','house','',['บ้านเดี่ยว · กระจกมุมห้องนั่งเล่น','Detached house · corner living room'],['เทียบกระจกก่อนและหลังติดฟิล์มจากมุมเดียวกัน','The same corner before and after film.'],['ba']],
 ['uvcondo','condo','UV Ultra Ceramic',['คอนโดชั้นสูง วิวเมือง','High-floor condo with a city view'],['ลดแสงจ้าจากกระจกบานใหญ่ วิวเมืองยังชัด','Less glare from the big windows, the city view stays clear.'],['b','a']],
 ['pmsplit','house','Premier Nano Ceramic',['บ้านเดี่ยว · ห้องเพดานสูง','Detached house · double-height room'],['แสงแดดยามเย็นนุ่มลง ห้องไม่ร้อนจ้า','Late-afternoon sun turns softer, the room no longer glares.'],['b','a']],
 ['cafe','shop','Charcoal Ultra CH40',['ร้านกาแฟ','Coffee shop'],['หน้าร้านกระจกทั้งแผง ลดร้อนให้ลูกค้าที่นั่งริมกระจก','A full glass shopfront, cooler for customers by the windows.'],['d','n']],
 ['uv80','house','UV Ultra Ceramic UV80',['บ้านเดี่ยว 2 ชั้น · โถงเพดานสูง','Two-storey house · double-height hall'],['กระจกบานสูงที่รับแดดเต็ม ๆ ภายนอกดูเข้มสวย','Tall glass in full sun; a rich, even tint from outside.'],['b','a','b','a']],
 ['bs60','condo','Blue Sapphire BS60',['คอนโดและบ้านพักอาศัย','Condo and house'],['โทนดำแกมฟ้า มองวิวชัด กลางคืนยังเห็นข้างนอก','Blue-black tone, clear view, still see out at night.'],['d','d','n','n']],
 ['tps60','house','Titanium Prime Ultra TPS60',['บ้านเดี่ยว · หลังคากระจก','Detached house · glass roof'],['หลังคากระจกที่รับแดดตรง ใช้ฟิล์มหนา 3 mil','A glass roof in direct sun, fitted with thicker 3 mil film.'],['b','a']],
 ['ch80','condo','Charcoal Ultra CH80',['ห้องนั่งเล่นติดระเบียง','Living room with balcony'],['ความเข้มสูงสุด เป็นส่วนตัวมากขึ้น','The darkest shade, for more privacy.'],['b','a']],
 ['pm80','house','Premier Nano Ceramic PM80',['ทาวน์โฮม','Townhome'],['ทั้งชั้นล่างและชั้นบน ภายนอกดูเรียบเสมอกัน','Ground and upper floors, an even look from the street.'],['b','a','b','a']],
 ['uv60','house','UV Ultra Ceramic UV60',['บ้านเดี่ยว 2 ชั้น','Two-storey house'],['ห้องใหม่ก่อนเข้าอยู่ ติดฟิล์มทั้งหลัง','A new home, filmed throughout before move-in.'],['b','a','b','a']],
 ['ds80','house','Top Diamond DS80',['ทาวน์โฮม 2 ชั้น · ห้องนอน','Two-storey townhome · bedroom'],['ช่างกำลังติดตั้ง และห้องหลังติดฟิล์ม','Installation in progress, and the finished room.'],['','']],
 ['bsck','house','Blue Sapphire',['บ้านเดี่ยว · ประตูบานพับ','Detached house · folding doors'],['ประตูบานพับกรอบไม้ ภายนอกดูเรียบเป็นโทนเดียว','Wood-framed folding doors, one even tone from outside.'],['i','o']],
 ['ch60','house','Charcoal Ultra CH60',['ประตูกระจกบานเลื่อน','Sliding glass door'],['เทียบชัด ๆ บานที่ติดแล้วกับบานที่ยังไม่ติด','A clear side-by-side of filmed and unfilmed panels.'],['b','a']],
 ['pharm','shop','',['ร้านขายยา','Pharmacy'],['ติดฟิล์มหน้าร้านโดยไม่ต้องปิดร้าน','Shopfront film fitted without closing the shop.'],['','','','']]
];
var g=document.getElementById('pgrid'); if(!g) return;
var all=[];
g.innerHTML=P.map(function(p){
 var ph=p[5].map(function(l,i){var src='assets/pf/'+p[0]+'-'+i+'.jpg';all.push([src,p[3][0]]);var idx=all.length-1;
  return '<button type="button" class="pph'+(p[5].length===1?' wide':'')+'" data-i="'+idx+'" aria-label="ขยายรูป"><img src="'+src+'" alt="'+p[3][0]+(L[l][0]?' '+L[l][0]:'')+'" loading="lazy">'+(L[l][0]?'<span class="plab" data-en="'+L[l][1]+'">'+L[l][0]+'</span>':'')+'</button>'}).join('');
 return '<article class="pcard" data-t="'+p[1]+'"><div class="pgal n'+p[5].length+'">'+ph+'</div><div class="pbody">'+
  (p[2]?'<span class="pfilm">'+p[2]+'</span>':'')+'<span class="ptype" data-en="'+T[p[1]][1]+'">'+T[p[1]][0]+'</span>'+
  '<h3 data-en="'+p[3][1]+'">'+p[3][0]+'</h3><p data-en="'+p[4][1]+'">'+p[4][0]+'</p></div></article>';
}).join('');
// filters
var f=document.getElementById('pfilter');
f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 [].forEach.call(f.children,function(c){c.setAttribute('aria-pressed',c===b?'true':'false')});
 var t=b.dataset.t;[].forEach.call(g.children,function(c){c.hidden=!(t==='all'||c.dataset.t===t)})});
// lightbox
var lb=document.getElementById('plb'),im=lb.querySelector('img'),cur=0;
function show(i){cur=(i+all.length)%all.length;im.src=all[cur][0];im.alt=all[cur][1];}
g.addEventListener('click',function(e){var b=e.target.closest('.pph');if(!b)return;show(+b.dataset.i);lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lbx').focus()});
function close(){lb.hidden=true;document.body.style.overflow=''}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.closest('.lbx'))close();else if(e.target.closest('.lbp'))show(cur-1);else if(e.target.closest('.lbn'))show(cur+1)});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
})();
