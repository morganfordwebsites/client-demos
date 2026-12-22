<?php
/**
 * Glow All Enterprises - one place for the business details.
 * Change a value here and every page updates.
 */

const BIZ_NAME   = 'Glow All Enterprises';
const BIZ_LEGAL  = 'Glow All Enterprises, LLC';
const BIZ_PHONE  = '336-840-8796';
const BIZ_TEL    = '+13368408796';
const BIZ_EMAIL  = 'hello@glowallenterprises.com';   // TODO: replace with the real mailbox
const BIZ_STREET = '2100 E Wendover Ave, Ste A2';
const BIZ_CITY   = 'Greensboro, NC 27405';
const BIZ_SITE   = 'https://morganfordwebsites.github.io/client-demos';

/** Business hours: 0 = Sunday ... 6 = Saturday. null = closed. */
const BIZ_HOURS = [
    0 => [13, 19],
    1 => [9, 21],
    2 => [9, 17],
    3 => [9, 21],
    4 => [9, 21],
    5 => [9, 17],
    6 => null,
];

/** Escape text for HTML output. */
function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

/** Bump this when CSS or JS changes, so browsers fetch the new file. */
const BIZ_ASSET_VERSION = '20261222';
