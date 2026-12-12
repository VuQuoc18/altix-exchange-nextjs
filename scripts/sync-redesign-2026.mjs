import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const REDESIGN_DIR = "/Users/admin/Downloads/ALTIX-Website-Redesign-2026";
const SEED_PATH = path.resolve("./seed/seed.json");
const TMP_SQL_PATH = path.resolve("./.tmp-sync-redesign-2026.sql");

const args = new Set(process.argv.slice(2));
const updateSeed = args.has("--seed") || (!args.has("--local") && !args.has("--remote"));
const syncLocal = args.has("--local");
const syncRemote = args.has("--remote");

const ENCODING = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function generateUlid() {
	let now = Date.now();
	let timeStr = "";
	for (let i = 9; i >= 0; i--) {
		timeStr = ENCODING[now % 32] + timeStr;
		now = Math.floor(now / 32);
	}
	let randStr = "";
	for (let i = 0; i < 16; i++) {
		randStr += ENCODING[Math.floor(Math.random() * 32)];
	}
	return timeStr + randStr;
}

function decodeHtml(str) {
	return str
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&nbsp;/g, " ");
}

function escapeSql(val) {
	if (val === null || val === undefined) return "NULL";
	if (typeof val === "boolean") return val ? "1" : "0";
	if (typeof val === "number") return String(val);
	return "'" + String(val).replace(/'/g, "''") + "'";
}

function cleanHref(href) {
	if (!href) return undefined;
	if (/^https?:\/\//i.test(href) || href.startsWith("mailto:")) return href;
	let out = href.replace(/^\.\/|^\.\.\//g, "/");
	if (!out.startsWith("/")) out = "/" + out;
	out = out.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
	return out === "/index" ? "/" : out;
}

function buildRedesignHomeContent() {
	return [
		{
			_type: "altix.hero",
			_key: "home-hero-2026",
			headlineBefore: "Litigation finance &",
			headlineAccent: "global asset recovery",
			subhead: "Preparing qualified legal claims for professional capital.",
			lead: "ALTIX helps claimants and law firms turn complex disputes into funder-ready opportunities through structured case assessment, evidence organization, financial analysis, collectability work, investor materials and ongoing administration.",
			heroImage: "/assets/img/hero-team-pure.webp",
			primaryCtaLabel: "Submit a Matter →",
			primaryCtaUrl: "/submit-a-matter",
			secondaryCtaLabel: "Request Institutional Access →",
			secondaryCtaUrl: "/request-institutional-access",
			tertiaryCtaLabel: "Browse Platform →",
			tertiaryCtaUrl: "https://platform.altix.exchange/",
			workflowCards: [
				{
					icon: "i-folder",
					title: "Case Intake",
					subtitle: "Receive and screen suitable matters",
				},
				{
					icon: "i-bars",
					title: "Funding Review",
					subtitle: "Assess merit, economics and collectability",
				},
				{
					icon: "i-layers",
					title: "Recovery Strategy",
					subtitle: "Structure, coordinate and administer",
				},
			],
			features: [
				{ icon: "i-clipboard", label: "Structured\nDiligence" },
				{ icon: "i-globe", label: "Jurisdiction\nAssessment" },
				{ icon: "i-search", label: "Forensic\nIntelligence" },
				{ icon: "i-lock", label: "Secure\nData Rooms" },
			],
		},
		{
			_type: "altix.ecosystem",
			_key: "home-ecosystem-2026",
			title: "Built for the full recovery ecosystem.",
			items: [
				{
					icon: "i-users",
					title: "Claimants & Businesses",
					description: "Unlock and prepare the value of significant legal claims.",
				},
				{
					icon: "i-scales",
					title: "Law Firms",
					description: "Prepare, structure and progress suitable matters with capital support.",
				},
				{
					icon: "i-coins",
					title: "Funding Participants",
					description: "Review selected, consistently presented legal and recovery opportunities.",
				},
				{
					icon: "i-fingerprint",
					title: "Forensic Experts",
					description: "Strengthen evidence, tracing, intelligence and recoverability.",
				},
			],
		},
		{
			_type: "altix.whatWeDo",
			_key: "home-services-2026",
			title: "A more structured route from case to capital.",
			cards: [
				{
					icon: "i-document",
					title: "Case Readiness",
					description:
						"Evaluate, organize and strengthen matters to meet professional funding requirements.",
					linkText: "Explore →",
					linkUrl: "/case-readiness",
					imageUrl: "/assets/img/service-case.webp",
				},
				{
					icon: "i-layers",
					title: "Professional Funding Process",
					description:
						"Manage a disciplined, transparent process from assessment to suitable capital.",
					linkText: "Explore →",
					linkUrl: "/litigation-funding",
					imageUrl: "/assets/img/service-funding.webp",
				},
				{
					icon: "i-globe",
					title: "Global Asset Recovery",
					description:
						"Coordinate selected cross-border recovery and enforcement strategies.",
					linkText: "Explore →",
					linkUrl: "/global-asset-recovery",
					imageUrl: "/assets/img/service-recovery.webp",
				},
				{
					icon: "i-search",
					title: "Forensic Intelligence",
					description:
						"Apply investigative, financial and data analysis to evidence and recoverability.",
					linkText: "Explore →",
					linkUrl: "/forensic-intelligence",
					imageUrl: "/assets/img/service-forensic.webp",
				},
				{
					icon: "i-gear",
					title: "Case & Portfolio Administration",
					description:
						"Support budgets, milestones, information access and agreed reporting.",
					linkText: "Explore →",
					linkUrl: "/case-administration",
					imageUrl: "/assets/img/service-admin.webp",
				},
			],
		},
		{
			_type: "altix.process",
			_key: "home-process-2026",
			title: "A controlled process from case to capital.",
			steps: [
				{ title: "Submit the opportunity" },
				{ title: "Verify claimant & authority" },
				{ title: "Review legal merit & evidence" },
				{ title: "Assess budget, duration & collectability" },
				{ title: "Prepare investment materials & data room" },
				{ title: "Present to suitable funding participants" },
				{ title: "Monitor budgets & reporting" },
			],
		},
		{
			_type: "altix.underwriting",
			_key: "home-assess-2026",
			title: "What we assess.",
			items: [
				{
					icon: "i-shield",
					title: "Authority & Integrity",
					description:
						"Claimant authority, identity, KYC/AML, sanctions, conflicts and credibility.",
				},
				{
					icon: "i-scales",
					title: "Legal Position",
					description:
						"Cause of action, standing, jurisdiction, evidence and likely defences.",
				},
				{
					icon: "i-coins",
					title: "Economics",
					description:
						"Supported damages, budgets, duration, adverse costs and capital needs.",
				},
				{
					icon: "i-target",
					title: "Collectability",
					description:
						"Defendant solvency, insurance, assets and realistic enforcement routes.",
				},
				{
					icon: "i-layers",
					title: "Structure",
					description:
						"Funding terms, governance, distribution mechanics and legal feasibility.",
				},
				{
					icon: "i-bars",
					title: "Portfolio Risk",
					description:
						"Concentration, jurisdiction, duration and portfolio fit for funding participants.",
				},
			],
		},
		{
			_type: "altix.platformBanner",
			_key: "home-platform-2026",
			title: "Explore the ALTIX platform.",
			body: "Access the ALTIX platform for structured case profiles, professional workflows and permission-based engagement with suitable legal and recovery opportunities.",
			buttonLabel: "Go to platform.altix.exchange →",
			buttonUrl: "https://platform.altix.exchange/",
			screenshotUrl: "/assets/img/platform-dashboard.webp",
		},
		{
			_type: "altix.insights",
			_key: "home-insights-2026",
			title: "Insights & perspectives.",
		},
		{
			_type: "altix.ctaBand",
			_key: "home-cta-2026",
			title: "Start with a structured initial review.",
			body: "Do not send privileged or highly sensitive evidence through the initial contact form. ALTIX will provide secure upload instructions if further materials are required.",
			button: "Submit a Matter →",
			url: "/submit-a-matter",
			secondaryButton: "Browse Platform →",
			secondaryUrl: "https://platform.altix.exchange/",
		},
	];
}

function extractHeroFromRedesign(slug) {
	const rel = slug === "about-leadership" ? "about/leadership/elke-biechele.html" : `${slug}.html`;
	const fp = path.join(REDESIGN_DIR, rel);
	if (!fs.existsSync(fp)) return null;

	const html = fs.readFileSync(fp, "utf8");
	const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || "";
	const heroMatch = main.match(/<section class="hero">([\s\S]*?)<\/section>/i);
	if (!heroMatch) return null;
	const heroHtml = heroMatch[1];

	const eyebrowRaw = (heroHtml.match(/<span class="eyebrow[^"]*">([\s\S]*?)<\/span>/i) || [])[1];
	const h1Raw = (heroHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
	const leadRaw = (heroHtml.match(/<p class="hero-lead">([\s\S]*?)<\/p>/i) || [])[1];
	const microRaw = (heroHtml.match(/<p class="microcopy">([\s\S]*?)<\/p>/i) || [])[1];
	const ctaMatch = heroHtml.match(/<a class="button[^"]*" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);

	// Convert <em>...</em> inside H1 to *...* so [slug].astro renders coral accent safely
	const title = h1Raw
		? decodeHtml(
				h1Raw
					.replace(/<em>([\s\S]*?)<\/em>/gi, "*$1*")
					.replace(/<[^>]+>/g, ""),
			).trim()
		: undefined;

	return {
		eyebrow: eyebrowRaw ? decodeHtml(eyebrowRaw.replace(/<[^>]+>/g, "")).trim() : undefined,
		title,
		lead: leadRaw ? decodeHtml(leadRaw.replace(/<[^>]+>/g, "")).trim() : undefined,
		microcopy: microRaw ? decodeHtml(microRaw.replace(/<[^>]+>/g, "")).trim() : undefined,
		hero_cta_label: ctaMatch
			? decodeHtml(ctaMatch[2].replace(/<[^>]+>/g, "")).trim()
			: undefined,
		hero_cta_url: ctaMatch ? cleanHref(ctaMatch[1]) : undefined,
	};
}

function updateSeedJson() {
	const seed = JSON.parse(fs.readFileSync(SEED_PATH, "utf8"));

	// Update site tagline/title
	if (seed.settings) {
		seed.settings.title = "ALTIX Exchange | Litigation Finance & Global Asset Recovery";
		seed.settings.tagline =
			"ALTIX prepares selected legal and recovery matters for professional funding through structured assessment, evidence organization, collectability analysis and controlled capital access.";
	}

	for (const page of seed.content.pages) {
		if (page.slug === "home") {
			page.data = {
				title: "Home",
				eyebrow: "Litigation finance & global asset recovery",
				lead: "Preparing qualified legal claims for professional capital.",
				content: buildRedesignHomeContent(),
			};
			continue;
		}

		if (fs.existsSync(REDESIGN_DIR)) {
			const hero = extractHeroFromRedesign(page.slug);
			if (hero) {
				if (hero.title) page.data.title = hero.title;
				if (hero.eyebrow) page.data.eyebrow = hero.eyebrow;
				if (hero.lead) page.data.lead = hero.lead;
				if (hero.microcopy) page.data.microcopy = hero.microcopy;
				if (hero.hero_cta_label) {
					page.data.hero_cta_label = hero.hero_cta_label;
					page.data.hero_cta_url = hero.hero_cta_url;
				}
			}
		}

		// Fix thank-you button URL if it was /index
		if (page.slug === "thank-you") {
			page.data.hero_cta_label = "Return home";
			page.data.hero_cta_url = "/";
			page.data.show_cta_band = false;
		}

		// Fix about page mission & leadership bio to match Redesign 2026
		if (page.slug === "about") {
			page.data.content = [
				{
					_type: "altix.intro",
					_key: "about-intro-1",
					eyebrow: "Company",
					title: "Our mission.",
					subtitle:
						"To make suitable legal and recovery matters easier for professional capital to understand, assess, structure and monitor.",
				},
				{
					_type: "block",
					_key: "about-h3-1",
					style: "h3",
					children: [{ _type: "span", _key: "s1", text: "What ALTIX is building", marks: [] }],
				},
				{
					_type: "block",
					_key: "about-p-1",
					style: "normal",
					children: [
						{
							_type: "span",
							_key: "s2",
							text: "The first stage is a private professional marketplace supported by structured intake, case preparation and permission-based investor access. Later stages may include portfolio products, data subscriptions, digital ownership records and approved transfers where legally permitted.",
							marks: [],
						},
					],
				},
				{
					_type: "block",
					_key: "about-h3-2",
					style: "h3",
					children: [{ _type: "span", _key: "s3", text: "What ALTIX is not", marks: [] }],
				},
				{
					_type: "block",
					_key: "about-p-2",
					style: "normal",
					children: [
						{
							_type: "span",
							_key: "s4",
							text: "ALTIX is not a public stock exchange, a retail cryptocurrency exchange or a guarantee of funding or investment performance. Public token trading and an open secondary market are not presented as current services.",
							marks: [],
						},
					],
				},
				{
					_type: "altix.person",
					_key: "about-person-2",
					eyebrow: "Founder",
					title: "Leadership.",
					photo: "/assets/img/elke-biechele.webp",
					name: "Elke Biechele",
					role: "Founder & CEO",
					bio: "Management materials describe more than 25 years of experience across financial services, risk, financial crime, technology and entrepreneurship, with recent focus on international financial-crime investigations and asset recovery.",
					linkText: "Full profile",
					linkUrl: "/about/leadership/elke-biechele",
				},
			];
		}

		// Fix about-leadership page content so it uses Redesign 2026 bio cleanly
		if (page.slug === "about-leadership") {
			page.data.title = "Elke Biechele";
			page.data.eyebrow = "Leadership";
			page.data.lead = "Founder and Chief Executive Officer of ALTIX Exchange.";
			page.data.content = [];
		}
	}

	fs.writeFileSync(SEED_PATH, JSON.stringify(seed, null, 2) + "\n", "utf8");
	console.log(`Updated ${SEED_PATH} (${seed.content.pages.length} pages, ${seed.content.posts.length} posts)`);
	return seed;
}

function syncToD1(seed, targetFlag) {
	console.log(`\nSyncing Redesign 2026 content to D1 (${targetFlag})...`);
	const pagesOut = execSync(
		`npx wrangler d1 execute altix-marketing ${targetFlag} --command "SELECT id, slug FROM ec_pages;" --json`,
		{ encoding: "utf8" },
	);
	const existingPages = JSON.parse(pagesOut)[0]?.results || [];
	const pageIdMap = new Map(existingPages.map((p) => [p.slug, p.id]));

	const postsOut = execSync(
		`npx wrangler d1 execute altix-marketing ${targetFlag} --command "SELECT id, slug FROM ec_posts;" --json`,
		{ encoding: "utf8" },
	);
	const existingPosts = JSON.parse(postsOut)[0]?.results || [];
	const postIdMap = new Map(existingPosts.map((p) => [p.slug, p.id]));

	const now = new Date().toISOString();
	const statements = [];

	// Upsert all 29 pages (including home!) — never deletes any editor-created pages
	for (const page of seed.content.pages) {
		const slug = page.slug;
		const entryId = pageIdMap.get(slug) || generateUlid();
		const revisionId = generateUlid();
		const data = page.data || {};

		const title = data.title || slug;
		const eyebrow = data.eyebrow ?? null;
		const lead = data.lead ?? null;
		const content = data.content ? JSON.stringify(data.content) : null;
		const heroCtaLabel = data.hero_cta_label ?? null;
		const heroCtaUrl = data.hero_cta_url ?? null;
		const microcopy = data.microcopy ?? null;
		const showCtaBand =
			data.show_cta_band === undefined || data.show_cta_band === null
				? null
				: data.show_cta_band
					? 1
					: 0;

		statements.push(
			`INSERT INTO "revisions" ("id", "collection", "entry_id", "data", "author_id", "created_at") VALUES (${escapeSql(revisionId)}, 'pages', ${escapeSql(entryId)}, ${escapeSql(JSON.stringify(data))}, NULL, ${escapeSql(now)});`,
		);

		statements.push(
			`INSERT INTO "ec_pages" ("id", "slug", "status", "created_at", "updated_at", "published_at", "version", "live_revision_id", "draft_revision_id", "locale", "translation_group", "title", "eyebrow", "lead", "content", "hero_cta_label", "hero_cta_url", "microcopy", "show_cta_band") VALUES (${escapeSql(entryId)}, ${escapeSql(slug)}, 'published', ${escapeSql(now)}, ${escapeSql(now)}, ${escapeSql(now)}, 1, ${escapeSql(revisionId)}, ${escapeSql(revisionId)}, 'en', ${escapeSql(entryId)}, ${escapeSql(title)}, ${escapeSql(eyebrow)}, ${escapeSql(lead)}, ${escapeSql(content)}, ${escapeSql(heroCtaLabel)}, ${escapeSql(heroCtaUrl)}, ${escapeSql(microcopy)}, ${escapeSql(showCtaBand)}) ON CONFLICT("id") DO UPDATE SET "status" = 'published', "title" = ${escapeSql(title)}, "eyebrow" = ${escapeSql(eyebrow)}, "lead" = ${escapeSql(lead)}, "content" = ${escapeSql(content)}, "hero_cta_label" = ${escapeSql(heroCtaLabel)}, "hero_cta_url" = ${escapeSql(heroCtaUrl)}, "microcopy" = ${escapeSql(microcopy)}, "show_cta_band" = ${escapeSql(showCtaBand)}, "updated_at" = ${escapeSql(now)}, "live_revision_id" = ${escapeSql(revisionId)}, "draft_revision_id" = ${escapeSql(revisionId)};`,
		);
	}

	// Upsert the 3 foundational Insights posts — leaves any user-created posts completely untouched
	for (const post of seed.content.posts) {
		const slug = post.slug;
		const entryId = postIdMap.get(slug) || generateUlid();
		const revisionId = generateUlid();
		const data = post.data || {};

		const title = data.title || slug;
		const excerpt = data.excerpt ?? null;
		const content = data.content ? JSON.stringify(data.content) : null;
		const pubDate = data.published_at || now;

		statements.push(
			`INSERT INTO "revisions" ("id", "collection", "entry_id", "data", "author_id", "created_at") VALUES (${escapeSql(revisionId)}, 'posts', ${escapeSql(entryId)}, ${escapeSql(JSON.stringify(data))}, NULL, ${escapeSql(now)});`,
		);

		statements.push(
			`INSERT INTO "ec_posts" ("id", "slug", "status", "created_at", "updated_at", "published_at", "version", "live_revision_id", "draft_revision_id", "locale", "translation_group", "title", "excerpt", "content") VALUES (${escapeSql(entryId)}, ${escapeSql(slug)}, 'published', ${escapeSql(pubDate)}, ${escapeSql(now)}, ${escapeSql(pubDate)}, 1, ${escapeSql(revisionId)}, ${escapeSql(revisionId)}, 'en', ${escapeSql(entryId)}, ${escapeSql(title)}, ${escapeSql(excerpt)}, ${escapeSql(content)}) ON CONFLICT("id") DO UPDATE SET "status" = 'published', "title" = ${escapeSql(title)}, "excerpt" = ${escapeSql(excerpt)}, "content" = ${escapeSql(content)}, "updated_at" = ${escapeSql(now)}, "live_revision_id" = ${escapeSql(revisionId)}, "draft_revision_id" = ${escapeSql(revisionId)};`,
		);
	}

	fs.writeFileSync(TMP_SQL_PATH, statements.join("\n") + "\n", "utf8");
	try {
		execSync(`npx wrangler d1 execute altix-marketing ${targetFlag} --file "${TMP_SQL_PATH}"`, {
			stdio: "inherit",
		});
		console.log(`Synced ${seed.content.pages.length} pages and ${seed.content.posts.length} posts to D1 (${targetFlag}).`);
	} finally {
		if (fs.existsSync(TMP_SQL_PATH)) fs.unlinkSync(TMP_SQL_PATH);
	}
}

const seed = updateSeed ? updateSeedJson() : JSON.parse(fs.readFileSync(SEED_PATH, "utf8"));
if (syncLocal) syncToD1(seed, "--local");
if (syncRemote) syncToD1(seed, "--remote");
