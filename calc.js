(function(){
  var PK=[['SS',85,4399],['S',150,7799],['M',230,11999],['L',350,17999],['XL',550,26999]], DEP=1500, SQFT=10.7639;
  var $=function(i){return document.getElementById(i)};
  var range=$('calcRange'), area=$('calcArea'); if(!range) return;
  var film='PM';
  function lang(){return document.documentElement.lang==='en'?'en':'th'}
  function fmt(n){return Math.round(n).toLocaleString(lang()==='en'?'en-US':'th-TH')}
  function anim(el,to){
    var from=parseFloat(el.getAttribute('data-v')||'0'); el.setAttribute('data-v',to);
    if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=fmt(to);return}
    var t0=performance.now(),d=450;
    (function f(t){var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(f)})(t0);
  }
  function A(){var v=parseFloat(area.value);return isFinite(v)&&v>0?v:0}
  function paint(){var p=(Math.min(Math.max(range.value,range.min),range.max)-range.min)/(range.max-range.min)*100;range.style.setProperty('--p',p+'%')}
  var T={th:{u:'ตร.ฟุต',per:'บาท/ตร.ฟุต',over:'เกิน 550 ตร.ฟุต ทักมาขอราคาพิเศษ',sum:function(a,f){return 'พื้นที่ '+a+' ตร.ฟุต · ฟิล์ม '+f}},
         en:{u:'sq ft',per:'THB/sq ft',over:'Over 550 sq ft: message us for a custom quote',sum:function(a,f){return a+' sq ft · film '+f}}};
  function calc(){
    var a=A(), L=T[lang()], p=null;
    for(var i=0;i<PK.length;i++){ if(a<=PK[i][1]){p=PK[i];break;} }
    if(!a){p=null}
    if(!p){ $('rPkg').textContent=a?'XL+':'-'; anim($('rPrice'),0); anim($('rBal'),0); $('rMax').textContent='-'; $('rUnit').textContent='-'; $('rSum').textContent=a?L.over:''; return; }
    $('rPkg').textContent=p[0]; anim($('rPrice'),p[2]); anim($('rBal'),p[2]-DEP);
    $('rMax').textContent=fmt(p[1])+' '+L.u;
    $('rUnit').textContent=fmt(p[2]/a)+' '+L.per;
    $('rSum').textContent=L.sum(fmt(a),film);
    $('rCta').href='quote.html?area='+Math.round(a)+'&film='+film;
  }
  range.addEventListener('input',function(){area.value=range.value;paint();calc()});
  area.addEventListener('input',function(){if(A()){range.value=Math.min(A(),range.max)}paint();calc()});
  $('hAdd').addEventListener('click',function(){
    var w=parseFloat($('hW').value),h=parseFloat($('hH').value),n=parseFloat($('hN').value)||1;
    if(!(w>0&&h>0))return;
    var add=w*h/10000*SQFT*n, base=area.getAttribute('data-helper')?A():0;
    var v=Math.round(base+add); area.setAttribute('data-helper','1'); area.value=v; range.value=Math.min(v,range.max); $('hW').value='';$('hH').value='';$('hN').value='1'; paint(); calc();
  });
  $('hClr').addEventListener('click',function(){area.removeAttribute('data-helper');area.value=0;range.value=range.min;paint();calc()});
  [].forEach.call($('filmPick').children,function(b){b.addEventListener('click',function(){[].forEach.call($('filmPick').children,function(c){c.setAttribute('aria-checked','false')});b.setAttribute('aria-checked','true');film=b.getAttribute('data-f');calc()})});
  new MutationObserver(function(){calc()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  paint();calc();
})();
