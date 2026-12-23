---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [project-tabs-add-app]
title: "FAQ"
# Was "Common questions" (/help/common-questions/ forwards here). Rewritten 7 Dec 2026 (step 9). 8 Dec 2026 (the
# complete help): five questions added, from the app (master 48fce64): old changes from Jira's history, other dates,
# deleted work items, Jira's history naming Slipwatch in Enforce, a lock made in Jira switching the space to Enforce.
# The list of links under the title must match the questions below: add a link with every new question.
# 9 Dec 2026: the way to Connected apps is Apps, then Sites, then the site, then Connected apps in the site's menu,
# as Atlassian Administration showed it in her test site that day, and as Atlassian's own help says
# (support.atlassian.com/organization-administration/docs/managing-an-installed-app/, "View an app").
# 22 Dec 2026: one line on a Jira that is paid by the year, in the answer on the ended subscription; the question on an
# email when a due date moves.
# 23 Dec 2026 (the help read once more): the price and the trial have a question (the price line is agreed word for word: AGENTS.md,
# "Launch day", step 3). Corrected: the pause in a space on Enforce, the timeline (it does bring the box), the Enforce
# card's own words, a space locked by hand, the last 7 days of a trial. Added: the Trend's 4 weeks, Delivery's empty card,
# the phone app, a first due date and somebody else's change. The Next button goes on to support: the next page in the
# menu, What Slipwatch can see and change, sends its reader here.
next:
  link: /help/support/
  label: How support works
# The same day, after a third strict check: a service space has no tabs (seen in two test spaces); a question about old dates (it can go
# when the app stops asking about old changes; the story: how-slipwatch-reads-history.md).
---

- [Why don't I see a Slipwatch tab?](#why-dont-i-see-a-slipwatch-tab)
- [Why can't I open the report?](#why-cant-i-open-the-report)
- [Why is the report empty, or why are old changes missing?](#why-is-the-report-empty-or-why-are-old-changes-missing)
- [Why does the report say Slipwatch is paused?](#why-does-the-report-say-slipwatch-is-paused)
- [Why didn't Slipwatch ask me for a reason?](#why-didnt-slipwatch-ask-me-for-a-reason)
- [Why does Slipwatch ask about a date I moved long ago?](#why-does-slipwatch-ask-about-a-date-i-moved-long-ago)
- [Why are old changes waiting for a reason?](#why-are-old-changes-waiting-for-a-reason)
- [What does "Former user" mean?](#what-does-former-user-mean)
- [Why does a first due date count as a change but add no days?](#why-does-a-first-due-date-count-as-a-change-but-add-no-days)
- [Does Slipwatch watch other dates, like the start date?](#does-slipwatch-watch-other-dates-like-the-start-date)
- [Can I get an email when a due date moves?](#can-i-get-an-email-when-a-due-date-moves)
- [What happens to the changes of a deleted work item?](#what-happens-to-the-changes-of-a-deleted-work-item)
- [Why can't I lock due dates?](#why-cant-i-lock-due-dates)
- [Why does Jira's history say Slipwatch changed the date?](#why-does-jiras-history-say-slipwatch-changed-the-date)
- [Why did the space go back to Ask?](#why-did-the-space-go-back-to-ask)
- [Why did the space switch to Enforce by itself?](#why-did-the-space-switch-to-enforce-by-itself)
- [What does Slipwatch cost, and how long is the free trial?](#what-does-slipwatch-cost-and-how-long-is-the-free-trial)
- [What happens to locked due dates if we stop paying or remove Slipwatch?](#what-happens-to-locked-due-dates-if-we-stop-paying-or-remove-slipwatch)
- [What does "Slipwatch's subscription has ended" mean?](#what-does-slipwatchs-subscription-has-ended-mean)
- [Who can change Slipwatch's settings?](#who-can-change-slipwatchs-settings)

## Why don't I see a Slipwatch tab?

- **In a service space**, there are no tabs. Slipwatch is in the menu on the left, under the space's name.
- **In other spaces** with many tabs, Slipwatch sits under **More**. If it isn't there either, a space admin can add it for everyone: select **+** at the end of the space's tabs. Under **Apps**, select **Slipwatch**, then **Add to navigation**.

<img src="/screenshots/project-tabs-add-app.png" width="269" height="162" alt="The bottom of Jira's + menu: Slipwatch, outlined, under Apps.">

## Why can't I open the report?

The report says **You don't have access to Slipwatch's reports in this space.** Nobody has let you in yet. At first, only space admins and Jira admins can open it. Ask a space admin to add you: see [Who can see the reports](/settings/who-can-see-the-reports/).

## Why is the report empty, or why are old changes missing?

- **It's still reading.** The first time someone opens the report in a space, Slipwatch reads the space's older due-date changes from Jira's history. A blue message shows how far it has got. When it's done, the report fills in by itself. See [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/).
- **The space counts from a set day.** If the filter row shows **Counting from**, changes before that day are left out. See [What the reports count](/settings/what-the-reports-count/).
- **Your filters match nothing.** Select **Clear filters**.
- **It was an epic's date.** At first, an epic's own date changes are left out of the report. A space admin can change that. See [Count as work items](/settings/what-the-reports-count/#count-as-work-items).
- **The Trend needs 4 weeks of history.** Until then it shows one line, for example **Trend appears once there are 4 weeks of history (on 20 Jan 2027).** See [Trend](/watch/trend/).
- **Delivery needs finished work.** It says **Nothing to show yet.** until a work item with a due date is finished.
- **Old changes are still missing.** A space admin can select **Read again** in the settings. It never counts a change twice. See [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/#if-it-stops).

## Why does the report say Slipwatch is paused?

A space admin or a Jira admin paused Slipwatch in this space. Nothing new is recorded, and nobody is asked for a reason. Everything recorded before stays. One thing goes on: in a space that uses **Enforce**, people still change due dates with **Change due date**, and those changes are recorded with their reasons. To switch Slipwatch back on, see [Pause Slipwatch in a space](/settings/pause-slipwatch/#switch-it-back-on).

## Why didn't Slipwatch ask me for a reason?

- The space is on **Watch**: nobody is asked. See [Turn on Ask](/ask/turn-on-ask/).
- It was the work item's first due date. Nothing moved, so there is nothing to ask.
- Someone else changed the date, or an automation did. Slipwatch asks only the person who changes it.
- You changed it in Jira's phone app. Slipwatch doesn't show there.
- You finished a work item up to 2 days late. That counts as on the date. See [When work finishes late](/ask/when-slipwatch-asks-you-for-a-reason/#when-work-finishes-late).
- You changed many due dates at once. Slipwatch asks about one of them, then Jira shows a notice about the rest.
- Slipwatch is paused in the space.

If the date did move, you can still add the reason. See [Fill in missing reasons](/ask/fill-in-missing-reasons/).

## Why does Slipwatch ask about a date I moved long ago?

Slipwatch has just read that work item's history for the first time. This happens in a space that uses **Ask** or **Enforce** when nobody has opened its report yet. Give the reason if you remember it, or select **Not now**.

To stop these questions, a space admin or a Jira admin opens the space's report once, and lets it finish reading. See [How Slipwatch reads a space's history](/watch/how-slipwatch-reads-history/#what-it-reads).

## Why are old changes waiting for a reason?

Slipwatch read them from Jira's history, which holds no reasons. Add the reasons you know: see [Fill in missing reasons](/ask/fill-in-missing-reasons/). To leave old changes out of the reports, a space admin can set a day to count from: see [What the reports count](/settings/what-the-reports-count/#count-changes-from).

## What does "Former user" mean?

When someone closes their Atlassian account, Atlassian requires every app to erase that person's personal data. So Slipwatch replaces their name with **Former user** on every row, as Jira does. Their changes stay, and still count.

Slipwatch can't show the name again, and it doesn't let you give the person a nickname either: a nickname would put the person back into the data.

## Why does a first due date count as a change but add no days?

When a work item gets its first due date, nothing moved, so it adds no days. **All due-date changes** shows it as **First due date set**. To see only those, choose **Filter**, then **Days moved**, then **First due dates**.

In **Ask**, nobody is asked about it, and it never waits for a reason in the panel or the report. In **Enforce**, **Change due date** asks for a reason every time, a first due date too.

## Does Slipwatch watch other dates, like the start date?

No. Slipwatch watches Jira's **Due date** field only. See [What works where](/reference/what-works-where/).

## Can I get an email when a due date moves?

Yes, from Jira. An admin sets it up and chooses who gets the email. See [Get an email when a due date moves](/watch/get-an-email-when-a-due-date-moves/).

## What happens to the changes of a deleted work item?

When a work item is deleted in Jira, Slipwatch deletes what it recorded about it too: its due-date changes and their reasons.

## Why can't I lock due dates?

The **Enforce** card says why:

- **Only a Jira admin can lock due dates.** A space admin can't.
- **On the Free plan, permissions can't be changed, so due dates can't be locked. Upgrade to Standard or higher. Watch and Ask work on every plan.**
- **Not available for team-managed spaces: they have no permissions to lock. Watch and Ask work as usual.**

If the button is there, but the box then says **Couldn't read FLT's permission scheme.** (with your space's key), the space may use Jira's **Default Permission Scheme**. Give it a copy of that scheme first: see [Set up Enforce](/enforce/set-up-enforce/#if-the-space-uses-the-default-permission-scheme).

## Why does Jira's history say Slipwatch changed the date?

In a space that uses **Enforce**, Slipwatch writes the new due date for you, so Jira's own history names Slipwatch. Slipwatch's report and its panel on the work item name the person who selected **Change due date**, with their reason.

## Why did the space go back to Ask?

Its due dates aren't locked anymore. The settings page says why, and for 14 days the report does too:

- A Jira admin selected **Unlock due dates**.
- In Jira's own settings, someone gave people back the permission to change due dates. Slipwatch checks every hour, then switches the space back to **Ask** by itself.
- Slipwatch's subscription ended, so Slipwatch unlocked the due dates.

If Slipwatch is paused in the space, the space goes back to **Ask** once it's switched back on. To lock due dates again, a Jira admin selects **Lock due dates**.

## Why did the space switch to Enforce by itself?

Someone took the permission to change due dates away in Jira's own settings, so nobody could change a due date in the usual way. Slipwatch noticed within the hour and switched the space to **Enforce**, so **Change due date** works. The same happens when a space starts to use the permission scheme of a locked space. If Slipwatch is paused in the space, this happens once it's switched back on. See [Set up Enforce](/enforce/set-up-enforce/#if-dates-were-locked-outside-slipwatch).

## What does Slipwatch cost, and how long is the free trial?

**Free forever for up to 10 users. Bigger teams pay $1.50 per user a month, with volume discounts.** Every user of your Jira counts.

The free trial is 30 days. If you pay for Jira monthly, Atlassian then adds Slipwatch to your next bill. If you pay for Jira yearly, someone has to order it before the trial ends. See [Free trial and subscription](/get-started/free-trial-and-subscription/).

## What happens to locked due dates if we stop paying or remove Slipwatch?

Slipwatch unlocks the due dates it locked, by itself, so people can change them again in the usual way. If it can't, a Jira admin can give the permission back in the space's permission scheme, but not on Jira's Free plan: [unlock due dates before your Jira moves to it](/enforce/unlock-due-dates/#before-your-jira-moves-to-the-free-plan).

If someone locked them in Jira by hand, Slipwatch can't unlock them. They stay locked until a Jira admin gives the permission back in the space's permission scheme. See [Free trial and subscription](/get-started/free-trial-and-subscription/#if-the-subscription-ends) and [Remove Slipwatch](/get-started/remove-slipwatch/).

## What does "Slipwatch's subscription has ended" mean?

Your site's Slipwatch subscription, or its free trial, has ended. **Slipwatch is paused on this site. Everything it recorded is kept.** But nobody can open or download the reports until a subscription starts. How to start one: see [Start again](/get-started/free-trial-and-subscription/#start-again).

In the last 7 days of a free trial, admins see when it ends, for example **Slipwatch's free trial ends on 10 Dec 2026. Without a subscription, Slipwatch then pauses, and any due dates it locked are unlocked.** See [Free trial and subscription](/get-started/free-trial-and-subscription/).

## Who can change Slipwatch's settings?

A space admin can change every setting of their own space. Three things are for a Jira admin only: **Lock due dates**, **Unlock due dates** and **Delete recorded data**. See [Who can do what](/reference/who-can-do-what/).

---

Didn't find your answer? <a href="https://morriblaze.atlassian.net/servicedesk/customer/portal/1" target="_blank" rel="noopener" aria-label="Contact support (opens in a new tab)">Contact support</a>.
