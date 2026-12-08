---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [report-delivery]
title: "Delivery"
# 8 Dec 2026: its own page, moved from "What the numbers mean" (checked against the app on 7 Dec; words unchanged).
---

Delivery shows whether finished work finished early, on the date or late. It measures each work item against its first planned date: the first due date it had.

<img src="/screenshots/report-delivery.png" width="784" height="275" alt="Delivery's top: the typical finish, the verdict with three bars, and Needs attention.">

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

**Needs attention** names the work item, epic or work type (as **By** is set) with the most work items off their date, the way the verdict points. Under **Too few to judge**, it says **not yet**.

## The tiles and the chart

**The three tiles**: **On the date** (how many of the finished work items), **Furthest from its date** (the one that finished furthest from its first planned date) and **No due date** (finished work items the chart can't see).

**The chart**: each dot is one finished work item. Above the line, it finished late. Below it, early. The line through each month is that month's typical gap.

## The table

The table follows **By**: **Work item**, **Epic**, **Work type** or **Reason**. By **Work item**, it has these columns:

| Column | What it shows |
|---|---|
| **First planned date** | The work item's first due date. |
| **Set by** | Who set that first date. |
| **Assignee at finish** | Who had the work item when it finished. |
| **Finished on** | The day it finished. |
| **Days from first plan** | How far from its first planned date it finished. |
| **Result** | **Early**, **On the date** or **Late**. |
| **Reason** | Why a late finish was late. **No reason yet** means nobody has said. Select **Add reason** to give one. With user-level data, you see it on every late finish. With team-level data, only on your own. |

By **Reason**, the table counts late finishes only: one row per reason type, how many were **Late**, and how late they **Typically** were. The line above it says, for example, **12 late finishes · 9 with a reason**.

Delivery follows only the **Assignee**, **Work type**, **Parent** and **Work items** filters. See [Which filters each report follows](/watch/what-the-numbers-mean/#which-filters-each-report-follows).

**Next:** [All due-date changes](/watch/all-due-date-changes/)
