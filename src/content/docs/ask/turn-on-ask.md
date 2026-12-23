---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-mode-cards]
title: "Turn on Ask"
# Rewritten 7 Dec 2026 (step 9): a space starts on Watch; space admins can change it; where the box comes.
# 23 Dec 2026 (the help read once more): the timeline does bring the box (it is tried in a real Jira every day), and so do the
# backlog and the calendar, and a cleared date (both tried that day). Also here now: the question at a late finish, an
# automation, the phone app, a notice for several spaces. The Next button opens the page that the last line names.
next:
  link: /settings/edit-the-reason-list/
  label: Edit the reason list
# The same day, after a second strict check, tried in a real Jira: an automation that runs as a person brings that person the box.
# The same day, after a third strict check, tried in a real Jira: the report before Ask (the story: how-slipwatch-reads-history.md).
---

**Before you begin:**

- You need to be a space admin of the space, or a Jira admin.
- Open the space's Slipwatch report once, and let it finish reading. Otherwise, when someone edits an older work item, Slipwatch may ask people about dates they moved long ago. See [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/#what-it-reads).

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Under **When a due date changes**, select **Ask**. It saves at once, and Jira shows **Saved**.

   <img src="/screenshots/settings-mode-cards.png" width="652" height="255" alt="The three cards under When a due date changes: Watch, Ask (chosen, outlined) and Enforce.">

From now on, when people change a due date in this space, Slipwatch asks them why. It also asks when someone finishes a work item after its due date. See [When Slipwatch asks you for a reason](/ask/when-slipwatch-asks-you-for-a-reason/), and below for the times it doesn't ask.

Every space has its own settings. Repeat this in each space that should ask, and open its report first there too.

## What each choice does

- **Watch**: **Nobody is asked. Slipwatch only reports.** Every space starts on Watch.
- **Ask**: **Asks the person for a reason when they change a date on the work item. Never forces one.**
- **Enforce**: locks due dates, so people can change them only with a reason. See [Set up Enforce](/enforce/set-up-enforce/).

## Where Ask asks

The reason box opens when someone changes or clears a due date on the work item, or in the space's list, board, backlog, timeline or calendar.

It doesn't always open:

- When a work item gets its first due date, nothing moved, so there is nothing to ask.
- When an automation changes a date, there is nobody to ask. If it's set to run as a person, Slipwatch asks that person.
- Jira's phone app doesn't show Slipwatch, so no box opens there.
- When many due dates change at once, Slipwatch asks about one of them only. The others wait for a reason: see [When several dates change](/ask/when-slipwatch-asks-you-for-a-reason/#when-several-dates-change).

People can skip the box with **Not now**. A change with no reason waits. Anyone who can see the work item can add the reason later, in the **Slipwatch** panel on the work item. In the report, only people who can open it can: at first, space admins and Jira admins. See [Fill in missing reasons](/ask/fill-in-missing-reasons/) and [Who can see the reports](/settings/who-can-see-the-reports/).

**Good to know:** while **Enforce** is on, **Watch** and **Ask** can't be chosen. To leave Enforce, unlock due dates first. See [Unlock due dates](/enforce/unlock-due-dates/).

**Next:** [Edit the reason list](/settings/edit-the-reason-list/)
