GLOW ALL ENTERPRISES - PHP WEBSITE
==================================

FILES
  index.php          Home (this is the page visitors land on)
  notary.php         Notary services
  insurance.php      Insurance
  pricing.php        Pricing
  book.php           Book & Contact (calendar, phone, email, address)
  inc/config.php     Phone, email, address, hours - edit here once
  inc/head.php       Shared <head>, header and navigation
  inc/foot.php       Shared footer, mobile call bar and small scripts
  inc/book-calendar.js  The booking calendar
  glow-all.css       All styling
  *.jpg / *.png      Photos and logo files
  .htaccess          Makes index.php the home page, and redirects any old
                     .html address to the matching .php page

HOW TO PUT IT ONLINE
  1. Unzip this folder.
  2. Upload everything inside it to your host's public_html folder
     (cPanel > File Manager > public_html, or any FTP client).
  3. Visit your domain. index.php loads automatically.
  No database, no setup, no build step. Any PHP 7.0 or newer host works.

HOW TO CHANGE DETAILS
  Open inc/config.php in a text editor. The phone number, email, street
  address and hours live there, and every page updates.

  IMPORTANT: BIZ_EMAIL is currently hello@glowallenterprises.com, which is
  a placeholder. Replace it with the real mailbox before going live.

WHAT IS SHARED
  Edit inc/head.php or inc/foot.php once and every page changes - the
  navigation and footer are not repeated in the page files.

THE BOOKING CALENDAR
  It runs in the browser: it reads the real hours, opens only working days,
  offers 30-minute Eastern-time slots and turns a request into a text message
  to 336-840-8796 plus a calendar file. No server work needed.

Note: this is a PHP site, so it needs a PHP host. It will not run on
GitHub Pages, which only serves static files.
