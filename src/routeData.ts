import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// "On this page" shows only when it has something to choose from: a page without headings would list one line, "Overview".
export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	if (route.toc && route.toc.items.length < 2) route.toc = undefined;
});
