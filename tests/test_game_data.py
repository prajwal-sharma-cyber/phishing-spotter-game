"""Data sanity checks for game.js (no browser needed)."""
import os, re
GAME = open(os.path.join(os.path.dirname(__file__), "..", "game.js")).read()
def test_sixteen_rounds_balanced():
    assert GAME.count("phish:true") == 8
    assert GAME.count("phish:false") == 8
def test_every_round_explains():
    assert GAME.count("why:") == 16
def test_only_example_domains():
    domains = re.findall(r"@([a-z0-9.-]+)", GAME)
    assert domains and all(d.endswith(".example") for d in domains)
def test_max_score_and_threshold():
    assert "score>=120" in GAME  # sharp-eye threshold for 16 rounds x 10
