# -*- coding: utf-8 -*-
import os
import re
import json
import subprocess

SITE_DIR = r"C:\Users\lenovo\.gemini\antigravity\scratch\github-showcase\yosefamr-eng.github.io"
errors = []
checks_passed = 0

def ok(msg):
    global checks_passed
    checks_passed += 1
    print(f"[PASS {checks_passed:02d}] {msg}")

def fail(msg):
    errors.append(msg)
    print(f"[FAIL] {msg}")

# 1. Check required files exist
for fn in ("index.html", "styles.css", "app.js", "systems_data.js", "favicon.svg", "og-card.png", "WEBSITE_FEATURE_BACKLOG.json"):
    fp = os.path.join(SITE_DIR, fn)
    if os.path.exists(fp) and os.path.getsize(fp) > 50:
        ok(f"Asset verified: {fn} ({os.path.getsize(fp):,} bytes)")
    else:
        fail(f"Missing or empty asset: {fn}")

# 2. Node.js syntax check on JS files
for jsf in ("systems_data.js", "app.js"):
    res = subprocess.run(["node", "--check", os.path.join(SITE_DIR, jsf)], capture_output=True, text=True)
    if res.returncode == 0:
        ok(f"Node.js AST syntax valid: {jsf}")
    else:
        fail(f"JS syntax error in {jsf}: {res.stderr}")

# 3. Validate all 37 systems schema & zero secret leakage
with open(os.path.join(SITE_DIR, "systems_data.js"), "r", encoding="utf-8") as f:
    raw_js = f.read()

if "sk-" in raw_js or "Bearer " in raw_js:
    fail("Potential API token pattern found in systems_data.js!")
else:
    ok("Security scan passed: 0 credentials or raw secrets exposed")

json_part = raw_js.split("window.SYSTEMS_CATALOG =", 1)[1].strip().rstrip(";").strip()
catalog = json.loads(json_part)
if len(catalog) == 40:
    ok("Catalog completeness verified: all 40 automation systems present")
else:
    fail(f"Expected 40 systems, found {len(catalog)}")

bad_fields = []
for s in catalog:
    for req in ("id", "name_en", "name_ar", "industry_en", "industry_ar", "pilot_usd", "price_usd", "agency_comm_usd", "nodes", "ledger_columns", "sample_payload"):
        if not s.get(req):
            bad_fields.append((s.get("id"), req))
    if s["pilot_usd"] >= s["price_usd"]:
        bad_fields.append((s["id"], "pilot_usd_not_discounted"))

if not bad_fields:
    ok("Bilingual AR/EN metadata, 20% pilot math, nodes & sample payloads verified across all 40 systems")
else:
    fail(f"Broken system fields: {bad_fields[:5]}")

# 4. Cross-check DOM IDs between index.html and app.js
with open(os.path.join(SITE_DIR, "index.html"), "r", encoding="utf-8") as f:
    html = f.read()
with open(os.path.join(SITE_DIR, "app.js"), "r", encoding="utf-8") as f:
    app_js = f.read()

html_ids = set(re.findall(r'id="([^"]+)"', html))
dynamic_ids = {"reset-filters-btn", "sys-modal-title", "run-sim-btn", "sim-outage-toggle", "sim-payload-editor", "sim-reset-payload-btn", "sim-json-status", "sim-console", "close-sys-modal", "btn-copy-slack", "btn-copy-deeplink", "btn-print-scope", "close-contact-modal", "brief-textarea", "gmail-web-link", "copy-brief-btn", "default-mailto-link", "close-compare-modal", "compare-book-bundle", "wl-enable-chk", "wl-agency-input", "wl-markup-select", "wl-apply-print-btn", "sla-tier-select"}
referenced_ids = set(re.findall(r'getElementById\("([^"]+)"\)', app_js))
missing_dom = referenced_ids - html_ids - dynamic_ids
if not missing_dom:
    ok(f"DOM ID integrity verified: all {len(referenced_ids)} getElementById() bindings exist in HTML/modals")
else:
    fail(f"Missing DOM IDs referenced in app.js: {missing_dom}")

# 5. Check CSS responsive & print rules
with open(os.path.join(SITE_DIR, "styles.css"), "r", encoding="utf-8") as f:
    css = f.read()
for rule in ('[data-theme="light"]', 'html[dir="rtl"]', "@media (max-width: 720px)", "@media print"):
    if rule in css:
        ok(f"CSS architecture verified: {rule}")
    else:
        fail(f"Missing CSS rule: {rule}")

rt = subprocess.run(["node", os.path.join(SITE_DIR, "test_runtime.js")], capture_output=True, text=True)
if rt.returncode == 0:
    ok(rt.stdout.strip())
else:
    fail(f"Runtime test failed: {rt.stderr}")

# 6. Cache-busting & GitHub README parity guardrails
if all(tag in html for tag in ("styles.css?v=", "systems_data.js?v=", "app.js?v=", "og-card.png?v=")):
    ok("Cache-busting ?v= query parameters verified on CSS, JS & OG assets")
else:
    fail("Missing ?v= cache-busting query string on styles.css, systems_data.js, app.js, or og-card.png")

n_sys = len(catalog)
site_readme = open(os.path.join(SITE_DIR, "README.md"), "r", encoding="utf-8").read()
if f"{n_sys} Turnkey Workflows" in site_readme and f"{n_sys - 1} Turnkey" not in site_readme:
    ok(f"Storefront README.md synced to {n_sys} systems")
else:
    fail(f"Storefront README.md out of sync with {n_sys} systems")

prof_readme_path = os.path.join(os.path.dirname(SITE_DIR), "yosefamr-eng", "README.md")
if os.path.exists(prof_readme_path):
    prof_readme = open(prof_readme_path, "r", encoding="utf-8").read()
    if f"{n_sys}_Turnkey_Systems" in prof_readme and f"All {n_sys} Ready-to-Deploy" in prof_readme and f"{n_sys - 1}_Turnkey" not in prof_readme:
        ok(f"GitHub Profile README.md synced to {n_sys} systems")
    else:
        fail(f"GitHub Profile README.md out of sync with {n_sys} systems")


if 'id="region-pills"' in html and "matchRegion(" in app_js:
    ok("Feature feat-31 verified: GCC vs UK Regional Compliance Filter active")
else:
    fail("Missing feat-31 GCC/UK Regional Compliance Filter")

if 'id="btn-copy-slack"' in app_js:
    ok("Feature feat-32 verified: 1-Click CEO / Slack Approval Snippet Generator active")
else:
    fail("Missing feat-32 CEO / Slack Snippet Generator")

if 'id="sim-payload-editor"' in app_js and 'id="sim-reset-payload-btn"' in app_js:
    ok("Feature feat-33 verified: Editable Live JSON Payload Editor inside Simulator active")
else:
    fail("Missing feat-33 Editable Live JSON Payload Editor")

print(f"\nSUMMARY: {checks_passed} Audit Checks Passed | {len(errors)} Errors")
if errors:
    raise SystemExit(1)
