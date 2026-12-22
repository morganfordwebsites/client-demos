<?php
/* Glow All Enterprises | Notary & Insurance in Greensboro, NC */
$page_title = 'Glow All Enterprises | Notary & Insurance in Greensboro, NC';
$page_desc  = 'Notary public and licensed insurance agent at 2100 E Wendover Ave, Ste A2 in Greensboro, NC. DMV titles in five minutes. Evenings and Sundays. Call 336-840-8796.';
$page_slug  = 'home';
require __DIR__ . '/inc/head.php';
?>

  <section class="hero">
    <button class="hero-media" type="button" data-video-open aria-label="Open a larger view of the office on East Wendover Avenue">
      <img src="glow-all-hero.jpg" alt="" width="1600" height="911">
    </button>
    <div class="wrap hero-in">
      <span class="open-pill" id="openPill"><i></i><span id="openText">Checking hours</span></span>
      <h1>Notarized<br><em>and covered.</em></h1>
      <p class="lede">A notary public and licensed insurance agent in Greensboro. One desk, one visit, evenings and Sundays.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="book.php">Book a time</a>
        <a class="btn btn-ghost" href="tel:+13368408796">Call 336-840-8796</a>
      </div>
      <button class="hero-play" type="button" data-video-open>
        <span class="pip" aria-hidden="true"><svg viewBox="0 0 12 12" fill="currentColor"><path d="M2 1l8 5-8 5z"/></svg></span>
        See inside the office
      </button>
    </div>
  </section>

  <div class="strip" aria-label="Services and hours">
    <div class="marquee">
      <div class="marquee-track">
        <div class="marquee-group"><span>Notary public</span><span>Licensed insurance agent</span><span>DMV titles in five minutes</span><span>Evening appointments</span><span>Sunday hours</span><span>East Wendover Avenue</span></div>
        <div class="marquee-group" aria-hidden="true"><span>Notary public</span><span>Licensed insurance agent</span><span>DMV titles in five minutes</span><span>Evening appointments</span><span>Sunday hours</span><span>East Wendover Avenue</span></div>
      </div>
    </div>
  </div>

  <section class="sec">
    <div class="wrap">
      <div class="dmv" id="dmv">
        <div>
          <p class="eyebrow">Most popular</p>
          <h2>Skip the line.<br><em>Five minutes. Signed.</em></h2>
          <p>Car title needs a notary? Bring the title and your ID. It is checked, signed and sealed at the desk.</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="book.php">Book a DMV signing</a>
            <a class="btn btn-ghost" href="tel:+13368408796">Call</a>
          </div>
        </div>
        <div class="photo"><img src="glow-all-dmv-light.jpg" alt="A vehicle title, key fob and notary stamp on a light desk" width="1200" height="800" loading="lazy"></div>
      </div>
    </div>
  </section>

  <section class="sec sec-alt">
    <div class="wrap">
      <div class="sec-head">
        <h2>Two services,<br><em>one office.</em></h2>
        <p>Pick what you need. Both are handled at the same desk.</p>
      </div>
      <div class="grid-2">
        <article class="card photo-card">
          <img src="glow-all-notary-light.jpg" alt="A notary seal, pen and documents on a desk" width="1200" height="800" loading="lazy">
          <div class="pc-body">
            <h3>Notary public</h3>
            <p>Acknowledgments, jurats, DMV paperwork, wills, powers of attorney and more.</p>
            <a class="more" href="notary.php">See notary services</a>
          </div>
        </article>
        <article class="card photo-card">
          <img src="glow-all-insurance-light.jpg" alt="A model house, car keys and a tablet on a desk" width="1200" height="800" loading="lazy">
          <div class="pc-body">
            <h3>Insurance</h3>
            <p>Auto, home, renters, life, business and final expense. Talk it through in person.</p>
            <a class="more" href="insurance.php">See insurance</a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="sec-head">
        <h2>How a visit <em>works.</em></h2>
        <p>Short, simple, no surprises.</p>
      </div>
      <ol class="steps">
        <li><b>Pick a time</b><span>Choose a day and slot on the calendar, or just call.</span></li>
        <li><b>Bring ID and the document</b><span>Unsigned, with every signer present.</span></li>
        <li><b>Signed and sealed</b><span>Done at the desk, with a copy for your file.</span></li>
      </ol>
      <div class="btn-row">
        <a class="btn btn-primary" href="book.php">Open the calendar</a>
        <a class="btn btn-ghost" href="pricing.php">See pricing</a>
      </div>
    </div>
  </section>


  <div class="vid" id="vidModal" hidden>
    <button class="vid-backdrop" type="button" data-video-close aria-label="Close video"></button>
    <div class="vid-box" role="dialog" aria-modal="true" aria-label="A notary and a client signing a document">
      <button class="vid-x" type="button" data-video-close aria-label="Close">&times;</button>
      <img class="vid-still" src="glow-all-hero.jpg" alt="A notary and a client signing a document at a desk" width="1600" height="900">
      <video id="vidPlayer" controls playsinline preload="metadata" poster="glow-all-signing-poster.jpg">
        <source src="glow-all-signing.mp4" type="video/mp4">
      </video>
      <p class="vid-cap">A notary and a client signing a document at the desk on East Wendover Avenue.</p>
    </div>
  </div>
  <script src="glow-all-video.js?v=<?= e(BIZ_ASSET_VERSION) ?>" defer></script>

<?php require __DIR__ . '/inc/foot.php'; ?>
