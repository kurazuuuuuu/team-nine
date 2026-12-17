import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "../backend/src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "team-nine-backend",
		compatibilityDate: "2026-12-03",
		entrypoint,
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: ["/api/*"],
		},
		domains: ["team-nine.krz-tech.net"],
		env: {
			DB: bindings.d1({
				name: "team-nine",
				id: "2885f40e-957d-487d-b75e-39ead1210207",
			}),
			IMAGES: bindings.r2({
				name: "team-nine-images",
			}),
		},
	},
});
