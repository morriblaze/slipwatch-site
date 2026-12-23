---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: []
title: "What Slipwatch can see and change"
# Rewritten 7 Dec 2026 (step 9), from the manifest's scopes and what the app does today.
# 23 Dec 2026 (the help read once more): the Next button opens the page that the last line names.
next:
  link: /help/faq/
  label: FAQ
prev: false
---

When Slipwatch is installed, Atlassian lists the permissions it asks for. This is what Slipwatch does with them, and what it never does.

## What it reads

- **Work items and their history.** Slipwatch reads the history of work items in your spaces and keeps the due-date changes: the old and new date, who changed it and when, and the work item's key, summary, work type and parent. It also notes when a work item finishes, and who had it, so it can tell whether it finished late.
- **People's names** ("View user profiles"). Slipwatch reads the name of whoever moves a date, gives a reason or has the work item. It never reads email addresses.
- **Groups and space roles.** Slipwatch checks which groups and space roles a person is in, so it knows whether they may open the report. It also looks up the names you type in **Manage access**.
- **Your Jira plan and permission schemes.** Slipwatch reads which plan your site is on, and each space's permission scheme, so it can say whether due dates can be locked and whether they are. If Jira refuses to give someone the permission back, Slipwatch checks whether that group, space role, field or person still exists.

## What it changes

- **Due dates, only under Enforce.** When someone selects **Change due date** in the Slipwatch panel and gives a reason, Slipwatch writes the new date to the work item. It changes no other field.
- **Permission schemes, when a Jira admin asks** ("Manage Jira global settings" and the permission to manage spaces). When a Jira admin selects **Lock due dates**, Slipwatch gives the space its own copy of its permission scheme if it shares one or uses Jira's default one, and takes the permission to change due dates away from people. **Unlock due dates** gives it back. Both run as that admin. See [Set up Enforce](/enforce/set-up-enforce/).
- **Permission schemes, by itself, in two cases.** If your subscription ends, or Slipwatch is removed, Slipwatch unlocks the due dates it locked, so people can change them again. See [Free trial and subscription](/get-started/free-trial-and-subscription/) and [Remove Slipwatch](/get-started/remove-slipwatch/).

Slipwatch never changes anything else in your Jira.

## What it keeps

Everything Slipwatch keeps stays in your site's Slipwatch installation, inside Atlassian's cloud:

- the due-date changes, the late finishes, and their reasons
- for every work item in the space: its key, summary, work type, parent, status and dates, who has it, and who had it when it finished
- each space's settings, and a record of each lock
- each person's saved views of the report page

The full list is in the [privacy policy](/privacy/#what-slipwatch-keeps).

Once a week, Slipwatch asks Atlassian whether any of the people it names have closed their account. If so, it replaces that person's name with **Former user** everywhere. See [How long it's kept](/privacy/#how-long-its-kept).

Jira also shares Slipwatch's logs with us, to help with support. A site admin can turn this off: see [Logs](/help/support/#logs).

**Next:** [FAQ](/help/faq/)
