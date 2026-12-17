export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: {enabled: true},
	modules: ["@pinia/nuxt", "nuxt-auth-utils"],
	css: ["~/assets/css/main.css"],
	app: {
		head: {
			htmlAttrs: {lang: "en"},
			title: "Phloq",
			meta: [{name: "description", content: "Phloq — a space for visual stories."}],
			link: [{rel: "icon", href: "/favicon.ico"}],
		},
		pageTransition: {name: "page", mode: "out-in"},
		layoutTransition: {name: "layout", mode: "out-in"},
	},
	runtimeConfig: {
		databaseUrl: "",
		session: {
			cookie: {
				secure: true,
			},
		},
	}
});

