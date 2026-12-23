---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-status-pause, settings-recorded-data]
title: "Pause Slipwatch in a space"
# New 7 Dec 2026 (step 9). Replaces "Choose which projects Slipwatch covers" (its address forwards here).
# 23 Dec 2026 (the help read once more): what a pause does in a space with locked due dates. The page said the opposite.
# Tried that day in a real Jira with the released version: locked, then paused; paused, then unlocked; paused, then locked;
# and switched on again after each.
---

Slipwatch runs in every space from the day it's installed. You can pause it in one space, and switch it back on at any time.

**Before you begin:**

- You need to be a space admin of the space, or a Jira admin.
- If the space uses **Enforce**, a Jira admin unlocks its due dates first. Pausing doesn't unlock them, and it doesn't stop **Change due date**: people still change due dates there with a reason, and Slipwatch still records it. See [Unlock due dates](/enforce/unlock-due-dates/).

## Pause a space

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Under **Status**, untick the box next to, for example, **Running in FLT.** In place of FLT, you see your own space's short name.
3. Slipwatch asks, for example, **Pause Slipwatch in FLT?** and says what pausing means:
   - **While paused, nobody is asked for a reason.**
   - **Dates moved meanwhile come back, without reasons, when FLT is switched on again.**
   - **Everything recorded stays.**

   <img src="/screenshots/settings-status-pause.png" width="652" height="207" alt="Under Status: Running in FLT., ticked, then the question Pause Slipwatch in FLT? with its three lines, the Pause button (outlined) and Cancel.">

4. Select **Pause**.

While the space is paused, the report still shows everything recorded before, with a note at the top that Slipwatch is paused.

**While the space is paused, don't lock or unlock its due dates:**

- After a lock, nobody can change a due date there, not even through Slipwatch.
- After an unlock, people can change due dates as usual again, but the **Slipwatch** panel keeps its **Change due date** button, and the box behind it refuses.

If that has happened, switch Slipwatch back on. Within the hour, the space moves to **Enforce**, or back to **Ask**, by itself.

## Switch it back on

Under **Status**, tick the box next to, for example, **Paused in FLT.** Slipwatch switches back on at once, without a question. It reads the space's history again and picks up the dates that moved while it was paused. They come back without reasons. Nothing is counted twice.

## Delete what Slipwatch recorded

Only while a space is paused, a Jira admin can delete everything Slipwatch recorded for it.

1. Pause the space (see above).
2. Under **Recorded data**, read what will go: every recorded change, with its reason.
3. Type **delete** in the box, then select **Delete recorded data**.

   <img src="/screenshots/settings-recorded-data.png" width="652" height="110" alt="Under Recorded data: how many changes Slipwatch holds, delete typed in the box, and the Delete recorded data button, outlined.">

This can't be undone. The dates can be read again from Jira, but the reasons are gone for good. The space's settings stay as they are.

Only a Jira admin can delete recorded data. A space admin sees **Only a Jira admin can delete recorded data.**

**Next:** [What the reports count](/settings/what-the-reports-count/)
