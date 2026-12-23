---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-all-changes]
title: "All due-date changes"
# 8 Dec 2026: its own page, moved from "What the numbers mean" (checked against the app on 7 Dec; words unchanged).
# The columns stay on "Get your first report" (WRITING.md, rule 9): this page links there.
# 23 Dec 2026 (the help read once more): the columns that team-level data hides.
---

All due-date changes lists the due-date changes of the work items the space counts, one per row, newest first. At first, an epic's own date changes are left out. A space admin chooses what counts: see [Count as work items](/settings/what-the-reports-count/#count-as-work-items).

**The big number** is the share of work items whose due date is now later than first planned, for example **49%**, **later than first planned** and **33 of 68 work items**.

Beside it, a bar splits the work items: **Earlier**, **On their first date**, **Later** and **No due date**. Under them: how many moves went later, how many went earlier, and how far the typical move later went.

<img src="/screenshots/report-all-changes.png" width="784" height="537" alt="The All due-date changes report: its headline, then a table with work item, summary, changed by, assignee, when, old date, new date, days moved and reason.">

**The table** shows who changed each date, when, from which date to which, and the reason. Each column is explained in [Get your first report](/watch/get-your-first-report/#what-each-column-shows-in-all-due-date-changes). To add more columns, select **+** at the end of the headings. With [team-level data](/settings/who-can-see-the-reports/#the-two-levels), the table doesn't say who: **Changed by** and **Assignee** aren't there.

A change that still needs a reason shows **Add** in its **Reason** column: select it to give the reason. A first due date needs none: if nobody gave one, its cell is empty. With team-level data, you see **Add** only on your own changes. See [Fill in missing reasons](/ask/fill-in-missing-reasons/#in-the-report).

This report follows every filter you set. For example, **Days moved**, then **Later**, keeps only the moves that made a date later. See [Find who moved a deadline](/watch/find-who-moved-a-deadline/#what-each-filter-keeps).

**Next:** [Overdue](/watch/overdue/)
