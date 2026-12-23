---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-most-moved]
title: "Most moved"
# 8 Dec 2026: its own page, moved from "What the numbers mean" (checked against the app on 7 Dec). Picture: the kit's
# FLT on master 48fce64, 8 Dec; it shows the Moves column of By Epic, now named in the words.
# 23 Dec 2026 (the help read once more): the usual big line, First planned date, and no Epic in a space that counts Epics.
---

Most moved shows which work items' dates moved most. Choose **By**: **Work item**, **Epic** (not offered when [**Count as work items**](/settings/what-the-reports-count/#count-as-work-items) is **Epics**) or **Work type**.

**The big line** names the one that moved later most, for example **FLT-48 slipped most: 49 days later in 3 moves**. If it also moved earlier, by as much or more, the line says both, for example **FLT-3 moved later most: 141 days in 13 moves, but 171 days earlier in 6 moves**.

<img src="/screenshots/report-most-moved.png" width="784" height="273" alt="Most moved by Epic: FLT-3 moved later most, then a table of epics with their work items, moves, days later and days earlier.">

By **Work item**, each row shows its **First planned date**, **Moves**, **Days later**, **Days earlier**, **Against first plan** and **Status** (**Open** or **Completed**). Select a row's arrow to see every change to it.

By **Epic** or **Work type**, each row shows how many **Work items** it holds, how many of them **Moved**, how many **Moved twice or more**, its **Moves**, **Days later** and **Days earlier**. Select a row's arrow to see its work items.

This report follows every filter you set. See [Find who moved a deadline](/watch/find-who-moved-a-deadline/#what-each-filter-keeps).

**Next:** [People](/watch/people/)
