---
title: "Privacy policy"
description: "What Slipwatch and slipwatch.app keep, where it's kept, and who can see it."
# Written from what the app does (December 2026), and checked against UK and EU data protection law (GDPR Articles 13, 14
# and 21; Data Protection Act 2018, section 164A, on complaints) and Atlassian's pages: the Forge Data Processing Addendum,
# data residency (the stored data moves with the site; the logs can't be pinned to a place), the hosted storage lifecycle
# (no single number of days after removal, so none here) and the Marketplace Partner Agreement (8.4 e).
# "Counting visits" (22 Dec 2026): UK law (PECR, Schedule A1, paragraph 5) lets a website count visits without a consent
# box if it tells its visitors and lets them say no. What it says comes from Cloudflare's pages on Web Analytics and its
# customers' data processing addendum. The button is public/count.js: change the two together.
# Change it together with dpa.md.
---

Last updated: 22 December 2026

This policy covers Slipwatch™, an app for Jira Cloud, and this website. Both are made by Morriblaze Ltd, a company registered in England and Wales (company number 16410763). Its registered office is 82A James Carter Road, Mildenhall, IP28 7DE, United Kingdom. Questions about privacy go to support@slipwatch.app.

## In short

- Slipwatch runs on Atlassian's own cloud. It has no servers of its own, and it sends nothing outside Atlassian's cloud.
- It keeps what it needs to show how due dates moved and why: which work item, who changed the date, when, by how many days, and the reason, if someone gave one.
- We don't see your Slipwatch data. The only thing we see is the app's logs, described below.
- We don't sell data, and we don't use it for ads. This website counts visits, without cookies, and you can [say no](#counting-visits). The few companies that help us are [named below](#who-helps-us-and-where).

## What Slipwatch keeps

For each due-date change in the spaces Slipwatch runs in:

- the work item's key, summary and work type, and its parent, such as an epic
- the old and the new due date, when the date changed, and by how many days
- who changed it: their Atlassian account ID and display name
- who had the work item at that moment: account ID and display name

For each work item in those spaces:

- its key, summary, work type and parent
- its status (to do, in progress or done), when it was created and when it finished
- its due date today, and its first due date
- who has it today, and who had it when it finished: account ID and display name

For each work item that finished after its due date: the dates, how many days late it was, who finished it and who had it then (account ID and display name).

When someone gives a reason in Slipwatch, for a date change, a late finish or a moved target date, Slipwatch keeps the reason, anything they typed with it, who gave it (account ID and display name) and when. Every version of a reason is kept: nothing is overwritten.

For each space, Slipwatch keeps its settings:

- whether Slipwatch is running or paused, which mode it uses (**Watch**, **Ask** or **Enforce**), the list of reasons and the report settings
- the target date, if someone set one: who set it and when, and every move of it, with its reason
- who can see the reports: the people (account ID and display name), groups and space roles an admin added

For each person who uses the report: the views they saved (their own filters and layout). These hold account IDs, not names.

When a Jira admin locks due dates, Slipwatch keeps a record of what it changed in the space's permission scheme, so that **Unlock due dates** can give back exactly what it took: who lost the permission to change due dates (groups and space roles by name, people by account ID), who locked and unlocked (account ID), and when.

For each person it names, Slipwatch keeps when it last read their name from Jira and when it last asked Atlassian about their account (see "How long it's kept").

Names are kept as plain text, as Jira shows them. Slipwatch keeps no profile pictures and no email addresses.

## What Slipwatch changes in Jira

- **Due dates, only in spaces that use Enforce.** When someone changes a due date in the Slipwatch panel and gives a reason, Slipwatch writes the new date to the work item.
- **Permission schemes, when a Jira admin asks.** **Lock due dates** takes the permission to change due dates away from people in a space. If other spaces share the space's permission scheme, Slipwatch first gives the space its own copy. **Unlock due dates** gives the permission back.
- **Permission schemes, by itself, in two cases.** When your subscription ends, or Slipwatch is removed, Slipwatch gives back the permission it took away.

Slipwatch changes nothing else in your Jira.

## Where it's kept

Inside your Jira site's Slipwatch installation, in storage that Atlassian runs for apps like Slipwatch. Atlassian encrypts it and keeps it in the same location as your Jira site's data. So the country depends on your Jira site: an organization admin can see it in Atlassian Administration, under **Data residency**. If your Jira site's data moves to another location, Slipwatch's data moves with it. Slipwatch has no other storage.

This covers everything under [What Slipwatch keeps](#what-slipwatch-keeps). It doesn't cover the app's logs: Atlassian keeps them, and may keep them in another country.

## Who can see it

- **People in your Jira:** at first, only space admins and Jira admins can open a space's Slipwatch report. They choose who else can, and whether those people see team totals only or numbers for each person. Anyone who can open a report can download it as a file. Separately, anyone who can see a work item can open its Slipwatch panel, which lists that work item's due-date changes: who changed the date, when, and the reasons given.
- **Your admins:** space admins and Jira admins can change Slipwatch's settings in a space and pause it there. Only a Jira admin can delete everything Slipwatch recorded for a space.
- **Us:** we don't see your Slipwatch data. Atlassian shows us the app's logs for 30 days, so we can find and fix faults. The logs can include Atlassian account IDs, space and work item keys, and the names of groups, space roles and permission schemes. Slipwatch doesn't write people's names or reasons to them. A site admin can turn off our access to the logs: see [Logs](/help/support/#logs).
- **Atlassian:** Slipwatch and its data live in Atlassian's cloud, and Atlassian processes the data for us. Atlassian's own privacy policy covers that. The companies Atlassian uses are on [Atlassian's sub-processors page](https://www.atlassian.com/legal/sub-processors).

## How long it's kept

- While Slipwatch is installed, it keeps the record, so the report can show the whole history.
- When a work item is deleted in Jira, Slipwatch deletes what it kept about it.
- Once a week, Slipwatch asks Atlassian about every person it names. When Atlassian says an account is closed, Slipwatch replaces that person's name with "Former user" in every place it keeps the name. Text that people typed, such as work item summaries and comments, stays as written. The account ID stays, so the record of changes stays whole.
- When a space is paused, its record stays. A Jira admin can delete it: see [Pause Slipwatch in a space](/settings/pause-slipwatch/#delete-what-slipwatch-recorded).
- When your subscription or free trial ends, Slipwatch pauses on your whole Jira site and its pages close. The record stays, but until a subscription starts, nobody can open or download the reports, or delete recorded data. So download or delete what you need before it ends. To have everything deleted after that, remove Slipwatch.
- When Slipwatch is removed, Atlassian keeps its data for a while, then deletes it. How long is Atlassian's rule: see [Atlassian's page on app data](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/). To have the record of changes and reasons gone at once, a Jira admin can delete it in each space before removing Slipwatch.
- Atlassian keeps the logs for 30 days.

## Who decides, and why

Your organization decides to install Slipwatch and how to use it. So for the data Slipwatch keeps in your Jira site, your organization is the controller (the one who decides why and how the data is used). Morriblaze Ltd is the processor: Slipwatch handles the data only to do its job for your organization. Morriblaze Ltd, not Atlassian, is responsible for how Slipwatch handles it. Atlassian runs Slipwatch and its storage for us, as our sub-processor. Our [data processing agreement](/dpa/) sets this out. It applies from the moment your organization installs Slipwatch, with no signature needed.

A record of due-date changes is only useful if it shows who moved each date, so Slipwatch keeps names and account IDs.

For the logs, support requests, emails, subscription details and visits to this website, Morriblaze Ltd is the controller. We use them only to keep Slipwatch working, to answer you, to look after your subscription and to make this website better. The law lets us do that because we have a legitimate interest in running and supporting Slipwatch and its website. The logs come from your Jira site, and the subscription details come from Atlassian.

## Subscriptions

When your organization subscribes through the Atlassian Marketplace, Atlassian handles the payment. Atlassian shares the subscription's details with us, including the billing and technical contacts your organization gave Atlassian. We use them only for the subscription, for support, and to tell you about something that affects your use of Slipwatch. We keep them while your organization subscribes. After that they stay in our business records, which UK law makes us keep for 6 years after the end of the financial year they belong to.

## This website

slipwatch.app sets no cookies. It remembers four things, only in your own browser: whether you chose the light or dark look, whether you told us not to count your visits and, until you close the tab, how you left the menu and what you tried on the front page (the dates you moved, the reasons you picked and the reports you opened). To make it forget the look, choose **Auto**, or clear this site's data in your browser. GitHub hosts the site and keeps a log of visitors' IP addresses for security. GitHub's privacy statement covers that.

### Counting visits

We count visits to this website, to see which pages people read and what to make better. Cloudflare counts them for us with its tool Web Analytics, which sets no cookies.

When you open a page, your browser tells Cloudflare which page it is, which page you came from, how fast it loaded, how much memory it took, and which browser, system and type of device you use. Cloudflare works out your country from your IP address, and leaves the address out of the count.

Cloudflare keeps these records for 7 days, then only some of them. We see totals for the last six months, such as how many visits a page had. They don't show who you are, and Cloudflare promises not to follow you from website to website.

Cloudflare also keeps records of the traffic on its own network, which can include your IP address, to run it, keep it safe and improve its services. <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener" aria-label="Cloudflare’s privacy policy (opens in a new tab)">Cloudflare's privacy policy</a> covers that.

You can say no at any time. Your answer is kept in this browser only, until you clear this site's data. Some browsers, such as Safari, forget it after a week without a visit here. Then say no again.

<div class="count not-content" data-count>
<p role="status">If no button shows here, your browser blocks our counter, and your visits aren’t counted.</p>
<button type="button" hidden></button>
</div>

## If you contact us

Our support desk runs on Atlassian's Jira Service Management. What you send us there, with your name and email address, is kept there so we can answer you. If you email us, we keep your email for the same reason. You choose what you send us, but without an email address we can't answer you. We keep support requests and emails for 3 years after the last message, then delete them.

## Who helps us, and where

A few companies help us with the logs, support requests, emails, subscription details and visits to this website. They handle them only for us, apart from the records Cloudflare keeps of its own network:

- **Atlassian** keeps the app's logs and runs our support desk.
- **IONOS** and **Microsoft** run our email. Microsoft also keeps our files.
- **Anthropic** runs Claude, the AI assistant we use to read support requests and draft replies. A person reads every reply before it's sent.
- **Cloudflare** counts visits to this website.

We give the data to nobody else, unless a law makes us.

Some of these companies handle data outside the UK and the EU, mainly in the United States. Our contracts with them hold the safeguards the law asks for: the standard contract terms approved in the UK and the EU, or the Data Privacy Framework. Email us if you'd like a copy.

## Your rights

Under UK and EU data protection law, you can ask for a copy of the personal data held about you. You can also ask to have it corrected or deleted, or to limit how it's used.

**You can object.** Where we use your personal data because of our legitimate interest (the logs, support requests, emails, subscription details and visits to this website), you can object at any time. Email support@slipwatch.app. To stop us counting your visits, press the button under [Counting visits](#counting-visits).

Slipwatch's data sits in your organization's Jira site, and your organization decides how it's used. So for that data, start with your Jira admin. We'll help them. For everything else, email support@slipwatch.app. We answer within one month.

**Complaints.** If you think we handled your personal data wrongly, tell us at support@slipwatch.app. Within 30 days we'll confirm that we have your complaint. We'll look into it without delay and tell you the outcome. You can also complain to the UK's data protection regulator, the Information Commission (ICO), at [ico.org.uk](https://ico.org.uk) or, in the EU, to the data protection authority of your country.

## Changes to this policy

If this policy changes, the new version goes on this page with a new date at the top. If the change is important, we'll also tell the contacts your organization gave Atlassian for Slipwatch.
