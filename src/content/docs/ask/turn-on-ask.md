---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-mode-cards]
title: "Turn on Ask"
# Rewritten 7 Dec 2026 (step 9): a space starts on Watch; space admins can change it; where the box comes.
---

**Before you begin:** you need to be a space admin of the space, or a Jira admin.

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Under **When a due date changes**, select **Ask**. It saves at once, and Jira shows **Saved**.

   <img src="/screenshots/settings-mode-cards.png" width="652" height="255" alt="The three cards under When a due date changes: Watch, Ask (chosen, outlined) and Enforce.">

From now on, when people change a due date in this space, Slipwatch asks them why. See [When Slipwatch asks you for a reason](/ask/when-slipwatch-asks-you-for-a-reason/), and below for the times it doesn't ask.

Every space has its own settings. Repeat this in each space that should ask.

## What each choice does

- **Watch**: **Nobody is asked. Slipwatch only reports.** Every space starts on Watch.
- **Ask**: **Asks the person for a reason when they change a date on the work item. Never forces one.**
- **Enforce**: locks due dates, so they change only with a reason. See [Set up Enforce](/enforce/set-up-enforce/).

## Where Ask asks

The reason box opens when someone changes a due date on the work item, in the space's list, or on its board.

It doesn't always open:

- When a work item gets its first due date, nothing moved, so there is nothing to ask.
- A date dragged on the timeline may get no box.
- When many due dates change at once, Slipwatch asks about one of them, then Jira shows a notice, for example **3 due dates changed at once**. Its **Open the report** button leads to the others.
- Someone can select **Not now**.

A change with no reason waits. Anyone who can see the work item can add the reason later, in the Slipwatch panel on the work item. See [Fill in missing reasons](/ask/fill-in-missing-reasons/).

**Good to know:** while **Enforce** is on, **Watch** and **Ask** can't be chosen. To leave Enforce, unlock due dates first. See [Set up Enforce](/enforce/set-up-enforce/#unlock-due-dates).

**Next:** [Edit the reason list](/settings/edit-the-reason-list/)
