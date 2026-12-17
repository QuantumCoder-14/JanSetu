# JanSetu — Submission

BharatGen Embeddathon 2026 · Techfest 2026–27, IIT Bombay

---

**1. Project name**

JanSetu

**2. Use case**

A farmer in Bihar types "मेरी फसल बारिश और ओलावृष्टि से खराब हो गई है, फसल बीमा का पैसा कैसे मिलेगा?" The
scheme record that answers him is written in English, and not one word of his question appears in it.
Keyword search returns Pradhan Mantri Awas Yojana first and puts the right record fourth. JanSetu
returns Pradhan Mantri Fasal Bima Yojana first, with the official passage, the eligibility checklist,
the documents to carry and the helpline, marked as a cross-lingual match.

Same failure, same fix, in other languages: a Tamil question about a daughter's college hostel fee
lands the right document at rank 22 under keyword search; Marathi about heart and knee surgery at
rank 41; Kannada about free legal aid at rank 54. JanSetu retrieves all three on meaning.

The second half is the same index pointed at municipal complaints: one Marathi complaint about a
broken streetlight and uncollected garbage routes to Roads, Bridges & PWD, and the same complaint
filed in Hindi the same week is flagged as a duplicate before it becomes a second ticket.

**3. What it does**

Embeds 100 curated welfare records — all 22 scheduled Indian languages plus English — with Param 2
Embedding, then ranks them by meaning for a question asked in any of those languages or in Hinglish.
Each result shows the matched official passage, an eligibility checklist, the documents required, the
helpline, a confidence level and a link to the source. The same index routes citizen complaints to one
of six municipal departments and flags cross-lingual duplicates. Param 2 Embedding is the only model:
no LLM, no re-ranker, nothing generated.

**4. Who it's for**

Citizens who speak an Indian language but face English scheme documents, and the CSC operators,
municipal helpdesk staff, panchayat staff and NGO field workers who look things up for them.

**5. Future plans / vision**

Replace the 100 curated records with the full myscheme.gov.in corpus and index state circulars as they
are published, so a district-specific scheme is searchable the day it is issued. State and district
ranking, so a Bihar scheme outranks a similarly worded Kerala one. Eligibility filters (age, income,
land holding) as plain deterministic code. A CSC operator console and a ward dashboard for duplicate
detection, then a WhatsApp front door.

**6. GitHub repository link**

https://github.com/QuantumCoder-14/JanSetu

**7. Languages tested on**

Queries: Hindi, Tamil, Marathi, Bengali, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia, Urdu,
Assamese, and Hinglish — 24 labelled queries in the evaluation set. Corpus and interface: all 22
scheduled Indian languages plus English (23 languages, every one represented among the 100 records).

**8. Live demo link**

[optional — add only if it opens in a private browser window]

**9. Presentation link**

[optional — Google Slides set to "Anyone with the link"]

**10. README**

In the repo root: what it does and for whom, how to run it, every model call with its endpoint and
input count, results, limitations, credits.

**11. Evaluation**

`evaluation/queries.csv` — 24 labelled queries with their expected document.
`evaluation/keyword_baseline_results.md` — measured BM25 comparison: Recall@1 29.2%, Recall@3 37.5%,
MRR 0.3977.
`evaluation/results.md` — Param 2 numbers, written by `npm run eval`.
`evaluation/EVALUATION.md` — method, metrics, what the numbers do and do not show.
The same benchmark runs live in the product under the Evaluation tab.

**12. API key used**

[paste the event key from the email]

**13. Solo or team, and team name**

[fill in]

**14. Techfest Team ID and Competition ID**

TM-7C5918D512E / [BGA-… if issued]

**15. Full names of all members**

[as they should appear on certificates]

**16. Team lead's email and phone number**

[both required]

**17. Team background**

[Tech / Non-tech / Mixed]

**18. In person or online**

[In person at IIT Bombay / Online]

**19. Age**

[if any member is under 18, the team takes part for mentorship only]

**20. Declaration**

Yes — Param 2 Embedding is the only AI model in our product, the README lists every model call it
makes, and the work is our own.

**21. Judging**

Agree — BharatGen does all the judging, and its decisions are final.
