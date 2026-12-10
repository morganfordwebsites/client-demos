/* =========================================================
   NY Notary Licensing Classes — demo data layer
   All state persists in localStorage. No server, no real payments.
   ========================================================= */
(function (global) {
  'use strict';

  var KEY = 'nynlc.state.v3';
  var SESSION_KEY = 'nynlc.session.v3';

  /* ---------- helpers ---------- */
  function iso(d) { return d.toISOString(); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function nextDow(from, dow) { // dow 0=Sun
    var d = new Date(from.getTime());
    var diff = (dow - d.getDay() + 7) % 7;
    if (diff === 0) diff = 7;
    return addDays(d, diff);
  }
  function uid(p) { return (p || 'id') + '_' + Math.random().toString(36).slice(2, 9); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fmtDate(dstr, opt) {
    var d = new Date(dstr + (dstr.length <= 10 ? 'T12:00:00' : ''));
    return d.toLocaleDateString('en-US', opt || { month: 'long', day: 'numeric', year: 'numeric' });
  }
  function fmtTime(t) {
    var p = String(t).split(':'); var h = +p[0]; var m = p[1] || '00';
    var ap = h >= 12 ? 'PM' : 'AM'; var hh = h % 12 || 12;
    return hh + ':' + m + ' ' + ap;
  }
  function initials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
  }

  /* ---------- seed ---------- */
  function seed() {
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    var courses = [
      {
        id: 'online-licensing',
        title: 'NY Notary Public Online Licensing Class',
        short: 'The state exam prep class 60,000+ New Yorkers have taken since 2001.',
        format: 'Online, self-paced',
        duration: '5 hours',
        price: 77,
        compareAt: null,
        image: 'assets/img/course-online.jpg',
        status: 'published',
        featured: true,
        badge: 'Most enrolled',
        access: '4 months access, extendable to 8',
        blurb: 'Recorded five-hour licensing course with seven video sessions, downloadable handouts and five practice exams that review every wrong answer as you go. Start the moment you enroll, on any device, any hour of the day.',
        objectives: [
          'Explain the powers, duties and limits of a New York notary public',
          'Complete acknowledgments, jurats, oaths and affirmations correctly',
          'Identify prohibited acts and the penalties attached to them',
          'Charge the correct statutory fee in every situation',
          'Work through all 40 exam-style questions with confidence'
        ],
        requirements: [
          'At least 18 years old and a resident of New York State, or a resident of an adjoining state with NY employment',
          'No education requirement and no sponsor needed',
          'Two No. 2 pencils on exam day (the state still uses bubble sheets)'
        ],
        modules: [
          {
            id: 'm1', title: 'The office of notary public',
            lessons: [
              { id: 'l1', title: 'What a New York notary actually is', type: 'video', min: 14, body: 'A notary public in New York is an officer of the state, appointed by the Secretary of State, not a licensed professional and not an attorney. This lesson sets out the appointment, the four-year commission, the renewal cycle and what "officer of the state" means for your conduct.' },
              { id: 'l2', title: 'Qualifications and how the appointment works', type: 'video', min: 12, body: 'Who can apply, where the application goes, the oath of office, and the difference between the exam and the commission. We walk through the DOS application line by line.' },
              { id: 'l3', title: 'Jurisdiction and the four-year term', type: 'reading', min: 8, body: 'Your commission is statewide. This reading covers county of qualification, the renewal notice, and what happens if a commission lapses.' },
              { id: 'l4', title: 'Module 1 review questions', type: 'quiz', min: 10, body: 'Ten exam-style questions with immediate explanations on every answer.' }
            ]
          },
          {
            id: 'm2', title: 'Acknowledgments, jurats and oaths',
            lessons: [
              { id: 'l5', title: 'The acknowledgment, start to finish', type: 'video', min: 18, body: 'The exact wording of a New York acknowledgment certificate, who must appear before you, and the three things you are certifying. We practice on a deed and on a power of attorney.' },
              { id: 'l6', title: 'Jurats and the affidavit', type: 'video', min: 16, body: 'A jurat is not an acknowledgment. This lesson shows the certificate language, the administration of the oath, and the questions you must ask before signing.' },
              { id: 'l7', title: 'Oaths and affirmations', type: 'reading', min: 9, body: 'Administering an oath, the affirmation alternative, and the penalties for swearing falsely.' },
              { id: 'l8', title: 'Common certificate mistakes', type: 'reading', min: 7, body: 'Nine errors that void a certificate, taken from real student submissions.' },
              { id: 'l9', title: 'Module 2 review questions', type: 'quiz', min: 12, body: 'Twelve questions drawn from acknowledgment and jurat scenarios.' }
            ]
          },
          {
            id: 'm3', title: 'Fees, records and the journal',
            lessons: [
              { id: 'l10', title: 'The statutory fee, and what you may not charge', type: 'video', min: 13, body: 'New York sets the notary fee by statute. We cover the fee for an acknowledgment or jurat, the two-witness question, and how travel and service fees work for mobile notaries.' },
              { id: 'l11', title: 'The journal requirement', type: 'video', min: 11, body: 'Notaries must record each act in a logbook with numbered pages and keep those records for ten years. What to record, and why it protects you.' },
              { id: 'l12', title: 'Your statement of authority and stamp', type: 'reading', min: 8, body: 'The name, county, license number and expiration that must appear under your signature, in black ink.' },
              { id: 'l13', title: 'Module 3 review questions', type: 'quiz', min: 9, body: 'Fee and recordkeeping questions, including the two-witness trap.' }
            ]
          },
          {
            id: 'm4', title: 'Prohibited acts and liability',
            lessons: [
              { id: 'l14', title: 'What a notary may never do', type: 'video', min: 15, body: 'Practising law, giving legal advice, notarizing your own signature, and the misdemeanor and felony provisions of the executive law.' },
              { id: 'l15', title: 'Advertising, titles and the unauthorized practice line', type: 'reading', min: 8, body: 'How to describe yourself without crossing into legal advice, and the language that gets notaries disciplined.' },
              { id: 'l16', title: 'Module 4 review questions', type: 'quiz', min: 10, body: 'Scenario questions on prohibited acts and their penalties.' }
            ]
          },
          {
            id: 'm5', title: 'Exam day',
            lessons: [
              { id: 'l17', title: 'The 40-question exam, decoded', type: 'video', min: 14, body: 'One hour, 40 multiple-choice questions, 70 percent to pass. We look at how the questions are written and the two or three word tells inside them.' },
              { id: 'l18', title: 'Walk-in centers and NYC appointments', type: 'reading', min: 6, body: 'Thirteen walk-in testing centers statewide, and the email-appointment system used for Manhattan. What to bring, and when to arrive.' },
              { id: 'l19', title: 'Practice exam A, timed', type: 'quiz', min: 25, body: 'A full timed simulation with the same distribution of topics as the real exam.' },
              { id: 'l20', title: 'Practice exam B and final review', type: 'quiz', min: 25, body: 'Second full simulation, then the ten facts that show up on nearly every sitting.' }
            ]
          }
        ]
      },
      {
        id: 'live-seminar',
        title: 'NY Notary Live Licensing Seminar',
        short: 'Five hours in a hotel classroom with Mike Brown, food included.',
        format: 'In person',
        duration: '5 hours',
        price: 149,
        compareAt: null,
        image: 'assets/img/course-live.jpg',
        status: 'published',
        featured: true,
        badge: 'Friday mornings',
        access: 'Includes the online class free',
        blurb: 'The full five-hour seminar taught live across New York State, with breakfast and lunch included. Every seat also includes the complete online course at no extra cost, so you can review the weekend before the state exam.',
        objectives: [
          'Work through the licensing law with an instructor in the room',
          'Ask live questions about your own documents and scenarios',
          'Leave with a written study plan for exam day',
          'Review the same material online for as long as you need it'
        ],
        requirements: [
          'At least 18 years old, New York resident or adjoining-state resident with NY employment',
          'Photo identification for building security',
          'Seating is capped per room; registration closes when the room is full'
        ],
        modules: [
          {
            id: 'lm1', title: 'Morning session',
            lessons: [
              { id: 'll1', title: 'Welcome and the office of notary', type: 'video', min: 45, body: 'Registration, materials, and the appointment process explained from the front of the room.' },
              { id: 'll2', title: 'Acknowledgments and jurats, live practice', type: 'video', min: 60, body: 'You will complete certificates on sample documents and have them checked before lunch.' }
            ]
          },
          {
            id: 'lm2', title: 'Afternoon session',
            lessons: [
              { id: 'll3', title: 'Fees, journals and prohibited acts', type: 'video', min: 75, body: 'The fee schedule, the ten-year journal rule, and the conduct provisions.' },
              { id: 'll4', title: 'Exam strategy and review', type: 'reading', min: 40, body: 'Practice questions worked aloud, plus the exam-day checklist.' }
            ]
          },
          {
            id: 'lm3', title: 'Included online review',
            lessons: [
              { id: 'll5', title: 'Full online course access', type: 'reading', min: 0, body: 'Your seat includes the five-hour online class and all five practice exams.' }
            ]
          }
        ]
      },
      {
        id: 'ron-certification',
        title: 'Remote Online Notary (RON) Certification',
        short: 'Add remote notarization and the higher fee that comes with it.',
        format: 'Online, self-paced',
        duration: '3 hours',
        price: 99,
        compareAt: null,
        image: 'assets/img/course-ron.jpg',
        status: 'published',
        featured: false,
        badge: 'For licensed notaries',
        access: '6 months access',
        blurb: 'For notaries already commissioned in New York. Covers the registration steps, the technology requirements, identity proofing, the recording rules and the fee a remote notarization supports.',
        objectives: [
          'Complete the state registration for remote notarization',
          'Run an identity-proofing session and keep the recording',
          'Apply the correct certificate language to a remote act',
          'Set up a compliant home or office signing station'
        ],
        requirements: [
          'An active New York notary commission',
          'A computer with camera, microphone and reliable internet',
          'A compliant journal, whether paper or electronic'
        ],
        modules: [
          {
            id: 'rm1', title: 'Remote notarization in New York',
            lessons: [
              { id: 'rl1', title: 'The registration path', type: 'video', min: 22, body: 'What the state requires before your first remote act, and the order to do it in.' },
              { id: 'rl2', title: 'Identity proofing and credential analysis', type: 'video', min: 26, body: 'How the platforms verify a signer, and what you must personally confirm.' }
            ]
          },
          {
            id: 'rm2', title: 'Running the session',
            lessons: [
              { id: 'rl3', title: 'The recording and retention rules', type: 'video', min: 24, body: 'What has to be recorded, how long it is kept, and who may access it.' },
              { id: 'rl4', title: 'Certificate language for remote acts', type: 'reading', min: 14, body: 'The exact wording, plus a worked example.' },
              { id: 'rl5', title: 'RON review questions', type: 'quiz', min: 15, body: 'Fifteen questions on remote procedure and compliance.' }
            ]
          },
          {
            id: 'rm3', title: 'Building the practice',
            lessons: [
              { id: 'rl6', title: 'Fees and pricing your remote work', type: 'reading', min: 12, body: 'How the remote fee works and how to quote a signing.' },
              { id: 'rl7', title: 'Your first ten remote signings', type: 'reading', min: 10, body: 'A practical launch checklist.' }
            ]
          }
        ]
      },
      {
        id: 'signing-agent',
        title: 'Notary Signing Agent & Traveling Notary',
        short: 'Turn the commission into loan signings and mobile work.',
        format: 'Online, self-paced',
        duration: '4 hours',
        price: 129,
        compareAt: null,
        image: 'assets/img/course-signing.jpg',
        status: 'published',
        featured: false,
        badge: 'New for 2027',
        access: '6 months access',
        blurb: 'The business side of the commission: loan signing packets, working with title companies, mobile travel fees, and the marketing that keeps a signing calendar full.',
        objectives: [
          'Read a closing packet and identify the notarial acts inside it',
          'Price travel and signing work correctly under New York rules',
          'Get on signing service rosters and stay on them',
          'Keep records that survive a title company audit'
        ],
        requirements: [
          'An active New York notary commission',
          'A reliable printer and scanner for closing packets',
          'A journal with numbered pages'
        ],
        modules: [
          {
            id: 'sm1', title: 'The signing packet',
            lessons: [
              { id: 'sl1', title: 'Anatomy of a closing', type: 'video', min: 28, body: 'What arrives in the packet, what you sign, and what you never advise on.' },
              { id: 'sl2', title: 'Certificates inside a loan package', type: 'video', min: 24, body: 'Acknowledgments, jurats and the signing agent certification, worked through on a sample packet.' }
            ]
          },
          {
            id: 'sm2', title: 'Getting the work',
            lessons: [
              { id: 'sl3', title: 'Signing services and title companies', type: 'reading', min: 16, body: 'Where the rosters are and how notaries actually get added.' },
              { id: 'sl4', title: 'Pricing travel and mobile calls', type: 'reading', min: 14, body: 'The statutory fee versus your service fee, and how to quote a hospital or office call.' }
            ]
          },
          {
            id: 'sm3', title: 'Running the business',
            lessons: [
              { id: 'sl5', title: 'Records, invoicing and ten-year retention', type: 'reading', min: 12, body: 'A simple system for keeping journals, invoices and proof of delivery.' },
              { id: 'sl6', title: 'Signing agent review', type: 'quiz', min: 15, body: 'Scenario questions on packets, fees and records.' }
            ]
          }
        ]
      }
    ];

    /* sessions: generated ahead of today so the demo never goes stale */
    var locations = [
      { city: 'Manhattan', venue: '440 W 57th St, New York, NY 10019', county: 'New York' },
      { city: 'Albany', venue: 'Hampton Inn, 144 State St, Albany, NY 12207', county: 'Albany' },
      { city: 'Buffalo', venue: 'Hyatt Place, 391 Washington St, Buffalo, NY 14203', county: 'Erie' },
      { city: 'Plainview', venue: 'Long Island Marriott, 5000 Express Dr S, Plainview, NY 11803', county: 'Nassau' },
      { city: 'Rochester', venue: 'Rochester Riverside Hotel, 120 E Main St, Rochester, NY 14604', county: 'Monroe' },
      { city: 'Syracuse', venue: 'Marriott Syracuse Downtown, 100 E Onondaga St, Syracuse, NY 13202', county: 'Onondaga' },
      { city: 'Fishkill', venue: 'Courtyard Fishkill, 17 Westage Dr, Fishkill, NY 12524', county: 'Dutchess' }
    ];
    var sessions = [];
    var fri = nextDow(today, 5);
    for (var i = 0; i < 8; i++) {
      var d = addDays(fri, i * 7);
      var loc = locations[i % locations.length];
      sessions.push({
        id: 'sess_' + (i + 1),
        courseId: 'live-seminar',
        date: ymd(d),
        start: '09:00', end: '14:00',
        format: 'in-person',
        city: loc.city,
        location: loc.venue,
        seatsTotal: [24, 18, 30, 22, 16, 28, 20, 24][i],
        seats: [9, 14, 21, 5, 0, 17, 11, 19][i],
        status: 'open',
        note: 'Breakfast and lunch included'
      });
    }
    /* online cohort sessions on Wednesdays */
    var wed = nextDow(today, 3);
    sessions.push({ id: 'sess_9', courseId: 'online-licensing', date: ymd(wed), start: '18:00', end: '20:00', format: 'online', city: 'Live webinar', location: 'Zoom, link sent after registration', seatsTotal: 100, seats: 62, status: 'open', note: 'Live Q&A with Mike Brown' });
    sessions.push({ id: 'sess_10', courseId: 'online-licensing', date: ymd(addDays(wed, 14)), start: '18:00', end: '20:00', format: 'online', city: 'Live webinar', location: 'Zoom, link sent after registration', seatsTotal: 100, seats: 88, status: 'open', note: 'Live Q&A with Mike Brown' });
    sessions.push({ id: 'sess_11', courseId: 'ron-certification', date: ymd(addDays(fri, 21)), start: '10:00', end: '13:00', format: 'online', city: 'Live webinar', location: 'Zoom, link sent after registration', seatsTotal: 40, seats: 12, status: 'open', note: 'Commissioned notaries only' });
    sessions.push({ id: 'sess_12', courseId: 'live-seminar', date: ymd(addDays(fri, 56)), start: '09:00', end: '14:00', format: 'in-person', city: 'Manhattan', location: '440 W 57th St, New York, NY 10019', seatsTotal: 24, seats: 24, status: 'open', note: 'Breakfast and lunch included' });

    var students = [
      { id: 'stu_demo', name: 'Jordan Ellis', email: 'student@demo.com', password: 'demo1234', phone: '(917) 555-0142', county: 'Kings', joined: iso(addDays(today, -38)), status: 'active', role: 'student' },
      { id: 'stu_2', name: 'Marisol Vega', email: 'marisol.vega@example.com', password: 'demo1234', phone: '(718) 555-0188', county: 'Queens', joined: iso(addDays(today, -31)), status: 'active', role: 'student' },
      { id: 'stu_3', name: 'Anthony Russo', email: 'anthony.russo@example.com', password: 'demo1234', phone: '(845) 555-0119', county: 'Orange', joined: iso(addDays(today, -26)), status: 'active', role: 'student' },
      { id: 'stu_4', name: 'Priya Raman', email: 'priya.raman@example.com', password: 'demo1234', phone: '(516) 555-0173', county: 'Nassau', joined: iso(addDays(today, -21)), status: 'active', role: 'student' },
      { id: 'stu_5', name: 'Dennis Okonkwo', email: 'dennis.okonkwo@example.com', password: 'demo1234', phone: '(716) 555-0155', county: 'Erie', joined: iso(addDays(today, -16)), status: 'active', role: 'student' },
      { id: 'stu_6', name: 'Colleen Hopkins', email: 'colleen.hopkins@example.com', password: 'demo1234', phone: '(518) 555-0121', county: 'Albany', joined: iso(addDays(today, -11)), status: 'active', role: 'student' },
      { id: 'stu_7', name: 'Rafael Santana', email: 'rafael.santana@example.com', password: 'demo1234', phone: '(914) 555-0164', county: 'Westchester', joined: iso(addDays(today, -6)), status: 'active', role: 'student' },
      { id: 'stu_8', name: 'Tikisha Roy', email: 'tikisha.roy@example.com', password: 'demo1234', phone: '(347) 555-0190', county: 'Bronx', joined: iso(addDays(today, -2)), status: 'active', role: 'student' }
    ];

    function lessonIds(courseId) {
      var c = courses.filter(function (x) { return x.id === courseId; })[0];
      var out = [];
      c.modules.forEach(function (m) { m.lessons.forEach(function (l) { out.push(l.id); }); });
      return out;
    }
    function prog(courseId, n) {
      var ids = lessonIds(courseId); var o = {};
      ids.slice(0, n).forEach(function (id) { o[id] = true; });
      return { lessons: o, lastLesson: ids[Math.min(n, ids.length - 1)], lastAt: iso(addDays(today, -2)) };
    }

    var enrollments = [
      { id: 'en_1', studentId: 'stu_demo', courseId: 'online-licensing', sessionId: 'sess_9', created: iso(addDays(today, -38)), amount: 77, status: 'paid', progress: prog('online-licensing', 11) },
      { id: 'en_2', studentId: 'stu_demo', courseId: 'ron-certification', sessionId: 'sess_11', created: iso(addDays(today, -12)), amount: 99, status: 'paid', progress: prog('ron-certification', 2) },
      { id: 'en_3', studentId: 'stu_2', courseId: 'online-licensing', sessionId: 'sess_10', created: iso(addDays(today, -31)), amount: 77, status: 'paid', progress: prog('online-licensing', 20) },
      { id: 'en_4', studentId: 'stu_3', courseId: 'online-licensing', sessionId: 'sess_9', created: iso(addDays(today, -26)), amount: 77, status: 'paid', progress: prog('online-licensing', 6) },
      { id: 'en_5', studentId: 'stu_4', courseId: 'live-seminar', sessionId: 'sess_2', created: iso(addDays(today, -21)), amount: 149, status: 'paid', progress: prog('live-seminar', 0) },
      { id: 'en_6', studentId: 'stu_5', courseId: 'online-licensing', sessionId: 'sess_10', created: iso(addDays(today, -16)), amount: 77, status: 'paid', progress: prog('online-licensing', 3) },
      { id: 'en_7', studentId: 'stu_6', courseId: 'online-licensing', sessionId: 'sess_10', created: iso(addDays(today, -11)), amount: 77, status: 'paid', progress: prog('online-licensing', 15) },
      { id: 'en_8', studentId: 'stu_7', courseId: 'signing-agent', sessionId: null, created: iso(addDays(today, -6)), amount: 129, status: 'paid', progress: prog('signing-agent', 1) },
      { id: 'en_9', studentId: 'stu_8', courseId: 'online-licensing', sessionId: 'sess_9', created: iso(addDays(today, -2)), amount: 77, status: 'paid', progress: prog('online-licensing', 0) },
      { id: 'en_10', studentId: 'stu_3', courseId: 'live-seminar', sessionId: 'sess_4', created: iso(addDays(today, -4)), amount: 149, status: 'paid', progress: prog('live-seminar', 0) }
    ];

    var registrations = enrollments.map(function (e, i) {
      var s = students.filter(function (x) { return x.id === e.studentId; })[0];
      return {
        id: 'reg_' + (i + 1),
        ref: 'NYN-' + ymd(new Date(e.created)).replace(/-/g, '').slice(2) + '-' + String(1040 + i),
        studentId: e.studentId, courseId: e.courseId, sessionId: e.sessionId,
        name: s.name, email: s.email, phone: s.phone,
        amount: e.amount, status: 'paid', method: 'Card ending ' + (4102 + i),
        created: e.created
      };
    });

    var faqs = [
      { id: 'f1', cat: 'Enrolling', q: 'How do I enroll in a class?', a: 'Choose a course, pick an upcoming session if you want a live date, and complete the short registration form. Online classes start the moment you finish checkout; live seminars send you a seat confirmation with the venue address and arrival time.' },
      { id: 'f2', cat: 'Enrolling', q: 'Do I need to register in advance for a live seminar?', a: 'Yes. Each hotel room is capped, and registration closes when the room fills. Seats are held only after checkout is complete.' },
      { id: 'f3', cat: 'Requirements', q: 'Am I eligible to become a New York notary?', a: 'You must be at least 18 years old and either a resident of New York State or a resident of an adjoining state who works in New York. There is no education requirement and no sponsor is needed.' },
      { id: 'f4', cat: 'Requirements', q: 'Do I need to take a course before the exam?', a: 'New York does not require a prep course, but the state exam has an estimated 60 percent failure rate for people who self-study. Students who take this class repeat it at a rate under one percent.' },
      { id: 'f5', cat: 'The exam', q: 'What is on the state exam?', a: 'Forty multiple-choice questions in one hour. You need 70 percent, or 28 correct, to pass. Most of our students finish in 15 to 20 minutes and receive their pass slip in the mail about a week later.' },
      { id: 'f6', cat: 'The exam', q: 'Where can I take the exam?', a: 'There are thirteen walk-in testing centers across New York State. Manhattan uses an email appointment system instead of walk-ins, scheduled through exams@dos.ny.gov. Bring two No. 2 pencils.' },
      { id: 'f7', cat: 'Schedules', q: 'When are live classes held?', a: 'Live seminars run on Friday mornings, 9:00 AM to 2:00 PM, so you have the weekend to review before the state exams offered the following Monday and Tuesday. Breakfast and lunch are included.' },
      { id: 'f8', cat: 'Schedules', q: 'What if a class I want is full?', a: 'Full sessions show as closed and cannot be booked. Join the next available date in the same city, or take the online class, which has no capacity limit and covers the same material.' },
      { id: 'f9', cat: 'Online learning', q: 'How long do I have access to the online class?', a: 'Four months from enrollment, with a free extension to eight months if you need more time. Access is 24 hours a day from a laptop, tablet or phone.' },
      { id: 'f10', cat: 'Online learning', q: 'Can I take the online class on my phone?', a: 'Yes. The course runs in any modern browser on a phone, tablet, laptop or desktop. Your progress is saved to your account as you go.' },
      { id: 'f11', cat: 'Payment', q: 'What payment methods are accepted?', a: 'Credit and debit cards are accepted at checkout. In this demonstration the payment step is simulated and no card details are stored or charged.' },
      { id: 'f12', cat: 'Payment', q: 'Are refunds available?', a: 'Once course materials have been accessed the fee is not refundable, since the downloads, videos and practice exams are delivered immediately. Live seminar seats can be moved to another date at no charge with 48 hours notice.' },
      { id: 'f13', cat: 'Your account', q: 'How do I get my login?', a: 'Your email address is your user ID. After checkout you create a password on the confirmation screen, and you can sign in any time at the Student Login link in the header.' },
      { id: 'f14', cat: 'Your account', q: 'I forgot my password. What now?', a: 'Use the password reset link on the login page. In this demonstration the reset is simulated and shows the new password on screen instead of emailing it.' },
      { id: 'f15', cat: 'Completion', q: 'Do I get a certificate?', a: 'You receive a certificate of completion from the class once every lesson in the course is marked complete. The state issues the actual commission after you pass the exam and file your application.' },
      { id: 'f16', cat: 'Completion', q: 'How long does the commission last?', a: 'A New York notary commission runs four years and is renewable for life, much like a driver license. You do not retake the exam to renew.' }
    ];

    var testimonials = [
      { id: 't1', name: 'Anthony Russo', location: 'Newburgh, NY', quote: 'I took your online course and used your advice on taking the quizzes over and over. I took the exam in Newburgh and received my pass slip in the mail the following week.', course: 'Online licensing class' },
      { id: 't2', name: 'Janet Scacchi', location: 'Albany, NY', quote: 'I did the Albany walk-in and just received my results, passed. Your course was a success and I appreciate all your help.', course: 'Live seminar' },
      { id: 't3', name: 'Lucy Riveros', location: 'Queens, NY', quote: 'Your course made me pass the notary test in 15 minutes. Straight facts, to the point, and good analogies.', course: 'Online licensing class' },
      { id: 't4', name: 'Kristy Silvia', location: 'Long Island, NY', quote: 'I had a few hours one evening and an hour the next morning before my exam to prepare, and I passed.', course: 'Online licensing class' },
      { id: 't5', name: 'Colleen Hopkins', location: 'Schenectady, NY', quote: 'I took the exam and passed on the first try. I learned so much from your videos.', course: 'Online licensing class' },
      { id: 't6', name: 'Tikisha Roy', location: 'Bronx, NY', quote: 'My new job was contingent on me becoming a notary. I am so grateful for this course and would definitely recommend it.', course: 'Online licensing class' }
    ];

    var notifications = [
      { id: 'n1', studentId: 'stu_demo', title: 'Your live Q&A is on the calendar', body: 'The next live webinar with Mike Brown is on the class schedule. Bring questions about acknowledgments and jurats.', date: iso(addDays(today, -1)), read: false },
      { id: 'n2', studentId: 'stu_demo', title: 'New practice exam added', body: 'Practice Exam B now includes the two-witness fee question students asked about most this month.', date: iso(addDays(today, -4)), read: false },
      { id: 'n3', studentId: 'all', title: 'Walk-in exams resumed statewide', body: 'All thirteen testing centers are running full schedules. Manhattan remains by email appointment.', date: iso(addDays(today, -9)), read: true }
    ];

    var resources = [
      { id: 'r1', title: 'New York notary law quick reference', type: 'PDF', size: '1.2 MB', courseId: 'online-licensing' },
      { id: 'r2', title: 'Acknowledgment and jurat certificate templates', type: 'PDF', size: '480 KB', courseId: 'online-licensing' },
      { id: 'r3', title: 'Exam day checklist', type: 'PDF', size: '220 KB', courseId: 'online-licensing' },
      { id: 'r4', title: 'Journal entry worksheet', type: 'PDF', size: '180 KB', courseId: 'online-licensing' },
      { id: 'r5', title: 'RON registration walkthrough', type: 'PDF', size: '640 KB', courseId: 'ron-certification' },
      { id: 'r6', title: 'Signing packet checklist', type: 'PDF', size: '310 KB', courseId: 'signing-agent' }
    ];

    var settings = {
      brand: 'NY Notary Licensing Classes',
      tagline: 'Official New York State notary licensing classes since 2001',
      phone: '(732) 553-0654',
      phoneAlt: '(347) 427-9091',
      email: 'notarytrainer1@gmail.com',
      address: '440 W 57th St, New York, NY 10019',
      mailing: '1602 Pebble Pl, Parlin, NJ 08859',
      fax: '(732) 553-0330',
      hours: [
        { d: 'Monday to Thursday', h: '9:00 AM to 7:00 PM' },
        { d: 'Friday', h: '8:00 AM to 3:00 PM' },
        { d: 'Saturday', h: '10:00 AM to 2:00 PM' },
        { d: 'Sunday', h: 'Closed' }
      ],
      announcement: 'Walk-in exams have resumed at all thirteen testing centers. Manhattan remains by email appointment.',
      heroHeadline: 'Your path to becoming a New York Notary Public starts here.',
      aboutHeading: 'A licensing school, not a course mill.',
      aboutBody: 'The N.Y.S. Notary Public Association has provided licensing classes, continuing education and association membership to more than 60,000 notaries and traveling notary business owners since 2001. Classes are taught by Mike Brown, who has taught New York notary licensing law for fourteen years and has put more than 70,000 students through the material.'
    };

    return {
      v: 3,
      settings: settings,
      courses: courses,
      sessions: sessions,
      students: students,
      enrollments: enrollments,
      registrations: registrations,
      faqs: faqs,
      testimonials: testimonials,
      notifications: notifications,
      resources: resources,
      admin: { id: 'adm_1', name: 'Mike Brown', email: 'admin@demo.com', password: 'admin1234', role: 'admin' }
    };
  }

  /* ---------- persistence ---------- */
  var state = null;
  function load() {
    if (state) return state;
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { state = JSON.parse(raw); }
    } catch (e) { state = null; }
    if (!state || state.v !== 3) { state = seed(); save(); }
    return state;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { }
  }
  function reset() {
    state = seed(); save();
    try { localStorage.removeItem(SESSION_KEY); } catch (e) { }
    return state;
  }

  /* ---------- lookups ---------- */
  function courses() { return load().courses; }
  function course(id) { return load().courses.filter(function (c) { return c.id === id; })[0] || null; }
  function sessions() { return load().sessions; }
  function session(id) { return load().sessions.filter(function (s) { return s.id === id; })[0] || null; }
  function sessionsFor(courseId) {
    return load().sessions.filter(function (s) { return s.courseId === courseId && s.status === 'open'; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }
  function upcomingSessions(limit) {
    var t = ymd(new Date());
    var list = load().sessions.filter(function (s) { return s.date >= t && s.status === 'open'; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    return limit ? list.slice(0, limit) : list;
  }
  function seatsLeft(s) { return Math.max(0, s.seats); }
  function allLessons(courseId) {
    var c = course(courseId); var out = [];
    if (!c) return out;
    c.modules.forEach(function (m) { m.lessons.forEach(function (l) { out.push(l); }); });
    return out;
  }
  function lessonCount(courseId) { return allLessons(courseId).length; }
  function progressPct(en) {
    if (!en) return 0;
    var total = lessonCount(en.courseId);
    if (!total) return 0;
    var done = Object.keys(en.progress && en.progress.lessons || {}).length;
    return Math.min(100, Math.round(done / total * 100));
  }
  function enrollment(studentId, courseId) {
    return load().enrollments.filter(function (e) { return e.studentId === studentId && e.courseId === courseId; })[0] || null;
  }
  function myEnrollments(studentId) {
    return load().enrollments.filter(function (e) { return e.studentId === studentId; });
  }
  function student(id) { return load().students.filter(function (s) { return s.id === id; })[0] || null; }

  /* ---------- auth ---------- */
  function currentUser() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (s.role === 'admin') return load().admin;
      return student(s.id);
    } catch (e) { return null; }
  }
  function role() {
    try { var s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); return s ? s.role : null; } catch (e) { return null; }
  }
  function login(email, password) {
    var e = String(email || '').trim().toLowerCase();
    var a = load().admin;
    if (a.email.toLowerCase() === e && a.password === password) {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ id: a.id, role: 'admin' }));
      return { ok: true, role: 'admin' };
    }
    var s = load().students.filter(function (x) { return x.email.toLowerCase() === e; })[0];
    if (!s) return { ok: false, error: 'No account found with that email address.' };
    if (s.password !== password) return { ok: false, error: 'That password does not match our records.' };
    if (s.status !== 'active') return { ok: false, error: 'This account has been suspended. Call (732) 553-0654.' };
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: s.id, role: 'student' }));
    return { ok: true, role: 'student' };
  }
  function logout() { try { localStorage.removeItem(SESSION_KEY); } catch (e) { } }
  function createStudent(data) {
    var st = load();
    var e = String(data.email || '').trim().toLowerCase();
    var existing = st.students.filter(function (x) { return x.email.toLowerCase() === e; })[0];
    if (existing) return { ok: false, error: 'An account with that email already exists. Sign in instead.', student: existing };
    var s = {
      id: uid('stu'), name: data.name, email: e, password: data.password || 'demo1234',
      phone: data.phone || '', county: data.county || '', joined: iso(new Date()),
      status: 'active', role: 'student'
    };
    st.students.push(s); save();
    return { ok: true, student: s };
  }

  /* ---------- registration + enrollment ---------- */
  function register(payload) {
    var st = load();
    var c = course(payload.courseId);
    if (!c) return { ok: false, error: 'That course is no longer available.' };
    var sess = payload.sessionId ? session(payload.sessionId) : null;
    if (payload.sessionId) {
      if (!sess) return { ok: false, error: 'That session could not be found.' };
      if (sess.status !== 'open') return { ok: false, error: 'That session is no longer open.' };
      if (sess.seats <= 0) return { ok: false, error: 'That session just filled. Please choose another date.' };
    }

    var account = st.students.filter(function (x) { return x.email.toLowerCase() === String(payload.email).trim().toLowerCase(); })[0];
    if (!account) {
      account = {
        id: uid('stu'), name: payload.name, email: String(payload.email).trim().toLowerCase(),
        password: payload.password || 'demo1234', phone: payload.phone || '', county: payload.county || '',
        joined: iso(new Date()), status: 'active', role: 'student'
      };
      st.students.push(account);
    }
    var existing = st.enrollments.filter(function (e) { return e.studentId === account.id && e.courseId === c.id; })[0];
    if (existing) {
      return { ok: false, error: 'You are already enrolled in this course. Open it from your dashboard.', existing: existing, student: account };
    }

    var amount = payload.amount != null ? payload.amount : c.price;
    var en = {
      id: uid('en'), studentId: account.id, courseId: c.id, sessionId: sess ? sess.id : null,
      created: iso(new Date()), amount: amount, status: 'paid',
      progress: { lessons: {}, lastLesson: null, lastAt: null }
    };
    st.enrollments.push(en);

    var reg = {
      id: uid('reg'),
      ref: 'NYN-' + ymd(new Date()).replace(/-/g, '').slice(2) + '-' + String(1000 + st.registrations.length + 41),
      studentId: account.id, courseId: c.id, sessionId: sess ? sess.id : null,
      name: payload.name, email: account.email, phone: payload.phone || '',
      amount: amount, status: 'paid', method: 'Card ending ' + (payload.last4 || '4242'),
      created: iso(new Date())
    };
    st.registrations.push(reg);
    if (sess) sess.seats = Math.max(0, sess.seats - 1);

    st.notifications.unshift({
      id: uid('n'), studentId: account.id, title: 'Welcome to ' + c.title,
      body: sess ? 'Your seat is confirmed for ' + fmtDate(sess.date) + ' in ' + sess.city + '. Materials are open in your dashboard.' : 'Your course is open now. Start with the first module whenever you are ready.',
      date: iso(new Date()), read: false
    });

    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: account.id, role: 'student' }));
    save();
    return { ok: true, registration: reg, enrollment: en, student: account, session: sess };
  }

  function markLesson(studentId, courseId, lessonId, done) {
    var en = enrollment(studentId, courseId);
    if (!en) return null;
    en.progress = en.progress || { lessons: {} };
    en.progress.lessons = en.progress.lessons || {};
    if (done) en.progress.lessons[lessonId] = true; else delete en.progress.lessons[lessonId];
    en.progress.lastLesson = lessonId;
    en.progress.lastAt = iso(new Date());
    if (progressPct(en) === 100 && !en.completedAt) en.completedAt = iso(new Date());
    if (progressPct(en) < 100) delete en.completedAt;
    save();
    return en;
  }

  /* ---------- admin mutations ---------- */
  function upsertCourse(data) {
    var st = load();
    if (data.id) {
      var c = st.courses.filter(function (x) { return x.id === data.id; })[0];
      if (c) { Object.assign(c, data); save(); return c; }
    }
    var nc = Object.assign({
      id: uid('course'), title: 'New course', short: '', format: 'Online, self-paced', duration: '3 hours',
      price: 0, image: 'assets/img/course-online.jpg', status: 'draft', featured: false, badge: '',
      access: '4 months access', blurb: '', objectives: [], requirements: [],
      modules: [{ id: uid('m'), title: 'Module 1', lessons: [{ id: uid('l'), title: 'First lesson', type: 'video', min: 10, body: '' }] }]
    }, data);
    st.courses.push(nc); save(); return nc;
  }
  function deleteCourse(id) {
    var st = load();
    st.courses = st.courses.filter(function (c) { return c.id !== id; });
    st.sessions = st.sessions.filter(function (s) { return s.courseId !== id; });
    save();
  }
  function upsertSession(data) {
    var st = load();
    if (data.id) {
      var s = st.sessions.filter(function (x) { return x.id === data.id; })[0];
      if (s) { Object.assign(s, data); save(); return s; }
    }
    var ns = Object.assign({
      id: uid('sess'), courseId: st.courses[0] ? st.courses[0].id : 'online-licensing',
      date: ymd(addDays(new Date(), 14)), start: '09:00', end: '14:00', format: 'in-person',
      city: 'Manhattan', location: '440 W 57th St, New York, NY 10019',
      seatsTotal: 24, seats: 24, status: 'open', note: ''
    }, data);
    st.sessions.push(ns); save(); return ns;
  }
  function deleteSession(id) {
    var st = load(); st.sessions = st.sessions.filter(function (s) { return s.id !== id; }); save();
  }
  function upsertFaq(data) {
    var st = load();
    if (data.id) {
      var f = st.faqs.filter(function (x) { return x.id === data.id; })[0];
      if (f) { Object.assign(f, data); save(); return f; }
    }
    var nf = Object.assign({ id: uid('f'), cat: 'Enrolling', q: '', a: '' }, data);
    st.faqs.push(nf); save(); return nf;
  }
  function deleteFaq(id) { var st = load(); st.faqs = st.faqs.filter(function (f) { return f.id !== id; }); save(); }
  function upsertTestimonial(data) {
    var st = load();
    if (data.id) {
      var t = st.testimonials.filter(function (x) { return x.id === data.id; })[0];
      if (t) { Object.assign(t, data); save(); return t; }
    }
    var nt = Object.assign({ id: uid('t'), name: '', location: '', quote: '', course: '' }, data);
    st.testimonials.push(nt); save(); return nt;
  }
  function deleteTestimonial(id) { var st = load(); st.testimonials = st.testimonials.filter(function (t) { return t.id !== id; }); save(); }
  function updateSettings(patch) { Object.assign(load().settings, patch); save(); }
  function setStudentStatus(id, status) {
    var s = student(id); if (s) { s.status = status; save(); } return s;
  }
  function updateStudent(id, patch) {
    var s = student(id); if (s) { Object.assign(s, patch); save(); } return s;
  }
  function addNotification(data) {
    var st = load();
    st.notifications.unshift(Object.assign({ id: uid('n'), date: iso(new Date()), read: false, studentId: 'all' }, data));
    save();
  }
  function markNotificationsRead(studentId) {
    var st = load();
    st.notifications.forEach(function (n) { if (n.studentId === studentId || n.studentId === 'all') n.read = true; });
    save();
  }
  function myNotifications(studentId) {
    return load().notifications.filter(function (n) { return n.studentId === studentId || n.studentId === 'all'; })
      .sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  }

  /* ---------- stats ---------- */
  function stats() {
    var st = load();
    var paid = st.registrations.filter(function (r) { return r.status === 'paid'; });
    var revenue = paid.reduce(function (a, r) { return a + Number(r.amount || 0); }, 0);
    var byCourse = st.courses.map(function (c) {
      var regs = paid.filter(function (r) { return r.courseId === c.id; });
      return { course: c, count: regs.length, revenue: regs.reduce(function (a, r) { return a + Number(r.amount || 0); }, 0) };
    }).sort(function (a, b) { return b.revenue - a.revenue; });
    return {
      students: st.students.length,
      enrollments: st.enrollments.length,
      upcoming: upcomingSessions().length,
      revenue: revenue,
      registrations: paid.length,
      byCourse: byCourse
    };
  }

  global.Store = {
    load: load, save: save, reset: reset,
    courses: courses, course: course, sessions: sessions, session: session,
    sessionsFor: sessionsFor, upcomingSessions: upcomingSessions, seatsLeft: seatsLeft,
    allLessons: allLessons, lessonCount: lessonCount, progressPct: progressPct,
    enrollment: enrollment, myEnrollments: myEnrollments, student: student,
    currentUser: currentUser, role: role, login: login, logout: logout, createStudent: createStudent,
    register: register, markLesson: markLesson,
    upsertCourse: upsertCourse, deleteCourse: deleteCourse,
    upsertSession: upsertSession, deleteSession: deleteSession,
    upsertFaq: upsertFaq, deleteFaq: deleteFaq,
    upsertTestimonial: upsertTestimonial, deleteTestimonial: deleteTestimonial,
    updateSettings: updateSettings, setStudentStatus: setStudentStatus, updateStudent: updateStudent,
    addNotification: addNotification, markNotificationsRead: markNotificationsRead, myNotifications: myNotifications,
    stats: stats,
    util: { money: money, esc: esc, fmtDate: fmtDate, fmtTime: fmtTime, initials: initials, ymd: ymd, uid: uid, addDays: addDays }
  };
})(window);
