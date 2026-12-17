/* Matching hinge picks shown under the door hinge and door weight calculator results.
   Only products already vetted on this site. Prices are never shown. */
(function(){
  var T='?tag=stainlesshing-20';
  var P={
    omansko:{n:'OMANSKO 304 Stainless Ball-Bearing Hinge, 3-1/2″, 5/8″ radius (3-pack)',u:'https://www.amazon.com/dp/B0D9PZL293',a:'B0D9PZL293',
      w:'304 stainless, ball-bearing, 3-1/2″ × 3-1/2″ with rounded corners. Match the corner shape of your old hinges.'},
    penrod:{n:'Penrod 304 Stainless Ball-Bearing Hinge, 4″ NRP (3-pack)',u:'https://www.amazon.com/Stainless-Steel-Ball-Bearing-Hinges/dp/B075YD8YP9',a:'B075YD8YP9',
      w:'304 stainless, ball-bearing, 4″ with square corners and a non-removable pin.'},
    xinsheng:{n:'XinSheng Full-316 Stainless Ball-Bearing Hinge, 4″ × 4″ (3-pack)',u:'https://www.amazon.com/Marine-Grade-Stainless-Steel-Hinge/dp/B07LGDDJ6M',a:'B07LGDDJ6M',
      w:'316 stainless for doors near salt water or a pool. Confirm the listing still says 316.'},
    togu:{n:'TOGU 304 Stainless Ball-Bearing Door Hinge, 4-1/2″ (3-pack)',u:'https://www.amazon.com/Stainless-Bearing-Interior-Residential-Commercial/dp/B0759J3GDQ',a:'B0759J3GDQ',
      w:'304 stainless, ball-bearing, 4-1/2″. The 3-pack covers one standard door.'},
    hommy:{n:'Hommyzone 304 Stainless Ball-Bearing Hinge, 4-1/2″ × 4″ (2-pack)',u:'https://www.amazon.com/Stainless-Bearing-Square-Radius-Corner/dp/B087T9JSSW',a:'B087T9JSSW',
      w:'A lower-cost 304 stainless 4-1/2″ ball-bearing hinge for inland doors.'},
    ho316:{n:'Hinge Outlet 316 Marine-Grade Stainless Door Hinge, NRP (3-pack)',u:'https://www.amazon.com/Marine-Grade-Stainless-Steel-Hinges/dp/B07LGD2SLX',a:'B07LGD2SLX',
      w:'316 stainless with a non-removable pin, for doors near salt water or a pool. Check that the listing size matches your result.'},
    hager:{n:'Hager BB1199 Heavy Weight Ball-Bearing Hinge, 4-1/2″, Satin Stainless (box of 3)',u:'https://www.amazon.com/Hager-Mortise-Stainless-Steel-BB1199/dp/B01MT0D3IE',a:'B01MT0D3IE',
      w:'Stainless steel, heavy weight .180″ leaves and four ball bearings per hinge. Square corners: if your door has round-corner cutouts, square them with a chisel. Check the pin type in the listing.'},
    hyever:{n:'Hyever 5″ Stainless Ball-Bearing Hinge, Heavy Duty (2-pack)',u:'https://www.amazon.com/Hyever-SUS304-Stainless-Bearing-Thickness/dp/B07F3ZQG5H',a:'B07F3ZQG5H',
      w:'304 stainless, ball-bearing, 5″ for heavy and wide doors.'}
  };
  var MAP={
    '3.5':['omansko'],
    '4':['penrod','xinsheng'],
    '4.5':['togu','hommy','ho316'],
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
    if(calc==='load'&&heavy&&key==='4.5') list=['togu','hyever','ho316'];
    if(calc==='door'&&heavy&&key==='4.5') list=['hager','togu','ho316'];
    var html='<p class="pk-label">Hinges that match your result</p><p class="pk-aff">As an Amazon Associate we earn from qualifying purchases. Affiliate links below cost you nothing extra.</p>';
    if(!list.length){
      html+='<p class="pk-none">We haven&rsquo;t vetted a stainless hinge in this size yet. Match the size and corners of your current hinges, or see our <a href="best-heavy-duty-hinges.html">heavy-duty hinge picks</a>.</p>';
    } else {
      list.forEach(function(k){
        var p=P[k], note='';
        if(k==='hyever'&&key==='5hw') note=' For a 2″+ door, check that the listing&rsquo;s leaf thickness is heavy weight (about 0.190″).';
        html+='<div class="pk-card"><p class="pk-name">'+p.n+'</p><p class="pk-why">'+p.w+note+'</p>'+
          '<a class="buybtn pk-btn" href="'+p.u+T+'" target="_blank" rel="nofollow sponsored noopener" data-asin="'+p.a+'" data-calc="'+calc+'">Check price on Amazon &rarr;</a></div>';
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
