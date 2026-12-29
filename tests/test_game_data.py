"""Data sanity checks for game.js (no browser needed)."""
import os, re
GAME = open(os.path.join(os.path.dirname(__file__), "..", "game.js")).read()
def test_twelve_rounds_balanced():
    assert GAME.count("phish:true") == 6
    assert GAME.count("phish:false") == 6
def test_every_round_explains():
    assert GAME.count("why:") == 12
def test_only_example_domains():
    domains = re.findall(r"@([a-z0-9.-]+)", GAME)
    assert domains and all(d.endswith(".example") for d in domains)
