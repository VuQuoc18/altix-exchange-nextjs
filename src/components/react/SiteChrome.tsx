import React, { useState, useEffect } from "react";
import InstitutionalAccessModal from "./InstitutionalAccessModal";

interface SiteChromeProps {
	currentPath?: string;
}

const WHAT_WE_DO_LINKS = [
	{
		href: "/what-we-do",
		label: "Overview",
		desc: "Explore ALTIX services and capabilities.",
	},
	{
		href: "/case-readiness",
		label: "Case Readiness",
		desc: "Prepare a funder-ready legal asset.",
	},
	{
		href: "/litigation-funding",
		label: "Litigation Funding",
		desc: "Coordinate selected matters with professional capital.",
	},
	{
		href: "/global-asset-recovery",
		label: "Global Asset Recovery",
		desc: "Coordinate legal, forensic and recovery workstreams.",
	},
	{
		href: "/forensic-intelligence",
		label: "Forensic Intelligence",
		desc: "Strengthen diligence, evidence and collectability.",
	},
	{
		href: "/case-administration",
		label: "Case Administration",
		desc: "Support budgets, milestones and reporting.",
	},
];

const WHO_WE_WORK_WITH_LINKS = [
	{
		href: "/who-we-work-with",
		label: "Overview",
		desc: "Four audience pathways in one controlled process.",
	},
	{
		href: "/claimants-and-businesses",
		label: "Claimants & Businesses",
		desc: "Prepare significant legal and recovery matters.",
	},
	{
		href: "/law-firms",
		label: "Law Firms",
		desc: "Turn suitable matters into funder-ready applications.",
	},
	{
		href: "/funding-participants",
		label: "Funding Participants",
		desc: "Request controlled access to selected opportunities.",
	},
	{
		href: "/forensic-experts",
		label: "Forensic Experts",
		desc: "Support evidence, tracing and recovery.",
	},
	{
		href: "/expert-network",
		label: "Professional Network",
		desc: "Apply to be considered for relevant matters.",
	},
];

export default function SiteChrome({ currentPath = "/" }: SiteChromeProps) {
	const [isNavOpen, setIsNavOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const [openMenu, setOpenMenu] = useState<"what" | "who" | null>(null);
	const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);

	const normalizedPath = currentPath.replace(/\/$/, "") || "/";

	useEffect(() => {
		const onScroll = () => setIsScrolled(window.scrollY > 36);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		document.body.classList.toggle("nav-open", isNavOpen);
		return () => {
			document.body.classList.remove("nav-open");
		};
	}, [isNavOpen]);

	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				setIsNavOpen(false);
				setOpenMenu(null);
			}
		};
		const onOpenAccess = () => setIsAccessModalOpen(true);

		document.addEventListener("keydown", onKeyDown);
		window.addEventListener("altix:open-access", onOpenAccess);
		return () => {
			document.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("altix:open-access", onOpenAccess);
		};
	}, []);

	const closeAll = () => {
		setIsNavOpen(false);
		setOpenMenu(null);
	};

	const toggleDropdown = (key: "what" | "who") => {
		setOpenMenu((prev) => (prev === key ? null : key));
	};

	return (
		<>
			<header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
				<div className="container header-inner">
					<a aria-label="ALTIX home" className="logo" href="/" onClick={closeAll}>
						<svg aria-label="ALTIX" className="brand-mark" role="img" viewBox="0 0 180 46">
							<text className="brand-word" fill="currentColor" fontSize="39" x="1" y="34">
								ALTIX
							</text>
							<path
								d="M116 39c20-5 35-15 49-31"
								fill="none"
								stroke="currentColor"
								strokeLinecap="round"
								strokeWidth="3.7"
							/>
							<path
								d="m158 6 12-2-4 12"
								fill="none"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="3.7"
							/>
						</svg>
					</a>

					<button
						aria-controls="primary-nav"
						aria-expanded={isNavOpen}
						className="menu-toggle"
						type="button"
						onClick={() => {
							setIsNavOpen((prev) => {
								if (prev) setOpenMenu(null);
								return !prev;
							});
						}}
					>
						<span />
						<span />
						<span />
						<span className="sr-only">Menu</span>
					</button>

					<nav
						aria-label="Primary navigation"
						className={`primary-nav${isNavOpen ? " is-open" : ""}`}
						id="primary-nav"
					>
						<div className={`nav-item${openMenu === "what" ? " is-open" : ""}`}>
							<button
								aria-expanded={openMenu === "what"}
								className="nav-trigger"
								type="button"
								onClick={() => toggleDropdown("what")}
							>
								What We Do{" "}
								<svg viewBox="0 0 12 12">
									<path d="m2 4 4 4 4-4" />
								</svg>
							</button>
							<div className="nav-menu">
								{WHAT_WE_DO_LINKS.map((item) => (
									<a
										key={item.href}
										href={item.href}
										aria-current={normalizedPath === item.href ? "page" : undefined}
										onClick={closeAll}
									>
										{item.label}
										<span>{item.desc}</span>
									</a>
								))}
							</div>
						</div>

						<a
							href="/how-it-works"
							aria-current={normalizedPath === "/how-it-works" ? "page" : undefined}
							onClick={closeAll}
						>
							How It Works
						</a>

						<div className={`nav-item${openMenu === "who" ? " is-open" : ""}`}>
							<button
								aria-expanded={openMenu === "who"}
								className="nav-trigger"
								type="button"
								onClick={() => toggleDropdown("who")}
							>
								Who We Work With{" "}
								<svg viewBox="0 0 12 12">
									<path d="m2 4 4 4 4-4" />
								</svg>
							</button>
							<div className="nav-menu">
								{WHO_WE_WORK_WITH_LINKS.map((item) => (
									<a
										key={item.href}
										href={item.href}
										aria-current={normalizedPath === item.href ? "page" : undefined}
										onClick={closeAll}
									>
										{item.label}
										<span>{item.desc}</span>
									</a>
								))}
							</div>
						</div>

						<a
							href="/insights"
							aria-current={
								normalizedPath === "/insights" || normalizedPath.startsWith("/insights/")
									? "page"
									: undefined
							}
							onClick={closeAll}
						>
							Insights
						</a>

						<a
							href="/about"
							aria-current={
								normalizedPath === "/about" || normalizedPath.startsWith("/about/")
									? "page"
									: undefined
							}
							onClick={closeAll}
						>
							About
						</a>

						<a
							href="/contact"
							aria-current={normalizedPath === "/contact" ? "page" : undefined}
							onClick={closeAll}
						>
							Contact
						</a>

						{/* Mobile drawer CTA */}
						<div className="nav-mobile-cta">
							<a className="button" href="/submit-a-matter" onClick={closeAll}>
								Submit a Matter →
							</a>
						</div>
					</nav>

					<div className="header-actions">
						<a className="button button--sm" href="/submit-a-matter">
							Submit a Matter →
						</a>
						<a
							className="button button--platform"
							href="https://platform.altix.exchange/"
							rel="noopener noreferrer"
							target="_blank"
						>
							<strong>Browse Platform →</strong>
							<small>platform.altix.exchange</small>
						</a>
					</div>
				</div>
			</header>

			<InstitutionalAccessModal
				isOpen={isAccessModalOpen}
				onClose={() => setIsAccessModalOpen(false)}
			/>
		</>
	);
}
