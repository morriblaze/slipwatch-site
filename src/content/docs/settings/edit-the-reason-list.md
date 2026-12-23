---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-reasons, settings-comment]
title: "Edit the reason list"
# Rewritten 7 Dec 2026 (step 9): Hide (was Retire), the new-space list, space admins can edit it.
# 23 Dec 2026 (the help read once more): the limits. The Next button opens the page that the last line names.
next:
  link: /enforce/set-up-enforce/
  label: Set up Enforce
---

People choose one reason from this list when a due date moves. Reasons are grouped by type. Every space has its own list.

**Before you begin:**

- You need to be a space admin of the space, or a Jira admin.
- A list can hold up to 12 types, with up to 25 reasons in each. Hidden ones don't count. A name can have up to 64 characters.

1. In the space, go to **Space settings** > **Apps** > **Slipwatch** and scroll to **Reasons**.
2. Change the list:
   - **Add a reason**: type it in **New reason** under its type, and select **Add**.
   - **Add a type**: type it in **New type** under the list, and select **Add type**. Then add its reasons.
   - **Rename** a type or a reason: select **Rename**, type the new words, and select **Save**.
   - **Hide** a type or a reason: select **Hide**. It isn't offered anymore. To bring it back, select **Hidden**, then **Restore**.
   - **Change the order**: drag a type, or a reason within its type, by **⠿**.

   <img src="/screenshots/settings-reasons.png" width="652" height="423" alt="The top of the Reasons list: the types Scope and Planning, each reason with Rename and Hide, and a New reason box with Add under each type.">

Each change saves at once, and Jira shows **Saved**. The reason box shows the new list the next time it opens.

Renaming or hiding a reason never changes one already given: it keeps the words it was saved with. A type's new name shows on old changes too.

**Correction** can be renamed, but not hidden. It marks a date that was typed by mistake. The reports don't count those changes as moves, so its type shows **Not counted**.

## The list a new space starts with

| Type | What it means | Reasons |
|---|---|---|
| **Scope** | The work itself changed. | Scope added, Scope changed, Scope reduced |
| **Planning** | The plan changed, not the work. | Revised estimate, Priority change, Late start, Replanning |
| **Capacity** | People were not available. | Leave or absence, Reassigned to other work, Understaffed |
| **Delivery** | Problems while doing the work. | Technical issue, Rework |
| **Dependency** | Waiting on someone else in the company. | Waiting on another team, Blocked by another work item, Pending decision or approval, Waiting for information |
| **External** | Outside the company. | Customer rescheduled, Customer delay, Vendor or partner delay, Legal or regulatory requirement |
| **Correction** | Date entered by mistake. Not counted in the report. | Data entry error |
| **Other** | Anything else. Comment required. | Other |

## Require a comment

Under **Comment**, tick **Require a comment with every reason** if every reason must come with a few written words, for example in a regulated team. At first it's off: a reason from the list is enough. **Other** always needs a comment. A comment can have up to 1,000 characters.

<img src="/screenshots/settings-comment.png" width="450" height="48" alt="Under Comment: the tick box Require a comment with every reason, not ticked, and the note that Other always needs one.">

**Next:** [Set up Enforce](/enforce/set-up-enforce/)
