import { createInertiaApp } from '@inertiajs/vue3';
import createServer from '@inertiajs/vue3/server';
import { renderToString } from '@vue/server-renderer';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createSSRApp, h, type DefineComponent } from 'vue';
import { route as ziggyRoute, ZiggyVue, type Config } from 'ziggy-js';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createServer((page) =>
    createInertiaApp({
        page,
        render: renderToString,
        title: (title) => `${title} - ${appName}`,
        resolve: (name) => resolvePageComponent(`./pages/${name}.vue`, import.meta.glob<DefineComponent>('./pages/**/*.vue')),
        setup({ App, props, plugin }) {
            const shared = page.props.ziggy as Config & { location: string };
            const ziggy = { ...shared, location: new URL(shared.location) };

            Object.assign(globalThis, {
                Ziggy: ziggy,
                route: (name: string, params?: any, absolute?: boolean) => ziggyRoute(name, params, absolute, ziggy as any),
            });

            return createSSRApp({ render: () => h(App, props) })
                .use(plugin)
                .use(ZiggyVue, ziggy as any);
        },
    }),
);
