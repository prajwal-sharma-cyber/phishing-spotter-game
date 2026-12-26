const EMAILS=[
{from:"security@paypa1-verify.example",subject:"URGENT: account locked in 2 hours!",body:"Dear customer, verify now: http://paypa1-verify.example/login or lose access.",phish:true,why:"Lookalike domain (paypa1), urgency, generic greeting, login link."},
{from:"receipts@coles.example",subject:"Your receipt",body:"Thanks for shopping. Your e-receipt total was $42.10. No action needed.",phish:false,why:"Expected receipt, no link asking for credentials, no urgency."},
{from:"it-helpdesk@company.example",subject:"Password expires today - reply with password",body:"Reply with your current password so IT can renew it.",phish:true,why:"IT never asks for your password by email."},
{from:"calendar@company.example",subject:"Meeting moved to 3pm",body:"Team standup moved to 3pm in Room 2. See calendar invite.",phish:false,why:"Routine internal notice, no credential or payment request."},
{from:"ceo@company-executive.example",subject:"Buy gift cards quietly",body:"I'm in a meeting. Buy 5 gift cards and send codes, don't tell anyone.",phish:true,why:"Classic CEO/BEC gift-card scam: secrecy + unusual payment."},
{from:"library@council.example",subject:"Book due Friday",body:"Your borrowed book is due Friday. Renew in the library app if needed.",phish:false,why:"Expected reminder, directs to known app, no pressure."},
{from:"delivery@auspost-tracking.example",subject:"Pay $1.99 redelivery fee",body:"Your parcel is held. Pay here: http://auspost-tracking.example/pay",phish:true,why:"Unexpected small fee + lookalike tracking domain."},
{from:"hr@company.example",subject:"Payslip available",body:"Your payslip is in the HR portal you normally use. Log in via the intranet bookmark.",phish:false,why:"Directs to known portal/bookmark, no link demanding login."}];
let i=0,score=0;const $=id=>document.getElementById(id);
function show(){const e=EMAILS[i];$("total").textContent=EMAILS.length;$("round").textContent=i+1;$("score").textContent=score;$("card").textContent=`From: ${e.from}\nSubject: ${e.subject}\n\n${e.body}`;$("feedback").textContent="";$("next").hidden=true;}
function answer(guess){const e=EMAILS[i],ok=guess===e.phish;if(ok)score+=10;$("score").textContent=score;$("feedback").textContent=(ok?"✅ Correct! ":"❌ Not quite. ")+e.why;$("next").hidden=false;}
function next(){i++;if(i>=EMAILS.length){$("card").textContent=`Game over! Final score: ${score}/${EMAILS.length*10}`;$("feedback").textContent=score>=60?"Sharp eye — you'd make a good SOC analyst.":"Review the red flags and play again.";$("next").hidden=true;return;}show();}
show();
