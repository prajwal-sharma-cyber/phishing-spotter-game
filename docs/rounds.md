# Rounds and red flags

16 fictional rounds (8 phishing / 8 legit), 10 points each, max 160.
Themes: lookalike domains, IT asking for passwords, CEO/BEC gift cards,
parcel redelivery fees, QR-code phishing (quishing), MFA push fatigue,
shared-document lures and tax-refund scams — balanced by legit receipts,
calendar/payslip notices, security alerts, supplier invoices,
password-manager alerts and maintenance notices that direct you to a
known app/portal with no login link.

## How to access / play
- Play online: https://raw.githack.com/prajwal-sharma-cyber/phishing-spotter-game/main/index.html
- Or clone and open `index.html`:
  `git clone https://github.com/prajwal-sharma-cyber/phishing-spotter-game`
- Data checks: `python3 -m pytest tests/test_game_data.py -q`

All emails are fictional (`.example` domains). Defensive/educational only.
