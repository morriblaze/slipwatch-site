---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [wizard-unlock]
title: "Unlock due dates"
# 8 Dec 2026: its own page, moved from "Set up Enforce" (checked against the app on 7 Dec; words unchanged), with the
# card's words for a lock undone outside Slipwatch (src/enforce/mode-rules.js, master 48fce64).
# 22 Dec 2026: Unlock goes on when Jira refuses someone, and names them (src/enforce/wizard.js, undoLock).
# 23 Dec 2026 (the help read once more): a lock made in Jira by hand has no Unlock button (the card's own words); what the box says
# when somebody is left out; an unlock while Slipwatch is paused (tried that day in a real Jira).
# The same day, after a strict check: the Free plan (Atlassian: permissions-and-issue-level-security-in-free-plans; Change due
# date in a locked space on the Free plan is tried in a real Jira every day), and two spaces with one permission scheme.
---

Unlocking gives people back the permission to change due dates, so a space leaves **Enforce**.

**Before you begin:** you need to be a Jira admin. A space admin can't unlock due dates.

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Under **When a due date changes**, on the **Enforce** card, select **Unlock due dates**.
3. Read what will change, then select **Unlock due dates**.

   <img src="/screenshots/wizard-unlock.png" width="624" height="257" alt="Unlock due dates in FLT: people get the permission back and FLT goes back to Ask, with Cancel and Unlock due dates (outlined).">

People get the permission to change due dates back, exactly as before the lock. The **Due date** field works again everywhere, and the space goes back to **Ask**. If the lock gave the space its own copy of the permission scheme, the space keeps it.

If another space uses the same permission scheme, its due dates are unlocked too.

If Slipwatch is paused in the space, people get the permission back, but the space goes back to **Ask** only when Slipwatch is switched on again. See [Pause Slipwatch in a space](/settings/pause-slipwatch/#switch-it-back-on).

If Jira can't give the permission back to someone, everyone else still gets it. The box then says who didn't, and why:

- **A person, group, space role or field that is no longer in Jira** can't get it back. If nobody else had it, the box says what to do.
- **If the box offers Try again**, select it. If it fails again, give those people the permission by hand, in the space's permission scheme: the box has a link to it. You can also try again later: the **Enforce** card keeps an **Unlock due dates** button for them.

From **Ask**, you can choose **Watch** if nobody should be asked anymore. See [Turn on Ask](/ask/turn-on-ask/#what-each-choice-does).

## If dates were locked outside Slipwatch

Someone can also lock due dates in Jira's own settings. Slipwatch can't unlock a lock it didn't make, so the **Enforce** card has no **Unlock due dates** button then. It says, for example, **To unlock, give people the permission to change due dates ("Schedule issues") back in FLT's permission scheme. FLT then goes back to Ask by itself.**

On the card, a Jira admin selects **Open FLT's permission scheme** (with your space's name), and gives **Schedule issues** back to the people who should change due dates. Within the hour, the space goes back to **Ask**.

If another locked space uses the same permission scheme, this unlocks both. To unlock only one of them, give that space another permission scheme instead.

## If dates were unlocked outside Slipwatch

If someone gives people the permission back in Jira's own settings, Slipwatch notices within the hour and moves the space back to **Ask** by itself. The **Enforce** card then says, for example, **Unlocked in FLT's permission scheme on 2 Nov 2026, not with Slipwatch.**

## Before your Jira moves to the Free plan

Unlock due dates first. On the Free plan, nobody can change permissions: not a Jira admin, and not Slipwatch. Due dates that are still locked stay locked until your Jira is on the Standard plan or higher again. People can still change them with **Change due date**, but if you remove Slipwatch or its subscription ends, nobody can.

## If you stop paying for Slipwatch, or remove it

Slipwatch unlocks the due dates it locked, by itself. See [Free trial and subscription](/get-started/free-trial-and-subscription/) and [Remove Slipwatch](/get-started/remove-slipwatch/).
