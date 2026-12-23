---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [panel-change-due-date, reason-box-date]
title: "Change a due date when it's locked"
# Rewritten 7 Dec 2026 (step 9). The app and the message for the team link here: keep this address.
# 23 Dec 2026 (the help read once more): the table quotes what the box really says (no reason, no comment, the same date, no date
# to remove: seen that day in a real Jira); a reason that wasn't saved has its own part, because the date did change and
# the panel says it; how to remove a due date; Jira's phone app. The Next button opens the page that the last line names.
next:
  link: /watch/find-who-moved-a-deadline/
  label: Find who moved a deadline
# The same day, after a strict check: sprints and new work items, both tried in a real Jira.
# The same day, after a second strict check: a required due date, tried in a real Jira.
---

In a space that uses **Enforce**, due dates are locked. You can't change a due date in the usual places: the work item, the list, the timeline, bulk edit. Dates stay visible. You change the date in Slipwatch instead, with a reason.

Anyone who can edit the work item can do this, in a browser on a computer. Jira's phone app doesn't show Slipwatch, so you can't change a locked due date there.

1. Open the work item.
2. On the right, open the **Slipwatch** panel and select **Change due date**.

   <img src="/screenshots/panel-change-due-date.png" width="171" height="70" alt="The Change due date button from the top of the Slipwatch panel, outlined.">

3. Under **New due date**, choose the date. The line under it shows the current due date, or **No due date yet**. To remove the due date, delete the date and leave the field empty.
4. Under **Reason**, choose why the date is moving. Add a few words under **Comment** if they help. A comment is optional, unless your space requires one or you chose **Other**.

   <img src="/screenshots/reason-box-date.png" width="600" height="490" alt="The box Change FLT-18's due date: New due date, Reason, Comment, and the Cancel and Change due date buttons.">

5. Select **Change due date**. The panel says **Due date changed. Your reason is saved.**

## What you see in other places

- **On the work item**, the **Due date** field can't be changed. If the work item has no due date yet, Jira hides the field: set the first date from the Slipwatch panel. The same goes for a new work item: create it first, then set its date. If Jira says **Due date is required.** and won't create it, tell a Jira admin: the field has to be optional while dates are locked.
- **On the timeline**, a bar you drag springs back.
- **In bulk edit**, **Due date** is greyed out, and Jira says **You don't have permission to bulk edit this field**.
- **On the Board and Backlog**, you can't drag work items up or down. Moving a work item to another column still works.
- **In sprints**, you can't put a work item into a sprint, take one out, create one in a sprint, or complete a sprint that still has open work items. You can still start a sprint.

The order of work items and sprints are blocked too, because in Jira they need the same permission as due dates.

## If the date doesn't change

<div class="sentences">

| The box says | What to do |
|---|---|
| **Choose a reason from the list.** | Choose a reason, then select **Change due date** again. |
| **Add a comment first.** | Your space requires a comment, or you chose **Other**. Add a few words, then select **Change due date** again. |
| For example, **The due date is already 22 Jan 2027. Choose a different date.** | You left the date as it was. Choose the new one. |
| **This work item has no due date to remove.** | The work item has no due date, and **New due date** is empty. Choose a date. |
| **The change wasn't accepted. The due date hasn't moved and nothing was saved. Try again.** | Try again. If it keeps happening, tell a Jira admin. |
| **Slipwatch got no answer. Check the due date before you try again.** | The date may have changed. Look at it on the work item first. |
| **You don't have permission to edit this work item.** | Ask someone who can edit it, or a Jira admin. |
| For example, **Slipwatch can't change due dates in FLT either, so nobody can.** | Slipwatch has lost its own permission to change due dates. Ask a Jira admin to give it back. The box says where. |
| **Enforce isn't on for this space. Change due dates as usual.** | The lock is off. Change the date the usual way. |
| For example, **Due dates in FLT aren't locked**, then who can still change them | Someone has given people the permission back. Change the date the usual way. |

</div>

## If the date changed, but your reason wasn't saved

The panel then says so in red. Don't change the date again.

- **The due date changed, but your reason wasn't saved.** Add your reason to the change, with **Add reason** in the same panel. See [Fill in missing reasons](/ask/fill-in-missing-reasons/).
- **The due date is set, but your reason wasn't saved.** This was the work item's first due date, which needs no reason. There's nothing more to do.

**Next:** [Find who moved a deadline](/watch/find-who-moved-a-deadline/)
