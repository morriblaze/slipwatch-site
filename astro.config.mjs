// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { SUPPORT_PORTAL } from './src/support.mjs';

// The help menu, in order. Each entry is a page file in src/content/docs (without ".md"), or a group of them. One entry
// is a link to another place: Support opens the support portal.
// Step 9 (7 Dec 2026): the report's pages are grouped as "Reports" (their addresses keep /watch/, which the app
// and old links use); Settings follows the settings page's own order; Support is last in Help.
// 8 Dec 2026 (the complete help): "Install and subscription" comes right after Start here; each report has its own
// page, in the report's own order, in a group inside Reports that opens by itself on those pages; "Reference" comes
// before Help, so Support stays last.
// 22 Dec 2026: Support is the portal itself; the page about it, help/support, is called How support works.
const menu = [
	'start-here',
	{
		label: 'Install and subscription',
		items: [
			'get-started/install-slipwatch',
			'get-started/free-trial-and-subscription',
			'get-started/order-slipwatch-if-you-pay-yearly',
			'get-started/remove-slipwatch',
		],
	},
	{
		label: 'Reports',
		items: [
			'watch/get-your-first-report',
			'watch/how-slipwatch-reads-history',
			'watch/what-the-numbers-mean',
			{
				label: 'Each report',
				collapsed: true,
				items: [
					'watch/trend',
					'watch/delivery',
					'watch/all-due-date-changes',
					'watch/overdue',
					'watch/changes-by-reason',
					'watch/most-moved',
					'watch/people',
				],
			},
			'watch/find-who-moved-a-deadline',
			'watch/get-an-email-when-a-due-date-moves',
			'watch/arrange-the-report-page',
			'watch/share-the-report',
		],
	},
	{
		label: 'Ask',
		items: [
			'ask/turn-on-ask',
			'ask/when-slipwatch-asks-you-for-a-reason',
			'ask/fill-in-missing-reasons',
		],
	},
	{
		label: 'Enforce',
		items: ['enforce/set-up-enforce', 'enforce/change-a-due-date-when-its-locked', 'enforce/unlock-due-dates'],
	},
	{
		label: 'Settings',
		items: [
			'settings/pause-slipwatch',
			'settings/what-the-reports-count',
			'settings/who-can-see-the-reports',
			'settings/edit-the-reason-list',
		],
	},
	{
		label: 'Reference',
		items: ['reference/who-can-do-what', 'reference/what-works-where', 'reference/words-slipwatch-uses'],
	},
	{
		label: 'Help',
		items: [
			'help/faq',
			'help/what-slipwatch-can-see-and-change',
			'help/support',
			{
				label: 'Support',
				link: SUPPORT_PORTAL,
				attrs: { target: '_blank', rel: 'noopener', 'aria-label': 'Support (opens in a new tab)' },
			},
		],
	},
];

// Old addresses that moved: each one forwards to its new page, so old links keep working.
const redirects = {
	'/help/common-questions': '/help/faq/',
	'/settings/choose-which-projects-slipwatch-covers': '/settings/pause-slipwatch/',
};

// A page marked "draft: true" is left out of the public site by Starlight, and a menu
// entry pointing at a missing page breaks the build. So the public menu lists only
// written pages, and a group with no written pages is left out, a group inside a
// group too. The preview on Joanna's computer ("astro dev") shows everything.
const isPreview = process.argv.includes('dev');
const docsFolder = new URL('./src/content/docs/', import.meta.url);

/** @param {string} slug */
function isWritten(slug) {
	const text = fs.readFileSync(new URL(slug + '.md', docsFolder), 'utf8');
	const frontMatter = text.split(/^---\s*$/m)[1] ?? '';
	return !/^draft:\s*true\s*$/m.test(frontMatter);
}

/**
 * @typedef {{ label: string, link: string, attrs?: Record<string, string> }} MenuLink
 * @typedef {string | MenuLink | { label: string, collapsed?: boolean, items: MenuEntry[] }} MenuEntry
 * @param {MenuEntry[]} entries
 * @returns {MenuEntry[]}
 */
function publicMenu(entries) {
	return entries.flatMap((entry) => {
		if (typeof entry === 'string') return isPreview || isWritten(entry) ? [entry] : [];
		if ('link' in entry) return [entry];
		const items = publicMenu(entry.items);
		return items.length > 0 ? [{ ...entry, items }] : [];
	});
}

const sidebar = publicMenu(menu);

// https://astro.build/config
export default defineConfig({
	site: 'https://slipwatch.app',
	redirects,
	integrations: [
		starlight({
			title: 'Slipwatch',
			// Slipwatch's own logo, colours and browser-tab icon (the brand guide, 19 Dec 2026).
			logo: {
				light: './src/assets/slipwatch-logo-and-name.svg',
				dark: './src/assets/slipwatch-logo-and-name-on-dark.svg',
				replacesTitle: true,
			},
			favicon: '/favicon.svg',
			sidebar,
			// Click-to-enlarge for screenshots (public/zoom.js). A local file, nothing from other sites.
			head: [
				{ tag: 'script', attrs: { src: '/zoom.js', defer: true } },
				// Counts visits, without cookies, and runs the privacy page's button "Don't count my visits" (public/count.js).
				{ tag: 'script', attrs: { src: '/count.js', defer: true } },
				// The same icon for browsers that can't read favicon.svg, and for a phone's home screen.
				{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
				// The picture a chat or a social site shows beside a link to this website.
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://slipwatch.app/link-preview.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'Slipwatch: Who moved the deadline?' } },
			],
			// The search box (8 Dec 2026, the complete help): the menu no longer shows every page at a glance, the
			// moment the help brainstorm of 11 Oct 2026 named. Pagefind builds its index with the site, and the
			// search runs from slipwatch.app's own files: nothing from other sites, no cookies.
			pagefind: true,
			// Hides the "On this page" list on pages without headings.
			routeMiddleware: './src/routeData.ts',
			// Heading sizes and table tweaks for the help pages.
			customCss: ['./src/styles/brand.css', './src/styles/help.css'],
			components: {
				Footer: './src/components/Footer.astro',
			},
		}),
	],
});
