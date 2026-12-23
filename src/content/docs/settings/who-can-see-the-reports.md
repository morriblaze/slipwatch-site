---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-access, access-dialog]
title: "Who can see the reports"
# New 7 Dec 2026 (step 9). The app's Access section links here: keep this address.
# 23 Dec 2026 (the help read once more): the panel on a work item shows names to everyone who can see the work item, and the
# columns that team-level data hides are all named.
---

At first, only space admins and Jira admins can open a space's Slipwatch report. You choose who else can, and how much they see. Every space has its own list.

**Before you begin:** you need to be a space admin of the space, or a Jira admin.

## The two levels

| Level | What it shows |
|---|---|
| **Can see team-level data** | **Team totals only. Nothing about any single person.** Every report shows totals for the whole team. No number is ever shown next to a person's name: no **People** report, no **Assignee** or **Changed by** filter, and no column that names a person, such as **Changed by**, **Assignee** or **Set by**. |
| **Can see user-level data** | **Also numbers per person: who moved which date and how often.** The same reports, with the numbers by person. |

Space admins and Jira admins always see user-level data.

**On Jira's Free plan, everyone may be a space admin.** If your Jira has always been on the Free plan, Jira makes everyone an admin of every space. So everyone sees user-level data, and the choices on this page change nothing. To limit who sees what, your Jira needs the Standard plan or higher.

**These levels are only about the report.** The **Slipwatch** panel on a work item is separate: everyone who can see the work item sees there who changed each due date, and who gave each reason. Jira's own history of the work item shows who changed a date too.

**Good to know:** in some countries, HR or the works council (the staff's elected council) must agree before anyone gets user-level data.

## Let people in

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Under **Access**, select **Manage access**.

   <img src="/screenshots/settings-access.png" width="217" height="117" alt="Under Access: User-level data: space admins, Everyone else: no access, and the Manage access button, outlined.">

3. In **Add people, groups or space roles**, type at least 2 letters of a name, then choose from the list. You can add a single person, a Jira group, or a space role (for example, everyone with the role Member).
4. Beside each one you added, choose **Can see team-level data** or **Can see user-level data**. New ones start on team-level data.
5. At **Everyone else who can see this space**, choose **No access**, **Can see team-level data** or **Can see user-level data**.
6. Select **Save**.

   <img src="/screenshots/access-dialog.png" width="600" height="405" alt="The box Who can see the reports?: a search field, Priya Raman with Can see user-level data, the group delivery-team with Can see team-level data, Everyone else who can see this space with No access, and Cancel and Save.">

To take someone off the list, select **×** beside them, then **Save**.

If someone is in more than one row, for example as a person and in a group, they get the higher level.

**No longer in Jira** marks someone on the list whose account or group is gone from Jira.

## See what team-level data shows

In the **Who can see the reports?** box, select **Preview team-level data**. The report opens in a new tab, the way people with team-level data see it. A bar at the top says so. Nothing you change there is saved. Select **Exit preview** to see your own report again.

## What people without access see

They see the Slipwatch tab, but the report says **You don't have access to Slipwatch's reports in this space.** and **Ask a space admin.**

They still see the **Slipwatch** panel on every work item they can open. And in a space that uses **Ask** or **Enforce**, they still get the reason box when they change a due date.

**Next:** [Edit the reason list](/settings/edit-the-reason-list/)
