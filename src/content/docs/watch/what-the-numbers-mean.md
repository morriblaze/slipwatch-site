---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-top-bar, report-trend, report-delivery, report-by-reason]
title: "What the numbers mean"
# Rewritten 7 Dec 2026 (step 9) for the seven reports as they are today.
---

The report page holds seven reports, one under the other. Each one starts with a big number that sums it up, then its table. This page explains them in the order the page shows them.

## What every number counts

The line at the top of the page says what the numbers count, for example **Counting work items except epics in Days**.

<img src="/screenshots/report-top-bar.png" width="784" height="127" alt="The top of the report page: Counting work items except epics in Days, the View button, and the page's buttons.">

- The first part says which work items count. A space admin chooses it in the settings. See [What the reports count](/settings/what-the-reports-count/).
- Select **Days** to show the numbers in **Days**, **Weeks** or **Months**.

These hold for every report:

- A change marked **Correction** (a date typed by mistake) is left out of every number.
- If the space counts changes only from a set day, the filter row shows **Counting from** and that day. Changes before it are left out.
- **Typical** means the middle one: line them all up, and half are bigger, half are smaller. One very late work item doesn't pull it off course.

### Which filters each report follows

Most reports follow every filter you set. Three follow only some:

- The **Trend** follows only **Parent**.
- **Overdue** and **Delivery** follow only **Assignee**, **Work type**, **Parent** and **Work items**.

When you set a filter that a report doesn't follow, a grey line under its title says so, for example **Only Parent applies to the Trend.** To filter the page, see [Find who moved a deadline](/watch/find-who-moved-a-deadline/).

## Trend

The Trend shows how the end date of the work has moved since the start. The line under its title says what it is for: **For work with an end date. If new work keeps coming in, the end date moves with it. Delivery is the report for that.**

Two words first:

- The **end date** is the latest date in the work: the latest due date of the open work items, or the day the last one finished.
- The **first plan** is what the end date was at the start, before the first change Slipwatch counts.

<img src="/screenshots/report-trend.png" width="784" height="273" alt="The Trend's top: how far the end date moved, its state with two bars, and Likely finish.">

**The big number** says how far the end date has moved from the first plan, for example **+9 days** and **later than the first plan**. The line under it gives both dates, the work item that holds the end date now, and how many times the end date moved.

If your space has a target date (the date you promised), the big number measures against the target instead, for example **later than the target**. A space admin sets it with **Set a target**, or **Change** once there is one. See [What the reports count](/settings/what-the-reports-count/).

**The state** says where the end date is heading:

| State | What it means |
|---|---|
| **Slipping** | The end date moved later in the last 4 weeks. The small words say how: **just started**, **getting worse**, **calming down** or **same pace**. |
| **Holding** | **no move in the last 4 weeks** |
| **Pulling in** | The end date **moved earlier**. |
| **Growing** | **the end date moves mostly because new work keeps coming in** |
| **End date passed** | The end date is in the past, and work with a due date is still open. |

Two bars beside it compare the **Last 4 weeks** with the **4 weeks before**.

**Likely finish** is where the end date will most likely land. Slipwatch works it out from how late finished work items really were. It needs 15 finished work items with a due date: until then, it says **not yet**. While the state is **Growing**, it says **not a forecast while new work keeps coming in**.

**The chart** draws the end date over time, against the first plan. Each dot is one thing that moved it: **Moved later**, **Moved earlier**, or **New work item or finish**. The bracket at the end is **Likely finish**. With a target, a dashed line marks the **Target**.

**The three tiles** under the chart:

- **Moved later, last 4 weeks**: how many open work items with a date moved later in the last 4 weeks, and by how many days together. These count even when the end date holds.
- **Finished by the planned date**: of the work items finished in the last 4 weeks, how many finished on or before their first planned date. **was** gives the same for the 4 weeks before.
- **No due date**: open work items with no due date. The chart can't see them.

**The table** lists each move of the end date: **When**, **Days**, **End date**, **Work item**, **What happened** and **Reason**. **What happened** is one of these: **Due date moved later**, **Due date moved earlier**, **New work item with a later date**, **Finished before its date**, **Finished after its date** or **First due date set**.

Tick **Split by epic** to see each epic on its own line, with its own end date and state, in the table **Each epic**. If the target has moved, **The target's moves** lists each change of the target, with its reason.

## Delivery

Delivery shows whether finished work finished early, on the date or late. It measures each work item against its first planned date: the first due date it had.

<img src="/screenshots/report-delivery.png" width="784" height="275" alt="Delivery's top: the typical finish, the verdict with three bars, and Needs attention.">

**The big number** is the typical finish, for example **3 days late** or **On the date**, with **typical finish against the first planned date**.

**The verdict** sums it up:

| Verdict | What it means |
|---|---|
| **Too loose** | **most work finishes well before its date** |
| **Too tight** | **most work finishes after its date** |
| **On the mark** | **most work finishes on its date** |
| **Mixed** | **no clear pattern: early, on the date and late** |
| **Too few to judge** | Fewer than 5 finished work items with a due date. The numbers still show. |

Three bars under it count **Early**, **On the date** and **Late**.

**On the date** means close enough to the date. At first, that is up to 2 days early or 2 days late. A space admin can change this in the settings. See [What the reports count](/settings/what-the-reports-count/).

**Needs attention** names the work item, epic or work type (as **By** is set) with the most work items off their date, the way the verdict points. Under **Too few to judge**, it says **not yet**.

**The three tiles**: **On the date** (how many of the finished work items), **Furthest from its date** (the one that finished furthest from its first planned date) and **No due date** (finished work items the chart can't see).

**The chart**: each dot is one finished work item. Above the line, it finished late. Below it, early. The line through each month is that month's typical gap.

**The table** follows **By**: **Work item**, **Epic**, **Work type** or **Reason**. By **Work item**, it has these columns:

| Column | What it shows |
|---|---|
| **First planned date** | The work item's first due date. |
| **Set by** | Who set that first date. |
| **Assignee at finish** | Who had the work item when it finished. |
| **Finished on** | The day it finished. |
| **Days from first plan** | How far from its first planned date it finished. |
| **Result** | **Early**, **On the date** or **Late**. |
| **Reason** | Why a late finish was late. **No reason yet** means nobody has said. Select **Add reason** to give one. With user-level data, you see it on every late finish. With team-level data, only on your own. |

By **Reason**, the table counts late finishes only: one row per reason type, how many were **Late**, and how late they **Typically** were. The line above it says, for example, **12 late finishes · 9 with a reason**.

## All due-date changes

**The big number** is the share of work items whose due date is now later than first planned, for example **49%**, **later than first planned** and **33 of 68 work items**.

The bar under it splits the work items: **Earlier**, **On their first date**, **Later** and **No due date**. Under the bar: how many moves went later, how many went earlier, and how far the typical move later went.

The table lists every change, one per row. Each column is explained in [Get your first report](/watch/get-your-first-report/#what-each-column-shows-in-all-due-date-changes).

## Overdue

Overdue lists the open work items whose due date has passed.

**The big number** is the share of open work items that are overdue, for example **60%**, **overdue** and **41 of 68 open work items**. Under it: how many are overdue, and which one has been overdue longest.

| Column | What it shows |
|---|---|
| **Due date** | The due date now. |
| **First planned date** | The first due date the work item had. |
| **Days overdue** | How long ago the due date passed. |
| **Times moved** | How many times its due date changed. |
| **Changed by** | Who changed its date last. **+1** means one more person changed it too. |
| **Against first plan** | Today's due date against the first planned date: **On first date**, or how far it moved, for example **+42 days**. |

## Changes by reason

Changes by reason shows why dates moved.

<img src="/screenshots/report-by-reason.png" width="784" height="279" alt="Changes by reason: the share of moves with no reason, then a table of reason types.">

**The big number** is the share of moves with no reason, for example **92%**, **of moves have no reason** and **56 of 61 moves**.

The table has one row per reason type, with its **Moves**, **Work items**, **Days later** and **Days earlier**. Select a type's arrow to see its reasons, or **Expand all** to open every type. Two rows are not reason types:

- **Reason given, no type**: someone gave a reason, but it has no type.
- **No reason given**: nobody gave a reason.

If a change is marked **Correction**, a line says so, for example **1 change is marked Correction and left out of every number on this page.**

## Most moved

Most moved shows whose dates moved most. Choose **By**: **Work item**, **Epic** or **Work type**.

**The big line** names the one that moved later most, for example **FLT-3 moved later most: 141 days in 13 moves, but 171 days earlier in 6 moves**.

By **Work item**, each row shows its **Moves**, **Days later**, **Days earlier**, **Against first plan** and **Status** (**Open** or **Completed**). Select a row's arrow to see every change to it.

By **Epic** or **Work type**, each row shows how many **Work items** it holds, how many of them **Moved**, how many **Moved twice or more**, and the days. Select a row's arrow to see its work items.

## People

People shows who moved dates. Choose **Count by**:

- **Who changed it**: the moves each person made. **Of which for someone else** counts the moves they made to someone else's work item.
- **Assignee at the time**: the moves made to each person's work. **Of which by someone else** counts the moves someone else made.

Select a person's arrow to see their moves split the other way.

People shows only with user-level data. With team-level data, it is hidden, because it puts a number next to a person's name. See [Who can see the reports](/settings/who-can-see-the-reports/).

A person whose Atlassian account was closed shows as **Former user**. See the [FAQ](/help/faq/).

**Next:** [Find who moved a deadline](/watch/find-who-moved-a-deadline/)
