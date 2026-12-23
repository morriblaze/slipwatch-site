---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: []
title: "Remove Slipwatch"
# 8 Dec 2026 (the complete help). From the app (master 48fce64): src/enforce/removal.js (before removal Slipwatch
# unlocks the spaces it locked, in 55 seconds at most, never a lock made in Jira by hand; nothing on screen if it
# fails). Atlassian's part, read 8 Dec 2026: support.atlassian.com/organization-administration/docs/
# installing-and-managing-app-access/ (Connected apps, View app details) and developer.atlassian.com/platform/forge/
# storage-reference/hosted-storage-data-lifecycle/ (data kept for a time after removal, then deleted). No number of
# days here: Atlassian's pages give different ones, so the privacy policy gives none either (since 21 Dec 2026).
# 9 Dec 2026: the way to Connected apps is Apps, then Sites, then the site, then Connected apps in the site's menu,
# as Atlassian Administration showed it in her test site that day, and as Atlassian's own help says
# (support.atlassian.com/organization-administration/docs/managing-an-installed-app/, "View an app").
# View app details, then Uninstall (its button at the top right): seen that day.
# 23 Dec 2026 (the help read once more): a space locked in Jira by hand stays locked after the removal.
# The same day, after a strict check: the two choices for a paid app, read that day on Atlassian's page (managing-an-installed-app,
# "Uninstall an app"). Nobody has seen that screen yet: AGENTS.md, "Launch day".
# The same day, after a third strict check: a new install starts empty (seen on the clean test site on 4 Dec 2026, and Atlassian's page on app
# data says so); **Suspend app** in the words of Atlassian's page of that day.
---

**Before you begin:** Atlassian lets an organization admin or a site admin remove (uninstall) apps.

## Before you remove it

Do this while your free trial or subscription still runs. Once it has ended, nobody can download the reports or delete recorded data.

1. **Unlock due dates** in every space that uses **Enforce**. See [Unlock due dates](/enforce/unlock-due-dates/). Slipwatch also tries to unlock them by itself as it's removed, but it has less than a minute then, and no way to tell you if something went wrong. If someone locked a space's due dates in Jira by hand, Slipwatch can't unlock them, so nobody could change them after the removal. See [If dates were locked outside Slipwatch](/enforce/unlock-due-dates/#if-dates-were-locked-outside-slipwatch).
2. **Download the reports** you want to keep. See [Download and share the report](/watch/share-the-report/).
3. **Delete what Slipwatch recorded**, if you want it gone at once. In each space, pause Slipwatch, then select **Delete recorded data**. See [Pause Slipwatch in a space](/settings/pause-slipwatch/#delete-what-slipwatch-recorded). Only a Jira admin can.

## Remove it

Go to Atlassian Administration, select **Apps**, then **Sites**, then your site, then **Connected apps**. Beside Slipwatch, select **View app details**, then **Uninstall**. Atlassian's own steps are in <a href="https://support.atlassian.com/organization-administration/docs/managing-an-installed-app/" target="_blank" rel="noopener" aria-label="Atlassian's help on managing an installed app (opens in a new tab)">Atlassian's help on managing an installed app</a>.

If you pay for Slipwatch, Atlassian then lets you choose:

- **Uninstall immediately** removes Slipwatch now. You lose the rest of the subscription.
- **Suspend app** cancels the subscription at the end of the billing period. Atlassian removes Slipwatch 60 days after that. Until then, you can select **Undo suspension** on Slipwatch's details page.

## What stays, and what goes

- Your work items, their due dates and Jira's own history stay as they are.
- If the lock gave a space its own copy of the permission scheme, for example **FLT - Slipwatch Enforce**, the space keeps it.
- What Slipwatch recorded stays inside Atlassian's cloud for a while after the removal, then Atlassian deletes it. How long is Atlassian's rule: see <a href="https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/" target="_blank" rel="noopener" aria-label="Atlassian's page on app data (opens in a new tab)">Atlassian's page on app data</a>.
- If you install Slipwatch again later, it starts as new. It reads the due-date changes from Jira's history again, but the reasons and the settings don't come back.
- If you set up [emails when a due date moves](/watch/get-an-email-when-a-due-date-moves/), they go on: Jira sends them, not Slipwatch. To stop them, switch that flow off.
