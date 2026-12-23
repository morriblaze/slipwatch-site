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
# 23 Dec 2026 (the help read once more): the kinds of space by name. Tried that day in a real Jira: a business space, and service
# spaces of both kinds (the report, the settings, Ask, the panel; the lock in the company-managed one). Not tried, so not
# named: a Product Discovery space. The phone app: Atlassian's public list of requests, JRACLOUD-95236, still open that
# day ("Currently Forge apps are not supported on Jira mobile app"). When that changes, change it here, in the FAQ, on the
# two Ask pages and on "Change a due date when it's locked".
# The same day: the lock in a business space tried too (it needs a scheme of its own: see set-up-enforce.md).
---

## Jira

- **Jira Cloud only.** Slipwatch doesn't work with Jira Data Center or Server.
- **Every Jira plan.** **Watch** and **Ask** work on every plan, Free included. **Enforce** needs Jira's Standard plan or higher: on the Free plan, Jira doesn't let anyone change permissions.
- **Software, business and service spaces.** **Watch** and **Ask** work in all of them, company-managed or team-managed. **Enforce** works in company-managed spaces only: team-managed spaces have no permissions to lock. A space on Jira's **Default Permission Scheme** needs a copy of it first: see [Set up Enforce](/enforce/set-up-enforce/#if-the-space-uses-the-default-permission-scheme). In a service space, Slipwatch is in the menu on the left, not in a tab.
- **In a browser, not in Jira's phone app.** Atlassian doesn't show apps like Slipwatch in the phone app, so it has no Slipwatch report, no panel and no reason box. A due date changed there is still recorded, and its reason can be added later. A locked due date can't be changed there: open Jira in a browser on a computer.

## What Slipwatch watches

- **Jira's Due date field only.** Other dates, such as a start date, sprint dates or your own date fields, are not watched.
- **Every software, business and service space**, from the day Slipwatch is installed, spaces made later too, unless a space is paused. A space made later may need its Slipwatch tab added: see the [FAQ](/help/faq/#why-dont-i-see-a-slipwatch-tab).
- **Changes from before the install**, read from Jira's history. See [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/).

## Work items

- **Epics and the work items under them** count as **Count as work items** says. See [What the reports count](/settings/what-the-reports-count/#count-as-work-items).
- **Subtasks** never count as work items of their own. Some reports count a subtask's date changes as its parent's, others leave subtasks out: see [Count as work items](/settings/what-the-reports-count/#count-as-work-items).
- **Levels above epics**, such as initiatives on Jira's top plans, are never counted.
- **A deleted work item** is deleted from Slipwatch too, with its changes and reasons.

## Size

- **Up to 100,000 changes in a space.** In a space with more, the report counts the newest 100,000 and says so.

## People, dates and words

- **Names follow Atlassian.** Slipwatch checks people's names with Atlassian once a week. A changed name changes everywhere in Slipwatch. A closed account becomes **Former user**: see the [FAQ](/help/faq/#what-does-former-user-mean).
- **Your own dates.** Slipwatch shows days and times in your own time zone and date format.
- **English.** Slipwatch's screens are in English.
