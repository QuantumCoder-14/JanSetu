# Keyword-search baseline (no model)

BM25 over the same 100-document corpus and the same 24 benchmark
questions. No embedding model is involved: this is what a conventional keyword search box would return.

| Metric | Keyword search (BM25) |
| --- | --- |
| Recall@1 | 29.2% |
| Recall@3 | 37.5% |
| MRR | 0.3977 |

| Case | Query language | Expected document language | Keyword rank | Hit@1 | Top keyword result |
| --- | --- | --- | --- | --- | --- |
| EV-01 | Hindi | English | 4 | no | Pradhan Mantri Awas Yojana (Gramin & Urban 2.0) |
| EV-02 | Tamil | English | 22 | no | Mission Vatsalya Child Sponsorship & Orphan Care (₹4,000/month) |
| EV-03 | Marathi | English | 41 | no | State Health Assurance (MJPJAY / CMCHIS / Swasthya Sathi) |
| EV-04 | Bengali | Bengali | 1 | yes | Pradhan Mantri MUDRA Yojana (Shishu, Kishor, Tarun) |
| EV-05 | Telugu | English | 6 | no | e-NAM National Agriculture Market & MSP Procurement |
| EV-06 | Gujarati | English | 4 | no | National Livestock Mission & Dairy Entrepreneurship Subsidy |
| EV-07 | Kannada | English | 54 | no | National & Permanent Lok Adalat — Free Fast-Track Dispute Settlement |
| EV-08 | Malayalam | Hindi | 14 | no | Senior Citizens Maintenance & Property Protection Tribunal |
| EV-09 | Punjabi | Hindi | 2 | no | Pradhan Mantri Fasal Bima Yojana (PMFBY) |
| EV-10 | Odia | Tamil | 7 | no | Deendayal Antyodaya Yojana (NRLM Women Self-Help Group Credit) |
| EV-11 | Urdu | English | 29 | no | DAY-NULM Urban Homeless Shelters & Street Micro-Enterprise Aid |
| EV-12 | Hinglish | Marathi | 1 | yes | PM-Vidyalaxmi Higher Education Loan & Interest Subsidy |
| EV-13 | Hindi | Hindi | 1 | yes | Pradhan Mantri Awas Yojana (Gramin & Urban 2.0) |
| EV-14 | Hindi | English | 13 | no | PM-YASASVI Top-Class School & College Award (OBC/EBC/DNT) |
| EV-15 | Hindi | English | 45 | no | PM-KUSUM Solar Water Pump & Grid Subsidy |
| EV-16 | Hindi | English | 9 | no | Jal Jeevan Mission (Har Ghar Jal Household Tap Water) |
| EV-17 | Hindi | English | 23 | no | National Cyber Crime Helpline (1930) & Sanchar Saathi Mobile Block |
| EV-18 | Hindi | English | 2 | no | Ladli Laxmi & State Girl Child Education Milestone Bond |
| EV-19 | Hindi | Malayalam | 4 | no | KVIC Gramodyog Vikas Yojana — Pottery, Honey & Artisan Toolkit Grant |
| EV-20 | Gujarati | Gujarati | 1 | yes | PM Krishi Sinchayee Yojana — Drip & Sprinkler Micro-Irrigation |
| EV-21 | Assamese | Assamese | 1 | yes | Saubhagya & Rural Household Electricity Connection Scheme |
| EV-22 | Marathi | Marathi | 1 | yes | KVIC Gramodyog Vikas Yojana — Pottery, Honey & Artisan Toolkit Grant |
| EV-23 | Hindi | Santali | 27 | no | Jawahar Navodaya Vidyalaya & Eklavya Free Residential School |
| EV-24 | Hindi | Hindi | 1 | yes | Tele-Law & Nyaya Bandhu — Free Video Consultation with Lawyers at CSC |
