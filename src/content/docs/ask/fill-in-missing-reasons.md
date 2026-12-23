---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [panel-no-reason, report-add-reason]
title: "Fill in missing reasons"
# Rewritten 7 Dec 2026 (step 9): Changes with no reason, its pickers and Copy link are gone; Add sits in All due-date changes.
# 23 Dec 2026 (the help read once more): a late finish that Delivery shows with a dash (tried that day in a real Jira). The Next
# button opens the page that the last line names.
next:
  link: /watch/find-who-moved-a-deadline/
  label: Find who moved a deadline
---

You can add a missing reason in two places: on the work item, or in the report.

## On the work item

1. Open the work item. On the right, open the **Slipwatch** panel. Under its name, it says **Why dates moved**.

   The panel lists the work item's due-date changes. When some have no reason, it says so at the top, for example **4 changes here have no reason yet**, and shows only those under **No reason yet**. A first due date never waits for a reason, so it is never among them. Select **All** to see every change.

   <img src="/screenshots/panel-no-reason.png" width="488" height="348" alt="The Slipwatch panel on a work item: 4 changes here have no reason yet, each row with an Add reason button.">

2. On the change you want to explain, select **Add reason**. The reason box opens.
3. Choose a reason, add a comment if it helps, and select **Save reason**. See [When Slipwatch asks you for a reason](/ask/when-slipwatch-asks-you-for-a-reason/) for each part of the box.

If the work item finished late, the panel shows that too, with its own **Add reason**.

To change a reason that was already given, select **Correct** beside it. The new reason is saved as a new version. The old one stays.

When no change waits for a reason, the panel opens on **All**, and the other button says **No reason yet (0)**.

## In the report

At first, only space admins and Jira admins can open the report: see [Who can see the reports](/settings/who-can-see-the-reports/). If you can't open it, add the reason on the work item.

1. Open the space's **Slipwatch** tab.
2. To list only the changes that still need a reason, select **Filter**, then **Reason**, then tick **No reason given**.
3. In **All due-date changes**, select **Add** in a row's **Reason** column. The reason box opens. Save the reason. The row then leaves this list, because it has a reason now. Without the filter, you see the reason in place of **Add**.

   <img src="/screenshots/report-add-reason.png" width="784" height="262" alt="The All due-date changes table, filtered to No reason given: each row has an Add button in its Reason column. The first Add is outlined.">

Late finishes with no reason are in **Delivery**: with **By** set to **Work item**, select **Add reason** in the **Reason** column. For two kinds, add the reason in the **Slipwatch** panel on the work item instead:

- **Subtasks and epics.** Delivery never lists a subtask, and at first no epic: see [Count as work items](/settings/what-the-reports-count/#count-as-work-items).
- **A row with a dash.** If the panel says, for example, **Finished 3 days late**, add the reason there. Why that happens: [When the reason is a dash](/watch/delivery/#when-the-reason-is-a-dash).

**Who sees Add:** with user-level data, you see it on every change that still needs a reason. With team-level data, only on your own changes, and **No reason** on the rest. See [The two levels](/settings/who-can-see-the-reports/#the-two-levels).

**Next:** [Find who moved a deadline](/watch/find-who-moved-a-deadline/)
