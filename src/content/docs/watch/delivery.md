---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-delivery]
title: "Delivery"
# 8 Dec 2026: its own page, moved from "What the numbers mean" (checked against the app on 7 Dec; words unchanged).
# 23 Dec 2026 (the help read once more): late against which date, and what a dash in Reason means (three made-up work items
# tried that day in a real Jira); what Needs attention names; Not recorded, Unassigned and the dash; the table by Epic and
# by Work type; the columns that team-level data hides; the empty report.
---

Delivery shows whether finished work finished early, on the date or late. It measures each work item against its first planned date: the first due date it had. Until a work item with a due date is finished, it says **Nothing to show yet.**

A work item is finished when its status is in Jira's **Done** category, whatever the status is called. Jira shows these statuses in green. So cancelled work counts too, if its status is a green one. At first, epics are left out, and subtasks always are. A space admin chooses what counts: see [Count as work items](/settings/what-the-reports-count/#count-as-work-items).

<img src="/screenshots/report-delivery.png" width="784" height="268" alt="Delivery's top: the typical finish, the verdict with three bars, and Needs attention.">

## The big number and the verdict

**The big number** is the typical finish, for example **3 days late** or **On the date**, with **typical finish against the first planned date**. Typical means the middle one: see [What every number counts](/watch/what-the-numbers-mean/#what-every-number-counts).

**The verdict** sums it up:

| Verdict | What it means |
|---|---|
| **Too loose** | **most work finishes well before its date** |
| **Too tight** | **most work finishes after its date** |
| **On the mark** | **most work finishes on its date** |
| **Mixed** | **no clear pattern: early, on the date and late** |
| **Too few to judge** | Fewer than 5 finished work items with a due date. The numbers still show. |

Three bars under it count **Early**, **On the date** and **Late**.

**On the date** means close enough to the date. At first, that is up to 2 days early or 2 days late. A space admin can change this in the settings. See [What the reports count](/settings/what-the-reports-count/#on-the-date).

**Needs attention** names the group with the most work items off their date, the way the verdict points: early ones under **Too loose**, late ones under **Too tight**, both under the other verdicts. Which group it names depends on **By**:

| **By** | **Needs attention** names |
|---|---|
| **Work item** or **Work type** | A work type, for example **Bug**. |
| **Epic** | An epic, or **No epic**. |
| **Reason** | The reason with the most late finishes, or **No reason yet** when none has a reason. Under **Too loose**, a work type. |

**Nothing** means no group has work off its date. By **Reason**, it means the table has no late finish. Under **Too few to judge**, it says **not yet**.

## The tiles and the chart

**The three tiles**: **Furthest from its date** (the work item that finished furthest from its first planned date), **On the date** (how many of the finished work items) and **No due date** (finished work items the chart can't see). Small bars under **On the date** show the same share month by month, once two months have finished work. Point at a bar to see its numbers.

**The chart**: each dot is one finished work item. Above the line, it finished late. Below it, early. The line through each month is that month's typical gap. The chart shows the last 12 months at most. The numbers count all finished work.

## The table

The table follows **By**: **Work item**, **Epic** (not offered when [**Count as work items**](/settings/what-the-reports-count/#count-as-work-items) is **Epics**), **Work type** or **Reason**. By **Work item**, it has these columns:

| Column | What it shows |
|---|---|
| **First planned date** | The work item's first due date, even if it was typed by mistake and put right later. |
| **Set by** | Who set that first date. **Not recorded** means Slipwatch has no record of it, for example because the date was set while the work item was being created, or before the day in **Count changes from**. |
| **Assignee at finish** | Who had the work item when it finished. **Unassigned** means nobody had it. A dash means Slipwatch hasn't read it yet: a space admin can select **Read again** in the settings. |
| **Finished on** | The day it finished. |
| **Days from first plan** | How far from its first planned date it finished. |
| **Result** | **Early**, **On the date** or **Late**. |
| **Reason** | Why a late finish was late. **No reason yet** means nobody has said. Select **Add reason** to give one. With user-level data, you see it on every **No reason yet**. With team-level data, only where you finished the work item yourself. What a dash means: [see below](#when-the-reason-is-a-dash). |

With [team-level data](/settings/who-can-see-the-reports/#the-two-levels), **Set by** and **Assignee at finish** aren't there.

By **Epic** or **Work type**, each row is one group: how many work items **Finished**, how many of them **Early**, **On the date** and **Late**, and when they **Typically** finished. Select a row's arrow to see its work items.

By **Reason**, the table counts late finishes only: one row per reason type, and **No reason yet** at the end, with how many were **Late** and how late they **Typically** were. Select a type's arrow to see its reasons. The line above the table says, for example, **12 late finishes · 9 with a reason**.

Delivery follows only the **Assignee**, **Work type**, **Parent** and **Work items** filters. See [Which filters each report follows](/watch/what-the-numbers-mean/#which-filters-each-report-follows).

## When the reason is a dash

Most dashes mean that the work item didn't finish late. Some rows can look odd. Delivery measures against the first planned date, but [the question at the finish](/ask/when-slipwatch-asks-you-for-a-reason/#when-work-finishes-late) measures against the due date the work item has when it finishes:

- **Late, with a dash**: the date had moved later, and the work finished by the new date, or close enough to it to count as **On the date**. Or the due date had been taken away. So nobody was asked why.
- **Early** or **On the date**, although Slipwatch asked why it was late: the date had moved earlier, and the work missed the new date. The reason is in the **Slipwatch** panel on the work item. If there is none yet, you can add it there.

Rows can also look odd after a space admin changes [**On the date**](/settings/what-the-reports-count/#on-the-date) in the settings. Delivery uses the new numbers at once, for all finished work. Slipwatch doesn't go back to ask about work that had already finished.

So the **Late** bar can count more work items than the table by **Reason**.

**Next:** [All due-date changes](/watch/all-due-date-changes/)
