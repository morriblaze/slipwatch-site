---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [settings-enforce-card, wizard-review, wizard-done, wizard-unlock]
title: "Set up Enforce"
# Rewritten 7 Dec 2026 (step 9) from the Lock and Unlock boxes as they are today, with the message for the team.
---

Enforce locks due dates in a space. After the lock, a due date changes only through Slipwatch, and only with a reason.

**Before you begin:**

- You need to be a Jira admin. A space admin sees **Only a Jira admin can lock due dates.**
- Your Jira needs the Standard plan or higher. On the Free plan, Jira doesn't let anyone change permissions, so due dates can't be locked. **Watch** and **Ask** work on every plan.
- Enforce is not available in team-managed spaces: they have no permissions to lock. **Watch** and **Ask** work as usual there.

If your plan or your kind of space stops you, the **Enforce** card says **Not available** and tells you why.

## What the lock changes

The lock changes the space's permissions (Jira's list of who may do what) in two ways:

1. **The space gets its own copy of the permission scheme.** If the space shares its permission scheme with other spaces, or uses Jira's default one, Slipwatch makes a copy for this space only, for example **FLT - Slipwatch Enforce**, and moves the space to it. The other spaces keep the original. If the space already has a scheme of its own, Slipwatch uses that.
2. **Only Slipwatch keeps the permission to change due dates.** Jira calls this permission **Schedule issues**. Slipwatch removes it from everyone who has it.

The same permission also controls the order of work items on the space's **Board** and **Backlog**. While dates are locked, nobody can drag a work item up or down there. Moving a work item to another column on the board still works.

Nothing else changes. **Unlock due dates** puts the permission back exactly as it was.

## Lock due dates

1. In the space, go to **Space settings** > **Apps** > **Slipwatch**.
2. Under **When a due date changes**, on the **Enforce** card, select **Lock due dates**.

   <img src="/screenshots/settings-enforce-card.png" width="226" height="241" alt="The Enforce card, showing OFF, with the Lock due dates button outlined.">

3. Read what will change. Slipwatch reads the space's permission scheme first, then says exactly what it will do in this space.

   <img src="/screenshots/wizard-review.png" width="624" height="672" alt="Lock due dates in FLT: what the lock changes, in two parts, with Cancel and Lock due dates (outlined).">

4. Select **Lock due dates**. Jira may ask you once to allow Slipwatch to act on your behalf. Choose **Allow**.
5. Keep the page open. Each step gets a tick as it finishes. It takes a few seconds.
6. When the box says **Due dates in FLT are locked.**, copy the message under **Tell your team**, and send it to your team. Neither Jira nor Slipwatch tells them.

   <img src="/screenshots/wizard-done.png" width="624" height="766" alt="The last screen, Done: Due dates in FLT are locked, who locked them and when, and Tell your team, with a message to send and the Copy button, outlined.">

7. Select **Done**. The **Enforce** card now says **On**.

If a step fails, Slipwatch stops there and says what it has done so far. Until the lock finishes, the space stays as it was, on **Watch** or **Ask**. Select **Try again** to carry on from where it stopped, or **Undo changes** to give back what was removed.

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

To copy it again later: on the **Enforce** card, select **Details**, then **Copy** beside **Message for your team**.

## While dates are locked

- **Watch** and **Ask** can't be chosen.
- **Details** on the **Enforce** card shows who can change due dates, who the permission was removed from, the space's permission scheme, what else is blocked, and when Slipwatch checks.
- Slipwatch checks the lock when the settings page opens, when you select **Check now**, when someone selects **Change due date**, and every hour.
- If someone gives people the permission back in Jira, the space goes back to **Ask**. The settings page and the report say so.

## Unlock due dates

1. On the **Enforce** card, select **Unlock due dates**.
2. Read what will change, then select **Unlock due dates**.

   <img src="/screenshots/wizard-unlock.png" width="624" height="257" alt="Unlock due dates in FLT: people get the permission back and FLT goes back to Ask, with Cancel and Unlock due dates (outlined).">

People get the permission to change due dates back, exactly as before the lock. The **Due date** field works again everywhere, and the space goes back to **Ask**. The space stays on its own copy of the permission scheme.

Only a Jira admin can unlock due dates.

## If you stop paying for Slipwatch, or remove it

Slipwatch unlocks the due dates it locked, by itself. If it can't, a Jira admin can give the permission back in the space's permission scheme.

**Next:** [Change a due date when it's locked](/enforce/change-a-due-date-when-its-locked/)
