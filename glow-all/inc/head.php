<?php
/**
 * Shared <head>, site header and navigation.
 * A page sets $page_title, $page_desc and $page_slug, then includes this file.
 */
require_once __DIR__ . '/config.php';

$page_title = $page_title ?? BIZ_NAME;
$page_desc  = $page_desc  ?? '';
$page_slug  = $page_slug  ?? 'home';

$nav = [
    'home'      => ['index.php',     'Home'],
    'notary'    => ['notary.php',    'Notary'],
    'insurance' => ['insurance.php', 'Insurance'],
    'pricing'   => ['pricing.php',   'Pricing'],
    'book'      => ['book.php',      'Book & Contact'],
];

?><!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($page_title) ?></title>
<meta name="description" content="<?= e($page_desc) ?>">
<meta name="theme-color" content="#500C47">
<meta property="og:type" content="website">
<meta property="og:title" content="<?= e($page_title) ?>">
<meta property="og:description" content="<?= e($page_desc) ?>">
<meta property="og:image" content="<?= e(BIZ_SITE) ?>/glow-all-logo.png">
<link rel="icon" type="image/png" sizes="64x64" href="glow-all-favicon.png?v=<?= e(BIZ_ASSET_VERSION) ?>">
<link rel="apple-touch-icon" href="glow-all-touch.png?v=<?= e(BIZ_ASSET_VERSION) ?>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Instrument+Sans:ital,wght@0,400..700;1,400..600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="glow-all.css?v=<?= e(BIZ_ASSET_VERSION) ?>">
</head>
<body>
<header class="site-head">
  <div class="wrap head-in">
    <a class="brand" href="index.php" aria-label="<?= e(BIZ_NAME) ?>, home">
      <img src="glow-all-monogram.png" alt="" width="36" height="40">
      <span class="brand-txt">
        <span class="brand-name"><?= e(BIZ_NAME) ?></span>
        <span class="brand-sub">Notary &middot; Insurance</span>
      </span>
    </a>
    <nav class="nav" aria-label="Primary">
<?php foreach ($nav as $slug => [$href, $label]): ?>
      <a href="<?= $href ?>"<?= $slug === $page_slug ? ' aria-current="page"' : '' ?>><?= e($label) ?></a>
<?php endforeach; ?>
    </nav>
    <a class="head-call" href="tel:<?= e(BIZ_TEL) ?>">Call <?= e(BIZ_PHONE) ?></a>
  </div>
</header>
<main>
