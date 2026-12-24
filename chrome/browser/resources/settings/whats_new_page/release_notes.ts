// Copyright 2026 The REBA Authors
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

/**
 * @fileoverview The release notes shown in Settings > What's new. Add an
 * entry at the top for every release, written for the people using the
 * browser: what they will notice, not how it was done.
 */

export interface ReleaseNote {
  // The version the release was published as.
  version: string;
  // The day it was published, as YYYY-MM-DD.
  date: string;
  // What changed, most important first.
  changes: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '160.0.8195.84',
    date: '2026-12-24',
    changes: [
      'Updated to the newest Chromium 160 build, with its security fixes.',
      'The New Tab page shows your most visited sites by default, so the ' +
          'tiles keep following your browsing. To pin your own list ' +
          'instead, choose "My shortcuts" under Customize > Shortcuts.',
    ],
  },
  {
    version: '160.0.8195.45',
    date: '2026-12-23',
    changes: [
      'Updated to Chromium 160, with its security fixes and improvements.',
    ],
  },
  {
    version: '159.0.8154.53',
    date: '2026-11-28',
    changes: [
      'The ad blocker\'s shield in the toolbar is green while the ad ' +
          'blocker is on and red while it is off (or off for the site).',
      'Video players that ignored clicks now start on the first click. Some ' +
          'sites put an invisible ad layer over the player that only went ' +
          'away after its pop-up opened; REBA now clears it.',
      'The pop-up guard also stops "tab-unders": a site that opens itself ' +
          'again in a new tab and sends the tab you were on to an ad.',
      'Updated to the latest Chromium 159 build, with its security fixes.',
    ],
  },
  {
    version: '159.0.8154.45',
    date: '2026-11-24',
    changes: [
      'Security update. It has the fix from Chromium\'s emergency update of ' +
          'November 23 (CVE-2026-134401, rated critical) and the other ' +
          'security fixes Chromium 159 has received since.',
    ],
  },
  {
    version: '159.0.8154.6',
    date: '2026-11-14',
    changes: [
      'Moved to Chromium 159 beta, which gets security fixes as they are ' +
          'released.',
    ],
  },
  {
    version: '159.0.8144.0',
    date: '2026-11-09',
    changes: [
      'Updated to a newer Chromium 159 build, with the latest security ' +
          'fixes.',
    ],
  },
  {
    version: '159.0.8131.2',
    date: '2026-11-03',
    changes: [
      'The "Install app" button no longer appears in the address bar. To ' +
          'get it back, turn on "Show install app button in the address ' +
          'bar" in Settings > Appearance. You can still install a site as ' +
          'an app from the REBA menu.',
    ],
  },
  {
    version: '159.0.8131.1',
    date: '2026-10-29',
    changes: [
      '"What\'s new in REBA" in the REBA menu opens this page. In ' +
          '159.0.8131.0 it was greyed out.',
    ],
  },
  {
    version: '159.0.8131.0',
    date: '2026-10-29',
    changes: [
      'Updated to Chromium 159, with the latest security fixes.',
      'This "What\'s new" page. It is in Settings, and in the REBA menu ' +
          'as "What\'s new in REBA".',
    ],
  },
  {
    version: '158.0.8127.3',
    date: '2026-10-29',
    changes: [
      'New setting in Ad blocker: "Play videos in the best quality". ' +
          'Streaming players start at the best quality the site offers ' +
          'instead of working their way up. Off unless you turn it on.',
      'discovery+ plays without ads. This came through the REBA filters ' +
          'list, so it reached every version.',
    ],
  },
  {
    version: '158.0.8127.2',
    date: '2026-10-28',
    changes: [
      'Protection log, in Ad blocker: everything REBA stopped, with the ' +
          'reason, and a way to allow it again for that site.',
      'Download guard: a program or archive that a page starts downloading ' +
          'without a click, or from an ad frame, waits until you choose to ' +
          'keep it.',
      'Programs and archives that pages fetch are checked by your antivirus ' +
          'before the page gets them, and are never kept in the browser ' +
          'cache.',
      'Sites can no longer pop up a request to show notifications. A bell ' +
          'in the address bar shows that a site asked.',
      'Pop-ups opened through invisible frames laid over the page are ' +
          'stopped.',
      'New "REBA filters" list with our own fixes for sites. It updates on ' +
          'its own, without a browser update.',
    ],
  },
  {
    version: '158.0.8127.0',
    date: '2026-10-26',
    changes: [
      'Updated to Chromium 158.0.8127.',
      'The "Google Search AI Mode" side panel that came with this Chromium ' +
          'version is turned off.',
    ],
  },
  {
    version: '158.0.8119.7',
    date: '2026-10-24',
    changes: [
      'The pop-up guard also stops the pop-ups that streaming sites open ' +
          'when you click the video or a player button.',
    ],
  },
  {
    version: '158.0.8119.6',
    date: '2026-10-24',
    changes: [
      'Pop-up guard: stops ads that open a new tab when you click anywhere ' +
          'on a page. You can turn it off in Ad blocker ("Stop pop-ups ' +
          'opened by clicking the page").',
      'Pop-up rules in the filter lists now work, and a blocked pop-up ' +
          'never flashes open.',
    ],
  },
  {
    version: '158.0.8119.5',
    date: '2026-10-24',
    changes: [
      'The publisher, company and copyright say REBA everywhere: in ' +
          'Installed apps, in file properties and in About REBA.',
    ],
  },
  {
    version: '158.0.8119.4',
    date: '2026-10-23',
    changes: [
      'Fixed a crash when closing a window.',
      'About 30 ad blocker fixes from a full review, such as pages that ' +
          'never finished loading and forms that lost what was sent.',
    ],
  },
  {
    version: '158.0.8119.3',
    date: '2026-10-23',
    changes: [
      'Fixed: searching for selected text from the right-click menu turned ' +
          'the ad blocker off for the site.',
    ],
  },
  {
    version: '158.0.8119.2',
    date: '2026-10-23',
    changes: [
      'A built-in ad blocker in the style of uBlock Origin: filter lists ' +
          'that update themselves, element hiding, a shield button in the ' +
          'toolbar, "Block element..." in the right-click menu, your own ' +
          'filters, a per-site off switch and a log of what was blocked. ' +
          'Find it in Settings > Ad blocker.',
    ],
  },
  {
    version: '158.0.8119.1',
    date: '2026-10-23',
    changes: [
      'LEET Browser is now REBA Browser, with a new red angus icon.',
    ],
  },
];
