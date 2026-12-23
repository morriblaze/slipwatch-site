---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: []
title: "Who can do what"
# 8 Dec 2026 (the complete help). From the app (master 48fce64): src/settings/resolver.js (defineWrite: a Jira admin
# only; defineSpaceWrite: the space's admins too), the access rules (src/report), the panel (src/ask/panel), and the
# test map's table 4. Install and remove: Atlassian's own page, read 8 Dec 2026 (installing-and-managing-app-access).
# 23 Dec 2026 (the help read once more): a row for who sees the panel, and who answers the question at a late finish.
---

In Jira, a **Jira admin** looks after the whole site, and a **space admin** looks after one space. Slipwatch follows those roles.

**On Jira's Free plan, everyone may be a space admin.** If your Jira has always been on the Free plan, Jira makes everyone an admin of every space. So everyone can do there what a space admin can do. To limit that, your Jira needs the Standard plan or higher.

<div class="sentences">

| What | Who can do it |
|---|---|
| Install Slipwatch, or remove it | An organization admin or a site admin (Atlassian's rule). See [Install Slipwatch](/get-started/install-slipwatch/). |
| Open a space's Slipwatch settings | The space's admins, and Jira admins. |
| Pause or switch on, choose **Watch** or **Ask**, edit the reasons, choose what the reports count, set a target date, choose who sees the reports, **Read again** | The space's admins, and Jira admins. |
| **Lock due dates**, **Unlock due dates**, **Delete recorded data** | Jira admins only. |
| See the report | The space's admins and Jira admins, always. Anyone else only once a space admin lets them in. See [Who can see the reports](/settings/who-can-see-the-reports/). |
| See numbers per person: the **People** report, names in the reports and the files | The space's admins, Jira admins, and anyone given **Can see user-level data**. |
| See the **Slipwatch** panel on a work item, with who changed each due date and who gave each reason | Anyone who can see the work item, with or without access to the report. |
| Answer the reason box | The person who changed the date. When work finishes late, the person who finished it. |
| Add or correct a reason in the Slipwatch panel on a work item | Anyone who can see the work item. |
| Add a reason in the report | With user-level data, on any change. With team-level data, only on your own changes. |
| Change a locked due date with **Change due date** | Anyone who can edit the work item. See [Change a due date when it's locked](/enforce/change-a-due-date-when-its-locked/). |
| Save views of the report page | Everyone who can see the report. Each person's views are their own. |

</div>
