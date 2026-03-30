"""
E2E Smoke Tests — Code & Orbit
URL: https://code-and-orbit.vercel.app

Covers:
  1. Homepage loads — title, header
  2. Mission briefing renders — narrative, briefing
  3. Monaco editor loads
  4. Run button ("Executar") present
  5. StarMap sidebar visible on desktop (missions listed)
  6. Run wrong code → failure feedback
  7. Run correct code → success + advances mission
  8. Mobile drawer — hamburger opens/closes
"""

import sys
import time
from playwright.sync_api import sync_playwright

BASE_URL = "https://code-and-orbit.vercel.app"
PASS = "✅"
FAIL = "❌"

results = []

def check(name, fn):
    try:
        fn()
        results.append((PASS, name, None))
        print(f"  {PASS} {name}")
    except Exception as e:
        results.append((FAIL, name, str(e)))
        print(f"  {FAIL} {name}")
        print(f"       {str(e)[:120]}")

def set_editor_value(page, code):
    page.wait_for_selector(".monaco-editor", timeout=10000)
    time.sleep(1.0)
    page.evaluate("""(code) => {
        const editors = window.monaco?.editor?.getEditors?.()
        if (editors && editors.length > 0) editors[0].setValue(code)
    }""", code)
    time.sleep(0.3)

print()
print("🧪 E2E Smoke Tests — code-and-orbit.vercel.app")
print("━" * 52)

with sync_playwright() as p:
    browser = p.chromium.launch()

    # ── Desktop ───────────────────────────────────────
    page = browser.new_page(viewport={"width": 1280, "height": 800})
    page.goto(BASE_URL, wait_until="networkidle")

    def t1_title():
        title = page.title().lower()
        assert "code" in title and "orbit" in title, f"title: {page.title()}"

    def t2_header():
        header = page.get_by_text("Code & Orbit").first
        assert header.is_visible()

    def t3_mission_narrative():
        # Mission content visible (narrative/briefing text block)
        page.wait_for_selector(".monaco-editor", timeout=10000)
        # Look for the narrative/briefing section
        content = page.locator("main").first
        text = content.inner_text()
        assert len(text.strip()) > 50, "Mission content too short"

    def t4_monaco_editor():
        page.wait_for_selector(".monaco-editor", timeout=10000)
        assert page.locator(".monaco-editor").first.is_visible()

    def t5_run_button():
        btn = page.locator("button").filter(has_text="Executar Diagnóstico").first
        assert btn.is_visible(), "'Executar Diagnóstico' button not found"

    def t6_starmap_sidebar():
        sidebar = page.locator(".hidden.md\\:flex, aside").first
        # Check for mission items in StarMap
        page.wait_for_selector(".monaco-editor", timeout=5000)
        # StarMap renders mission buttons — look for at least one
        mission_btns = page.locator("nav button, [role='button']")
        count = mission_btns.count()
        assert count >= 1, f"No mission buttons found in sidebar (got {count})"

    def t7_wrong_code_feedback():
        page.goto(BASE_URL, wait_until="networkidle")
        set_editor_value(page, "const x = 42;")  # doesn't export calculateDistance
        page.locator("button").filter(has_text="Executar Diagnóstico").first.click()
        page.wait_for_selector('[aria-live], [role="list"], ul', timeout=8000)
        time.sleep(0.5)
        # Look for red failure items
        red = page.locator("li.bg-red-950, li.text-red-400, li[class*='red']")
        if red.count() == 0:
            # fallback: any list item mentioning failure
            body = page.locator("body").inner_text()
            assert "erro" in body.lower() or "falhou" in body.lower() or "failed" in body.lower(), \
                "No failure feedback visible after wrong code"

    def t8_correct_code_success():
        # Fix the nav-01 bug: loop must stop at length-1 to avoid undefined access
        correct_js = """function calculateDistance(points) {
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    total += Math.sqrt(dx * dx + dy * dy);
  }
  return total;
}
export { calculateDistance }"""
        set_editor_value(page, correct_js)
        page.locator("button").filter(has_text="Executar Diagnóstico").first.click()
        # Wait for success indicator
        # Wait for results list
        page.wait_for_selector("ul li", timeout=8000)
        time.sleep(0.3)
        green = page.locator("li.bg-emerald-950").count()
        red = page.locator("li.bg-red-950").count()
        assert green >= 1 and red == 0, f"Expected all emerald, got green={green} red={red}"

    # ── Mobile ─────────────────────────────────────────
    mobile = browser.new_page(viewport={"width": 390, "height": 844})
    mobile.goto(BASE_URL, wait_until="networkidle")

    def t9_mobile_drawer():
        mobile.wait_for_selector(".monaco-editor", timeout=10000)
        # Mobile top bar has hamburger (first button in mobile top bar)
        hamburger = mobile.locator(".md\\:hidden button").first
        assert hamburger.is_visible(), "Hamburger button not found on mobile"
        hamburger.click()
        time.sleep(0.5)
        # Drawer overlay appears
        overlay = mobile.locator(".fixed.inset-0").first
        assert overlay.is_visible(), "Mobile drawer did not open"
        # Close by clicking the dark backdrop (bg-black/60 div)
        mobile.locator(".fixed.inset-0 div[class*='bg-black']").first.click()
        time.sleep(0.3)

    print()
    print("── Desktop ──────────────────────────────────────")
    check("Title contains 'code-and-orbit'", t1_title)
    check("Header 'Code & Orbit' visible", t2_header)
    check("Mission content renders", t3_mission_narrative)
    check("Monaco editor loads", t4_monaco_editor)
    check("'Executar' button present", t5_run_button)
    check("StarMap sidebar with missions", t6_starmap_sidebar)
    check("Wrong code → failure feedback", t7_wrong_code_feedback)
    check("Correct nav-01 fix → success", t8_correct_code_success)
    print()
    print("── Mobile (390px) ───────────────────────────────")
    check("Mobile drawer opens/closes", t9_mobile_drawer)

    browser.close()

print()
print("━" * 52)
passed = sum(1 for r in results if r[0] == PASS)
failed = sum(1 for r in results if r[0] == FAIL)
status = "✅ ALL PASSED" if failed == 0 else f"❌ {failed} FAILED"
print(f"{status} | {passed}/{len(results)} checks")
print()
sys.exit(0 if failed == 0 else 1)
