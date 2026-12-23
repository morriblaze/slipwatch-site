---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-reports]
title: "What the reports count"
# New 7 Dec 2026 (step 9): the settings page's Reports section, field by field.
# 23 Dec 2026 (the help read once more): Delivery and the question at the finish measure from two different dates (tried that day in
# a real Jira), and the question is asked in Ask and Enforce only; when a comment is needed; the Trend's 4 weeks.
---

These settings decide what the report counts in one space. Every space has its own.

**Before you begin:** you need to be a space admin of the space, or a Jira admin.

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Find **Reports**. Each change saves at once, and Jira shows **Saved**.

<img src="/screenshots/settings-reports.png" width="652" height="597" alt="Under Reports: Count changes from, Target date, Count as work items, On the date, and Changes from before Slipwatch was installed.">

## Count changes from

- **All time**: **Every recorded change counts.** This is how a space starts.
- **From**, then a day that isn't in the future: changes before that day are left out. Each work item's first planned date becomes the date it had on that day. Work that finished before that day still counts in **Delivery**, measured from that date. The Trend needs 4 weeks of history: if that day is less than 4 weeks ago, the Trend stays empty until the 4 weeks have passed.

Use **From** when a new plan starts and older changes shouldn't count anymore. Nothing is deleted: choose **All time** again to count everything.

## Target date

The date you promised. The Trend report measures the end date against it.

- **None**: **The Trend measures the end date against the first plan.**
- **Date**, then the day you promised.

The first target saves at once. When you change it later, Slipwatch asks **Why did the target move?**: choose a reason, add a comment, and select **Save**. The comment is optional, unless your space requires one or you chose **Other**. The change is recorded with your name, today's date and the reason, and the Trend lists it.

## Count as work items

Which work items every report counts:

| Choice | What counts |
|---|---|
| **Items under epics** | **Stories, tasks, bugs and other work types. Epics are left out.** This is how a space starts. |
| **Epics** | **Epics, and work items with no epic. Their children are left out.** |
| **Both** | **Epics and work items. One delay can count twice.** |

**Subtasks** never count on their own. In **All due-date changes**, **Changes by reason**, **Most moved** and **People**, a subtask's date changes count as its parent's. **Overdue** never lists a subtask, but counts its date changes in its parent's row. The **Trend** and **Delivery** leave subtasks out. With **Epics**, they are left out everywhere.

The top of the report page says which one is on, for example **Counting work items except epics**.

## On the date

How close to its date a finished work item must be to count as on the date: **A finish counts as on the date up to 2 days early and up to 2 days late (calendar days).** Type other numbers in the two boxes, from 0 to 30.

Two things use this, and each measures from a different date:

- The **Delivery** report measures from the work item's first planned date. See [Delivery](/watch/delivery/).
- The question at the finish measures from the due date the work item has when it finishes. In a space that uses **Ask** or **Enforce**, Slipwatch asks why a work item finished later than this. See [When work finishes late](/ask/when-slipwatch-asks-you-for-a-reason/#when-work-finishes-late).

If you change these numbers, **Delivery** uses the new ones at once, for all finished work. The question at the finish uses them only for work that finishes from then on.

## Changes from before Slipwatch was installed

The first time someone opens the report in a space, Slipwatch reads the space's older due-date changes from Jira's history. This line says how that went, for example **Read from Jira: 72 work items.**

Select **Read again** if old changes seem to be missing from the report. It's safe: nothing is counted twice. It doesn't work while Slipwatch is paused in the space. See [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/).

**Next:** [Who can see the reports](/settings/who-can-see-the-reports/)
