// The front page's example: a made-up task whose due date a visitor can move, and the box that asks them why.
// Further down, the page shows the same move again (demoRail, demoEcho).
// A plain script with no imports: src/pages/index.astro puts it into the page as it is, and runs the same functions
// when the site is built, so the page is complete before the script starts, and without it.
// Days are numbers (midnight UTC), so a clock change never moves a date.

const DAY = 864e5;
const REASONS = {
	Scope: ['Scope added', 'Scope changed', 'Scope reduced'],
	Planning: ['Revised estimate', 'Priority change', 'Late start', 'Replanning'],
	Capacity: ['Leave or absence', 'Reassigned to other work', 'Understaffed'],
	Delivery: ['Technical issue', 'Rework'],
	Dependency: ['Waiting on another team', 'Blocked by another work item', 'Pending decision or approval', 'Waiting for information'],
	External: ['Customer rescheduled', 'Customer delay', 'Vendor or partner delay', 'Legal or regulatory requirement'],
};

// The story: the login fix was planned for a Friday, at least three weeks away, then Tom moved it two weeks later. Its
// first due date was set on the day of the made-up space's oldest move (live.js), so the card and the report Trend,
// which counts the end date's moves "since" that day, name the same day. The page's build checks that they do.
function demoStory(now) {
	const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
	const monday = today - ((new Date(today).getUTCDay() + 6) % 7) * DAY;
	let month;
	let first;
	for (let n = 0; !(first >= monday + 21 * DAY); n += 1) {
		month = Date.UTC(now.getFullYear(), now.getMonth() + n, 1);
		first = month + 3 * DAY;
		while (new Date(first).getUTCDay() !== 5) first += DAY;
	}
	return {
		today,
		month,
		first,
		setBy: { who: 'Maya Okafor', at: monday - 67 * DAY },
		moves: [
			{ who: 'Tom Lindqvist', at: monday - 13 * DAY, from: first, to: first + 14 * DAY, reason: 'Waiting on another team' },
		],
	};
}

const demoDue = (s) => (s.moves.length ? s.moves[s.moves.length - 1].to : s.first);
const demoSlip = (s) => Math.round((demoDue(s) - s.first) / DAY);
const demoDate = (day, parts) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...parts }).format(new Date(day));
const demoShort = (day) => demoDate(day, { day: 'numeric', month: 'short', year: 'numeric' });
const demoDays = (n) => `${Math.abs(n)} ${Math.abs(n) === 1 ? 'day' : 'days'}`;
const demoWay = (n) => `${demoDays(n)} ${n > 0 ? 'later' : 'earlier'}`;
const demoSigned = (n) => (n > 0 ? '+' : '\u2212') + demoDays(n);
const demoBy = (move) => Math.round((move.to - move.from) / DAY);
const demoYours = (s) => s.moves.filter((m) => m.who === 'You').length;

/** The answer to the card's question, "Who moved it?". */
function demoWho(s) {
	const yours = demoYours(s);
	if (yours > 2) return `You did. ${yours} times.`;
	if (yours) return yours === 2 ? 'You did. Again.' : 'You did.';
	return s.moves.length ? `${s.moves.map((m) => m.who.split(' ')[0]).join(' and ')} did.` : 'Nobody. Yet.';
}
function demoSum(s) {
	const days = demoSlip(s);
	return days ? `${demoWay(days)} than first planned` : 'On its first planned date';
}
/** The line above the days. After a saved reason a link follows it: the page's last script opens the report with it. */
function demoTurn(s, asking) {
	const last = s.moves[s.moves.length - 1];
	if (last?.who !== 'You') return 'Your turn. Move this due date:';
	if (asking) return 'Now Slipwatch asks you why.';
	return last.reason ? 'Saved. You\u2019ll find your reason in the reports below. <a href="#reports" data-go="reasons">See it</a>' : 'Recorded. The reason can be added later.';
}

/** How many weeks the month takes in the calendar: four to six. */
function demoRows(s) {
	const month = new Date(s.month);
	const days = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)).getUTCDate();
	return Math.ceil((((month.getUTCDay() + 6) % 7) + days) / 7);
}

/** The month: a ring on the first planned date, and a coloured trail from there to the due date. */
function demoCalendar(s, from) {
	const due = demoDue(s);
	const month = new Date(s.month);
	const end = Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 1);
	const blank = (month.getUTCDay() + 6) % 7;
	let html = '';
	for (let day = s.month, n = blank; day < end; day += DAY, n += 1) {
		const names = ['day'];
		const trail = due !== s.first && (day - s.first) * (day - due) <= 0;
		// Only the new part of the trail grows, a day at a time.
		const fresh = trail && from !== undefined && day !== from && (day - from) * (day - due) <= 0;
		if (trail) names.push('trail', due > s.first ? 'later' : 'earlier');
		if (trail && day === Math.min(s.first, due)) names.push('from');
		if (trail && day === Math.max(s.first, due)) names.push('to');
		if (fresh) names.push('fresh');
		if (day === s.first) names.push('first');
		if (day === due) names.push('due');
		if (n % 7 === 0) names.push('monday');
		if (n % 7 === 6) names.push('sunday');
		const label = demoDate(day, { weekday: 'long', day: 'numeric', month: 'long' }) + (day === s.first ? ', first planned date' : '') + (day === due ? ', due date now' : '');
		const style = (day === s.month ? `grid-column-start:${blank + 1};` : '') + (fresh ? `--n:${Math.round(Math.abs(day - from) / DAY)}` : '');
		html += `<button type="button" class="${names.join(' ')}" data-day="${day}" aria-label="${label}"${day === due ? ' aria-current="date" tabindex="0"' : ' tabindex="-1"'} style="${style}"><span>${new Date(day).getUTCDate()}</span></button>`;
	}
	return html;
}

/** What happened to the date: the newest two lines, the newest first, so the card keeps its height. The oldest line
 * is the first due date. */
function demoLog(s) {
	const date = (day) => demoDate(day, { day: 'numeric', month: 'short' });
	const line = (who, at, what, by, way) =>
		`<li><span class="who">${who}</span> <span class="when">${at === s.today ? 'just now' : date(at)}</span> <span class="why">${what}</span> <span class="by ${way}">${by}</span></li>`;
	const moves = s.moves.map((m, i) => {
		const why = m.reason ?? `No reason yet <button type="button" data-add="${i}">Add reason</button>`;
		return line(m.who, m.at, why, demoSigned(demoBy(m)), demoBy(m) > 0 ? 'later' : 'earlier');
	});
	return [line(s.setBy.who, s.setBy.at, 'First due date set', date(s.first), ''), ...moves].reverse().slice(0, 2).join('');
}

/** The box Slipwatch opens after a move, in the app's own words. */
function demoBox(move) {
	const options = Object.entries(REASONS).map(([type, reasons]) => `<optgroup label="${type}">${reasons.map((r) => `<option>${r}</option>`).join('')}</optgroup>`);
	return `<p class="app">Slipwatch</p>
		<p class="title" id="demo-asks">APP-12\u2019s due date moved ${demoWay(demoBy(move))}</p>
		<p class="question">Why did it change?</p>
		<p class="dates">${demoShort(move.from)} \u2192 ${demoShort(move.to)} \u00b7 You, just now</p>
		<label for="demo-reason">Reason</label>
		<select id="demo-reason"><option value="">Choose a reason</option>${options.join('')}</select>
		<p class="missing" role="alert"></p>
		<div class="buttons"><button type="button" class="not-now" data-box="later">Not now</button><button type="button" class="save" data-box="save">Save reason</button></div>`;
}

/** The month as one row of days, with the finish on the due date. `first` also shows the first plan and the slip. */
function demoRail(s, first) {
	const month = new Date(s.month);
	const days = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)).getUTCDate();
	const number = (day) => new Date(day).getUTCDate();
	const at = (day) => `${(((number(day) - 0.5) / days) * 100).toFixed(2)}%`;
	const due = demoDue(s);
	const slip = first && due !== s.first;
	return `<i class="ticks" style="--days:${days}"></i>${slip ? `<i class="slipped" style="left:${at(Math.min(s.first, due))};right:calc(100% - ${at(Math.max(s.first, due))})"></i><b class="ring" style="left:${at(s.first)}">${number(s.first)}</b>` : ''}<b class="dot" style="left:${at(due)}">${number(due)}</b>`;
}

/** The story's two dates and the last move, in the words of the page's other parts. */
function demoEcho(s) {
	const long = (day) => demoDate(day, { day: 'numeric', month: 'long' }).replace(' ', '\u00a0');
	const move = s.moves[s.moves.length - 1];
	const you = move.who === 'You';
	const slip = demoSlip(s);
	const verdict = slip ? `${demoDays(slip)} ${slip > 0 ? 'late' : 'early'}` : 'On time';
	return {
		planned: long(s.first),
		moved: long(s.moves[0].to),
		fix: slip
			? `The login fix was planned for ${long(s.first)}. ${move.who.split(' ')[0]} moved it to ${long(demoDue(s))}. Finish it that day and, on paper, it\u2019s on time. Slipwatch measures every finish against the first date: this fix is ${verdict}. Now your on-time number is one you can trust.`
			: `The login fix is back on ${long(s.first)}, its first date. Finish it that day, and it\u2019s on time, on paper and in Slipwatch.`,
		verdict,
		who: move.who,
		by: demoSigned(demoBy(move)),
		asked: move.reason ?? 'Not now',
		from: demoShort(move.from),
		to: demoShort(move.to),
		reason: move.reason ?? 'Needed, or the date stays',
		yours: you ? `This time it was you: ${demoWay(demoBy(move))}. ${move.reason ?? 'No reason yet'}.` : '',
	};
}

// A visitor who reads a help page and comes back with the browser's Back button finds their own moves again. The page
// keeps them (each one's new date and reason) in this tab's history entry: no cookie and no storage, and only for the
// day they were made on.
function demoKeep(s) {
	try {
		const moves = s.moves.filter((m) => m.who === 'You').map((m) => [m.to, m.reason]);
		history.replaceState({ ...history.state, slipwatch: { ...history.state?.slipwatch, day: s.today, moves } }, '');
	} catch {}
}
function demoKept(s) {
	let kept = null;
	try {
		kept = history.state?.slipwatch;
	} catch {}
	if (kept?.day !== s.today || !Array.isArray(kept.moves)) return [];
	const reasons = Object.values(REASONS).flat();
	const moves = [];
	let from = demoDue(s);
	for (const [to, reason] of kept.moves) {
		const day = new Date(to);
		if (!Number.isInteger(to) || to % DAY || to === from || day.getUTCMonth() !== new Date(s.month).getUTCMonth() || day.getUTCFullYear() !== new Date(s.month).getUTCFullYear()) break;
		moves.push({ who: 'You', at: s.today, from, to, reason: reasons.includes(reason) ? reason : null });
		from = to;
	}
	return moves;
}

function demoRun(card, changed) {
	const part = (name) => card.querySelector(`[data-part="${name}"]`);
	const box = part('box');
	const story = demoStory(new Date());
	const s = { ...story, moves: [...story.moves] };
	s.moves.push(...demoKept(s));
	// Which move the open box asks about.
	let asking = -1;

	const turn = () => {
		part('turn').innerHTML = `<span>${demoTurn(s, !box.hidden)}</span>`;
		part('turn').hidden = false;
	};
	const draw = (from) => {
		const held = document.activeElement?.closest?.('[data-day]');
		part('who').textContent = demoWho(s);
		part('sum').textContent = demoSum(s);
		part('month').textContent = demoDate(s.month, { month: 'long', year: 'numeric' });
		part('days').innerHTML = demoCalendar(s, from);
		part('days').dataset.rows = demoRows(s);
		part('log').innerHTML = demoLog(s);
		part('again').hidden = !demoYours(s);
		turn();
		card.dataset.way = Math.sign(demoSlip(s));
		if (held && box.hidden) focusDue();
	};
	const focusDue = () => card.querySelector('.due')?.focus({ preventScroll: true });
	const say = () => (part('said').textContent = `${demoWho(s)} ${demoSum(s)}.`);
	// On a narrow card the box opens right under the line that names it, over the days the visitor has
	// just pressed, and never leaves the card. On a wide card it stands beside the days: the styles place it there.
	const place = () => {
		if (box.hidden) return;
		const under = part('turn').getBoundingClientRect().bottom - card.getBoundingClientRect().top + 10;
		box.style.setProperty('--top', `${Math.max(12, Math.min(under, card.clientHeight - box.offsetHeight - 12))}px`);
	};
	addEventListener('resize', place);
	const ask = (i) => {
		asking = i;
		box.innerHTML = demoBox(s.moves[i]);
		box.hidden = false;
		part('face').inert = true;
		turn();
		place();
		box.querySelector('select').focus({ preventScroll: true });
		// If a part of the box is outside the window, the page moves just far enough to show all of it. (The box opens
		// from 14 px lower, so that much is taken off.)
		const seen = box.getBoundingClientRect();
		if (seen.bottom - 16 > document.documentElement.clientHeight || seen.top < 72) box.scrollIntoView({ block: 'nearest' });
	};
	const close = () => {
		box.hidden = true;
		part('face').inert = false;
		turn();
		say();
		focusDue();
		demoKeep(s);
		changed(s);
	};
	card.addEventListener('click', (event) => {
		const hit = event.target.closest('button');
		if (!hit) return;
		if (hit.dataset.day) {
			const from = demoDue(s);
			const to = Number(hit.dataset.day);
			if (to === from) return;
			s.moves.push({ who: 'You', at: s.today, from, to, reason: null });
			demoKeep(s);
			draw(from);
			ask(s.moves.length - 1);
		} else if (hit.dataset.add) {
			ask(Number(hit.dataset.add));
		} else if (hit.dataset.box === 'save') {
			const list = box.querySelector('select');
			if (!list.value) {
				box.querySelector('.missing').textContent = 'Choose a reason, or select Not now.';
				place();
				list.focus();
				return;
			}
			s.moves[asking].reason = list.value;
			part('log').innerHTML = demoLog(s);
			close();
		} else if (hit.dataset.box === 'later') {
			close();
		} else if (hit.dataset.part === 'again') {
			s.moves = [...story.moves];
			draw();
			say();
			focusDue();
			demoKeep(s);
			changed(s);
		}
	});
	// Further down the page, under the report Trend, the fix can be moved back to its first date, and the story
	// started again. Nobody is asked there: the move is recorded without a reason, as in Watch.
	document.addEventListener('click', (event) => {
		const hit = event.target.closest('[data-demo]');
		if (!hit) return;
		box.hidden = true;
		part('face').inert = false;
		const from = demoDue(s);
		if (hit.dataset.demo === 'back' && from !== s.first) s.moves.push({ who: 'You', at: s.today, from, to: s.first, reason: null });
		if (hit.dataset.demo === 'again') s.moves = [...story.moves];
		draw(from);
		say();
		demoKeep(s);
		changed(s);
	});
	// A link inside the page makes a new history entry: the moves are kept in it, too.
	addEventListener('hashchange', () => demoYours(s) && demoKeep(s));
	card.addEventListener('change', () => {
		const missing = box.querySelector('.missing');
		if (missing) missing.textContent = '';
	});
	document.addEventListener('keydown', (event) => {
		if (box.hidden) return;
		if (event.key === 'Escape') close();
		// Tab goes round inside the open box, as in Jira.
		if (event.key !== 'Tab') return;
		const stops = [...box.querySelectorAll('select, button')];
		const at = stops.indexOf(document.activeElement);
		const next = event.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : at === stops.length - 1 ? 0 : at + 1;
		event.preventDefault();
		stops[at === -1 ? 0 : next].focus();
	});
	card.addEventListener('keydown', (event) => {
		const day = Number(event.target.dataset?.day);
		const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
		const end = { Home: -1, End: 1 }[event.key];
		if (!day || !(step || end)) return;
		event.preventDefault();
		// Home and End: the ends of the week, and with Ctrl the ends of the month.
		const all = [...card.querySelectorAll('[data-day]')];
		const last = end < 0 ? all[0] : all[all.length - 1];
		const weekday = (new Date(day).getUTCDay() + 6) % 7;
		const next = step
			? card.querySelector(`[data-day="${day + step * DAY}"]`)
			: event.ctrlKey || event.metaKey
				? last
				: card.querySelector(`[data-day="${day + (end < 0 ? -weekday : 6 - weekday) * DAY}"]`) ?? last;
		if (!next || next === event.target) return;
		event.target.tabIndex = -1;
		next.tabIndex = 0;
		next.focus();
	});

	draw();
	if (demoYours(s)) changed(s);
	return s;
}
