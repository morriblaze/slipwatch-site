# slipwatch-site

The website at slipwatch.app: the front page and the help pages for Slipwatch. Built with
Starlight (Astro). The project's brain is Joanna's Obsidian vault, not this folder.

## Rules

- **This repository is public.** Never copy anything from `C:\Dev\slipwatch` (the app's code,
  which stays private) into it.
- **No cookies, no trackers, and no scripts or fonts loaded from other sites.** One exception: Cloudflare's visit
  counter (see "How visits are counted").
- **Every line on the site is a promise to customers.** Do not add claims.
- Nothing is pushed or published without Joanna's go.

## How the help pages work

- **Read `WRITING.md` before writing or changing any page.** It holds the writing and screenshot
  rules from Joanna's review.
- Pages live in `src/content/docs`. The menu and its order are in `astro.config.mjs`.
- "Support", in both footers and in the menu, opens the support portal in a new tab: its address is in `src/support.mjs`.
- Each page starts with `screens:`, the list of screens it shows. Readers never see it. When a
  screen changes, search for its name to find the pages to update.
- Screenshots live in `public/screenshots`, each named after its screen: PNG at double size,
  placed with an `<img>` tag at half that size (rules in `WRITING.md`). Not in `src/assets`, whose
  image step re-saves them as WebP (found 2026-10-12).
- A page with `draft: true` shows in the preview but is left out of the public site and its
  menu. Delete that line when the page is written.
- **Help that goes when the app changes** (23 Dec 2026). Two things stand in the help only because of how version 4.1.0
  works. When a new version no longer needs them, take them out everywhere in one go:
  - *Open the report before Ask or Enforce* (else Slipwatch may ask about old dates): `ask/turn-on-ask.md` ("Before you
    begin", and the line "Every space has its own settings"), `enforce/set-up-enforce.md` ("Before you begin"),
    `watch/how-slipwatch-reads-history.md` ("Open the report before..."), `start-here.md` (step 3), `help/faq.md` ("Why
    does Slipwatch ask about a date I moved long ago?", and its link at the top) and
    `ask/when-slipwatch-asks-you-for-a-reason.md` (the last line of "Good to know").
  - *Jira's Default Permission Scheme can't be locked*: `enforce/set-up-enforce.md` ("Before you begin", the section
    "If the space uses the Default Permission Scheme", and in "What the lock changes" the words "Default software
    scheme"), `help/faq.md` ("Why can't I lock due dates?", the last paragraph) and `reference/what-works-where.md`
    ("Software, business and service spaces").

## How visits are counted

- **Cloudflare Web Analytics** counts visits, without cookies (Joanna, 22 Dec 2026). The numbers are in the company's
  Cloudflare account, under Web analytics.
- **`public/count.js`** is on every page and is the only place that loads Cloudflare's script. It counts people on the real
  website only: no preview, no browser that a program drives (our own checks), nobody who said no, and no browser that asks
  websites not to track its owner. The privacy page itself is never counted.
- **It needs no consent box as long as three things stay true** (UK law, PECR, Schedule A1, paragraph 5): the privacy page's
  part "Counting visits" tells visitors what is sent, to whom and for how long; its button "Don't count my visits" works and
  stops everything; and the line "We count visits, without cookies. You can say no." stands at the bottom of every page.
- So change `count.js` and "Counting visits" (`src/content/docs/privacy.md`) together. Counting anything more, or a second tool
  such as Google Analytics, can need a consent box: check the law first, and ask Joanna.
- **One page opened is one message.** Cloudflare's script would send a second one when a visitor leaves (how fast the page
  answered clicks, and which part was clicked), and the privacy page doesn't tell of it. So after the first message
  `count.js` takes the script's settings away and asks the browser to refuse any other (a Content-Security-Policy line, added
  to the page at that moment), also from a later version of the script. From then on the page can ask only slipwatch.app for
  data: think of that before adding something that talks to another website.
- **The check:** `count.mjs` in the vault's `Claude Operations/Website front page` tries all of this in Chrome, Firefox and
  Safari's engine, on a built copy, with the script Cloudflare gives out that day, and names anything in the message that
  visitors aren't told. Run it before every change of the website goes online: Cloudflare can change its script at any time.

## How the front page works

- The page is `src/pages/index.astro`, with its own look in `src/front/front.css`. The help pages keep Starlight's.
- **The parts, in order**: the first screen (`.hero`, with the film, `#film`), the problem (`.problem`), how it works with the calendar card
  (`#how-it-works`), the seven reports (`#reports`), the first date (`.hide`), the three levels (`#levels`), the free
  trial (`#trial`), the price (`#price`), questions and answers (`#questions`), the ending (`.close`). The bar's links
  and the links inside the page use these names.
- **`MARKETPLACE`**, at the top of `index.astro`, is Slipwatch's address on the Atlassian Marketplace. Every "Try it
  free" leads there. These links are written `{...SHOP}`: they open in a new tab, so the website stays open behind the
  shop (Joanna, 22 Dec 2026), and carry "(opens in a new tab)" in their name (`aria-label`). The page is written for an
  app that is on sale.
- **Launch day**, in this order:
  1. Open the address in `MARKETPLACE`: it must show Slipwatch's listing to somebody who is not signed in.
  2. In the help, delete the first line of `src/content/docs/get-started/install-slipwatch.md` ("Slipwatch is not on
     the Atlassian Marketplace yet. These steps work from the day it is."). The front page's link "How to install it"
     leads there.
  3. Read the price on the listing and compare every price line on the page with it: "FREE forever for up to 10 users"
     on the first screen, the part `#price` (its headline "30 days free." and the price line under it, "Free
     forever for up to 10 users. Bigger teams pay $1.50 per user a month, with volume discounts.", the bill's
     sums in the page's last script, `bands`: free up to 10; $1.50 for each of the first 100 users, $1.00 for users 101
     to 250, $0.50 for users 251 to 1,000, $0.30 for users 1,001 to 2,500, $0.20 for users 2,501 to 5,000, $0.15 for
     every user above 5,000; the line under the bill, "$1.50 for each of your ... users.", above 100 users "That is ...
     per user."; the line "Every user above 100 costs less."), "Day 30" in the trial, the answer "What happens after the
     30 days?" ("$1.50 per user a month, with volume discounts") and the email to the Jira admin (`note`, "at most
     $1.50"). The help says the price too, in the same words: `get-started/free-trial-and-subscription.md` (its first
     line) and `help/faq.md` ("What does Slipwatch cost, and how long is the free trial?"). The film's last picture says
     "Free forever for up to 10 users. Bigger teams: 30-day free trial.": if that changes, the film is made again.
  4. Open the help page `order-slipwatch-if-you-pay-yearly.md`, and try its two links that need the listing: "Slipwatch's
     prices" must open the listing's Pricing tab, with **Annually** on it, and Atlassian's form must find Slipwatch under
     "Which apps do you want to include in your quote" (look only, send nothing).
  5. Install Slipwatch from the shop on the clean test site and copy the lines of Atlassian's permission screen word for
     word. `help/what-slipwatch-can-see-and-change.md` names only two of them: put each line beside the paragraph that
     explains it. From the real screen, never from memory.
  6. On the same clean site, once the app is paid for or its trial is over, look at Atlassian's own screens under
     **Connected apps** and under Billing (**Subscriptions**, **Inactive**, **Reactivate**), also as a site admin who isn't a
     billing admin: who can start Slipwatch again, and what they select (`get-started/free-trial-and-subscription.md`,
     "Start again", stops at **Connected apps** and names a billing admin as the other way), and the two choices
     when a paid app is removed (`get-started/remove-slipwatch.md`, "Remove it", takes them from Atlassian's page).
- **The price answers two questions a first reader had** (22 Dec 2026). Free for a month or for good? "Forever": on
  the first screen, under the price's headline, beside the big "Free", on the trial's day 30 and in the questions. Why
  do 11 users cost $16.50? Under the bill: "$1.50 for each of your 11 users." Keep both answers when the words change,
  and keep them friendly: "you pay for all of them, the first 10 too" read like a warning. Not "Then $1.50" after the
  free line: that reads as if the first 10 stay free. Not "or less": "with volume discounts" is what buyers know. Say
  "users", not "a team of up to 10": every user of the Jira counts, not one team.
- **The number of users has a box and a slider** (Joanna, 22 Dec 2026: "add a box to type in the team size"), always in
  step. The box takes any number from 1 to 100,000, where our price list ends. The slider ends at 1,000: it goes one user
  at a time up to 100, then 25 at a time, so a typed number between two of its places puts it on the nearest one, and a
  bigger one at its end. The bill is always the typed number's. In the box only digits count ("1,500" and "1 500 users"
  are 1500), a click marks the whole number, and while it is empty the last bill stays. With scripts off both are hidden,
  the hint about the box too, and "25 users" stands in their place. A long bill ("$1,125.20") gets smaller letters, by
  its number of signs (`--signs`), in a line of the same height. Nothing typed is kept or sent anywhere.
- **The privacy page** (`src/content/docs/privacy.md`) names everything the site remembers in the visitor's browser:
  the light or dark look, a no to counting visits, the menu, and what the visitor tried on the front page (see "Coming
  back" below). Before the front page keeps anything more, add it there and put that day's date in the page's "Last
  updated" line.
- **Words.** The page calls a work item a "task". Inside the seven reports the words are the app's own ("work items").
  "Slipwatch™" carries the mark only in the first sentence under the headline.
- **The first screen** is the headline, one sentence, two links, the free line and the film, all in one window: a laptop's of
  1366 by 650 or 1280 by 600, 1024 by 768, and a phone of 390 by 844. The headline's size follows the window's height (`vh`)
  as well as its width (`--h1`), and so does the film's width. From 960 px the film stands on the right, under the
  headline's first line and beside "And why?" (that second line is never wider than two fifths of the page). Below 960 px it
  stands under the words. The lock stays off the first screen: it needs Jira's Standard plan or higher and a company-managed
  space, and the free price stands there.
- **The film** (`#film`, on the first screen since 24 Dec 2026). It took the place of three cards ("Tom moves a due date.",
  "Slipwatch asks why.", "You know what to fix first."), because it tells the same three steps with the app's real screens.
  - **Before the press** a silent cut of it moves, once, for 15 seconds: from "Tom moves the date." to "That is what you fix
    first.", where it rests. It moves only while it is in the window, and a small button in the corner stops it. The first
    script sets `data-film="moves"` unless the visitor asked for less movement or to save data; then, and in a browser that
    lets nothing move by itself (an iPhone that saves its battery), one still picture stands there: the box that asks why.
  - **The press.** The whole picture is the button; "See how it works" does the same. The words "Play with sound 0:47" hang on
    the picture's lower edge and hide no words of it at any size (`cqw`). The button is white, not peach: peach is for trying the
    app. Until the film's first picture has come, everything stands as it was and the button's triangle beats. Then the whole
    film plays from its beginning, with its voice, and the browser's own controls take over: stop, sound, captions, the full
    screen. Sound never starts by itself.
  - **From 960 px on the film takes the whole first screen** (`.hero.on`), so its own title stands in place of the page's
    headline and not beside it. The words keep their room, unseen. The cross, Escape and the film's end give the page back. On a
    narrower window it plays where it stands, right under the bar. After the cross or Escape the silent cut goes on; after the
    film's own end it rests on its last picture, so nothing moves beside the trial's button.
  - **With scripts off** the whole film stands there with its controls from the start: the copy inside `<noscript>`.
  - **"AI voice. No human performer is depicted."** stands in the film's own picture, small and soft in the upper right corner, for its first
    five seconds and again at its end, with the app's name: there no player's button and no caption covers it (Safari puts
    buttons of its own into the very corners, so the line keeps away from the edge), and it goes into the full screen too. Where
    the film is small (a window under 1024 px wide or under 608 px high) or scripts are off, that line is too small to read, so
    the same words stand under the film as well, all the time (`.voice`). The voice is a computer's and sounds like a person.
    California's law on adverts (Business and Professions Code, section 17610, from 1 January 2027) and the European Union's AI
    Act (Article 50) ask for such words: easy to see, there when the film starts, and once more for people who skip its start.
    The second sentence is one of California's own two: it stays word for word. Every film with such a voice gets the line, in
    its picture.
  - **The files** in `public/front`: `film.mp4` (1920 by 1080, with its voice) and `film.vtt` (the captions) are fetched only
    after the press; `film-quiet.mp4`, for a phone `film-quiet-small.mp4` (the silent cut), only after the page has loaded;
    `film-first.webp` (the silent cut's first picture) and `film-asks.webp` (the box): a visitor gets one of the two. All of
    it comes from our own website, not from YouTube, which would set cookies.
  - **A new film**: the vault's `Claude Operations/Website front page/README.md`, "The film", makes all six files. Then change
    "0:47" and "47 seconds" in the button and in the `aria-label`s, if its length changed.
- **Two scripts, each run twice.** `src/front/demo.js` is the card with the calendar. `src/front/live.js` draws the
  seven reports and counts their numbers. `index.astro` runs both when the site is built, so the page is complete with
  scripts off, and puts the same code into the page, so the dates follow the visitor's month and never get old. In both
  files a comment is a whole `//` line or a `/** ... */` block: `bare()` in `index.astro` drops those and nothing else.
- **One made-up team, one example.** `demoStory()` in `demo.js` is the story of APP-12 "Fix login timeout": planned for a
  Friday at least three weeks away, moved once, by Tom, 14 days later. `liveSpace()` in `live.js` builds the team's space
  (40 work items, the table `LIVE_WORK`) around it, and APP-12 is the last date of its plan, so the report Trend follows
  it. Every date and number about this team comes from the two files: `demoEcho()` for the task's dates and words,
  `liveNumbers()` for the numbers beside the seven questions, `liveEcho()` for the sentence under the first report and the
  two numbers in the Watch card, `liveBars()` for the bars on the trial's third card. Type none by hand. Two places hold the story's fixed words: the film and
  `share.mjs` ("Tom", "14 days later", "Waiting on another team"). The build stops if the card's first day and the report
  Trend's "since" are different days.
- **The visitor's move goes through the whole page.** A new due date in the card calls `show(s)` in `index.astro`, which
  draws again: the seven reports, the lines "Before your move" beside the seven questions (`data-was`), the button under
  Trend (`data-dare`; the buttons `data-demo="back"` and `data-demo="again"` are handled in `demoRun`), every word marked
  `data-echo`, the two bars (`data-rail`) and the trial's third card (`data-bars`). After a saved reason, the card's line ends in the link "See it", which opens the report Changes by reason
  (`data-go`, handled in the page's last script).
- **Coming back.** A visitor who opens a help page and comes back, or reloads, finds their moves and the reports they
  had open. `demoKeep()` and the page's last script write them into this tab's history entry (`history.state.slipwatch`:
  the day, the moves, the open reports): no cookie, no storage, nothing sent. `demoKept()` takes them back only on the
  same day. "Start again" empties the moves.
  Four rules keep this as small as the privacy page says. Only `history.replaceState`, never `pushState`: no new
  history entry, so Back still leaves the page in one press. Nothing goes into the address, its hash or its query.
  The state holds the day (a whole day, no time), each move's new date and reason, and the open reports' names:
  nothing about the visitor. Nothing goes into `localStorage`, `sessionStorage`, cookies or IndexedDB (the first
  script only reads Starlight's choice of the light or dark look, which the help pages write, and `count.js` the
  visitor's no to counting, which the privacy page writes).
- **The card keeps its height.** `.days` carries `data-rows` (a month has 4 to 6 weeks) and a month of six weeks gets
  shorter rows. The line above the calendar has room for two lines: keep its sentences that short. The list under the
  days shows the newest two lines.
- **The box that asks why** opens inside the card, right under the line "Now Slipwatch asks you why.", over the days
  (`place()` in `demo.js` sets `--top`), and the page moves only if a part of the box is outside the window.
- **The email to the Jira admin** is one text, `noteSubject` and `note` in `index.astro`. The links "Send your admin this
  page." open it as an email, and "Copy the note" copies the same words, without the subject. It is not shown on the page: only where the
  browser refuses to copy does a small box show it, selected. The copy button is shown by the page's script, so a page
  with scripts off has no button that does nothing.
- **The three levels' white boxes** (`.slip`) are one size at every width, whatever stands in them (Joanna, 22 Dec 2026).
  A level has two parts, its words (`.words`) and its box. On a wide window and on a phone the two stand in rows of the
  part's own grid (`subgrid`): side by side the three boxes share one row; on a phone each box's row is `1fr`, so all are
  as high as the highest. On a tablet a box stands beside its words, and each has room for five lines. So a long reason
  picked by the visitor makes all three higher, never one. The lines in the Watch and the Ask box stand level.
- **What the lock promises** (tried in a real Jira, 23 Dec 2026). The lock takes a permission away from people, not from
  apps. So write "people can change a date there only with a reason", never "a date changes only with a reason" or "no
  reason, no new date": a Jira automation still moves a locked date, without a reason, and Slipwatch records it. The same
  permission covers the order of tasks and the sprints: nobody can put a task into a sprint, take one out, or complete a
  sprint that still has open tasks. The small line under the three levels says so in short, and the answer to "Can we
  require a reason?" in full.
- **The free trial** is three steps with one small white card each (`.glimpse`). On a wide window (from 1024 px) they are
  three columns: the steps' rows are the list's own rows (`subgrid`), so the cards start level. The line above them
  (`.track`) is decoration and fills on scrolling. Cards 1 and 2 are real moves of the made-up team, picked in
  `index.astro` by the task's number (`found`, `recorded`): never APP-12, so they stay when the visitor moves its date,
  and the build stops if `LIVE_WORK` no longer holds such a move. Card 3 is drawn by `liveBars()` and follows the
  visitor's move.
- **One answer to "Why do our dates move?"** The number beside the first question, the sentence under its report and the
  bars in the trial all start from `liveCostly()` in `live.js`, and their names from
  `LIVE_CAUSES`.
- **The reports are written by hand**, from what the help says and its pictures show. `live.js` and `live.css` hold
  none of the app's code, and none may be copied into them. Each carries the tag "Example data". The page must not say
  that they are the app. A work item's key is a link in the app; here it leads nowhere, so it is not drawn as one.
- **The reports' widths.** Each report fits its own box (`container: live`). Under 640 px it takes its phone form.
  The list "All due-date changes" has the most columns: under 720 px it shows four of them. Under 330 px the cells
  stand closer and a name may break, so no column is cut off.
- **The reports' height.** On a wide window the part with the reports is as high as the open report: `fit()` in the
  page's last script measures it. The reports are drawn again for the visitor's day when the page has been read, with
  their controls, and the open one gets higher: `fit()` runs again at once (`DOMContentLoaded`), so nothing below it
  moves a moment later.
- **Class names.** Everything in `live.css` stands under `.live`. A rule in `front.css` on a bare, common class name
  (`.number`, `.bar`, `.key`, `.head`, `.you`, `.later`, `.line`, `.month`) reaches into the reports, so tie every rule to its
  part of the page (`.tour summary .number`, `header.bar`, `.trial .buttons`).
- `animation-timeline` needs a rule of its own in `front.css`, without `animation` in the same rule: in one rule, the
  build folds the two together and browsers drop the line.
- The big words' font file, `public/fonts/league-spartan-700.woff2`, holds only the signs in use. A new sign in a big
  word, such as a letter with an accent, must be added to the file first.
- `public/front/link-preview.png` is what people see when they share the front page's address: the headline and the three
  cards. The help pages have their own, `public/link-preview.png`.
- `src/content/docs/index.mdx` holds no page. It lists the screens the front page shows or describes, for the monthly
  help check.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Astro's documentation: https://docs.astro.build. Starlight's: https://starlight.astro.build
