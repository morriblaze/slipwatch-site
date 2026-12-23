---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-top-bar]
title: "What the numbers mean"
# Rewritten 7 Dec 2026 (step 9) for the seven reports as they are today. 8 Dec 2026: each report has its own page
# now (Trend, Delivery, All due-date changes, Overdue, Changes by reason, Most moved, People); this page keeps what
# holds for all of them. Its address and #which-filters-each-report-follows stay: other pages link to them.
# 23 Dec 2026 (the help read once more): the buttons of the top bar, and the second grey line.
---

The report page holds seven reports, one under the other. Each one starts with a big number or a short line that sums it up, then its table. Each report has its own page: [Trend](/watch/trend/), [Delivery](/watch/delivery/), [All due-date changes](/watch/all-due-date-changes/), [Overdue](/watch/overdue/), [Changes by reason](/watch/changes-by-reason/), [Most moved](/watch/most-moved/) and [People](/watch/people/).

## What every number counts

The line at the top of the page says what the numbers count, for example **Counting work items except epics in Days**.

<img src="/screenshots/report-top-bar.png" width="784" height="127" alt="The top of the report page: Counting work items except epics in Days, the View button, and the page's buttons.">

- The first part says which work items count. A space admin chooses it in the settings. See [What the reports count](/settings/what-the-reports-count/).
- Select **Days** to show the numbers in **Days**, **Weeks** or **Months**.
- The buttons on the right show a picture, not a word. From left to right: **Reports** (choose which ones show), **Download all (CSV)**, **Refresh** (gets the newest changes), **Pin the bar** (keeps this bar in view) and, for admins, **Settings** (Slipwatch's settings for the space).

These hold for every report:

- Days are calendar days: weekends and holidays count too.
- A change marked **Correction** (a date typed by mistake) doesn't count as a move. If you moved a date by mistake and put it right, give both changes this reason: see [Fill in missing reasons](/ask/fill-in-missing-reasons/). The first planned date stays the first one the work item had, even if that was the mistake. The numbers that measure from it, such as **Delivery** and **Against first plan**, still use it.
- If the space counts changes only from a set day, the filter row shows **Counting from** and that day. Changes before it are left out.
- **Typical** means the middle one: line them all up, and half are bigger, half are smaller. One very late work item doesn't pull it off course.

### Which filters each report follows

Most reports follow every filter you set. Three follow only some:

- The **Trend** follows only **Parent**.
- **Overdue** and **Delivery** follow only **Assignee**, **Work type**, **Parent** and **Work items**.

When you set a filter that a report doesn't follow, a grey line under its title says so, for example **Only Parent applies to the Trend.**

A filter about changes, for example **Days moved**, also narrows which work items **All due-date changes** and **Most moved** count. A grey line says so there: **Only work items with a change that matches the filters are counted here.** To filter the page, see [Find who moved a deadline](/watch/find-who-moved-a-deadline/).

**Next:** [Trend](/watch/trend/)
