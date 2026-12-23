---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-reading-history]
title: "How Slipwatch reads a space's history"
# 8 Dec 2026 (the complete help): Joanna's point 14 of 16 Oct 2026, "very important". Checked in the app's code
# (master 48fce64): collector/backfill.js, report/resolver.js (the first open), settings/resolver.js (switch on,
# Read again), settings/settings-rules.js (the messages, 15 minutes), report/read-rules.js (100,000 changes),
# enforce/licence-check.js (paying again).
# 23 Dec 2026 (the help read once more): what the settings say before the first read, once something is recorded.
# 23 Dec 2026: the report before Ask, tried in a real Jira. In two spaces whose history had not been read, Ask was turned on and a
# label put on a work item: after 3 to 5 seconds the box asked about a date moved weeks before. In a space already read: no box.
# The late finish: from the app's rules.
---

Jira keeps the history of every work item: each change, who made it and when. From the day it's installed, Slipwatch records due-date changes as they happen. The changes from before that, it reads from this history.

## When it reads

- **The first time someone opens the report in a space**, if they can see the report. It doesn't read at install. Until the first read, the settings say one of two things. With nothing recorded yet: **Slipwatch records new changes as they happen. Changes from before Slipwatch was installed haven't been read yet.** With changes recorded, for example: **3 due-date changes recorded.**
- **When a paused space is switched back on.** It picks up the dates that moved while it was paused.
- **When your subscription starts again** after it ended, in every space that isn't paused.
- **When a space admin selects Read again** in the settings.

It never reads a paused space.

## What it reads

Every work item in the space, and every due-date change in its history: the old and new date, who changed it, and when. It also notes who had the work item at the time, and when it finished.

Jira's history holds no reasons, so these changes come without one, and nobody is asked about them. You can add a reason later: see [Fill in missing reasons](/ask/fill-in-missing-reasons/).

**Open the report before you turn on Ask or Enforce**, and let it finish reading. Otherwise, when someone edits an older work item, Slipwatch may ask why its date moved or why it finished late, even if that was months ago.

## While it reads

The report shows a blue message, for example **Reading from Jira: 50 of about 72 work items.**

<img src="/screenshots/report-reading-history.png" width="784" height="93" alt="The top of the report with a blue message: Reading from Jira: 50 of about 72 work items.">

You can leave the page: reading carries on without you. When it's done, the message goes and the report fills in by itself. In the settings, under **Reports**, **Changes from before Slipwatch was installed** then says how it went, for example **Read from Jira: 72 work items.**

## If it stops

If reading makes no progress for 15 minutes, it has stopped. The report doesn't say so: the blue message goes, although not everything was read. The settings do say so: under **Reports**, **Changes from before Slipwatch was installed** says, for example, **Stopped after 50 work items. Select "Read again" in Space settings > Apps > Slipwatch to try again.** A space admin selects **Read again** there. It's safe: nothing is counted twice.

## Count from a set day

At first, every change counts, however old. To count only from a day, for example the start of a new plan, a space admin sets **Count changes from**. Nothing is deleted. See [What the reports count](/settings/what-the-reports-count/#count-changes-from).

## Very big spaces

The report counts up to 100,000 changes in a space. In a space with more, a line says so, for example **This space has 120,000 date changes. The numbers cover the newest 100,000. The oldest 20,000 are left out, so the Trend compares with a later plan.**

**Next:** [What the numbers mean](/watch/what-the-numbers-mean/)
