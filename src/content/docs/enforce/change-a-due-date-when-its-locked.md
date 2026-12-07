---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [panel-change-due-date, reason-box-date]
title: "Change a due date when it's locked"
# Rewritten 7 Dec 2026 (step 9). The app and the message for the team link here: keep this address.
---

In a space that uses **Enforce**, due dates are locked. You can't change a due date in the usual places: the work item, the list, the timeline, bulk edit. Dates stay visible. You change the date in Slipwatch instead, with a reason.

Anyone who can edit the work item can do this.

1. Open the work item.
2. On the right, open the **Slipwatch** panel and select **Change due date**.

   <img src="/screenshots/panel-change-due-date.png" width="171" height="70" alt="The Change due date button from the top of the Slipwatch panel, outlined.">

3. Under **New due date**, choose the date. The line under it shows the current due date, or **No due date yet**.
4. Under **Reason**, choose why the date is moving. Add a few words under **Comment** if they help. A comment is optional, unless your space requires one or you chose **Other**.

   <img src="/screenshots/reason-box-date.png" width="600" height="506" alt="The box Change FLT-18's due date: New due date, Reason, Comment, and the Cancel and Change due date buttons.">

5. Select **Change due date**. The panel says **Due date changed. Your reason is saved.**

## What you see in other places

- **On the work item**, the **Due date** field can't be changed. If the work item has no due date yet, Jira hides the field: set the first date from the Slipwatch panel.
- **On the timeline**, a bar you drag springs back.
- **In bulk edit**, **Due date** is greyed out, and Jira says **You don't have permission to bulk edit this field**.
- **On the Board and Backlog**, you can't drag work items up or down. The same permission controls their order and their due dates. Moving a work item to another column still works.

## If the date doesn't change

| The box says | What to do |
|---|---|
| **Add a reason. In this space, due dates can only change with a reason.** | Choose a reason, then select **Change due date** again. |
| **The change wasn't accepted. The due date hasn't moved and nothing was saved. Try again.** | Try again. If it keeps happening, tell a Jira admin. |
| **The due date changed, but your reason wasn't saved.** | Don't change the date again: it did move. Add your reason to the change. See [Fill in missing reasons](/ask/fill-in-missing-reasons/). |
| **You don't have permission to edit this work item.** | Ask someone who can edit it, or a Jira admin. |
| **Slipwatch can't change due dates in FLT either, so nobody can.** | Slipwatch has lost its own permission to change due dates. Ask a Jira admin to give it back. The box says where. |
| **Enforce isn't on for this space. Change due dates as usual.** | The lock is off. Change the date the usual way. |

**Next:** [Find who moved a deadline](/watch/find-who-moved-a-deadline/)
