# Submission form — answers ready to paste

Everything below is written to drop straight into the BharatGen Embeddathon submission form.
Fill the bracketed placeholders before you submit.

---

## Your project

**Project name**
JanSetu

**Use case**

A citizen who does not read English has to find the government scheme that fits their situation,
and the scheme documents are written in a different language from the one they ask in. Today that
means a Common Service Centre operator manually guessing keywords on myscheme.gov.in, or the citizen
walking away.

Example: a farmer in Madhubani says in Maithili-accented Hindi, "मेरी फसल बारिश और ओलावृष्टि से खराब
हो गई है, फसल बीमा का पैसा कैसे मिलेगा?" JanSetu returns the Pradhan Mantri Fasal Bima Yojana record
first — with the official passage, the eligibility checklist, the documents to carry and the helpline
— even though that record is written in English and the question was asked in Hindi. A Tamil question
about a daughter's college hostel fee retrieves the National Scholarship Portal record; a Marathi
question about heart and knee surgery retrieves Ayushman Bharat. No translation step, no generated
text: the product finds and shows the real document.

The second half is the same machinery pointed at municipal complaints: one Marathi complaint about a
broken streetlight and uncollected garbage is routed to Roads, Bridges & PWD, and repeat complaints
filed in Hindi or English the same week are flagged as likely duplicates before they become a fourth
ticket for the same pothole.

**What it does**

JanSetu embeds a citizen's question in any of 22 Indian languages or English and retrieves the
government scheme, advisory or legal-aid notice that answers it — including documents written in a
different language — showing the official passage, eligibility, documents and helpline verbatim.
The same embedding index routes citizen complaints to the right municipal department and flags
duplicate complaints across languages. Param 2 Embedding is the only AI model in the product; there
is no LLM, so the product finds and shows content instead of writing it.

**Who it's for**

Common Service Centre (CSC) operators and municipal helpdesk staff, who are the ones actually
filling these forms for citizens today; farmers and small shopkeepers who ask in their own language;
students and parents looking for scholarships; and citizens filing a grievance in a language the
receiving office does not read.

**Future plans / vision**

1. Replace the 100 curated records with the full myscheme.gov.in and state-portal corpus, and index
   every state circular as it is published, so a CSC operator's local scheme is searchable the day it
   is issued.
2. Ship it where the work already happens: a CSC operator console, a WhatsApp-style lookup, and a
   municipal ward dashboard for duplicate detection.
3. Turn the grievance router into a real triage queue with SLA timers, so a routed complaint is
   measurably faster to close.
4. Grow the evaluation set from 24 questions to a few hundred, balanced across all 22 languages, and
   publish the numbers per language.

**GitHub repository link**

https://github.com/QuantumCoder-14/jansetu

**Languages tested on**

Queries: Hindi, Tamil, Marathi, Bengali, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia, Urdu,
Assamese, and Hinglish (Roman-script Hindi-English). Corpus: all 22 scheduled Indian languages plus
English (23 languages, every one represented in the 100 documents). Interface: all 23.

**Live demo link** _(optional)_
[FILL IN if you host it — make sure it opens in a private window]

**Presentation link** _(optional)_
[FILL IN a Google Slides / Drive link set to "Anyone with the link"]

---

## Inside the repo

**README.md** — what it does and for whom, how to run it, every model call, results, languages
tested, credits. `README.md`

**Evaluation** — `evaluation/` holds the 24 test queries (`queries.csv`), the Param 2 results
(`results.md`, produced by `npm run eval`), and the measured keyword-search comparison
(`keyword_baseline_results.md`): BM25 scores Recall@1 29.2% / Recall@3 37.5% on the same questions,
and misses the cross-lingual cases outright.

---

## Your team

**API key used** — [PASTE THE EVENT KEY EMAILED TO YOUR TEAM]

**Solo or team, and team name** — [Solo → your full name as the team name, or team name]

**Techfest Team ID and Competition ID** — [TM-… / BGA-… if you registered on techfest.org, else blank]

**Full names of all members** — [as they should appear on certificates]

**Team lead's email and phone number** — [email] / [phone]

**Team background** — [Tech / Non-tech / Mixed]

**In person or online** — [In person at IIT Bombay / Online]

**Age** — [If any member is under 18, the team takes part for mentorship only]

---

## Confirm

**Declaration** — Param 2 Embedding is the only AI model in our product, the README lists every model
call the product makes, and the work is our own.

**Judging** — We agree that BharatGen does all the judging, and its decisions are final.
