// The front page's seven reports, live: the 40 work items of a made-up team, counted on the page the way Slipwatch
// counts them, with the visitor's own move among them. The login fix (APP-12) is the card's task: its dates and moves come
// from demoStory. A plain script with no imports, like demo.js, from which it takes DAY and REASONS; the page runs
// the same functions when the site is built, so the reports are complete before the script starts, and without it.

const LIVE_TEAM = { M: 'Maya Okafor', L: 'Leo Brandt', T: 'Tom Lindqvist', N: 'Nina Kowal' };
const LIVE_EPICS = ['', 'Onboarding', 'Billing', 'Search', 'Sign-in'];
const LIVE_TYPES = { S: 'Story', T: 'Task', B: 'Bug' };
// Each kind of reason in plain words: after "from" beside the first question, and by itself.
const LIVE_CAUSES = {
	Scope: ['changes in scope', 'Changes in scope'],
	Planning: ['planning', 'Planning'],
	Capacity: ['too few people', 'Too few people'],
	Delivery: ['technical problems', 'Technical problems'],
	Dependency: ['waiting on others', 'Waiting on others'],
	External: ['outside the company', 'Causes outside the company'],
};

// One line for each work item: its number, epic, work type, assignee and first planned date; its moves (when, the new
// date, who, the reason); when it was finished; its name. Days are counted from the Monday of the visitor's week, so
// the dates are always near and never on a weekend. The login fix (12) has no dates here: it is the last date of the plan.
const LIVE_WORK = `
5|1|T|N|-80||-80|Map of the sign-up steps
6|1|S|N|-73||-76|Welcome screen
7|1|S|N|-66|-67 -62 N Revised estimate|-61|Sign up with an email link
8|1|S|N|-55|-56 -48 N Scope added|-47|Profile photo upload
9|1|S|N|-10|-12 -3 N Scope added||Guided tour for new users
10|1|T|N|-42||-41|New app icons
11|1|S|N|8|||Tips on the empty home screen
12|4|B|T||||Fix login timeout
13|2|S|M|-60|-62 -53 M Scope changed|-52|Invoice as a PDF
14|2|S|M|-46|-47 -39 M Waiting for information|-38|Pay by bank transfer
15|2|T|N|-31|-33 -21 N Leave or absence|-14|Update the payment library
16|2|S|T|-24|-26 -17 T Scope added;-18 -10 T Pending decision or approval|-7|Prices in three currencies
17|2|S|M|-3|-17 7 M Vendor or partner delay;-4 15 M Waiting on another team||Invoices in German
18|2|T|M|-4|-6 9 M Pending decision or approval||Tax rules checked by legal
19|2|T|N|10|-10 7 M Scope reduced||Old invoices moved to the new store
20|2|S|M|8|-11 16 M Waiting for information||Refund from the order page
21|3|S|L|-52||-48|Search by order number
22|3|S|L|-41|-42 -32 L Technical issue;-33 -25 L Waiting on another team|-24|Filters that remember your choice
23|3|S|L|-39|-40 -32 L Priority change|-25|Sort by date
24|3|B|L|-33|-34 -27 L Technical issue|-24|List jumps to the top on phones
25|3|S|L|-19|-20 -12 L Technical issue;-13 -5 L Waiting on another team||Saved searches
26|3|S|L|-6|-21 8 L Scope added;-7 14 L Technical issue||Search inside attachments
27|3|S|T|7|-18 17 M Scope changed||Export a list to a file
28|3|B|L|9|-4 14 M||Long lists load slowly
29|3|S|L|11|||Tips when a search finds nothing
30|4|T|T|-45|-48 -38 T Vendor or partner delay|-33|Move sign-in to the new servers
31|4|T|T|-24|-25 -14 T Vendor or partner delay;-14 -4 T Technical issue|-3|Security review of sign-in
32|4|T|T|10|-5 17 T Late start||Old sign-in links lead to the new page
33|4|T|N|7|-26 11 N Customer rescheduled;-6 18 M Customer rescheduled||Test with five customers
34|4|T|M|11|-12 18 M||Training for the support team
35|4|T|N|11|||Email to customers about the new sign-in
36|4|T|M|10|||Plan for the switch-over day
37|4|T|T|11|||Backup of the old accounts
38||T|T|-70||-70|Security certificate renewed
39||T|L|-56||-61|New phones for testing
40||T|M|8|||Room for the planning day
41||T|M|9|||Holiday cover plan
42|3|S|T|15|-11 8 T Priority change||Share a filtered list
43|2|T|N|10|||Unused price plans removed
44|4|B|L|7|-3 14 L||Wrong message after a failed sign-in`;

const liveAdd = (list, of) => list.reduce((sum, one) => sum + of(one), 0);
const liveMiddle = (list) => {
	const l = [...list].sort((a, b) => a - b);
	return l.length ? (l[(l.length - 1) >> 1] + l[l.length >> 1]) / 2 : 0;
};
const liveShare = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);
const liveMany = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const liveDate = (day, parts = { day: 'numeric', month: 'short', year: 'numeric' }) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...parts }).format(new Date(day));
const liveSigned = (n) => (n > 0 ? '+' : n < 0 ? '\u2212' : '') + Math.abs(n);
const liveBy = (n) => `${liveSigned(n)} ${Math.abs(n) === 1 ? 'day' : 'days'}`;
const liveAgainst = (n) => (n ? `${n < 0 ? 'earlier' : 'later'} than the first plan` : 'on the first plan');
const liveGroups = (list, of) => {
	const groups = new Map();
	for (const one of list) groups.set(of(one), [...(groups.get(of(one)) ?? []), one]);
	return [...groups];
};

/** The made-up space as it stands in the visitor's week, the card's login fix in it: its work items and every move. */
function liveSpace(s) {
	const monday = s.today - ((new Date(s.today).getUTCDay() + 6) % 7) * DAY;
	const day = (n) => monday + n * DAY;
	const items = LIVE_WORK.trim().split('\n').map((line) => {
		const [n, epic, type, by, planned, moved, finished, name] = line.split('|');
		const fix = n === '12';
		const first = fix ? s.first : day(planned);
		let due = first;
		const made = fix ? s.moves : moved.split(';').filter(Boolean).map((m) => {
			const [at, to, who, ...reason] = m.split(' ');
			return { at: day(at), to: day(to), who: LIVE_TEAM[who], reason: reason.join(' ') || null };
		});
		const item = { n: Number(n), key: `APP-${n}`, name, epic: epic && `APP-${epic} ${LIVE_EPICS[epic]}`, type: LIVE_TYPES[type], by: LIVE_TEAM[by], first, done: finished ? day(finished) : null };
		item.moves = made.map((move) => {
			const days = Math.round((move.to - due) / DAY);
			const from = due;
			due = move.to;
			return { ...move, item, from, days, type: Object.keys(REASONS).find((t) => REASONS[t].includes(move.reason)) ?? 'No reason given' };
		});
		return { ...item, due };
	});
	// The newest move first; of two on one day, the one made last.
	const moves = items.flatMap((item) => item.moves).map((move, i) => ({ ...move, i })).sort((a, b) => b.at - a.at || b.i - a.i);
	return { today: s.today, items, moves, open: items.filter((i) => !i.done), finished: items.filter((i) => i.done) };
}

const liveLater = (moves) => liveAdd(moves, (m) => Math.max(m.days, 0));
const liveEarlier = (moves) => liveAdd(moves, (m) => Math.max(-m.days, 0));
const liveYours = (moves) => moves.some((m) => m.who === 'You');

/** Trend: the end date is the last date of the plan. Only the login fix has ever moved it; the rest is planned before. */
function liveTrend({ today, items, moves, open, finished }) {
	const fix = items.find((i) => i.n === 12);
	const rest = open.filter((i) => i !== fix).reduce((last, i) => (i.due > last.due ? i : last));
	const last = (day) => Math.max(day, rest.due);
	const steps = fix.moves
		.map((m) => ({ ...m, from: last(m.from), to: last(m.to), days: Math.round((last(m.to) - last(m.from)) / DAY) }))
		.filter((m) => m.days);
	const weeks = (from, to) => liveAdd(steps.filter((m) => today - m.at >= from * 7 * DAY && today - m.at < to * 7 * DAY), (m) => m.days);
	const now = weeks(0, 4);
	const before = weeks(4, 8);
	const state =
		now > 0
			? { way: 'later', word: 'Slipping', more: before <= 0 ? 'just started' : now > before ? 'getting worse' : now < before ? 'calming down' : 'same pace' }
			: now < 0
				? { way: 'earlier', word: 'Pulling in', more: 'moved earlier' }
				: { way: '', word: 'Holding', more: '' };
	// Likely finish: every open work item may be as late as finished ones were. The day by which all of them are done in
	// half of all cases, and in 85 of 100.
	const late = finished.map((i) => i.done - i.first);
	const chance = (day) => open.reduce((all, i) => all * (day < i.due ? 0 : late.filter((l) => i.first + l <= day).length / late.length), 1);
	const by = (share) => {
		let day = last(fix.due);
		while (chance(day) < share) day += DAY;
		return day;
	};
	const likely = [by(0.5), by(0.85)];
	const end = last(fix.due);
	return {
		first: fix.first,
		end,
		key: end === fix.due ? fix.key : rest.key,
		days: Math.round((end - fix.first) / DAY),
		since: moves[moves.length - 1].at,
		steps,
		now,
		before,
		state,
		likely,
		likelyWords: likely[0] === likely[1] ? liveDate(likely[0]) : `${liveDate(likely[0], { day: 'numeric', month: 'short', ...(new Date(likely[0]).getUTCFullYear() !== new Date(likely[1]).getUTCFullYear() && { year: 'numeric' }) })} to ${liveDate(likely[1])}`,
	};
}

/** Delivery: each finish against its first planned date. Up to 2 days off is on the date. */
function liveDelivery({ finished }) {
	const rows = finished.map((item) => ({ item, off: Math.round((item.done - item.first) / DAY) })).map((r) => ({ ...r, way: r.off < -2 ? 'earlier' : r.off > 2 ? 'later' : 'on' }));
	const count = (way, list = rows) => list.filter((r) => r.way === way).length;
	const typical = (list) => liveMiddle(list.map((r) => r.off));
	const worst = liveGroups(rows, (r) => r.item.type)
		.map(([type, list]) => ({ type, late: count('later', list), early: count('earlier', list), all: list.length, typical: typical(list) }))
		.sort((a, b) => b.late - a.late || b.typical - a.typical)[0];
	return { rows, early: count('earlier'), on: count('on'), late: count('later'), typical: typical(rows), worst, gap: typical };
}

/** Changes by reason, Most moved and People are sums of the same moves, grouped another way. */
const liveSums = (id, moves, more = {}) => ({
	id,
	moves: moves.length,
	items: new Set(moves.map((m) => m.item.key)).size,
	later: liveLater(moves),
	earlier: liveEarlier(moves),
	up: moves.filter((m) => m.days > 0).length,
	others: moves.filter((m) => m.who !== m.item.by).length,
	you: liveYours(moves),
	...more,
});
const liveMost = (a, b) => b.moves - a.moves || (a.id < b.id ? -1 : 1);

const liveReasons = ({ moves }) =>
	liveGroups(moves, (m) => m.type)
		.map(([type, list]) => liveSums(type, list, { rows: list[0].reason ? liveGroups(list, (m) => m.reason).map(([reason, some]) => liveSums(reason, some)).sort(liveMost) : [] }))
		.sort((a, b) => (a.id === 'No reason given') - (b.id === 'No reason given') || liveMost(a, b));

/** The kinds of reason, the one that cost the most days first. The first question's number, the sentence under its report
 * and the bars on the first screen and in the free trial all start here, so they never disagree. */
const liveCostly = (space) => liveReasons(space).filter((r) => r.rows.length).sort((a, b) => b.later - a.later);

const livePeople = ({ moves }, by) => {
	const who = (m) => m.who;
	const whose = (m) => m.item.by;
	const [one, other] = by === 'assignee' ? [whose, who] : [who, whose];
	return liveGroups(moves, one)
		.map(([name, list]) => liveSums(name, list, { rows: liveGroups(list, other).map(([o, some]) => liveSums(o, some)).sort(liveMost) }))
		.sort(liveMost);
};

const liveSlipped = (a, b) => b.later - a.later || b.moves - a.moves || a.id.localeCompare(b.id, 'en', { numeric: true });
const liveMostMoved = ({ items }, by) => {
	const one = (item) => ({ ...liveSums(`${item.key} ${item.name}`, item.moves), items: null });
	if (by === 'item') return items.map(one).sort(liveSlipped);
	return liveGroups(items, (i) => (by === 'type' ? i.type : i.epic || 'No epic'))
		.map(([name, list]) => ({
			...liveSums(name, list.flatMap((i) => i.moves)),
			items: list.length,
			moved: list.filter((i) => i.moves.length).length,
			twice: list.filter((i) => i.moves.length > 1).length,
			rows: list.map(one).sort(liveSlipped),
		}))
		.sort(liveSlipped);
};

const liveOverdue = ({ today, open }) =>
	open.filter((i) => i.due < today).map((item) => ({ item, days: Math.round((today - item.due) / DAY) })).sort((a, b) => b.days - a.days || a.item.n - b.item.n);

/** The answer to each report's question, in a number and a few words. */
function liveNumbers(s) {
	const space = liveSpace(s);
	const { items, moves, open } = space;
	const trend = liveTrend(space);
	const { typical } = liveDelivery(space);
	const [top] = liveCostly(space);
	const epic = liveMostMoved(space, 'epic')[0];
	return {
		changes: { number: `${liveShare(items.filter((i) => i.due > i.first).length, items.length)}%`, label: 'later than first planned' },
		trend: { number: liveBy(trend.days), label: liveAgainst(trend.days) },
		delivery: { number: `${liveMany(Math.abs(typical), 'day')} ${typical < 0 ? 'early' : 'late'}`, label: 'is the typical finish' },
		reasons: { number: `${top.later} days`, label: `from ${LIVE_CAUSES[top.id][0]}` },
		overdue: { number: `${liveOverdue(space).length} of ${open.length}`, label: 'open tasks' },
		'most-moved': { number: `${epic.later} days`, label: `later, in the epic ${epic.id.replace(/^\S+ /, '')}` },
		people: { number: liveMany(moves.length, 'move'), label: `by ${livePeople(space).length} people` },
	};
}

/** The words around the reports that follow the visitor's move: the kind of reason that cost most, and the numbers on Watch. */
function liveEcho(s) {
	const [top] = liveCostly(liveSpace(s));
	const { changes, overdue } = liveNumbers(s);
	return {
		cause: `${LIVE_CAUSES[top.id][1]} moved dates ${liveMany(top.moves, 'time')} and cost ${liveMany(top.later, 'day')}.`,
		overdue: `${overdue.number} ${overdue.label}`,
		slipped: `${changes.number} of the work`,
	};
}

/** The first screen's third card and the free trial's: the three kinds of reason that cost the most days, as bars. */
function liveBars(s) {
	const three = liveCostly(liveSpace(s)).slice(0, 3);
	return three.map((r) => `<li><span>${LIVE_CAUSES[r.id][1]}</span> <b>${liveMany(r.later, 'day')}</b><i aria-hidden="true"><i style="width:${((r.later / three[0].later) * 100).toFixed(1)}%"></i></i></li>`).join('');
}

const LIVE_NAMES = {
	changes: ['All due-date changes', '/watch/all-due-date-changes/'],
	trend: ['Trend', '/watch/trend/'],
	delivery: ['Delivery', '/watch/delivery/'],
	reasons: ['Changes by reason', '/watch/changes-by-reason/'],
	overdue: ['Overdue', '/watch/overdue/'],
	'most-moved': ['Most moved', '/watch/most-moved/'],
	people: ['People', '/watch/people/'],
};

/**
 * A report as HTML. Without `view` it is a picture of the newest rows; with it, its headings sort, its lists have
 * pages, its rows open, and Most moved and People can count another way.
 */
function liveReport(name, s, view, space = liveSpace(s)) {
	const { today, items, moves, open } = space;
	const at = (day) => liveDate(day);
	const square = (way, words) => `<span><i class="square ${way}"></i>${words}</span>`;
	const top = (number, words, small, side = '') => `<div class="top"><p class="big"><b>${number}</b><span><b>${words}</b>${small}</span></p>${side}</div>`;
	const bar = (parts) => `<div class="bar" aria-hidden="true">${parts.filter(([, n]) => n).map(([way, n]) => `<i class="${way}" style="flex-grow:${n}"></i>`).join('')}</div>`;
	const legend = (parts) => `<p class="legend">${parts.map(([way, n, words]) => square(way, `${words} ${n}`)).join('')}</p>`;
	const meters = (rows, most) => `<div class="meters">${rows.map(([words, n, way, said]) => `<p><span>${words}</span><i><i class="${way}" style="width:${((Math.abs(n) / most) * 100).toFixed(1)}%"></i></i><b>${said}</b></p>`).join('')}</div>`;
	const chip = (way, word, more) => `<p class="chip ${way}"><b>${word}</b>${more && ` \u00b7 ${more}`}</p>`;
	const pick = (label, options) => (view ? `<label class="pick">${label} <select data-live="${name} by">${options.map(([value, words]) => `<option value="${value}"${value === view.by ? ' selected' : ''}>${words}</option>`).join('')}</select></label>` : '');

	/** Columns are [id, heading, how it looks, cell, what it sorts by]. */
	const table = (columns, rows, { sort, size = rows.length, label = LIVE_NAMES[name][0] } = {}) => {
		const [by, down] = view?.sort ?? sort ?? [];
		const column = view?.sort && columns.find(([id]) => id === by);
		const sorted = column ? [...rows].sort((a, b) => (column[4](a) > column[4](b) ? 1 : column[4](a) < column[4](b) ? -1 : 0) * (down ? -1 : 1)) : rows;
		const pages = Math.ceil(sorted.length / size);
		const page = Math.min(view?.page ?? 0, pages - 1);
		const shown = sorted.slice(page * size, (page + 1) * size);
		const head = columns.map(([id, words, looks, , value]) => {
			const arrow = id === by ? `\u00a0${down ? '\u2193' : '\u2191'}` : '';
			return `<th scope="col" class="${looks}"${arrow && ` aria-sort="${down ? 'descending' : 'ascending'}"`}>${view && value ? `<button type="button" data-live="${name} sort ${id}">${words}${arrow}</button>` : words + arrow}</th>`;
		});
		const line = (row, inside) => `<tr class="${row.you ? 'you' : ''}${inside ? ' inside' : ''}">${columns.map(([, , looks, cell], i) => (i ? `<td class="${looks}">${cell(row)}</td>` : `<th scope="row" class="${looks}">${view && row.rows?.length ? `<button type="button" class="more" aria-expanded="${view.open.includes(row.id)}" data-live="${name} open ${row.id}">${cell(row)}</button>` : cell(row)}</th>`)).join('')}</tr>`;
		const body = shown.map((row) => line(row) + (view?.open.includes(row.id) ? (row.rows ?? []).map((r) => line(r, true)).join('') : ''));
		const turn = (by, words) => `<button type="button" data-live="${name} page ${by}"${page + by < 0 || page + by >= pages ? ' disabled' : ''}>${words}</button>`;
		const foot = pages > 1 ? `<p class="pages"><span>${view ? `${page * size + 1} to ${page * size + shown.length} of ${sorted.length}` : `The newest ${size} of ${sorted.length}`}</span>${view ? turn(-1, 'Previous') + turn(1, 'Next') : ''}</p>` : '';
		return `<table class="${name}${view && rows.some((r) => r.rows?.length) ? ' opens' : ''}" aria-label="${label}"><thead><tr>${head.join('')}</tr></thead><tbody>${body.join('')}</tbody></table>${foot}`;
	};

	/** A chart of days against the first plan, drawn in parts of a hundred so it fits every width. */
	const chart = ({ from, low, high, label, band = '', path, marks }) => {
		const to = today + 30 * DAY;
		const x = (day) => ((day - from) / (to - from)) * 100;
		const y = (n) => ((high - n) / (high - low)) * 100;
		const place = (day, n) => `left:${x(day).toFixed(2)}%;top:${y(n).toFixed(2)}%`;
		let lines = '';
		for (let n = low; n <= high; n += 7) lines += `<i class="${n ? 'line' : 'line zero'}" style="top:${y(n).toFixed(2)}%"><span>${n ? `${liveSigned(n)} d` : 'first plan'}</span></i>`;
		const month = new Date(from);
		for (let n = 0; n < 9; n += 1) {
			const day = Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + n, 1);
			if (day >= from && day < to && Math.abs(day - today) > 6 * DAY) lines += `<span class="month" style="left:${x(day).toFixed(2)}%">${liveDate(day, { month: 'short' })}</span>`;
		}
		return `<div class="chart" role="img" aria-label="${label}"><div class="plot">${band && band(x, y)}${lines}<i class="now" style="left:${x(today).toFixed(2)}%"></i><span class="month today" style="left:${x(today).toFixed(2)}%">Now</span><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${path(x, y)}</svg>${marks(place, x, y)}</div></div>`;
	};

	const link = (item) => `<b class="key">${item.key}</b>`;
	const reason = (m) => (m.reason ? `<b class="type">${m.type}</b> ${m.reason}` : 'No reason given');
	const numbers = (...ids) =>
		[
			['items', 'Work items', 'number wide', (r) => r.items ?? '', (r) => r.items],
			['moved', 'Moved', 'number wide', (r) => r.moved ?? '', (r) => r.moved],
			['twice', 'Moved twice or more', 'number wide', (r) => r.twice ?? '', (r) => r.twice],
			['moves', 'Moves', 'number', (r) => r.moves, (r) => r.moves],
			['others', 'Of which for someone else', 'number wide', (r) => r.others, (r) => r.others],
			['later', 'Days later', 'number', (r) => r.later, (r) => r.later],
			['earlier', 'Days earlier', 'number wide', (r) => r.earlier, (r) => r.earlier],
		].filter(([id]) => ids.includes(id)).sort((a, b) => ids.indexOf(a[0]) - ids.indexOf(b[0]));
	const first = (words, cell = (r) => `<span>${r.id}</span>`) => ['id', words, 'name', cell, (r) => r.id];

	const draw = {
		changes() {
			const count = (test) => items.filter(test).length;
			const parts = [['earlier', count((i) => i.due < i.first), 'Earlier'], ['on', count((i) => i.due === i.first), 'On their first date'], ['later', count((i) => i.due > i.first), 'Later']];
			const more = moves.filter((m) => m.days > 0);
			const less = moves.length - more.length;
			return (
				top(`${liveShare(parts[2][1], items.length)}%`, 'later than first planned', `${parts[2][1]} of ${items.length} work items`, `<div class="side">${bar(parts)}${legend(parts)}</div>`) +
				`<p class="counts"><span><b>${more.length}</b> moves later</span><span><b>${less}</b> ${less === 1 ? 'move' : 'moves'} earlier</span><span><b>${liveMiddle(more.map((m) => m.days))}</b> days, the typical move later</span></p>` +
				table(
					[
						['key', 'Work item', '', (m) => link(m.item), (m) => m.item.n],
						['name', 'Summary', 'wide', (m) => m.item.name, (m) => m.item.name],
						['who', 'Changed by', 'fixed', (m) => m.who, (m) => m.who],
						['at', 'When', 'fixed wide', (m) => at(m.at), (m) => m.at],
						['from', 'Old date', 'fixed wide', (m) => at(m.from), (m) => m.from],
						['to', 'New date', 'fixed wide', (m) => at(m.to), (m) => m.to],
						['days', 'Days moved', 'number', (m) => liveSigned(m.days), (m) => m.days],
						['reason', 'Reason', 'reason', reason, (m) => m.type + m.reason],
					],
					moves.map((m) => ({ ...m, you: m.who === 'You' })),
					{ sort: ['at', true], size: 6 },
				)
			);
		},
		trend() {
			const t = liveTrend(space);
			const moved = t.steps.length;
			const most = Math.max(Math.abs(t.now), Math.abs(t.before), 1);
			const way = (n) => (n < 0 ? 'earlier' : 'later');
			const from = Math.min(t.since, today - 63 * DAY);
			const low = Math.min(0, ...t.steps.map((m, i) => liveAdd(t.steps.slice(0, i + 1), (n) => n.days)));
			const high = Math.max(t.days, Math.round((t.likely[1] - t.first) / DAY), 14);
			let total = 0;
			const steps = t.steps.map((m) => ({ ...m, total: (total += m.days) }));
			const off = t.likely.map((day) => Math.round((day - t.first) / DAY));
			return (
				top(
					liveBy(t.days),
					liveAgainst(t.days),
					`${at(t.first)} \u2192 ${at(t.end)} (<b class="key">${t.key}</b>) \u00b7 moved ${liveMany(moved, 'time')} since ${liveDate(t.since, { day: 'numeric', month: 'short' })}`,
				) +
				`<div class="blocks"><div>${chip(t.state.way, t.state.word, t.state.more)}${meters([['4 weeks before', t.before, way(t.before), liveBy(t.before)], ['Last 4 weeks', t.now, way(t.now), liveBy(t.now)]], most)}</div><p class="big likely"><span><b>Likely finish</b></span><b>${t.likelyWords}</b><span>from how late ${space.finished.length} finished work items really were</span></p></div>` +
				chart({
					from,
					low: Math.floor(low / 7) * 7 - 7,
					high: Math.ceil(high / 7) * 7 + 7,
					label: `The end date against the first plan, ${at(t.first)}. ${steps.map((m) => `${at(m.at)}: ${m.who} moved it ${liveMany(Math.abs(m.days), 'day')} ${way(m.days)}`).join('. ')}. Likely finish: ${t.likelyWords}.`,
					band: (x) => `<i class="weeks" style="left:${x(today - 28 * DAY).toFixed(2)}%;right:${(100 - x(today)).toFixed(2)}%"><span>last 4 weeks</span></i>`,
					path: (x, y) => `<path d="M0 ${y(0).toFixed(2)}${steps.map((m) => `H${x(m.at).toFixed(2)}V${y(m.total).toFixed(2)}`).join('')}H${x(today).toFixed(2)}"/>`,
					marks: (place, x, y) =>
						steps.map((m) => `<i class="dot ${way(m.days)}" style="${place(m.at, m.total)}"></i><span class="by${m.who === 'You' ? ' you' : ''}" style="${place(m.at, m.total)}">${m.who.split(' ')[0]}</span>`).join('') +
						`<i class="likely" style="left:${x(today + 9 * DAY).toFixed(2)}%;top:${y(off[1]).toFixed(2)}%;bottom:${(100 - y(off[0])).toFixed(2)}%"></i><span class="when" style="left:${x(today + 9 * DAY).toFixed(2)}%;top:${((y(off[0]) + y(off[1])) / 2).toFixed(2)}%"><b>Likely finish</b> ${t.likelyWords}</span>`,
				}) +
				`<p class="legend">${square('dot later', 'Moved later')}${square('dot earlier', 'Moved earlier')}${square('dash', 'Likely finish')}</p>`
			);
		},
		delivery() {
			const d = liveDelivery(space);
			const all = d.rows.length;
			const days = (n) => `${liveMany(Math.abs(n), 'day')} ${n < 0 ? 'early' : 'late'}`;
			const start = new Date(Math.min(...d.rows.map((r) => r.item.done)));
			const from = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1);
			const months = [];
			for (let n = 0, day = from; day <= today; n += 1) {
				const next = Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + n + 1, 1);
				const list = d.rows.filter((r) => r.item.done >= day && r.item.done < next);
				if (list.length) months.push([day, Math.min(next, today), d.gap(list)]);
				day = next;
			}
			const offs = d.rows.map((r) => r.off);
			return (
				top(days(d.typical), 'typical finish against the first planned date', `${all} finished work items with a due date`) +
				`<div class="blocks"><div>${chip('later', 'Too tight', 'most work finishes after its date')}${meters([['Early', d.early, 'earlier', `${d.early}, ${liveShare(d.early, all)}%`], ['On the date', d.on, 'on', `${d.on}, ${liveShare(d.on, all)}%`], ['Late', d.late, 'later', `${d.late}, ${liveShare(d.late, all)}%`]], all)}</div><p class="big likely"><span><b>Needs attention</b></span><b>${d.worst.type}</b><span>${d.worst.late} late${d.worst.early ? `, ${d.worst.early} early` : ''} of ${d.worst.all} finished, typically ${days(d.worst.typical)}</span></p></div>` +
				chart({
					from,
					low: Math.floor(Math.min(...offs) / 7) * 7,
					high: Math.ceil(Math.max(...offs) / 7) * 7,
					label: `Each finish against its first planned date: ${d.early} early, ${d.on} on the date, ${d.late} late.`,
					band: (x, y) => `<i class="on-date" style="top:${y(2).toFixed(2)}%;bottom:${(100 - y(-2)).toFixed(2)}%"></i>`,
					path: (x, y) => months.map(([a, b, gap], i) => `<path d="M${x(a).toFixed(2)} ${y(gap).toFixed(2)}H${x(b).toFixed(2)}"/>${months[i + 1]?.[0] === b ? `<path class="join" d="M${x(b).toFixed(2)} ${y(gap).toFixed(2)}V${y(months[i + 1][2]).toFixed(2)}"/>` : ''}`).join(''),
					marks: (place) => d.rows.map((r) => `<i class="dot ${r.way}" style="${place(r.item.done, r.off)}"></i>`).join(''),
				}) +
				`<p class="legend">${square('dot later', 'Late')}${square('dot on', 'On the date (up to 2 days off)')}${square('dot earlier', 'Early')}${square('line', 'Typical gap, month by month')}</p>`
			);
		},
		reasons() {
			const rows = liveReasons(space);
			const none = rows.find((r) => r.id === 'No reason given')?.moves ?? 0;
			const parts = rows.map((r, i) => [r.rows.length ? `shade-${i + 1}` : 'none', r.moves, r.id]);
			return top(`${liveShare(none, moves.length)}%`, 'of moves have no reason', `${none} of ${moves.length} moves`, `<div class="side">${bar(parts)}${legend(parts)}</div>`) + table([first('Reason type'), ...numbers('moves', 'items', 'later', 'earlier')], rows);
		},
		overdue() {
			const rows = liveOverdue(space);
			const [longest] = rows;
			return (
				top(`${liveShare(rows.length, open.length)}%`, 'overdue', `${rows.length} of ${open.length} open work items`, `<div class="side"><div class="bar whole" aria-hidden="true"><i class="later" style="width:${(rows.length / open.length) * 100}%"></i></div><p class="legend ends"><span>${rows.length} overdue \u00b7 longest ${longest.item.key}, ${liveMany(longest.days, 'day')}</span><span>${open.length} open work items</span></p></div>`) +
				table(
					[
						['key', 'Work item', '', (r) => link(r.item), (r) => r.item.n],
						['name', 'Summary', 'wide', (r) => r.item.name, (r) => r.item.name],
						['by', 'Assignee', 'fixed', (r) => r.item.by, (r) => r.item.by],
						['due', 'Due date', 'fixed wide', (r) => at(r.item.due), (r) => r.item.due],
						['first', 'First planned date', 'fixed wide', (r) => at(r.item.first), (r) => r.item.first],
						['days', 'Days overdue', 'number', (r) => r.days, (r) => r.days],
						['moves', 'Times moved', 'number', (r) => r.item.moves.length, (r) => r.item.moves.length],
						['plan', 'Against first plan', 'number wide', (r) => liveBy(Math.round((r.item.due - r.item.first) / DAY)), (r) => r.item.due - r.item.first],
					],
					rows,
					{ sort: ['days', true] },
				)
			);
		},
		'most-moved'() {
			const by = view?.by ?? 'epic';
			const rows = liveMostMoved(space, by);
			const [most] = rows;
			const name = (r) => r.id.replace(/^APP-\d+/, '<b class="key">$&</b>');
			const key = most.id.match(/^APP-\d+/)?.[0];
			return (
				`<p class="says">${key ? `<b class="key">${key}</b>` : most.id} slipped most: ${most.later} days later in ${liveMany(most.up, 'move')}</p>` +
				table([first({ epic: 'Epic', type: 'Work type', item: 'Work item' }[by], (r) => `<span>${name(r)}</span>`), ...numbers(...(by === 'item' ? ['moves', 'later', 'earlier'] : ['items', 'moved', 'twice', 'moves', 'later', 'earlier']))], rows, { sort: ['later', true], size: 6 })
			);
		},
		people() {
			const by = view?.by ?? 'changer';
			const rows = livePeople(space, by);
			const most = rows[0].moves;
			const cell = (r) => `<span>${r.id}</span>${r.rows ? `<i class="share" aria-hidden="true"><i style="width:${((r.moves / most) * 100).toFixed(1)}%"></i></i>` : ''}`;
			return top(moves.length, by === 'changer' ? 'moves, by who made them' : 'moves, by who had the work', by === 'changer' ? 'most first' : 'at the time of each move') + table([first(by === 'changer' ? 'Changed by' : 'Assignee at the time', cell), ...numbers('moves', 'others', 'items', 'later', 'earlier')], rows, { sort: ['moves', true] });
		},
	};

	const [title, help] = LIVE_NAMES[name];
	const pickers = {
		'most-moved': () => pick('By', [['item', 'Work item'], ['epic', 'Epic'], ['type', 'Work type']]),
		people: () => pick('Count by', [['changer', 'Who changed it'], ['assignee', 'Assignee at the time']]),
	};
	const mine = moves.filter((m) => m.who === 'You').length;
	const it = mine > 1 ? 'Your moves are' : 'Your move is';
	const said = {
		trend: () => {
			const { end, likely, likelyWords } = liveTrend(space);
			return `${it} the last ${mine > 1 ? `${mine} steps` : 'step'}.${likely[0] > end ? ` This team\u2019s record still says ${likelyWords}.` : ''}`;
		},
		delivery: () => `${it} not in this report: it counts finished work only.`,
		overdue: () => `${it} not in this report: the new date has not passed.`,
	};
	const yours = mine ? `<p class="yours">${said[name]?.() ?? `${it} in the marked row${mine > 1 ? 's' : ''}.`}</p>` : '';
	return `<div class="head"><p>${title}</p><a href="${help}">How to read this report</a>${pickers[name]?.() ?? ''}</div>${draw[name]()}${yours}`;
}

/** Fills the reports in `root` and keeps them live. Answers the function that draws them again after a move. */
function liveRun(root, s) {
	const views = {};
	const start = { changes: { sort: ['at', true] }, 'most-moved': { sort: ['later', true], by: 'epic' }, people: { sort: ['moves', true], by: 'changer' }, overdue: { sort: ['days', true] } };
	for (const part of root.querySelectorAll('[data-report]')) views[part.dataset.report] = { page: 0, open: [], ...start[part.dataset.report] };
	const fill = (name, space) => {
		const part = root.querySelector(`[data-report="${name}"]`);
		const held = part.contains(document.activeElement) && document.activeElement.dataset.live;
		part.innerHTML = liveReport(name, s, views[name], space);
		const again = held && [...part.querySelectorAll('[data-live]')].find((control) => control.dataset.live === held);
		if (again) (again.disabled ? again.parentNode.querySelector('button:enabled') : again)?.focus({ preventScroll: true });
	};
	const draw = (next) => {
		s = next;
		const space = liveSpace(s);
		const said = liveNumbers(s);
		for (const name of Object.keys(views)) fill(name, space);
		for (const part of root.querySelectorAll('[data-number]')) part.textContent = said[part.dataset.number].number;
		for (const part of root.querySelectorAll('[data-label]')) part.textContent = said[part.dataset.label].label;
	};
	root.addEventListener('click', (event) => {
		const hit = event.target.closest('button[data-live]');
		if (!hit) return;
		const [name, what, ...rest] = hit.dataset.live.split(' ');
		const value = rest.join(' ');
		const view = views[name];
		if (what === 'page') view.page += Number(value);
		if (what === 'open') view.open = view.open.includes(value) ? view.open.filter((id) => id !== value) : [...view.open, value];
		if (what === 'sort') {
			// A new heading sorts numbers and dates from the biggest, words from A.
			const [by, down] = view.sort ?? [];
			view.sort = [value, by === value ? !down : !['key', 'name', 'who', 'by', 'id', 'reason'].includes(value)];
			view.page = 0;
		}
		fill(name);
	});
	root.addEventListener('change', (event) => {
		const [name, what] = event.target.dataset?.live?.split(' ') ?? [];
		if (what !== 'by') return;
		Object.assign(views[name], { by: event.target.value, page: 0, open: [] });
		fill(name);
	});
	draw(s);
	return (next) => {
		if (views.changes) views.changes.page = 0;
		draw(next);
	};
}
