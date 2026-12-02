import { defineConfig } from "@apst/oxlint";
import { commonPreset } from "@apst/oxlint/presets/common";
import { nodePreset } from "@apst/oxlint/presets/node";
import { vitestPreset } from "@apst/oxlint/presets/vitest";

export default defineConfig(
    {
        options: {
            typeAware: true,
            typeCheck: true,
        },
        overrides: [
            {
                files: ["**/*.test.ts"],
                rules: {
                    // `expect(object.method)` never invokes the method, so the
                    // lost `this` binding the rule warns about cannot happen.
                    "typescript/unbound-method": "off",
                    "vitest/expect-expect": [
                        "warn",
                        {
                            assertFunctionNames: [
                                "expect",
                                "expectTypeOf",
                                "assert",
                                "assertType",
                                "assertEnvRecord",
                            ],
                        },
                    ],
                },
            },
        ],
    },
    [
        // Foundation
        commonPreset(),
        // Environment
        nodePreset(),
        // Test
        vitestPreset(),
    ],
);
