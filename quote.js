(function(){
  var PK=[['SS',85,4399],['S',150,7799],['M',230,11999],['L',350,17999],['XL',550,26999]];
  var OA='@advanceifilm';
  var $=function(i){return document.getElementById(i)};
  function pick(g){var b=$(g).querySelector('[aria-checked="true"]');return b?b.getAttribute('data-v'):''}
  ['qType','qFilm','qWhen'].forEach(function(g){[].forEach.call($(g).children,function(b){b.addEventListener('click',function(){[].forEach.call($(g).children,function(c){c.setAttribute('aria-checked','false')});b.setAttribute('aria-checked','true')})})});
  // prefill from calculator: quote.html?area=161&film=PM
  var q=new URLSearchParams(location.search);
  if(q.get('area')) $('qSize').value=q.get('area');
  if(q.get('film')){[].forEach.call($('qFilm').children,function(b){b.setAttribute('aria-checked',b.getAttribute('data-v').indexOf(q.get('film'))===0?'true':'false')})}
  function pkg(){var a=parseFloat($('qSize').value);if(!(a>0))return null;for(var i=0;i<PK.length;i++)if(a<=PK[i][1])return PK[i];return 'XL+'}
  function showEst(){var p=pkg();if(!p){$('qEst').hidden=true;return}$('qEst').hidden=false;$('qPkg').textContent=p==='XL+'?'มากกว่า 550 ตร.ฟุต (ราคาพิเศษ)':'Size '+p[0]+' · '+p[2].toLocaleString('th-TH')+' บาท'}
  $('qSize').addEventListener('input',showEst); showEst();
  $('qform').addEventListener('submit',function(e){
    e.preventDefault();
    var name=$('qName').value.trim(), phone=$('qPhone').value.trim();
    if(!name||!phone){$('qErr').hidden=false;return} $('qErr').hidden=true;
    var p=pkg(), lines=['ขอใบเสนอราคา','ชื่อ: '+name,'โทร: '+phone];
    if(pick('qType')) lines.push('ประเภท: '+pick('qType'));
    if($('qArea').value.trim()) lines.push('โครงการ/เขต: '+$('qArea').value.trim());
    lines.push('พื้นที่กระจก: '+($('qSize').value?$('qSize').value+' ตร.ฟุต':'ไม่ทราบ (จะส่งรูป)'));
    if(p) lines.push('แพ็กเกจโดยประมาณ: '+(p==='XL+'?'เกิน 550 ตร.ฟุต':'Size '+p[0]+' '+p[2].toLocaleString('th-TH')+' บาท'));
    lines.push('ฟิล์ม: '+pick('qFilm'));
    if(pick('qWhen')) lines.push('ติดตั้ง: '+pick('qWhen'));
    location.href='https://line.me/R/oaMessage/'+OA+'/?'+encodeURIComponent(lines.join('\n'));
  });
})();
