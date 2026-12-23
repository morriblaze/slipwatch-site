---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [project-tab-slipwatch]
title: "Start here"
# Rewritten 7 Dec 2026 (step 9): the same steps as the app's own Get started page (src/get-started/words.js).
# 23 Dec 2026 (the help read once more): who can open the settings, and what FLT is. The Next button goes on to the first
# report: Install Slipwatch, the next page in the menu, sends its reader here.
next:
  link: /watch/get-your-first-report/
  label: Get your first report
---

Slipwatch is already recording. Since it was installed, it records every due-date change in every space: who changed the date, when, and by how many days. Nobody is asked anything yet.

## 1. Open the report

Open a space and select the **Slipwatch** tab. With many tabs, it sits under **More**. In a service space, it's in the menu on the left instead, under the space's name.

<img src="/screenshots/project-tab-slipwatch.png" width="749" height="116" alt="A Jira space's tabs: Summary, Timeline, Kanban board, Calendar, List, Forms and Slipwatch. The Slipwatch tab is outlined.">

Still no tab? A space admin can add it for everyone: select **+** at the end of the space's tabs, then **Slipwatch** under **Apps**, then **Add to navigation**.

The first time the report opens in a space, Slipwatch reads that space's older due-date changes from its history. See [Get your first report](/watch/get-your-first-report/).

## 2. Set up the space

In the space, go to **Space settings** > **Apps** > **Slipwatch**. You need to be a space admin of the space, or a Jira admin.

- **When a due date changes**: **Watch** only records. **Ask** also asks the person for a reason. **Enforce** locks due dates, so people can change them only with a reason. See [Turn on Ask](/ask/turn-on-ask/) and [Set up Enforce](/enforce/set-up-enforce/).
- **Access**: who can see the reports. At first, only space admins and Jira admins can. See [Who can see the reports](/settings/who-can-see-the-reports/).
- **Reasons**: the list people choose from. See [Edit the reason list](/settings/edit-the-reason-list/).

## 3. Repeat in each space that should ask or lock

Every space has its own settings, and its own report. Start with the report there too, and let it finish reading. Otherwise Slipwatch may ask people about dates they moved long ago.

## What brings you here?

- **"I haven't installed Slipwatch yet"**: [Install Slipwatch](/get-started/install-slipwatch/)
- **"I want to see who moved our deadlines"**: [Find who moved a deadline](/watch/find-who-moved-a-deadline/)
- **"I want to know as soon as a due date moves"**: [Get an email when a due date moves](/watch/get-an-email-when-a-due-date-moves/)
- **"I want people to say why they moved a date"**: [Turn on Ask](/ask/turn-on-ask/)
- **"Nobody may move a date without a reason"**: [Set up Enforce](/enforce/set-up-enforce/)
- **"Slipwatch asked me for a reason"**: [When Slipwatch asks you for a reason](/ask/when-slipwatch-asks-you-for-a-reason/)
- **"I can't change a due date"**: [Change a due date when it's locked](/enforce/change-a-due-date-when-its-locked/)

The examples and pictures in this help show a made-up space called Fleet Tracking, FLT for short. On your screen, you see your own space's name.

Have a question? See the [FAQ](/help/faq/). A word you don't know? See [Words Slipwatch uses](/reference/words-slipwatch-uses/). Still stuck? <a href="https://morriblaze.atlassian.net/servicedesk/customer/portal/1" target="_blank" rel="noopener" aria-label="Contact support (opens in a new tab)">Contact support</a>.
