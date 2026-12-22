<?php
/* Book an Appointment | Glow All Enterprises, Greensboro NC */
$page_title = 'Book an Appointment | Glow All Enterprises, Greensboro NC';
$page_desc  = 'Book a notary or insurance appointment online. Calendar follows real office hours. 2100 E Wendover Ave, Ste A2, Greensboro NC. Call 336-840-8796.';
$page_slug  = 'book';
$page_js    = '<script src="inc/book-calendar.js"></script>';
require __DIR__ . '/inc/head.php';
?>

  <section class="page-head">
    <div class="wrap">
      <p class="eyebrow">Book &amp; Contact</p>
      <h1>Choose a day.<br><em>Choose a time.</em></h1>
      <p class="lede">Only days with open appointments can be picked. All times are Eastern.</p>
    </div>
  </section>

  <section class="sec" style="padding-top:1rem">
    <div class="wrap book-in">
      <div>
        <div class="cal">
          <div class="cal-head">
            <div class="cal-month" id="calMonth">Month</div>
            <div class="cal-nav">
              <button type="button" id="calPrev" aria-label="Previous month">&larr;</button>
              <button type="button" id="calNext" aria-label="Next month">&rarr;</button>
            </div>
          </div>
          <div class="cal-grid" id="calGrid" role="grid" aria-label="Choose an appointment day"></div>
          <div class="cal-legend">
            <span><i class="a"></i>Available</span>
            <span><i class="b"></i>Selected</span>
            <span>Closed Saturdays</span>
          </div>
        </div>

        <div class="slots-wrap">
          <div class="slots-head"><span id="slotsTitle">Pick a day to see times</span><span id="slotsCount"></span></div>
          <div class="slots" id="slots"></div>
        </div>

        <form class="bform" id="bookForm" novalidate>
          <div class="row2">
            <div class="field"><label for="bName">Name</label><input id="bName" type="text" autocomplete="name" placeholder="First and last" required></div>
            <div class="field"><label for="bPhone">Phone</label><input id="bPhone" type="tel" autocomplete="tel" placeholder="336 000 0000" required></div>
          </div>
          <div class="row2">
            <div class="field">
              <label for="bService">What is it for</label>
              <select id="bService">
                <option>DMV title or vehicle paperwork</option>
                <option>Acknowledgment or jurat</option>
                <option>Real estate paperwork</option>
                <option>Will, power of attorney, or estate document</option>
                <option>Personal, school, or travel form</option>
                <option>Insurance quote or policy review</option>
                <option>Something else</option>
              </select>
            </div>
            <div class="field">
              <label for="bSigners">How many signers</label>
              <select id="bSigners"><option>One</option><option>Two</option><option>Three or more</option></select>
            </div>
          </div>
          <div class="field"><label for="bNotes">Anything to know (optional)</label><textarea id="bNotes" placeholder="Document type, witnesses needed, and so on."></textarea></div>
          <div class="summary" id="bookSummary"><span id="summaryText">No time chosen yet</span><span class="pill">30 min</span></div>
          <button class="btn btn-primary" type="submit">Request this appointment</button>
          <p class="form-note">This preview sends the request as a text to 336-840-8796 and lets you add it to your calendar. No payment is taken.</p>
        </form>

        <div class="confirm" id="bookConfirm" role="status" aria-live="polite">
          <h4 id="confirmTitle">Request ready</h4>
          <p id="confirmText"></p>
          <div class="confirm-actions">
            <a class="btn btn-primary" id="smsLink" href="sms:+13368408796">Text the request</a>
            <button class="btn btn-ghost" type="button" id="icsBtn">Add to my calendar</button>
            <a class="btn btn-ghost" href="tel:+13368408796">Call instead</a>
          </div>
        </div>
      </div>

      <div class="side">
        <div class="contact-card" id="contact">
          <p class="eyebrow">Contact</p>
          <h3>Call, text or email.</h3>
          <ul class="contact-list">
            <li><span>Phone</span><b><a href="tel:+13368408796">336-840-8796</a></b></li>
            <li><span>Email</span><b><a href="mailto:hello@glowallenterprises.com">hello@glowallenterprises.com</a></b></li>
            <li><span>Visit</span><b>2100 E Wendover Ave, Ste A2<br>Greensboro, NC 27405</b></li>
          </ul>
          <div class="btn-row" style="margin-top:1.2rem">
            <a class="btn btn-primary" style="background:#fff;color:var(--purple)" href="https://www.google.com/maps/search/?api=1&amp;query=2100+E+Wendover+Ave+Ste+A2+Greensboro+NC+27405" target="_blank" rel="noopener">Directions</a>
          </div>
        </div>
        <div class="hours-card">
          <p class="eyebrow">Hours</p>
          <ul class="hours-list" id="hoursList"></ul>
        </div>
      </div>
    </div>
  </section>

<?php require __DIR__ . '/inc/foot.php'; ?>
