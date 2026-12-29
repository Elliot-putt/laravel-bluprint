import type { Config, route as routeFn } from 'ziggy-js';
import type { Auth } from '.';

declare global {
    const route: typeof routeFn;
}

declare module 'vue' {
    interface ComponentCustomProperties {
        route: typeof routeFn;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            appName: string;
            auth: Auth;
            csrf_token: string;
            ziggy: Config & { location: string };
        };
    }
}
