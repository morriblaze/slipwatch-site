---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [wizard-unlock]
title: "Unlock due dates"
# 8 Dec 2026: its own page, moved from "Set up Enforce" (checked against the app on 7 Dec; words unchanged), with the
# card's words for a lock undone outside Slipwatch (src/enforce/mode-rules.js, master 48fce64).
# 22 Dec 2026: Unlock goes on when Jira refuses someone, and names them (src/enforce/wizard.js, undoLock).
---

Unlocking gives people back the permission to change due dates, so a space leaves **Enforce**.

**Before you begin:** you need to be a Jira admin. A space admin can't unlock due dates.

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Under **When a due date changes**, on the **Enforce** card, select **Unlock due dates**.
3. Read what will change, then select **Unlock due dates**.

   <img src="/screenshots/wizard-unlock.png" width="624" height="257" alt="Unlock due dates in FLT: people get the permission back and FLT goes back to Ask, with Cancel and Unlock due dates (outlined).">

People get the permission to change due dates back, exactly as before the lock. The **Due date** field works again everywhere, and the space goes back to **Ask**. The space stays on its own copy of the permission scheme.

If Jira can't give the permission back to someone, for example to a group that was deleted since the lock, everyone else still gets it. The box then says who didn't.

From **Ask**, you can choose **Watch** if nobody should be asked anymore. See [Turn on Ask](/ask/turn-on-ask/#what-each-choice-does).

## If dates were unlocked outside Slipwatch

If someone gives people the permission back in Jira's own settings, Slipwatch notices within the hour and moves the space back to **Ask** by itself. The **Enforce** card then says, for example, **Unlocked in FLT's permission scheme on 2 Nov 2026, not with Slipwatch.**

## If you stop paying for Slipwatch, or remove it

Slipwatch unlocks the due dates it locked, by itself. See [Free trial and subscription](/get-started/free-trial-and-subscription/) and [Remove Slipwatch](/get-started/remove-slipwatch/).
