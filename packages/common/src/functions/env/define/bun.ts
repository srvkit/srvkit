import type { DefinedEnv, DefineEnvOptions } from "#/functions/env/define/node";

export {
    type DefinedEnv,
    type DefineEnvOptions,
} from "#/functions/env/define/node";
type BunEnv = {
    NODE_ENV: string | undefined;
};

type Bun = {
    env: BunEnv;
};

declare global {
    var Bun: Bun;
}

const defineEnv = (options: DefineEnvOptions): DefinedEnv => {
    const rawNodeEnv: string | undefined = Bun.env.NODE_ENV;
    const nodeEnv: string = rawNodeEnv ?? options.fallback;
    const serialized: string = JSON.stringify(nodeEnv);

    return {
        "process.env.NODE_ENV": serialized,
        'Deno.env.get("NODE_ENV")': serialized,
        "Deno.env.get('NODE_ENV')": serialized,
        "Deno.env.get(`NODE_ENV`)": serialized,
        "Bun.env.NODE_ENV": serialized,
    };
};

export { defineEnv };
