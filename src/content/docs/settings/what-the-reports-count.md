---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-reports]
title: "What the reports count"
# New 7 Dec 2026 (step 9): the settings page's Reports section, field by field.
---

These settings decide what the report counts in one space. Every space has its own.

**Before you begin:** you need to be a space admin of the space, or a Jira admin.

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Find **Reports**. Each change saves at once, and Jira shows **Saved**.

<img src="/screenshots/settings-reports.png" width="652" height="597" alt="Under Reports: Count changes from, Target date, Count as work items, On the date, and Changes from before Slipwatch was installed.">

## Count changes from

- **All time**: **Every recorded change counts.** This is how a space starts.
- **From**, then a day: changes before that day are left out. Each work item's first planned date becomes the date it had on that day.

Use **From** to start counting fresh, for example from the start of a new plan. Nothing is deleted: choose **All time** again to count everything.

## Target date

The date you promised. The Trend report measures the end date against it.

- **None**: **The Trend measures the end date against the first plan.**
- **Date**, then the day you promised.

The first target saves at once. When you change it later, Slipwatch asks **Why did the target move?**: choose a reason, add a comment if you like, and select **Save**. The change is recorded with your name, today's date and the reason, and the Trend lists it.

## Count as work items

Which work items every report counts:

| Choice | What counts |
|---|---|
| **Items under epics** | **Stories, tasks, bugs and other work types. Epics are left out.** This is how a space starts. |
| **Epics** | **Epics, and work items with no epic. Their children are left out.** |
| **Both** | **Epics and work items. One delay can count twice.** |

The top of the report page says which one is on, for example **Counting work items except epics**.

## On the date

How close to its date a finished work item must be to count as on the date: **A finish counts as on the date up to 2 days early and up to 2 days late (calendar days).** Type other numbers in the two boxes, from 0 to 30.

The **Delivery** report uses this, and so does the question at the finish: a work item that finishes later than this is asked about. See [When Slipwatch asks you for a reason](/ask/when-slipwatch-asks-you-for-a-reason/#when-work-finishes-late).

## Changes from before Slipwatch was installed

The first time someone opens the report in a space, Slipwatch reads the space's older due-date changes from Jira's history. This line says how that went, for example **Read from Jira: 72 work items.**

Select **Read again** if old changes seem to be missing from the report. It's safe: nothing is counted twice. It doesn't work while Slipwatch is paused in the space. See [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/).

**Next:** [Who can see the reports](/settings/who-can-see-the-reports/)
