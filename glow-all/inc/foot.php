<?php
/** Shared footer, mobile call bar and the small scripts. */
require_once __DIR__ . '/config.php';
?>
</main>
<footer>
  <div class="wrap foot-in">
    <div class="foot-brand">
      <a href="index.php" aria-label="<?= e(BIZ_NAME) ?>, home"><img src="glow-all-logo.png" alt="<?= e(BIZ_NAME) ?>" width="72" height="84" loading="lazy"></a>
      <p>Notary public and licensed insurance agent on East Wendover Avenue in Greensboro, North Carolina.</p>
    </div>
    <div class="foot-col">
      <h4>Pages</h4>
      <ul>
        <li><a href="notary.php">Notary</a></li>
        <li><a href="insurance.php">Insurance</a></li>
        <li><a href="pricing.php">Pricing</a></li>
        <li><a href="book.php">Book &amp; Contact</a></li>
      </ul>
    </div>
    <div class="foot-col">
      <h4>Visit</h4>
      <ul>
        <li><?= e(BIZ_STREET) ?></li>
        <li><?= e(BIZ_CITY) ?></li>
        <li><a href="tel:<?= e(BIZ_TEL) ?>"><?= e(BIZ_PHONE) ?></a></li>
      </ul>
    </div>
  </div>
  <div class="wrap">
    <div class="foot-bar">
      <span>&copy; <?= date('Y') ?> <?= e(BIZ_LEGAL) ?> &middot; Greensboro, North Carolina</span>
      <span>Website concept by Your Web Studios</span>
    </div>
  </div>
</footer>
<div class="callbar"><span>Call or text</span><a href="tel:<?= e(BIZ_TEL) ?>"><?= e(BIZ_PHONE) ?></a></div>
<script>
(function(){
  var HOURS={0:[13,19],1:[9,21],2:[9,17],3:[9,21],4:[9,21],5:[9,17],6:null};
  var DOW=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  function fmt(h){var ap=h<12?"am":"pm",hh=h%12;if(hh===0)hh=12;return hh+" "+ap;}
  var pill=document.getElementById("openPill"),t=document.getElementById("openText");
  if(!pill||!t)return;
  var p=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",hour12:false,weekday:"short"}).formatToParts(new Date()),o={};
  p.forEach(function(x){o[x.type]=x.value});
  var map={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
  var wd=map[o.weekday],min=(parseInt(o.hour,10)%24)*60+parseInt(o.minute,10);
  var r=HOURS[wd];
  if(r&&min>=r[0]*60&&min<r[1]*60){pill.classList.add("open");t.textContent="Open now until "+fmt(r[1]);}
  else{
    var nx="";for(var i=1;i<=7;i++){var d=(wd+i)%7;if(HOURS[d]){nx=(i===1?"tomorrow":DOW[d])+" at "+fmt(HOURS[d][0]);break;}}
    if(r&&min<r[0]*60){nx="today at "+fmt(r[0]);}
    t.textContent="Closed now. Opens "+nx;
  }
})();
</script>
<?php if (!empty($page_js)) { echo $page_js, "\n"; } ?>
</body>
</html>
