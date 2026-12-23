---
# The screens this page shows. Readers never see this list. When a screen changes,
# search the help for its name to find the pages to update. Screenshot files use
# the same names, for example report-empty.png.
screens: [jira-automation-trigger, jira-automation-email]
title: "Get an email when a due date moves"
# New 22 Dec 2026. Every step is Jira's own automation, not Slipwatch's, tried that day on Jira's Free plan: one real
# email (it came after 7 seconds), and the flow's own log in a company-managed, a team-managed and a locked (Enforce)
# space, for a later date, an earlier one, a first date, a cleared date, a bulk change, a change made with Change due
# date, and a date moved by another flow: nothing with Jira's usual setting, a run with the setting named under Good to
# know. One flow for several spaces: tried with two test spaces, it wrote its line in the log for both; a new flow made in
# Global administration starts with Scope on Global, which is every space.
# Start date and due date moved in one edit, as a bar dragged on the timeline does, and the summary with the due date:
# {{fieldChange}} held the due date's change every time, although Atlassian's page on smart values says it holds the first
# field of an edit. {{#changelog.duedate}} is no way out: inside it, the days come out empty.
# Not tried: a date changed on a transition's screen.
# Atlassian's pages, read the same day. support.atlassian.com/cloud-automation/docs/: how-is-my-usage-calculated (steps
# per plan, what counts as a step), permissions-required-for-jira-cloud-automation-rules (space admins, how a Jira admin
# stops them, flows for several spaces), jira-automation-triggers (create, edit, transition, assign).
# atlassian.com/licensing/usage-based-pricing (when the steps run out: a paid plan goes on and pays for more, unless an
# admin switched that off). atlassian.com/software/jira/pricing (Free: 100 emails a day for the whole site).
# In British English, Jira says "Send customised email".
# Plain text on purpose: Jira's rich text box turns the pasted parts in double brackets into code, and they break.
# The pictures are Jira's own panel, from a draft flow in our test space.
# 23 Dec 2026: the condition in step 5, tried twice that day in company-managed test spaces. A first due date runs nothing and uses
# no steps; a moved date and a cleared one run the flow. A new or changed flow does nothing for up to a minute: nothing after 13 and 26
# seconds, an email after 34 and 47.
---

**Before you begin:**

- Jira sends these emails, not Slipwatch, so they don't say why the date moved. You set up one flow in each space you want emails from. A flow is a rule that Jira follows by itself. A Jira admin can also make [one flow for several spaces](#good-to-know).
- You need to be a space admin or a Jira admin. A Jira admin can stop space admins from making flows: if you can't make one, ask them.
- **On Jira's Free plan**, you get 150 automation steps a month for all your flows together. Each email takes 2, so that's 75 emails if you have no other flows. When the steps run out, the emails stop until you get next month's steps. Jira also sends at most 100 emails a day, its own notifications included, and then none until the next day.
- **On a paid plan**, you get 400 or more automation steps a month for each user, and each email takes 2. When they run out, the emails usually go on, and Atlassian charges for the extra steps. See <a href="https://support.atlassian.com/cloud-automation/docs/how-is-my-usage-calculated/" target="_blank" rel="noopener" aria-label="Atlassian's page on steps (opens in a new tab)">Atlassian's page on steps</a>.

## Set it up

1. Open the space, then go to **Space settings** > **Automation**.
2. Select **Create flow**, then **Create from scratch**.
3. Under **Add a trigger**, choose **Field value changed**.
4. Under **Fields to monitor for changes**, choose **Due date**. Leave **Change type** as it is. Under **For**, choose **Edit work item** and **Transition work item**, so a new work item doesn't send an email.

   <img src="/screenshots/jira-automation-trigger.png" width="451" height="367" alt="Jira's panel Field value changed. Two parts are outlined: Fields to monitor for changes, with Due date, and For, with Edit work item and Transition work item.">

5. Select **Add condition**, then **{{smart values}} condition**, so a first due date doesn't send an email. Under **First value**, paste this:

   ```text wrap
   {{fieldChange.from}}
   ```

   Under **Condition**, choose **does not equal**. Leave **Second value** empty.

6. Select **Next**, then **Action**. Search for **email** and choose **Send customized email**.
7. Under **Email name**, type **Due date moved**. The people who get the email don't see this name.
8. Under **Recipient(s)**, choose who gets the email: type an address and press Enter, or choose from the list, for example **Reporter**.
9. Leave **From** as it is. Under **Subject**, paste this:

   ```text wrap
   Due date moved: {{issue.key}} {{issue.summary}}
   ```

10. Scroll back up and select the **Content** tab. Under **Content format**, choose **Plain text**. Under **Content**, paste this:

    ```text wrap
    {{initiator.displayName}} moved the due date of {{issue.key}} {{issue.summary}}.

    Old date: {{fieldChange.from.toDate.mediumDate|"none"}}
    New date: {{issue.duedate.mediumDate|"none"}}
    Days moved: {{fieldChange.from.toDate.diff(issue.duedate).days|"-"}}

    See or add the reason in the Slipwatch panel:
    {{issue.url}}
    ```

    Jira fills in every part in double brackets, for example the name and the dates.

    <img src="/screenshots/jira-automation-email.png" width="451" height="411" alt="The Content tab of Jira's email settings: Content format, outlined, is set to Plain text, and the pasted text stands under Content.">

11. At the top, select the name that starts with **Untitled flow**, type a name you'll recognize, and select **✓**.
12. Select **Enable**. Jira says **Flow added and running**.

To try it, wait a minute, then move the due date of a work item that already has one. The people you chose usually get the email within a minute, from an address that starts with **jira@**. If it doesn't come, look in the spam folder. Then open **Automation** > **Audit log**: it lists each time the flow ran, and says what went wrong.

## What the email says

For example:

> **Due date moved: APP-12 Fix login timeout**
>
> Tom Lindqvist moved the due date of APP-12 Fix login timeout.
>
> Old date: Feb 2, 2027<br>
> New date: Feb 16, 2027<br>
> Days moved: 14
>
> See or add the reason in the Slipwatch panel:<br>
> <span>https:</span>//yourcompany.atlassian.net/browse/APP-12

- A minus sign means the date moved earlier, for example **-3**.
- **none** as the new date means someone cleared the due date. **Days moved** then shows only **-**. When someone sets a date again after that, no email comes.

## Good to know

- **To see why a date moved**, open the link in the email. On the right, open the **Slipwatch** panel: it shows the reason, or lets you add it.
- **If someone moves many dates at once**, Jira sends one email for each work item.
- **In a space that uses Enforce**, the email names Slipwatch, because Slipwatch writes the new date for you. The panel shows who moved it.
- **A date moved by another flow** sends no email. To get those too, open your flow and select **Edit**. Go to **⋯** > **Settings**, choose **Allow other automations and user actions to trigger this flow**, and select **Update flow**. Those emails usually say that **Automation for Jira** moved the date.
- **One flow for several spaces:** on the **Automation** page, a Jira admin selects **Global administration** and follows steps 2 to 11 there. Before step 12, go to **⋯** > **Settings**, choose **Multiple spaces** under **Scope**, and pick them under **Spaces**. Otherwise the flow runs in every space.
- **To stop the emails**, go to **Space settings** > **Automation** and switch the flow off under **Enabled**.
