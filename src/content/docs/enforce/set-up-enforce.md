---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-enforce-card, wizard-review, wizard-done]
title: "Set up Enforce"
# Rewritten 7 Dec 2026 (step 9) from the Lock and Unlock boxes as they are today, with the message for the team.
# 8 Dec 2026: Unlock has its own page; a lock made in Jira by hand (src/enforce/mode-rules.js, master 48fce64).
# 23 Dec 2026 (the help read once more): Slipwatch must be running in the space (a lock in a paused space was tried that day in a
# real Jira: nobody could change a date); the question at a late finish; which buttons a failed lock offers; the report's
# line stays 14 days.
# The same day, after a strict check, tried in a real Jira with the released version: a locked space with sprints (into a
# sprint, out of it, up and down, and completing a sprint with open work are refused; making or starting a sprint and moving
# to another column work); an automation still changes a locked date, one that runs as a person doesn't.
# The same day, after a second strict check, tried in a real Jira: with Due date required, a locked space refuses every new work item
# ("Due date is required."), with a date and without one; a locked service space still shows Due date on its request form, and
# refuses a request that has one. A work item can't be made straight in a sprint either.
# The same day, tried in a real Jira: on the scheme named Default Permission Scheme the lock's box can't start, in a business and in a
# software space; with Jira's own copy of that scheme it locks and unlocks. (On Default software scheme it always worked.) The
# section on it goes when the app can do it by itself. Jira's own form in a locked space: no Due date box, and it is sent.
---

Enforce locks due dates in a space. After the lock, people can change a due date only through Slipwatch, and only with a reason.

**Before you begin:**

- You need to be a Jira admin. A space admin sees **Only a Jira admin can lock due dates.**
- Your Jira needs the Standard plan or higher. On the Free plan, Jira doesn't let anyone change permissions, so due dates can't be locked. **Watch** and **Ask** work on every plan.
- Enforce is not available in team-managed spaces: they have no permissions to lock. **Watch** and **Ask** work as usual there.
- The space can't be on Jira's **Default Permission Scheme**. New company-managed business spaces start on it, and Slipwatch can't lock due dates there. Give the space a copy of the scheme first: see [If the space uses the Default Permission Scheme](#if-the-space-uses-the-default-permission-scheme).
- Slipwatch must be running in the space. If you lock due dates while it's paused, nobody can change them, not even with a reason, until someone [switches it back on](/settings/pause-slipwatch/#switch-it-back-on).
- Open the space's Slipwatch report once, and let it finish reading. Otherwise, when someone edits a work item that finished late long ago, Slipwatch may ask why.

If your plan or your kind of space stops you, the **Enforce** card says **Not available** and tells you why.

**Check your space too.** The lock affects more than changes to a due date:

- **Sprints.** While dates are locked, nobody can put a work item into a sprint or take one out, so **Ask** may fit your team better. See [What the lock changes](#what-the-lock-changes).
- **A required due date.** If **Due date** is a required field in the space, make it optional first. While dates are locked, Jira doesn't show the field when someone creates a work item, so nobody could create one.
- **Request forms.** In a service space, take **Due date** off the request forms first. While dates are locked, Jira refuses a customer's request that has a due date.

## What the lock changes

The lock changes the space's permissions (Jira's list of who may do what) in two ways:

1. **The space gets its own copy of the permission scheme.** If the space shares its permission scheme with other spaces, or uses Jira's **Default software scheme**, Slipwatch makes a copy for this space only, for example **FLT - Slipwatch Enforce**, and moves the space to it. The other spaces keep the original. If the space already has a scheme of its own, Slipwatch uses that.
2. **People lose the permission to change due dates.** Jira calls this permission **Schedule issues**. Slipwatch removes it from everyone who has it. That goes for the first date too: people create a work item without a due date, then set it in the **Slipwatch** panel.

The same permission also controls the order of work items, and sprints. So while dates are locked, nobody can:

- drag a work item up or down on the **Board** or the **Backlog**
- put a work item into a sprint, take one out, or create one in a sprint
- complete a sprint that still has open work items

Starting a sprint still works, and so does moving a work item to another column on the board. Jira's own forms, in the space's **Forms** tab, still work too, but without their **Due date** box.

**Automations and other apps can still change due dates.** The lock takes the permission from people, not from apps, and Jira's own automation counts as an app. Slipwatch records these changes under the app's name, for example **Automation for Jira**, and they wait for a reason. An automation that's set to run as a person can't change a locked date.

**Unlock due dates** puts the permission back exactly as it was.

## Lock due dates

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Under **When a due date changes**, on the **Enforce** card, select **Lock due dates**.

   <img src="/screenshots/settings-enforce-card.png" width="226" height="241" alt="The Enforce card, with the Lock due dates button outlined.">

3. Read what will change. Slipwatch reads the space's permission scheme first, then says exactly what it will do in this space.

   <img src="/screenshots/wizard-review.png" width="624" height="672" alt="Lock due dates in FLT: what the lock changes, in two parts, with Cancel and Lock due dates (outlined).">

4. Select **Lock due dates**. Jira may ask you once to let Slipwatch act on your behalf. If it does, allow it.
5. Keep the page open. Each step gets a tick as it finishes. It takes a few seconds.
6. Wait until the box says, for example, **Due dates in FLT are locked.** Then copy the message under **Tell your team**, and send it to your team. Neither Jira nor Slipwatch tells them.

   <img src="/screenshots/wizard-done.png" width="624" height="766" alt="The last screen, Done: Due dates in FLT are locked, who locked them and when, and Tell your team, with a message to send and the Copy button, outlined.">

7. Select **Done**. The **Enforce** card now says **On**.

If a step fails, Slipwatch stops there and says what it has done so far. Until the lock finishes, the space stays on **Watch** or **Ask**. But some people may have lost the permission already, and they can't change due dates now. So finish the lock, or undo it. The box offers what fits:

- **Try again** carries on from where it stopped.
- **Undo changes** gives back what was removed: in the box that opens, select **Unlock due dates**. You see it only if something was removed.
- If there is only **Close**, close the box and select **Lock due dates** again.

If you closed the box too early, the **Enforce** card says **An earlier lock didn't finish**. Select **Unlock due dates** there to give the permission back.

If Jira's words name a field with a "deprecated type", Jira doesn't accept permission rules that use that field anymore. In the space's permission scheme, replace those rules with a group or a space role, then select **Try again**. If other spaces use the same scheme, this changes it for them too.

## If the space uses the Default Permission Scheme

When you select **Lock due dates** in such a space, the box says, for example, **Couldn't read FLT's permission scheme.** Give the space a copy of the scheme, then lock. The copy has the same permissions, so nothing changes for people. You need to be a Jira admin.

1. In the space, go to **Space settings** > **Permissions**. The title of the page is the name of the scheme. If it isn't **Default Permission Scheme**, stop here: something else is wrong, so <a href="https://morriblaze.atlassian.net/servicedesk/customer/portal/1" target="_blank" rel="noopener" aria-label="Contact support (opens in a new tab)">contact support</a>.
2. In Jira's settings, go to **Work items** > **Permission schemes**. Beside **Default Permission Scheme**, select **Copy**.
3. Back in the space's **Permissions**, select **Actions**, then **Use a different scheme**.
4. Under **Scheme**, choose **Copy of Default Permission Scheme**, then select **Associate**.

Now lock due dates as [above](#lock-due-dates).

## The message for your team

This is the message, here for a space called Fleet Tracking:

> Due dates in Fleet Tracking (FLT) are now locked.
>
> You can't change a due date in the usual places anymore: the work item, the list, the timeline, bulk edit. Dates stay visible.
>
> To change a due date:
> 1. Open the work item.
> 2. On the right, open the Slipwatch panel.
> 3. Select Change due date, choose the new date and give a reason.
>
> Without a reason, the date doesn't change. Anyone who can edit the work item can do this.
>
> Dragging work items up or down on the Board and Backlog is blocked too: the same permission controls their order and their due dates.
>
> More: https://slipwatch.app/enforce/change-a-due-date-when-its-locked/

The message doesn't mention sprints. If your team plans in sprints, add a line, for example: "You can't put a work item into a sprint or take one out either."

To copy the message again later: on the **Enforce** card, select **Details**, then **Copy** beside **Message for your team**.

## While dates are locked

- **Watch** and **Ask** can't be chosen.
- **Details** on the **Enforce** card shows who can change due dates, who the permission was removed from, the space's permission scheme, what else is blocked, and when Slipwatch checks.
- Slipwatch checks the lock when the settings page opens, when you select **Check now**, when someone selects **Change due date**, and every hour.
- When someone finishes a work item after its due date, Slipwatch asks why, as it does in **Ask**. See [When work finishes late](/ask/when-slipwatch-asks-you-for-a-reason/#when-work-finishes-late).
- If someone gives people the permission back in Jira, the space goes back to **Ask**. The settings page says so, and for 14 days the report does too.

## Unlock due dates

To give people the permission back, a Jira admin selects **Unlock due dates** on the **Enforce** card. See [Unlock due dates](/enforce/unlock-due-dates/).

## If dates were locked outside Slipwatch

If someone takes the permission to change due dates away in Jira's own settings while the space is on **Watch** or **Ask**, Slipwatch notices within the hour. It moves the space to **Enforce** by itself, so **Change due date** works. The same happens when a space starts to use the permission scheme of a locked space. The **Enforce** card then says, for example, **Locked in FLT's permission scheme, not with Slipwatch.** If Slipwatch is paused in the space, this happens once it's switched back on.

Slipwatch can't unlock a lock it didn't make. To unlock it, see [Unlock due dates](/enforce/unlock-due-dates/#if-dates-were-locked-outside-slipwatch).

## If you stop paying for Slipwatch, or remove it

Slipwatch unlocks the due dates it locked, by itself. If it can't, a Jira admin can give the permission back in the space's permission scheme, but not on Jira's Free plan: [unlock due dates before your Jira moves to it](/enforce/unlock-due-dates/#before-your-jira-moves-to-the-free-plan). See [Free trial and subscription](/get-started/free-trial-and-subscription/) and [Remove Slipwatch](/get-started/remove-slipwatch/).

**Next:** [Change a due date when it's locked](/enforce/change-a-due-date-when-its-locked/)
