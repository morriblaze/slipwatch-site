---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: []
title: "What works where"
# 8 Dec 2026 (the complete help). From the app (master 48fce64) and the test map's table 5 (rows 5.2, 5.3, 5.7,
# 5.8, 5.9, 5.18, 5.20, 5.22): the Due date field only (src/collector), subtasks counted with their parent, levels
# above epics never counted, a deleted work item's record deleted, 100,000 changes (src/report/read-rules.js).
# Not here on purpose: a work item moved to another space (not decided yet, test map 5.21).
---

## Jira

- **Jira Cloud only.** Slipwatch doesn't work with Jira Data Center or Server.
- **Every Jira plan.** **Watch** and **Ask** work on every plan, Free included. **Enforce** needs Jira's Standard plan or higher: on the Free plan, Jira doesn't let anyone change permissions.
- **Every kind of space.** **Watch** and **Ask** work in company-managed and team-managed spaces. **Enforce** works in company-managed spaces only: team-managed spaces have no permissions to lock.

## What Slipwatch watches

- **Jira's Due date field only.** Other dates, such as a start date, sprint dates or your own date fields, are not watched.
- **Every space on your site**, from the day Slipwatch is installed, spaces made later too, unless a space is paused. A space made later may need its Slipwatch tab added: see the [FAQ](/help/faq/#why-dont-i-see-a-slipwatch-tab).
- **Changes from before the install**, read from Jira's history. See [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/).

## Work items

- **Epics and the work items under them** count as **Count as work items** says. See [What the reports count](/settings/what-the-reports-count/#count-as-work-items).
- **Subtasks** never count as work items of their own. A subtask's date changes count as its parent's, under the parent's epic.
- **Levels above epics**, such as initiatives on Jira's top plans, are never counted.
- **A deleted work item** is deleted from Slipwatch too, with its changes and reasons.

## Size

- **Up to 100,000 changes in a space.** In a space with more, the report counts the newest 100,000 and says so.

## People, dates and words

- **Names follow Atlassian.** Slipwatch checks people's names with Atlassian once a week. A changed name changes everywhere in Slipwatch. A closed account becomes **Former user**: see the [FAQ](/help/faq/#what-does-former-user-mean).
- **Your own dates.** Slipwatch shows days and times in your own time zone and date format.
- **English.** Slipwatch's screens are in English.
