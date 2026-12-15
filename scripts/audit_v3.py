#!/usr/bin/env python3
"""Focused V3 release contracts for protected conversion and shared site systems."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]

def read(path: str) -> str:
    return (ROOT / path).read_text(encoding="utf-8")

lead = read("components/LeadForm.tsx")
lead_api = read("app/api/submit-lead/route.ts")
contact = read("app/contact-us/page.tsx")
chrome = read("components/SiteChrome.tsx")
navigation = read("components/SiteNavigation.tsx")
reviews = read("lib/reviews.ts")
review_component = read("components/Reviews.tsx")
layout = read("app/layout.tsx")
service_page = read("app/services/[slug]/page.tsx")
service_body = read("app/services/[slug]/guide-sections.tsx")
service_index = read("app/services/page.tsx")
home_page = read("components/Marketing.tsx")
blog_index = read("app/blog/page.tsx")
research_index = read("app/research/page.tsx")
blog_page = read("app/blog/[slug]/page.tsx")
research_page = read("app/research/[slug]/page.tsx")
editorial_card = read("components/EditorialCard.tsx")
category_filter = read("components/CategoryFilter.tsx")
motion_layer = read("components/MotionLayer.tsx")
package_manifest = read("package.json")
canonical_proxy = read("proxy.ts")
thumbnail_references = []
for library_file in (ROOT / "lib").glob("*.ts"):
    thumbnail_references.extend(
        (library_file, value)
        for value in re.findall(r"[\"']thumbnail[\"']\s*:\s*[\"']([^\"']+)[\"']", library_file.read_text(encoding="utf-8"))
    )
missing_thumbnail_paths = [
    f"{source.relative_to(ROOT)} -> public/{value.lstrip('/')}"
    for source, value in thumbnail_references
    if not (ROOT / "public" / value.lstrip("/")).is_file()
]
duplicate_content_slugs = {}
for content_type in ("blog", "research"):
    slug_sources = {}
    for library_file in (ROOT / "lib").glob("*.ts"):
        if content_type not in library_file.name.lower():
            continue
        source = library_file.read_text(encoding="utf-8")
        for match in re.finditer(r"[\"']slug[\"']\s*:\s*[\"']([^\"']+)[\"']", source):
            slug = match.group(1)
            slug_sources.setdefault(slug, []).append(str(library_file.relative_to(ROOT)))
    for slug, sources in slug_sources.items():
        if len(sources) > 1:
            duplicate_content_slugs[f"{content_type}: {slug}"] = sources

contracts = {
    "lead posts to protected endpoint": "fetch('/api/submit-lead'" in lead,
    "lead keeps the native submit event available to ACR tracking": "onSubmit={submit}" in lead and "ACR captures the native submit event once." in lead and "acrtracking.stealthagents.us/v1/tracker.js" in layout,
    "lead success routes to thank-you": "router.push('/thank-you')" in lead,
    "honeypot remains enforced": "form.get('website_url')" in lead_api,
    "full contact source contract remains prefix based": "source.startsWith('contact-page')" in lead_api,
    "business email rejection remains client and server side": "personalDomains.has" in lead and "personalDomains.has" in lead_api,
    "upstream lead forwarding remains available": "process.env.ACR_LEAD_ENDPOINT" in lead_api,
    "Mattermost fallback remains active": "sendLeadFallbackToMattermost" in lead_api,
    "contact uses the protected source prefix": "contact-page-consultation" in contact,
    "scheduler does not precede the full form": "go.oncehub.com" not in contact,
    "scheduler remains on the post-submit route": "go.oncehub.com" in read("app/thank-you/page.tsx"),
    "timed modal is removed globally": "TimedLeadModal" not in layout,
    "parent attribution is globally visible": "Powered by StealthAgents" in chrome,
    "primary navigation has exactly three configured options": navigation.count("label: '") == 3,
    "primary navigation exposes route active and scrolled states": "aria-current" in navigation and "data-scroll-state" in navigation,
    "approved review collection has at least ten records": len(re.findall(r"\bid: '[^']+'", reviews)) >= 10,
    "contact uses approved review collection": "ReviewMarquee" in contact,
    "review rail renders each approved record once": review_component.count("stealthAgentsReviews.map") == 1 and "clone" not in review_component,
    "contact uses official Bacolod team asset": "/brand/stealth-agents-team-bacolod.png" in read("lib/media.ts") and "media.officialTeam" in contact,
    "service template contains workflow, controls, boundaries, examples and FAQs": all(token in service_body for token in ("workflow", "controls", "boundaries", "scenarios", "questions")) and all("<GuideSections" in route for route in (service_page, read("app/services/[slug]/approved-guide.tsx"))),
    "service directory uses role icons instead of decorative indexes": "ServiceRoleIcon" in service_index and "service-index" not in service_index,
    "service workflow keeps order while showing icons": 'className="service-workflow-list"' in service_body and "ServiceIcon" in service_body and "index + 1" not in service_body,
    "homepage workflow keeps order while showing icons": 'className="method-steps"' in home_page and "ServiceIcon" in home_page,
    "role guidance uses an ordered icon list": 'className="guidance-list"' in service_index and "guidance-icon" in service_index and "counter-reset:guidance" not in service_index,
    "starting-service choices use unordered service icons": "decision-options" in service_index and "decision-option-icon" in service_index,
    "blog index stays static and ships every category card": "CategoryFilter" in blog_index and "searchParams" not in blog_index and "blogPosts.map" in blog_index,
    "research index stays static and ships every category card": "CategoryFilter" in research_index and "searchParams" not in research_index and "researchPosts.map" in research_index,
    "category filters update query URLs and support browser back": "window.history.pushState" in category_filter and "popstate" in category_filter,
    "category filters hide nonmatching server-rendered cards": "card.hidden" in category_filter and "data-category={category}" in editorial_card,
    "editorial cards use optimized images and accessible text links": "next/image" in editorial_card and "<h2><Link" in editorial_card,
    "media reveals use native observation and honor reduced motion": "IntersectionObserver" in motion_layer and "prefers-reduced-motion: reduce" in motion_layer and "gsap" not in motion_layer.lower(),
    "GSAP is not included in site dependencies": '"gsap"' not in package_manifest and '"@gsap/react"' not in package_manifest,
    "research sources are not presented as ordered steps": 'className="source-list"' in research_page and "<ol>" not in research_page,
    "blog template uses generated TOC sidebar": "ArticleSidebar" in blog_page and "tocItems" in blog_page,
    "research template uses generated TOC sidebar": "ArticleSidebar" in research_page and "tocItems" in research_page,
    "canonical proxy uses fixed production allowlist and preserves path and query": all(token in canonical_proxy for token in (
        'const CANONICAL_ORIGIN = "https://accountspayablemanager.com"',
        '"www.accountspayablemanager.com"',
        'destination.pathname = `/${request.nextUrl.pathname.replace(/^\\/+/, "")}`',
        'destination.search = request.nextUrl.search',
        '"cf-visitor"',
        '"x-forwarded-proto"',
        'NextResponse.redirect',
        '308',
    )),
    "design registry exists": (ROOT / "design-registry.json").is_file(),
    "all declared article thumbnail paths resolve to local assets": not missing_thumbnail_paths,
    "blog and research content use unique route slugs": not duplicate_content_slugs,
    "every route renderer exposes the shared skip target": all('id="main-content"' in read(path) for path in (
        "components/Marketing.tsx", "app/about/page.tsx", "app/blog/page.tsx", "app/blog/[slug]/page.tsx",
        "app/contact-us/page.tsx", "app/services/page.tsx", "app/services/[slug]/service-guide-layout.tsx",
        "app/research/page.tsx", "app/research/[slug]/page.tsx", "app/privacy/page.tsx",
        "app/terms/page.tsx", "app/thank-you/page.tsx", "app/thanks-whats-next/page.tsx", "app/not-found.tsx"
    )) and all('<ServiceGuideLayout' in read(path) for path in (
        "app/services/[slug]/page.tsx", "app/services/[slug]/approved-guide.tsx"
    )),
}

failed = [name for name, passed in contracts.items() if not passed]
for name, passed in contracts.items():
    print(f"{'PASS' if passed else 'FAIL'}: {name}")
for path in missing_thumbnail_paths:
    print(f"FAIL: missing thumbnail asset {path}")
for slug, sources in duplicate_content_slugs.items():
    print(f"FAIL: duplicate content slug {slug} in {', '.join(sources)}")
if failed:
    raise SystemExit(f"V3 contracts failed: {', '.join(failed)}")
print(f"PASS: {len(contracts)} focused V3 contracts")
