---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-overdue]
title: "Overdue"
# 8 Dec 2026: its own page, moved from "What the numbers mean" (checked against the app on 7 Dec; the big number
# follows R4.1's fix: the share of open work items). Picture and example: the kit's FLT on master 48fce64, 8 Dec.
# 9 Dec 2026: Times moved counts moves, as the report's "How to read this report" says; the picture shows that link.
# 23 Dec 2026 (the help read once more): the arrow, the Assignee column, and the columns that team-level data hides.
---

Overdue lists the open work items whose due date has passed. At first, epics are left out, and subtasks always are. A space admin chooses what counts: see [Count as work items](/settings/what-the-reports-count/#count-as-work-items).

**The big number** is the share of open work items that are overdue, for example **19%**, **overdue** and **11 of 58 open work items**. Beside it, a bar shows how many are overdue, and which one has been overdue longest.

<img src="/screenshots/report-overdue.png" width="784" height="389" alt="Overdue: 19% overdue, 11 of 58 open work items, a bar, then a table of overdue work items with their assignee, due date, first planned date, days overdue, times moved, who changed it and how far it moved.">

The table has one row per overdue work item. Select a row's arrow to see every change to its due date.

| Column | What it shows |
|---|---|
| **Assignee** | Who has the work item now. **Unassigned** when nobody does. |
| **Due date** | The due date now. |
| **First planned date** | The first due date the work item had. |
| **Days overdue** | How long ago the due date passed. |
| **Times moved** | How many times its due date moved. |
| **Changed by** | Who changed its date last. **+1** means one more person changed it too. |
| **Against first plan** | Today's due date against the first planned date: **On first date**, or how far it moved, for example **+42 days** (later) or **−5 days** (earlier). |

If a work item has subtasks, their date changes count too: in **Times moved**, in **Changed by** and under the arrow.

With [team-level data](/settings/who-can-see-the-reports/#the-two-levels), **Assignee** and **Changed by** aren't there.

Overdue follows only the **Assignee**, **Work type**, **Parent** and **Work items** filters. See [Which filters each report follows](/watch/what-the-numbers-mean/#which-filters-each-report-follows).

**Next:** [Changes by reason](/watch/changes-by-reason/)
