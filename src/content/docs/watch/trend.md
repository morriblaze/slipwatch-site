---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-trend]
title: "Trend"
# 8 Dec 2026: its own page, moved from "What the numbers mean" (checked against the app on 7 Dec; words unchanged).
# 23 Dec 2026 (the help read once more): the first 4 weeks; the line on a first plan past the target; no Split by epic in a space
# that counts Epics.
---

The Trend shows how the end date of the work has moved since the start. The line under its title says what it is for: **For work with an end date. If new work keeps coming in, the end date moves with it. Delivery is the report for that.**

The Trend needs 4 weeks of history, counted from the space's first due-date change, or from the day in [**Count changes from**](/settings/what-the-reports-count/#count-changes-from) if that is later. Changes read from Jira's history count too. Until then it shows one line, for example **Trend appears once there are 4 weeks of history (on 20 Jan 2027).** With no change recorded yet, it says **Trend appears once there is history.**

Two words first:

- The **end date** is the latest date in the work: the latest due date of the open work items, or the day the last one finished. At first, an epic's own due date doesn't count, and a subtask's never does: see [Count as work items](/settings/what-the-reports-count/#count-as-work-items).
- The **first plan** is what the end date was at the start, before the first change Slipwatch counts.

<img src="/screenshots/report-trend.png" width="784" height="273" alt="The Trend's top: how far the end date moved, its state with two bars, and Likely finish.">

## The big number

It says how far the end date has moved from the first plan, for example **+9 days** and **later than the first plan**. The line under it gives both dates, the work item that holds the end date now, how many times the end date moved, and what moved it, for example **+9 days from moved dates**.

If your space has a target date (the date you promised), the big number measures against the target instead, for example **later than the target**. If the first plan was already later than the target, a line says so, for example **The first plan was already 19 days past the target.** A space admin sets the target with **Set a target**, or **Change** once there is one. See [What the reports count](/settings/what-the-reports-count/#target-date). If you filter the Trend by one epic, that epic's own due date is the target.

## The state

The state says where the end date is heading:

| State | What it means |
|---|---|
| **Slipping** | The end date moved later in the last 4 weeks. The small words say how: **just started**, **getting worse**, **calming down** or **same pace**. |
| **Holding** | **no move in the last 4 weeks** |
| **Pulling in** | The end date **moved earlier**. |
| **Growing** | **the end date moves mostly because new work keeps coming in** |
| **End date passed** | The end date is in the past, and work with a due date is still open. |

Two bars under it compare the **Last 4 weeks** with the **4 weeks before**.

## Likely finish

**Likely finish** is where the end date will most likely land. It's usually two dates, for example **20 Jan to 24 Jan 2027**: there's about a 50% chance that the work ends by the first, and about 85% by the second. Slipwatch works it out from how late finished work items really were. It needs 15 finished work items with a due date: until then, it says **not yet**. While the state is **Growing**, it says **not a forecast while new work keeps coming in**.

## The chart and the tiles

**The chart** draws the end date over time, against the first plan. Each dot is one thing that moved it: **Moved later**, **Moved earlier**, or **New work item or finish**. The bracket at the end is **Likely finish**. With a target, a dashed line marks the **Target**.

**The three tiles** under the chart:

- **Moved later, last 4 weeks**: how many open work items with a date moved later in the last 4 weeks, and by how many days together. These count even when the end date holds.
- **Finished by the planned date**: of the work items finished in the last 4 weeks, what share finished on or before their first planned date. **was** gives the same for the 4 weeks before. Small bars under the number show the same share month by month, once two months have finished work. Point at a bar to see its numbers.
- **No due date**: open work items with no due date. The chart can't see them.

## The table

The table lists each move of the end date: **When**, **Days**, **End date**, **Work item**, **What happened** and **Reason**. **What happened** is one of these: **Due date moved later**, **Due date moved earlier**, **New work item with a later date**, **Finished before its date**, **Finished after its date** or **First due date set**. **Reason** says **No reason given** when a due date changed and nobody has said why. It's a dash when a new work item or a finish moved the end date.

If the target has moved, **The target's moves** lists each change of the target, with its reason.

Tick **Split by epic** (not offered when [**Count as work items**](/settings/what-the-reports-count/#count-as-work-items) is **Epics**) to see the table **Each epic** instead: each epic on its own line, with its own end date and state.

The Trend follows only the **Parent** filter. See [Which filters each report follows](/watch/what-the-numbers-mean/#which-filters-each-report-follows).

**Next:** [Delivery](/watch/delivery/)
