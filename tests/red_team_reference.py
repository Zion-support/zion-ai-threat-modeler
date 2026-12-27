"""Threat Modeler: replace the broken English reference, not the native menu."""
from html.parser import HTMLParser
from pathlib import Path
from unittest import TestCase, main

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://ziontechgroup.com/"
NATIVE = ["ai-compliance-auditor", "security-awareness-coach", "zion-ai-vendor-risk", "synthetic-data-lab"]
ENGLISH = [
    "ai-red-team-playbook", "compliance-automation", "zion-ai-prompt-router",
    "zion-ai-interview-copilot", "zion-ai-finops-radar", "zion-ai-api-guardian",
    "zion-ai-localization-ops", "cybersecurity", "ai-security-operations-center",
    "security-automation",
]
REPAIRED = ORIGIN + "ai-red-team-playbook/"
DEAD = ORIGIN + "ai-red-team/"


class Menus(HTMLParser):
    def __init__(self):
        super().__init__()
        self.details = 0
        self.nav = []
        self.links = []
        self.native = []
        self.english = []
        self.current = None
        self.repaired = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "details":
            self.details += 1
        if tag == "nav":
            self.nav.append((attrs.get("class", "").split(), attrs.get("lang")))
        if tag == "a":
            href = attrs.get("href", "")
            self.links.append(href)
            native = bool(self.nav and "tools" in self.nav[-1][0])
            english = bool(self.details and self.nav and self.nav[-1][1] == "en")
            if native:
                self.native.append(href)
            if english:
                self.english.append(href)
            if href == REPAIRED:
                self.current = [native, english, []]

    def handle_data(self, data):
        if self.current is not None:
            self.current[2].append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.current is not None:
            native, english, label = self.current
            self.repaired.append((native, english, "".join(label).strip()))
            self.current = None
        if tag == "nav" and self.nav:
            self.nav.pop()
        if tag == "details":
            self.details -= 1


class ReferenceNavigation(TestCase):
    def test_english_reference_is_working_and_context_is_preserved(self):
        for locale in ("en", "pt", "es", "fr", "de"):
            with self.subTest(locale=locale):
                suffix = "" if locale == "en" else locale + "/"
                page = (ROOT / (suffix + "index.html")).read_text(encoding="utf-8")
                parser = Menus()
                parser.feed(page)
                self.assertNotIn(DEAD, parser.links)
                self.assertEqual(parser.links.count(REPAIRED), 1)
                self.assertEqual(parser.repaired, [(False, True, "AI Red-Team Playbook (reference overview)")])
                self.assertEqual(parser.native, [ORIGIN + route + "/" + suffix for route in NATIVE])
                self.assertEqual(parser.english, [ORIGIN + route + "/" for route in ENGLISH])


if __name__ == "__main__":
    main()
