---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [panel-all, report-filter-menu, report-filter-chips]
title: "Find who moved a deadline"
# Rewritten 7 Dec 2026 (step 9): the Filter button and chips, ticks that apply at once, a report's own filters.
# 23 Dec 2026 (the help read once more): what a reader with team-level data does instead.
---

## For one work item

1. Open the work item.
2. On the right, select **Slipwatch** to open its panel.
3. Select **All**. Each row is one change to the due date: **When** (with the name of the person who changed it under the day), **Old → new**, **Days** and **Reason**.

   <img src="/screenshots/panel-all.png" width="488" height="464" alt="The Slipwatch panel on a work item with All selected, outlined: each change with its day, who made it, the old and new dates, the days moved and the reason.">

The panel opens on **No reason yet** when some changes still need a reason. A first due date never waits for one. **All** shows every change.

## For a whole space

At first, only space admins and Jira admins can open the report: see [Who can see the reports](/settings/who-can-see-the-reports/). If you can't open it, look at one work item at a time, as above.

1. Open the space and select the **Slipwatch** tab.
2. Select **Filter**, then choose a filter from the list. For example, choose **Changed on**, then **Last 30 days**.

   <img src="/screenshots/report-filter-menu.png" width="251" height="358" alt="The Filter button, outlined, open on its list of filters: Assignee, Changed by, Work type, Parent, Changed on, Work items, Days moved and Reason.">

3. Add more filters the same way. For example, choose **Days moved**, then **Later**.
4. Scroll to **All due-date changes**. **Changed by** shows who moved each date. To count who moved most, see the [People](/watch/people/) report. With [team-level data](/settings/who-can-see-the-reports/#the-two-levels), you see neither: open the work item instead, as above.

A tick applies at once: there is no Apply button. Each filter you set shows as a chip above the reports, for example **Changed on: Last 30 days**.

<img src="/screenshots/report-filter-chips.png" width="569" height="50" alt="Two filters set, each as a chip with an ×, and Clear filters at the end.">

- To take one filter off, select **×** on its chip.
- To take them all off, select **Clear filters**.

## What each filter keeps

| Filter | What it keeps |
|---|---|
| **Assignee** | Work assigned to these people. In the reports about changes, it means who had the work item when its date changed. In **Delivery**, it means who had it when it finished. |
| **Changed by** | Changes these people made. |
| **Work type** | Work items of these types, for example Task or Bug. |
| **Parent** | Work items under these parents, for example an epic. Type a name or key to find one. |
| **Changed on** | Changes made in **Last 7 days**, **Last 30 days**, **This month** or **Last month**, or between two days you choose. |
| **Days moved** | **Later**, **Later by 7 days or more**, **Earlier**, **For someone else** (someone changed the date of another person's work item) or **First due dates** (a work item with no due date got one). |
| **Reason** | Changes with these reason types. |
| **Work items** | **All**, **Open** or **Completed** work items. **Completed** means that the status is in Jira's **Done** category. |

Not every report follows every filter. See [Which filters each report follows](/watch/what-the-numbers-mean/#which-filters-each-report-follows).

With team-level data, **Assignee** and **Changed by** are not offered, because they would show numbers for one person. See [Who can see the reports](/settings/who-can-see-the-reports/).

## Filter one report only

1. On the report, select **⋯**, then **Filter this report**.
2. A row marked **This report** opens under its title. Choose its filters there. In the reports about changes, **More filters** holds **Days moved** and **Reason**.

A filter you set here wins over the same filter of the page. The page's other filters still apply. The page then says, for example, **1 report uses its own filters:** and names the report. To go back to the page's filters, select **Use page filters** in the report's row.

## Keep your filters for next time

Save them as a view. See [Arrange the report page](/watch/arrange-the-report-page/).
