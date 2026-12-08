---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [project-tabs-add-app]
title: "FAQ"
# Was "Common questions" (/help/common-questions/ forwards here). Rewritten 7 Dec 2026 (step 9).
# The list of links under the title must match the questions below: add a link with every new question.
---

- [Why don't I see a Slipwatch tab?](#why-dont-i-see-a-slipwatch-tab)
- [Why can't I open the report?](#why-cant-i-open-the-report)
- [Why is the report empty, or why are old changes missing?](#why-is-the-report-empty-or-why-are-old-changes-missing)
- [Why does the report say Slipwatch is paused?](#why-does-the-report-say-slipwatch-is-paused)
- [Why didn't Slipwatch ask me for a reason?](#why-didnt-slipwatch-ask-me-for-a-reason)
- [What does "Former user" mean?](#what-does-former-user-mean)
- [Why does a first due date count as a change but add no days?](#why-does-a-first-due-date-count-as-a-change-but-add-no-days)
- [Why can't I lock due dates?](#why-cant-i-lock-due-dates)
- [Why did the space go back to Ask?](#why-did-the-space-go-back-to-ask)
- [What happens to locked due dates if we stop paying or remove Slipwatch?](#what-happens-to-locked-due-dates-if-we-stop-paying-or-remove-slipwatch)
- [What does "Slipwatch's subscription has ended" mean?](#what-does-slipwatchs-subscription-has-ended-mean)
- [Who can change Slipwatch's settings?](#who-can-change-slipwatchs-settings)

## Why don't I see a Slipwatch tab?

With many tabs, Slipwatch sits under **More**. If it isn't there either, select **+** at the end of the space's tabs. Under **Apps**, select **Slipwatch**, then **Add to navigation**.

<img src="/screenshots/project-tabs-add-app.png" width="269" height="162" alt="The bottom of Jira's + menu: Slipwatch, outlined, under Apps.">

## Why can't I open the report?

If the report says **You don't have access to Slipwatch's reports in this space.**, nobody has let you in yet. At first, only space admins and Jira admins can open it. Ask a space admin to add you: see [Who can see the reports](/settings/who-can-see-the-reports/).

## Why is the report empty, or why are old changes missing?

- **It's still reading.** The first time someone opens the report in a space, Slipwatch reads the space's older due-date changes from Jira's history. A blue message shows how far it has got. When it's done, the report fills in by itself.
- **The space counts from a set day.** If the filter row shows **Counting from**, changes before that day are left out. See [What the reports count](/settings/what-the-reports-count/).
- **Your filters match nothing.** Select **Clear filters**.
- **Old changes are still missing.** A space admin can select **Read again** in the settings. It never counts a change twice. See [What the reports count](/settings/what-the-reports-count/#changes-from-before-slipwatch-was-installed).

## Why does the report say Slipwatch is paused?

A space admin or a Jira admin paused Slipwatch in this space. Nothing new is recorded, and nobody is asked for a reason. Everything recorded before stays. To switch it back on, see [Pause Slipwatch in a space](/settings/pause-slipwatch/#switch-it-back-on).

## Why didn't Slipwatch ask me for a reason?

- The space is on **Watch**: nobody is asked. See [Turn on Ask](/ask/turn-on-ask/).
- You dragged the date on the timeline. That may give no box.
- You changed many due dates at once. Slipwatch asks about one of them, then Jira shows a notice that leads to the report.
- Slipwatch is paused in the space.

A change with no reason still waits for one. See [Fill in missing reasons](/ask/fill-in-missing-reasons/).

## What does "Former user" mean?

When someone closes their Atlassian account, Atlassian requires every app to erase that person's personal data. So Slipwatch replaces their name with **Former user** on every row, as Jira does. Their changes stay, and still count.

Slipwatch can't show the name again, and it doesn't let you give the person a nickname either: a nickname would put the person back into the data.

## Why does a first due date count as a change but add no days?

When a work item gets its first due date, nothing moved, so it adds no days. **All due-date changes** shows it as **First due date set**. To see only those, choose **Filter**, then **Days moved**, then **First due dates**.

In **Ask**, nobody is asked about it, and it never waits for a reason in the panel or the report. In **Enforce**, **Change due date** asks for a reason every time, a first due date too.

## Why can't I lock due dates?

The **Enforce** card says why:

- **Only a Jira admin can lock due dates.** A space admin can't.
- **On the Free plan, permissions can't be changed.** Locking needs Jira's Standard plan or higher.
- **Team-managed spaces have no permissions to lock.**

**Watch** and **Ask** work in all of these. See [Set up Enforce](/enforce/set-up-enforce/).

## Why did the space go back to Ask?

Someone gave people the permission to change due dates back in Jira, so due dates aren't locked anymore. Slipwatch checks every hour, and then switches the space back to **Ask** by itself. The settings page and the report say so. To lock due dates again, a Jira admin selects **Lock due dates**.

## What happens to locked due dates if we stop paying or remove Slipwatch?

Slipwatch unlocks them by itself, so people can change due dates again in the usual way. If it can't, a Jira admin can give the permission back in the space's permission scheme. See [Set up Enforce](/enforce/set-up-enforce/#if-you-stop-paying-for-slipwatch-or-remove-it).

## What does "Slipwatch's subscription has ended" mean?

Your site's Slipwatch subscription, or its free trial, has ended. **Slipwatch is paused on this site. Everything it recorded is kept.** A site admin can start it again in Atlassian Administration, under **Apps**, then **Connected apps**.

During a free trial, admins see when it ends, for example **Slipwatch's free trial ends on 10 Dec 2026. Without a subscription, Slipwatch then pauses, and any due dates it locked are unlocked.**

## Who can change Slipwatch's settings?

A space admin can change every setting of their own space. Three things are for a Jira admin only: **Lock due dates**, **Unlock due dates** and **Delete recorded data**.

---

Didn't find your answer? Go to [Support](/help/support/).
