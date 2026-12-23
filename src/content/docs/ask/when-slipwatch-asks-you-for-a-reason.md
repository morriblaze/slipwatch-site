---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [reason-box, reason-box-finish]
title: "When Slipwatch asks you for a reason"
# Rewritten 7 Dec 2026 (step 9): where the box opens, 1 of 3, the question at the finish, the notice after a bulk change.
# 8 Dec 2026: no box at a first due date (R5.1).
# 23 Dec 2026 (the help read once more): every place where the box opens, a cleared date, the notice for several spaces, and in
# which spaces the question at the finish is asked.
# The same day, after a second strict check, tried in a real Jira: two browser tabs, and the box opened in both. Not everybody can
# open the report, so the panel comes first.
---

When you change or clear a due date in a space that uses **Ask**, a box opens in the middle of the screen a moment later. It opens on the work item, and in the space's list, board, backlog, timeline and calendar, but not in Jira's phone app. Giving a work item its first due date moves nothing, so no box opens then.

1. Read the top of the box. It names the work item and says how the date moved, for example **FLT-18's due date moved 7 days later**. Under **Why did it change?** are the old and new dates, who changed the date, and when.

   <img src="/screenshots/reason-box.png" width="600" height="457" alt="The reason box: FLT-18's due date moved 7 days later, Why did it change?, a Reason list, a Comment box, and the Not now and Save reason buttons.">

2. Under **Reason**, select **Choose a reason**, then the reason that fits. Reasons are grouped by type, such as **Scope**, **Capacity** and **External**.

   If the date was typed by mistake and nothing really moved, choose a reason under **Correction**, for example **Data entry error**. A Correction doesn't count as a move. If you moved a date by mistake and then put it right, give both changes this reason.

3. Under **Comment**, add a few words if they help. A comment is optional, unless your space requires one or you chose **Other**.
4. Select **Save reason**. The box closes, and Jira shows **Reason saved**.

Not the right moment? Select **Not now**. The change waits in the work item's Slipwatch panel and in the report, so you or someone else can add the reason later. See [Fill in missing reasons](/ask/fill-in-missing-reasons/).

## When several dates change

If you change several dates one after another, the boxes wait in a queue and open one at a time. The top of the box says where you are, for example **1 of 3**. The number grows if more come while the box is open.

If you change many due dates at once (with Jira's bulk change), Slipwatch asks about one of them only. After it, Jira shows a notice, for example **3 due dates changed at once**. Add the other reasons in one of two places:

- in the **Slipwatch** panel on each work item
- in the space's Slipwatch report, if you can open it (see [Who can see the reports](/settings/who-can-see-the-reports/)): select **Open the report** in the notice. If the work items are in several spaces, the notice has no button, so open each space's report.

## When work finishes late

When you finish a work item after its due date, in a space that uses **Ask** or **Enforce**, Slipwatch asks why, in the same box. The top says how late, for example **Finished 5 days late**, then the work item, its due date and the day it finished.

<img src="/screenshots/reason-box-finish.png" width="271" height="108" alt="The top of the reason box for a late finish: Finished 5 days late, then FLT-12, due 12 Oct, finished 17 Oct.">

A work item that finishes up to 2 days late counts as on the date, so Slipwatch doesn't ask. A space admin can change those 2 days. See [What the reports count](/settings/what-the-reports-count/).

If several work items finish late at once, Slipwatch asks about one of them only. After it, Jira shows a notice, for example **3 late work items finished at once**. Add the other reasons in the **Slipwatch** panel on each work item.

## Good to know

- A reason is never overwritten. If you give a new one later, the box keeps the old one under **Earlier reason**.
- Slipwatch never stops you from changing a date in Ask. It only asks.
- If Jira is open in several browser tabs, the box opens in each of them. Save the reason in one, and select **Not now** in the others.
- If the box asks about a date you moved long ago, give the reason if you remember it, or select **Not now**. Why it asks: see the [FAQ](/help/faq/#why-does-slipwatch-ask-about-a-date-i-moved-long-ago).

**Next:** [Fill in missing reasons](/ask/fill-in-missing-reasons/)
