---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: []
title: "Free trial and subscription"
# 8 Dec 2026 (the complete help). From the app (master 48fce64): src/licence-words.js (every sentence in bold),
# src/licence-rules.js (the trial line: its last 7 days, admins only), src/enforce/licence-check.js (locked due dates
# unlocked within the hour; paying again reads the history again; locks not put back); test map rows 5.25 to 5.28.
# 9 Dec 2026: the way to Connected apps is Apps, then Sites, then the site, then Connected apps in the site's menu,
# as Atlassian Administration showed it in her test site that day, and as Atlassian's own help says
# (support.atlassian.com/organization-administration/docs/managing-an-installed-app/, "View an app").
# The bold message above "While it's paused" is the app's own words (src/licence-words.js) and stays as the app shows it.
# 22 Dec 2026: two lines on a Jira that is paid by the year. Its facts are in order-slipwatch-if-you-pay-yearly.md.
# The app's message says it too since the version after 4.0.0, with the same link (src/licence-words.js, ENDED_LINES).
# 23 Dec 2026 (the help read once more): the price, the 30 days and who has to order stand at the top, and the link opens
# Atlassian's page about an app's bill, not the front door of its help. Read that day on Atlassian's own pages:
# www.atlassian.com/licensing/purchase-licensing (30 days free; paid monthly, the app goes on the next bill unless somebody
# deactivates it; paid yearly, a quote and an order), understand-billing-for-cloud-apps (every user of Jira on the site
# counts), cancel-a-subscription. The price line is agreed word for word. It stands in the FAQ and on the front page too:
# AGENTS.md, "Launch day", step 3.
# The same day, after a third strict check, from Atlassian's own pages of that day: in its newer billing pages only a billing admin can
# reactivate a subscription; deactivating can end a trial at once.
---

**Free forever for up to 10 users. Bigger teams pay $1.50 per user a month, with volume discounts.**

Every user of your Jira counts, not only the people who use Slipwatch. [See the price for your number of users](/#price).

The first 30 days are a free trial. After that:

- **With up to 10 users**, Slipwatch stays free.
- **If you pay for Jira monthly**, Atlassian adds Slipwatch to your next bill. There's nothing to order.
- **If you pay for Jira yearly**, someone has to order Slipwatch before the trial ends. With up to 10 users, ask Atlassian whether you still have to. See [Order Slipwatch if you pay for Jira yearly](/get-started/order-slipwatch-if-you-pay-yearly/).

Atlassian bills for Slipwatch, as for every app in its Marketplace. How it works out the bill: <a href="https://support.atlassian.com/subscriptions-and-billing/docs/understand-billing-for-cloud-apps/" target="_blank" rel="noopener" aria-label="Understand billing for Marketplace apps (opens in a new tab)">Understand billing for Marketplace apps</a>.

## Before the trial ends

In the trial's last 7 days, Jira admins and space admins see a line on the report and on the settings page, for example **Slipwatch's free trial ends on 10 Dec 2026. Without a subscription, Slipwatch then pauses, and any due dates it locked are unlocked.** Nobody else sees it.

- **If you pay for Jira monthly** and want to keep Slipwatch, you don't have to do anything.
- **If you pay for Jira yearly**, don't wait for this line. Slipwatch doesn't go on your bill by itself: someone has to order it, and that takes time.
- **If you don't want to keep Slipwatch**, cancel it before the trial ends. See <a href="https://support.atlassian.com/subscriptions-and-billing/docs/cancel-a-subscription/" target="_blank" rel="noopener" aria-label="Atlassian's help on deactivating a subscription (opens in a new tab)">Atlassian's help on deactivating a subscription</a>. First [download the reports](/watch/share-the-report/) you want to keep: cancelling can end the trial at once, and then nobody can open or download them.

## If the subscription ends

When the trial ends without a subscription, or the subscription stops, every Slipwatch page shows one message:

**Slipwatch's subscription has ended**<br>
**Slipwatch is paused on this site. Everything it recorded is kept.**<br>
**A site admin can start it again in Atlassian Administration, under Apps, then Sites, then your site, then Connected apps. If you pay for Jira yearly, someone has to order it instead.** [How to order Slipwatch](/get-started/order-slipwatch-if-you-pay-yearly/)

While it's paused:

- Nothing new is recorded, and nobody is asked for a reason.
- The report, the panel on each work item and the settings page show this message instead. So nobody can open or download a report, or delete recorded data, until a subscription starts. To have everything deleted, [remove Slipwatch](/get-started/remove-slipwatch/).
- Due dates that Slipwatch locked are unlocked within the hour, so people can change them again. The settings page tells admins, for example **Slipwatch has unlocked due dates in FLT, so people there can change them again.**
- Due dates locked in Jira by hand stay locked: Slipwatch didn't lock them, so it can't unlock them. The settings page names the space and links to its permission scheme, where a Jira admin can give **Schedule issues** back.

## Start again

A site admin starts Slipwatch again in Atlassian Administration: select **Apps**, then **Sites**, then your site, then **Connected apps**. If that doesn't work, ask a billing admin: they can reactivate a subscription. See <a href="https://support.atlassian.com/subscriptions-and-billing/docs/reactivate-a-subscription/" target="_blank" rel="noopener" aria-label="Atlassian's help on reactivating a subscription (opens in a new tab)">Atlassian's help on reactivating a subscription</a>.

If you pay for Jira yearly, someone has to order it instead: see [Order Slipwatch if you pay for Jira yearly](/get-started/order-slipwatch-if-you-pay-yearly/).

Don't remove Slipwatch and install it again instead: the reasons and the settings would be gone.

Within the hour, Slipwatch reads the history of every space that isn't paused, so the dates that moved meanwhile appear. They come without reasons: nobody was asked. Everything recorded before is still there. A space made meanwhile is read when someone first opens its report.

Locks don't come back by themselves. To lock due dates again, a Jira admin selects **Lock due dates**. See [Set up Enforce](/enforce/set-up-enforce/).
