/* Matching hinge picks shown under the door hinge and door weight calculator results.
   Only products already vetted on this site. Prices are never shown. */
(function(){
  var T='?tag=stainlesshi0b-20';
  var P={
    omansko:{n:'OMANSKO 304 Stainless Ball-Bearing Hinge, 3-1/2″, 5/8″ radius (3-pack)',u:'https://www.amazon.com/dp/B0D9PZL293',a:'B0D9PZL293',
      w:'304 stainless, ball-bearing, 3-1/2″ × 3-1/2″ with rounded corners. Match the corner shape of your old hinges.'},
    penrod:{n:'Penrod 304 Stainless Ball-Bearing Hinge, 4″ NRP (3-pack)',u:'https://www.amazon.com/Stainless-Steel-Ball-Bearing-Hinges/dp/B075YD8YP9',a:'B075YD8YP9',
      w:'304 stainless, ball-bearing, 4″, with a non-removable pin. The listing calls the corners “5/8 Square”.'},
    ho316sq:{n:'Hinge Outlet 316 Marine-Grade Stainless Door Hinge, 4″, 5/8 Square, NRP (3-pack)',u:'https://www.amazon.com/Marine-Grade-Stainless-Steel-Hinge/dp/B07LGDDJ6M',a:'B07LGDDJ6M',
      w:'316 stainless, 4″, for doors near salt water or a pool. The listing calls the corners “5/8 Square”.'},
    hommy:{n:'Hommyzone 304 Stainless Ball-Bearing Hinge, 4-1/2″ × 4″ (2-pack)',u:'https://www.amazon.com/Stainless-Bearing-Square-Radius-Corner/dp/B087T9JSSW',a:'B087T9JSSW',
      w:'304 stainless, ball-bearing, 4-1/2″ × 4″, square corners. Sold in 2-packs, so a door with three hinges needs two packs.'},
    s316:{n:'4-1/2″ hinges in 316 stainless (Amazon search)',u:'https://www.amazon.com/s?k=316+stainless+steel+door+hinge+4.5+inch',a:'search-316-4.5',s:1,
      w:'For doors near salt water or a pool. We haven’t confirmed a 4-1/2″ hinge in 316 yet, so this opens an Amazon search. Check that the listing says 316 and 4-1/2″.'},
    hager:{n:'Hager BB1199 Heavy Weight Ball-Bearing Hinge, 4-1/2″, Satin Stainless (box of 3)',u:'https://www.amazon.com/Hager-Mortise-Stainless-Steel-BB1199/dp/B01MT0D3IE',a:'B01MT0D3IE',
      w:'Stainless steel, heavy weight .180″ leaves and four ball bearings per hinge. Square corners: if your door has round-corner cutouts, square them with a chisel. Check the pin type in the listing.'},
    hyever:{n:'Hyever 5″ Stainless Ball-Bearing Hinge, Heavy Duty (2-pack)',u:'https://www.amazon.com/Hyever-SUS304-Stainless-Bearing-Thickness/dp/B07F3ZQG5H',a:'B07F3ZQG5H',
      w:'304 stainless, ball-bearing, 5″ for heavy and wide doors.'}
  };
  var MAP={
    '3.5':['omansko'],
    '4':['penrod','ho316sq'],
    '4.5':['hommy','s316'],
    '5':['hyever'],
    '5hw':['hyever'],
    '6':[],'6hw':[]
  };
  function esc(s){return s;}
  function sizeKey(t,w){
    if(t<=1.375) return w<=32?'3.5':'4';
    if(t<=1.75) return w<=36?'4.5':(w<=48?'5':'6');
    return w<=42?'5hw':'6hw';
  }
  function render(targetId,key,calc,heavy){
    var el=document.getElementById(targetId); if(!el) return;
    var list=(MAP[key]||[]).slice();
    if(calc==='load'&&heavy&&key==='4.5') list=['hommy','hyever','s316'];
    if(calc==='door'&&heavy&&key==='4.5') list=['hager','hommy','s316'];
    var html='<p class="pk-label">Hinges that match your result</p><p class="pk-aff">As an Amazon Associate we earn from qualifying purchases. Affiliate links below cost you nothing extra.</p>';
    if(!list.length){
      html+='<p class="pk-none">We haven&rsquo;t vetted a stainless hinge in this size yet. Match the size and corners of your current hinges, or see our <a href="best-heavy-duty-hinges.html">heavy-duty hinge picks</a>.</p>';
    } else {
      list.forEach(function(k){
        var p=P[k], note='';
        if(k==='hyever'&&key==='5hw') note=' For a 2″+ door, check that the listing&rsquo;s leaf thickness is heavy weight (about 0.190″).';
        html+='<div class="pk-card"><p class="pk-name">'+p.n+'</p><p class="pk-why">'+p.w+note+'</p>'+
          '<a class="buybtn pk-btn" href="'+p.u+(p.s?T.replace('?','&amp;'):T)+'" target="_blank" rel="nofollow sponsored noopener" data-asin="'+p.a+'" data-calc="'+calc+'">'+(p.s?'Search Amazon':'Check price on Amazon')+' &rarr;</a></div>';
      });
      if(calc==='load') html+='<p class="pk-note">For your exact hinge size, use the <a href="door-hinge-calculator.html">door hinge calculator</a>.</p>';
    }
    el.innerHTML=html;
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a.pk-btn'); if(!a) return;
    if(typeof window.gtag==='function') window.gtag('event','calc_pick_click',{product:a.getAttribute('data-asin'),calculator:a.getAttribute('data-calc')});
  });
  window.SSHpicks={render:render,sizeKey:sizeKey};
})();
