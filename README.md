# 🎣 Phishing Spotter Game

Interactive security-awareness game: read fictional emails and decide **phishing or legit**, with instant explanations of the red flags (lookalike domains, urgency, credential requests, BEC gift-card scams).

## How to play
Open `index.html` in a browser, or enable GitHub Pages (Settings → Pages → main branch) and play at the Pages URL. 12 rounds, 10 points each (max 120; 90+ = sharp eye).

## What it teaches
Sender-domain checks, urgency/secrecy pressure, unexpected payment links, and why IT never asks for passwords.

Defensive/educational only. All emails fictional (`.example` domains).
Topics: `phishing`, `security-awareness`, `game`, `javascript`, `cybersecurity`

## New rounds (Dec 2026)

Four rounds added: QR-code phishing (quishing), MFA push fatigue, a legit
security sign-in alert, and a legit supplier invoice — 6 phishing / 6 legit.
Data checks: `python -m pytest tests/test_game_data.py`.

## How to access

- Play online: https://raw.githack.com/prajwal-sharma-cyber/phishing-spotter-game/main/index.html
- Or clone and open `index.html`: `git clone https://github.com/prajwal-sharma-cyber/phishing-spotter-game`
