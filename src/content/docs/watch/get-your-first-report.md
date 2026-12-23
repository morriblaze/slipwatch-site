---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [project-tab-slipwatch, project-tabs-add-app, report-reading-history, report-how-to-read, report-all-changes]
title: "Get your first report"
# Rewritten 7 Dec 2026 (step 9) for the report as it is today: seven reports, the history read by itself.
# 9 Dec 2026: each report's "How to read this report" (step 3); New date and Days moved say what a cleared date shows.
# 23 Dec 2026 (the help read once more): the first page can take up to a minute; the columns that team-level data hides. The
# picture of Jira's + menu shows Slipwatch's own icon.
---

**Before you begin:** at first, only space admins and Jira admins can open the report. To let others in, see [Who can see the reports](/settings/who-can-see-the-reports/).

Every space has its own report. There is no report over several spaces.

1. Open your space and select the **Slipwatch** tab. With many tabs, it sits under **More**. In a service space, it's in the menu on the left instead, under the space's name. The first time after the install, the page can take up to a minute to load.

   <img src="/screenshots/project-tab-slipwatch.png" width="749" height="116" alt="A Jira space's tabs, with the Slipwatch tab outlined.">

   No tab? A space admin can add it for everyone: select **+** at the end of the space's tabs. Under **Apps**, select **Slipwatch**, then **Add to navigation**.

   <img src="/screenshots/project-tabs-add-app.png" width="269" height="162" alt="The bottom of Jira's + menu: Slipwatch, outlined, under Apps.">

2. The first time the report opens in a space, Slipwatch reads the space's older due-date changes from Jira's history. A blue message shows how far it has got.

   <img src="/screenshots/report-reading-history.png" width="784" height="93" alt="The top of the report with a blue message: Reading from Jira: 50 of about 72 work items.">

   You can leave the page: reading carries on without you. When it's done, the message goes and the report fills in by itself. What it reads, and what to do if it stops: [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/).

3. Scroll down the page. It holds seven reports, one under the other:

   - [**Trend**](/watch/trend/): where the end date of the work stands against the first plan.
   - [**Delivery**](/watch/delivery/): whether finished work finished early, on the date or late.
   - [**All due-date changes**](/watch/all-due-date-changes/): who changed each date, when and why, one change per row.
   - [**Overdue**](/watch/overdue/): open work items past their due date.
   - [**Changes by reason**](/watch/changes-by-reason/): why dates moved.
   - [**Most moved**](/watch/most-moved/): the work items, epics or work types whose dates moved most.
   - [**People**](/watch/people/): who moved dates, and whose work it was.

   Each report starts with a big number or a short line that sums it up, then its table. Each report's own page explains its numbers. What holds for all of them: [What the numbers mean](/watch/what-the-numbers-mean/).

   Next to each report's title, **How to read this report** opens a short guide inside the report: what it shows, its big number, each column, how it is counted, and an example. Its last line, **Learn more about this report**, opens the report's page in this help. To close the guide, select **×**, or **How to read this report** again.

   <img src="/screenshots/report-how-to-read.png" width="784" height="195" alt="The Overdue report with How to read this report, outlined, next to its title, and the guide open under it: What it shows, then The big number.">

## What each column shows in All due-date changes

Each row is one due-date change, newest first.

<img src="/screenshots/report-all-changes.png" width="784" height="537" alt="The All due-date changes report: its headline, then a table with work item, summary, changed by, assignee, when, old date, new date, days moved and reason.">

| Column | What it shows |
|---|---|
| **Work item** | The work item whose due date changed. For a subtask, it shows the parent. Select it to open the work item. |
| **Summary** | The work item's summary. |
| **Changed by** | The person who changed the date. |
| **Assignee** | Who the work item was assigned to when the date changed. |
| **When** | The day of the change, in your own time zone and date format. |
| **Old date** | The due date before the change. A dash means it had none. |
| **New date** | The due date after the change. A dash means it was cleared. |
| **Days moved** | How far the date moved: a plus is later, a minus is earlier. **First due date set** means the work item had no due date and got one: its first, or a new one after the old one was removed. **Due date cleared** means the date was removed. |
| **Reason** | The reason type and the reason given. **Add** means nobody has given one yet: select it to add one. A first due date never waits for a reason: with none given, its cell is empty. With team-level data, you see **Add** only on your own changes, and **No reason** on the rest. **Left out** marks a Correction, which doesn't count as a move. |

With [team-level data](/settings/who-can-see-the-reports/#the-two-levels), the **Changed by** and **Assignee** columns aren't there.

To add more columns, select **+** at the end of the headings: **Work type**, **Epic**, **Time**, **For someone else** or **Comment**. To arrange the page your way, see [Arrange the report page](/watch/arrange-the-report-page/).

**Next:** [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/)
