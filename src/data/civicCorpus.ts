import type { CivicDocument, DepartmentDefinition, GrievanceTicket } from '../types/civic.ts';

export const CIVIC_DOCUMENTS: CivicDocument[] = [
  // ================= AGRICULTURE & FARMERS (10) =================
  {
    id: 'pm-fasal-bima',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    regionalTitle: 'प्रधानमंत्री फसल बीमा योजना',
    category: 'Agriculture & Farmers',
    documentLanguage: 'English',
    authority: 'Ministry of Agriculture & Farmers Welfare',
    benefitSummary: 'Crop insurance against unseasonal rain, hailstorm, flood, drought, and post-harvest crop loss at 1.5%–2% farmer premium.',
    passage:
      'Pradhan Mantri Fasal Bima Yojana provides comprehensive crop insurance coverage to farmers against non-preventable natural risks including heavy unseasonal rainfall, hailstorm, cyclone, flood, drought, and pests from pre-sowing to post-harvest. Farmers pay a capped premium of 2% for Kharif crops, 1.5% for Rabi crops, and 5% for horticulture crops. Crop loss claims due to rain damage must be reported within 72 hours for direct bank payout.',
    eligibility: [
      'All farmers including sharecroppers and tenant farmers growing notified crops',
      'Both loanee and non-loanee cultivators eligible',
      'Crop loss intimation within 72 hours of localized calamity'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Record (Khatauni / 7-12)', 'Bank Passbook', 'Sowing Certificate'],
    helpline: '14447',
    officialPortal: 'https://pmfby.gov.in'
  },
  {
    id: 'pm-kisan-samman',
    title: 'PM-KISAN Samman Nidhi Income Support',
    regionalTitle: 'पीएम किसान सम्मान निधि',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Hindi',
    authority: 'Department of Agriculture & Cooperation',
    benefitSummary: '₹6,000 per year direct cash support in three ₹2,000 installments for landholding farmer families.',
    passage:
      'प्रधानमंत्री किसान सम्मान निधि योजना के तहत देश के सभी भूमिधारक किसान परिवारों को खेती की जरूरतों, बीज, खाद और कृषि लागत के लिए प्रति वर्ष 6,000 रुपये की आर्थिक सहायता तीन किस्तों में सीधे बैंक खाते में डीबीटी द्वारा भेजी जाती है। ई-केवाईसी और भू-सत्यापन के बाद किस्त का भुगतान होता है।',
    eligibility: [
      'Small and marginal landholding farmer families across India',
      'Bank account seeded with Aadhaar and e-KYC completed',
      'Name recorded in state land ownership registry'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Ownership Record', 'Aadhaar-linked Bank Account'],
    helpline: '155261 / 011-24300606',
    officialPortal: 'https://pmkisan.gov.in'
  },
  {
    id: 'kisan-credit-card',
    title: 'Kisan Credit Card (KCC) & Interest Subvention',
    regionalTitle: 'किसान क्रेडिट कार्ड योजना',
    category: 'Agriculture & Farmers',
    documentLanguage: 'English',
    authority: 'NABARD & Ministry of Finance',
    benefitSummary: 'Short-term crop and livestock working capital loans up to ₹3 lakh at an effective 4% annual interest rate on timely repayment.',
    passage:
      'Kisan Credit Card offers timely and affordable short-term credit to farmers for purchasing seeds, fertilizers, pesticides, irrigation equipment, dairy cattle, and fishery inputs. Collateral-free loans are available up to ₹1.60 lakh, and timely repayment reduces effective interest to 4% per annum via 3% prompt repayment incentive.',
    eligibility: [
      'Individual or joint owner-cultivators, tenant farmers, oral lessees, and SHGs',
      'Dairy, poultry, and inland/marine fisheries farmers also covered'
    ],
    documentsRequired: ['Identity Proof (Aadhaar/Voter ID)', 'Land Cultivation Proof', 'Passport Photo'],
    helpline: '1800-180-1551',
    officialPortal: 'https://www.myscheme.gov.in'
  },
  {
    id: 'soil-health-advisory',
    title: 'Soil Health Card & Kharif Pest Advisory',
    regionalTitle: 'மண் வள அட்டை மற்றும் பயிர் ஆலோசனை',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Tamil',
    authority: 'National Mission for Sustainable Agriculture',
    benefitSummary: 'Free soil nutrient testing (NPK, zinc, pH) every 2 years and crop-specific fertilizer & pest control recommendations.',
    passage:
      'மண் வள அட்டை திட்டத்தின் மூலம் விவசாயிகளின் நிலத்தில் உள்ள நைட்ரஜன், பாஸ்பரஸ், பொட்டாசியம், நுண்ணூட்டச் சத்துக்கள் மற்றும் மண்ணின் கார அமில நிலை இலவசமாக பரிசோதிக்கப்பட்டு உர அளவு பரிந்துரை வழங்கப்படுகிறது. பயிர்களில் இலை சுருட்டு புழு மற்றும் பூச்சி தாக்குதலை கட்டுப்படுத்த வேளாண் அறிவியல் நிலைய ஆலோசனை கிடைக்கும்.',
    eligibility: [
      'Any cultivator holding agricultural land across Indian states',
      'Soil samples collected at village level by agriculture department'
    ],
    documentsRequired: ['Aadhaar Number', 'Farm Survey / Patta Number', 'Mobile Number'],
    helpline: '1800-180-1551',
    officialPortal: 'https://soilhealth.dac.gov.in'
  },
  {
    id: 'pm-kusum-solar-pump',
    title: 'PM-KUSUM Solar Water Pump & Grid Subsidy',
    regionalTitle: 'पीएम कुसुम सोलर सिंचाई पंप योजना',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Hindi',
    authority: 'Ministry of New and Renewable Energy',
    benefitSummary: '60% subsidy + 30% bank loan for farmers to install 3 HP to 10 HP standalone solar irrigation water pumps.',
    passage:
      'पीएम कुसुम योजना के तहत किसानों को डीजल और बिजली खर्च से बचाने के लिए खेत में सोलर सिंचाई पंप लगाने पर 60 प्रतिशत सरकारी सब्सिडी (30% केंद्र और 30% राज्य) तथा 30 प्रतिशत बैंक ऋण मिलता है। किसान अपनी बंजर जमीन पर सौर ऊर्जा प्लांट लगाकर अतिरिक्त बिजली ग्रिड को बेच भी सकते हैं।',
    eligibility: [
      'Individual farmers, Water User Associations, and FPOs with agricultural land',
      'Priority to areas with high diesel pump usage and dark-zone groundwater limits'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Khatauni / Jamabandi', 'Bank Passbook', 'Passport Photo'],
    helpline: '1800-180-3333',
    officialPortal: 'https://pmkusum.mnre.gov.in'
  },
  {
    id: 'enam-mandi-trade',
    title: 'e-NAM National Agriculture Market & MSP Procurement',
    regionalTitle: 'ఈ-నామ్ జాతీయ వ్యవసాయ మార్కెట్',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Telugu',
    authority: 'Small Farmers Agribusiness Consortium (SFAC)',
    benefitSummary: 'Transparent online mandi bidding across 1,389 APMC mandis with direct bank payment and quality assaying.',
    passage:
      'ఈ-నామ్ డిజిటల్ ప్లాట్‌ఫారమ్ ద్వారా రైతులు తమ ధాన్యం, పత్తి, మిర్చి మరియు పప్పుధాన్యాలను దళారుల ప్రమేయం లేకుండా దేశవ్యాప్తంగా ఉన్న కొనుగోలుదారులకు పారదర్శక ఆన్‌లైన్ వేలం ద్వారా విక్రయించి నేరుగా బ్యాంకు ఖాతాలో చెల్లింపు పొందవచ్చు.',
    eligibility: [
      'Registered farmers and FPOs selling produce at e-NAM integrated mandis',
      'Free quality grading assaying at mandi gate'
    ],
    documentsRequired: ['Aadhaar Card', 'Bank Account IFSC', 'Mandi Gate Pass'],
    helpline: '1800-270-0224',
    officialPortal: 'https://enam.gov.in'
  },
  {
    id: 'dairy-rashtriya-gokul',
    title: 'National Livestock Mission & Dairy Entrepreneurship Subsidy',
    regionalTitle: 'રાષ્ટ્રીય પશુધન અને ડેરી સહાય યોજના',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Gujarati',
    authority: 'Department of Animal Husbandry & Dairying',
    benefitSummary: 'Up to 50% capital subsidy (max ₹10–50 lakh) for dairy farming, goatry, poultry, fodder units, and cattle shed.',
    passage:
      'રાષ્ટ્રીય પશુધન મિશન હેઠળ ગાય-ભેંસ ડેરી ફાર્મ, બકરી પાલન, મરઘાં પાલન અને ઘાસચારા એકમ શરૂ કરવા માટે ખેડૂતો, મહિલાઓ અને સ્વ-સહાય જૂથોને 50 ટકા સુધીની મૂડી સબસિડી અને પશુ વીમા કવચ આપવામાં આવે છે.',
    eligibility: [
      'Individual dairy farmers, SHGs, FPOs, and rural entrepreneurs',
      'Breed improvement and artificial insemination services free at village level'
    ],
    documentsRequired: ['Aadhaar Card', 'Project Report', 'Land Lease/Ownership Proof', 'Bank Consent'],
    helpline: '1962',
    officialPortal: 'https://nlm.udyamimitra.in'
  },
  {
    id: 'pm-matsya-sampada',
    title: 'Pradhan Mantri Matsya Sampada Yojana (Fisheries Aid)',
    regionalTitle: 'প্রধানমন্ত্রী মৎস্য সম্পদ যোজনা',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Bengali',
    authority: 'Department of Fisheries',
    benefitSummary: '40%–60% subsidy for fish pond construction, biofloc tanks, boats, ice boxes, and ₹5 lakh fisher insurance.',
    passage:
      'প্রধানমন্ত্রী মৎস্য সম্পদ যোজনার মাধ্যমে মৎস্যজীবী এবং মাছ চাষীদের পুকুর খনন, বায়োফ্লক ট্যাঙ্ক, মাছের বীজ, বরফের বাক্স ও মোটরচালিত নৌকা কেনার জন্য ৪০ শতাংশ থেকে ৬০ শতাংশ পর্যন্ত ভর্তুকি এবং ৫ লক্ষ টাকার দুর্ঘটনা বীমা দেওয়া হয়।',
    eligibility: [
      'Traditional fishers, fish farmers, SHGs, and fisheries cooperatives',
      '60% subsidy for women, SC, and ST beneficiaries; 40% for general'
    ],
    documentsRequired: ['Aadhaar Card', 'Water Body / Pond Lease Paper', 'Fisher ID / KCC', 'DPR'],
    helpline: '1800-425-1660',
    officialPortal: 'https://pmmsy.dof.gov.in'
  },
  {
    id: 'pkvy-organic-farming',
    title: 'Paramparagat Krishi Vikas Yojana (Organic Farming)',
    regionalTitle: 'പരമ്പരാഗത കൃഷി വികാസ് യോജന',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Malayalam',
    authority: 'Ministry of Agriculture & Farmers Welfare',
    benefitSummary: '₹31,500 per hectare over 3 years for organic manure, bio-fertilizers, PGS certification, and organic market branding.',
    passage:
      'ജൈവകൃഷി പ്രോത്സാഹിപ്പിക്കുന്നതിനായി പരമ്പരാഗത കൃഷി വികാസ് യോജന പ്രകാരം കർഷകർക്ക് ജൈവവളം, ജീവാമൃതം, വിത്ത് പരിചരണം, പി.ജി.എസ് ജൈവ സർട്ടിഫിക്കേഷൻ എന്നിവയ്ക്കായി ഹെക്ടറിന് 31,500 രൂപ വരെ ധനസഹായം മൂന്ന് വർഷത്തേക്ക് ലഭിക്കുന്നു.',
    eligibility: [
      'Farmers forming clusters of 20+ hectares for chemical-free organic cultivation',
      'Direct DBT assistance for inputs and certification'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Record', 'Cluster Membership Form'],
    helpline: '1800-180-1551',
    officialPortal: 'https://pgsindia-ncof.gov.in'
  },
  {
    id: 'state-kalia-rythu-support',
    title: 'State Farmer Input Assistance (KALIA / Rythu Bharosa / Krushak)',
    regionalTitle: 'ରାଜ୍ୟ କୃଷକ ସହାୟତା ଯୋଜନା',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Odia',
    authority: 'State Agriculture & Farmers Empowerment Departments',
    benefitSummary: 'Annual Kharif & Rabi cultivation input grant and landless agricultural labourer livelihood support.',
    passage:
      'ରାଜ୍ୟ କୃଷକ ସହାୟତା ଯୋଜନା ଅଧୀନରେ କ୍ଷୁଦ୍ର, ନାମମାତ୍ର ଚାଷୀ ଏବଂ ଭୂମିହୀନ କୃଷି ଶ୍ରମିକମାନଙ୍କୁ ଖରିଫ ଓ ରବି ଫସଲ ପାଇଁ ସାର, ବିହନ ଏବଂ ଛେଳି-କୁକୁଡ଼ା ପାଳନ ନିମନ୍ତେ ବାର୍ଷିକ ଆର୍ଥିକ ସହାୟତା ସିଧାସଳଖ ବ୍ୟାଙ୍କ ଖାତାରେ ପ୍ରଦାନ କରାଯାଏ।',
    eligibility: [
      'Small/marginal farmers, sharecroppers (Bhagchasi), and landless farm workers',
      'Zero-interest crop loan up to ₹1 lakh in participating states'
    ],
    documentsRequired: ['Aadhaar Card', 'Ration Card', 'Land Patta or Sharecropper Certificate'],
    helpline: '1800-572-1122',
    officialPortal: 'https://www.myscheme.gov.in'
  },

  // ================= HEALTHCARE & INSURANCE (8) =================
  {
    id: 'ayushman-bharat-pmjay',
    title: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    regionalTitle: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना',
    category: 'Healthcare & Insurance',
    documentLanguage: 'English',
    authority: 'National Health Authority (NHA)',
    benefitSummary: 'Cashless hospitalisation cover up to ₹5 lakh per family per year for surgery, cancer, cardiac, and knee/orthopaedic care.',
    passage:
      'Ayushman Bharat PM-JAY provides cashless and paperless secondary and tertiary hospitalization coverage of ₹5,00,000 per family per year across public and empanelled private hospitals in India. Covers knee replacement surgery, cardiac bypass, cancer treatment, dialysis, cataract, maternity complications, and 3 days pre-hospitalization plus 15 days post-hospitalization medicines.',
    eligibility: [
      'SECC-2011 deprived rural and urban worker households',
      'All senior citizens aged 70 years and above regardless of income (Vaya Vandana)',
      'No restriction on family size, age, or pre-existing medical conditions'
    ],
    documentsRequired: ['Aadhaar Card', 'Ration Card / PMJAY Family ID', 'Ayushman Card'],
    helpline: '14555',
    officialPortal: 'https://beneficiary.nha.gov.in'
  },
  {
    id: 'jan-aushadhi-kendra',
    title: 'Pradhan Mantri Bhartiya Janaushadhi Pariyojana (PMBJP)',
    regionalTitle: 'प्रधानमंत्री भारतीय जनऔषधि परियोजना',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Hindi',
    authority: 'Pharmaceuticals & Medical Devices Bureau of India',
    benefitSummary: 'Quality generic medicines for diabetes, blood pressure, heart, and surgical supplies at 50%–90% lower prices.',
    passage:
      'जनऔषधि केंद्रों पर मधुमेह, ब्लड प्रेशर, हृदय रोग, किडनी और सामान्य बीमारियों की गुणवत्तापूर्ण जेनेरिक दवाइयां बाजार मूल्य से 50 से 90 प्रतिशत कम कीमत पर उपलब्ध हैं। कोई भी नागरिक डॉक्टर की पर्ची के साथ नजदीकी जनऔषधि मेडिकल स्टोर से सस्ती दवा खरीद सकता है।',
    eligibility: [
      'Open to all citizens across India without income limit',
      'Valid prescription required for scheduled medicines'
    ],
    documentsRequired: ['Doctor Prescription (for prescription drugs)'],
    helpline: '1800-180-8080',
    officialPortal: 'https://janaushadhi.gov.in'
  },
  {
    id: 'janani-suraksha-jsy',
    title: 'Janani Suraksha Yojana (JSY) & JSSK Free Delivery',
    regionalTitle: 'জননী সুরক্ষা যোজনা — বিনামূল্যে প্রসব',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Bengali',
    authority: 'National Health Mission (NHM)',
    benefitSummary: 'Free C-section/normal delivery, medicines, diagnostics, ambulance transport, and ₹1,400 cash incentive at government hospitals.',
    passage:
      'জননী সুরক্ষা যোজনা এবং জননী শিশু সুরক্ষা কার্যক্রমের অধীনে সরকারি হাসপাতালে গর্ভবতী মহিলাদের সম্পূর্ণ বিনামূল্যে নরমাল ও সিজারিয়ান প্রসব, ওষুধ, রক্ত পরীক্ষা, খাবার, অ্যাম্বুলেন্স পরিষেবা এবং গ্রামীণ এলাকায় ১,৪০০ টাকা নগদ সহায়তা দেওয়া হয়।',
    eligibility: [
      'All pregnant women delivering in government or accredited private health institutions',
      'Free treatment and transport for sick newborns up to 1 year'
    ],
    documentsRequired: ['MCP Mother-Child Card', 'Aadhaar Card', 'Bank Passbook'],
    helpline: '104 / 108',
    officialPortal: 'https://nhm.gov.in'
  },
  {
    id: 'mission-indradhanush-vaccine',
    title: 'Universal Immunization & Mission Indradhanush',
    regionalTitle: 'இலவச தடுப்பூசி — மிஷன் இந்திரதனுஷ்',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Tamil',
    authority: 'Ministry of Health & Family Welfare',
    benefitSummary: 'Free childhood vaccinations against 12 preventable diseases including polio, measles, hepatitis B, BCG, and tetanus.',
    passage:
      'மிஷன் இந்திரதனுஷ் திட்டத்தின் கீழ் 2 வயதுக்குட்பட்ட குழந்தைகள் மற்றும் கர்ப்பிணிப் பெண்களுக்கு போலியோ, தட்டம்மை, காசநோய், ஹெபடைடிஸ் பி, டிப்தீரியா உள்ளிட்ட 12 நோய்களுக்கான தடுப்பூசிகள் அரசு ஆரம்ப சுகாதார நிலையங்கள் மற்றும் அங்கன்வாடி மையங்களில் முற்றிலும் இலவசமாக போடப்படுகின்றன.',
    eligibility: [
      'All children aged 0–5 years and pregnant women across India',
      'Digital U-WIN vaccination certificate issued free'
    ],
    documentsRequired: ['MCP Card / Birth Record', 'Parent Mobile Number'],
    helpline: '104',
    officialPortal: 'https://uwin.mohfw.gov.in'
  },
  {
    id: 'rashtriya-arogya-nidhi',
    title: 'Rashtriya Arogya Nidhi (RAN) Critical Illness Grant',
    regionalTitle: 'राष्ट्रीय आरोग्य निधि — गंभीर बीमारी सहायता',
    category: 'Healthcare & Insurance',
    documentLanguage: 'English',
    authority: 'Ministry of Health & Family Welfare',
    benefitSummary: 'One-time financial grant up to ₹15 lakh for BPL patients requiring life-saving treatment for cancer, organ transplant, or rare diseases.',
    passage:
      'Rashtriya Arogya Nidhi provides one-time financial assistance up to ₹15 lakh directly to super-specialty government hospitals such as AIIMS, PGI, or Tata Memorial for BPL patients suffering from life-threatening heart conditions, cancer, kidney/liver transplant, or rare genetic disorders.',
    eligibility: [
      'Patients belonging to Below Poverty Line (BPL) families',
      'Treatment undertaken at designated government super-specialty hospitals'
    ],
    documentsRequired: ['BPL / Ration Card', 'Income Certificate', 'Doctor Cost Estimate from Govt Hospital'],
    helpline: '1800-11-4477',
    officialPortal: 'https://mohfw.gov.in'
  },
  {
    id: 'nikshay-poshan-tb',
    title: 'Ni-kshay Poshan Yojana (TB Nutrition & Free Treatment)',
    regionalTitle: 'निक्षय पोषण योजना — क्षयरोग आहार मदत',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Marathi',
    authority: 'Central TB Division, MoHFW',
    benefitSummary: '₹1,000 per month direct bank nutrition support plus free diagnostic tests and DOTS medicines for tuberculosis patients.',
    passage:
      'निक्षय पोषण योजनेअंतर्गत क्षयरोगाचे (TB) निदान झालेल्या प्रत्येक रुग्णाला उपचाराच्या संपूर्ण कालावधीत सकस आहारासाठी दरमहा १,००० रुपये थेट बँक खात्यात दिले जातात आणि सरकारी रुग्णालयात तपासणी व औषधे मोफत मिळतात.',
    eligibility: [
      'All notified tuberculosis patients registered on the Ni-kshay portal',
      'Includes both public and private sector diagnosed patients'
    ],
    documentsRequired: ['Ni-kshay Patient ID', 'Aadhaar Card', 'Bank Account'],
    helpline: '1800-11-6666',
    officialPortal: 'https://nikshay.in'
  },
  {
    id: 'pm-national-dialysis',
    title: 'Pradhan Mantri National Dialysis Programme (Free Kidney Dialysis)',
    regionalTitle: 'ಉಚಿತ ಕಿಡ್ನಿ ಡಯಾಲಿಸಿಸ್ ಯೋಜನೆ',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Kannada',
    authority: 'National Health Mission',
    benefitSummary: 'Free hemodialysis and peritoneal dialysis sessions at district government hospitals for kidney failure patients.',
    passage:
      'ಪ್ರಧಾನ ಮಂತ್ರಿ ರಾಷ್ಟ್ರೀಯ ಡಯಾಲಿಸಿಸ್ ಕಾರ್ಯಕ್ರಮದಡಿ ದೀರ್ಘಕಾಲದ ಮೂತ್ರಪಿಂಡ ವೈಫಲ್ಯದಿಂದ ಬಳಲುತ್ತಿರುವ ಬಿಪಿಎಲ್ ಮತ್ತು ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ ರೋಗಿಗಳಿಗೆ ಜಿಲ್ಲಾ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ಉಚಿತ ಹಿಮೋಡಯಾಲಿಸಿಸ್ ಚಿಕಿತ್ಸೆ ನೀಡಲಾಗುತ್ತದೆ.',
    eligibility: [
      'Patients diagnosed with chronic kidney disease requiring regular dialysis',
      'Free for BPL cardholders at district hospitals; subsidized for APL'
    ],
    documentsRequired: ['Nephrologist Advice', 'BPL / Ration Card', 'Aadhaar Card'],
    helpline: '104',
    officialPortal: 'https://nhm.gov.in'
  },
  {
    id: 'state-health-mjpjay',
    title: 'State Health Assurance (MJPJAY / CMCHIS / Swasthya Sathi)',
    regionalTitle: 'महात्मा ज्योतिराव फुले जन आरोग्य योजना',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Marathi',
    authority: 'State Health Assurance Societies',
    benefitSummary: 'Universal state cashless hospitalization cover up to ₹5 lakh across empanelled private and public hospitals.',
    passage:
      'महात्मा ज्योतिराव फुले जन आरोग्य योजनेद्वारे राज्यातील सर्व शिधापत्रिकाधारक कुटुंबांना नोंदणीकृत खाजगी व सरकारी रुग्णालयांमध्ये कर्करोग, हृदयरोग, अपघात, मूत्रपिंड व शस्त्रक्रियांसाठी ५ लाख रुपयांपर्यंतचे कॅशलेस उपचार मिळतात.',
    eligibility: [
      'State resident families holding valid Yellow/Orange/White Ration Card or domicile',
      'Cashless authorization via Aarogya Mitra desk at hospital'
    ],
    documentsRequired: ['Ration Card', 'Aadhaar Card', 'Domicile Proof'],
    helpline: '155388 / 1800-233-2200',
    officialPortal: 'https://www.jeevandayee.gov.in'
  },

  // ================= EDUCATION & SCHOLARSHIPS (8) =================
  {
    id: 'nsp-post-matric-scholarship',
    title: 'National Scholarship Portal — Post-Matric & Pragati Scholarship',
    regionalTitle: 'राष्ट्रीय छात्रवृत्ति पोर्टल — उच्च शिक्षा छात्रवृत्ति',
    category: 'Education & Scholarships',
    documentLanguage: 'English',
    authority: 'Ministry of Education & AICTE / Social Justice',
    benefitSummary: 'Annual tuition fee reimbursement and ₹12,000–₹50,000 maintenance grant for college, engineering, and diploma students.',
    passage:
      'Under the National Scholarship Portal (NSP) Post-Matric and AICTE Pragati Scholarship for Girl Students, financial assistance of up to ₹50,000 per year is provided for college tuition fees, books, and hostel expenses for students pursuing degree, engineering, medical, or polytechnic diploma courses from families with annual income below ₹8 lakh (Pragati) or ₹2.5 lakh (SC/ST/OBC Post-Matric).',
    eligibility: [
      'Enrolled in recognized university, college, ITI, or technical diploma',
      'Family annual income within prescribed category threshold',
      'Up to two girl children per family eligible under Pragati technical education grant'
    ],
    documentsRequired: ['Aadhaar Card', 'Income Certificate', 'Previous Year Marksheet', 'Bonafide College Certificate', 'Bank Account'],
    helpline: '0120-6619540',
    officialPortal: 'https://scholarships.gov.in'
  },
  {
    id: 'vidyalakshmi-education-loan',
    title: 'PM-Vidyalaxmi Higher Education Loan & Interest Subsidy',
    regionalTitle: 'पीएम विद्यालक्ष्मी उच्च शिक्षा ऋण सहायता',
    category: 'Education & Scholarships',
    documentLanguage: 'Marathi',
    authority: 'Department of Higher Education, Ministry of Education',
    benefitSummary: 'Collateral-free, guarantor-free bank education loans for top institutions with 3% interest subvention.',
    passage:
      'पीएम विद्यालक्ष्मी योजनेअंतर्गत गुणवत्तापूर्ण उच्च शिक्षण संस्थांमध्ये प्रवेश मिळालेल्या विद्यार्थ्यांना कोणत्याही तारणाशिवाय आणि जामीनदाराशिवाय शैक्षणिक कर्ज दिले जाते. ज्या कुटुंबाचे वार्षिक उत्पन्न 8 लाख रुपयांपर्यंत आहे त्यांना 10 लाख रुपयांपर्यंतच्या शैक्षणिक कर्जावर 3 टक्के व्याज सवलत मिळते.',
    eligibility: [
      'Students admitted to NIRF-ranked / QHEI higher education institutions in India',
      'Full interest subsidy for families with income up to ₹4.5 lakh under PM-USP CSIS'
    ],
    documentsRequired: ['Admission Letter', 'Aadhaar & PAN', 'Family Income Certificate', 'Fee Structure'],
    helpline: '1800-11-2024',
    officialPortal: 'https://pmvidyalaxmi.co.in'
  },
  {
    id: 'navodaya-jnv-schooling',
    title: 'Jawahar Navodaya Vidyalaya & Eklavya Free Residential School',
    regionalTitle: 'जवाहर नवोदय एवं एकलव्य आवासीय विद्यालय',
    category: 'Education & Scholarships',
    documentLanguage: 'Hindi',
    authority: 'Navodaya Vidyalaya Samiti / Ministry of Tribal Affairs',
    benefitSummary: '100% free CBSE residential schooling (Class 6 to 12) with hostel, uniform, books, and JEE/NEET preparation for rural talent.',
    passage:
      'जवाहर नवोदय विद्यालय और एकलव्य आदर्श आवासीय विद्यालयों में ग्रामीण और जनजातीय क्षेत्रों के मेधावी बच्चों को कक्षा 6 से 12 तक निःशुल्क सीबीएसई शिक्षा, छात्रावास, भोजन, किताबें और वर्दी प्रदान की जाती है। प्रवेश परीक्षा के माध्यम से चयन होता है।',
    eligibility: [
      'Rural students passing Class 5 in the district for JNVST Class 6 entry',
      'Scheduled Tribe students eligible for EMRS residential schools'
    ],
    documentsRequired: ['Birth Certificate', 'Class 5 Headmaster Certificate', 'Residence & Caste Certificate'],
    helpline: '0120-2405968',
    officialPortal: 'https://navodaya.gov.in'
  },
  {
    id: 'nmms-school-scholarship',
    title: 'National Means-cum-Merit Scholarship (NMMS Class 9–12)',
    regionalTitle: 'ఎన్.ఎం.ఎం.ఎస్ పాఠశాల విద్యార్థి వేతనం',
    category: 'Education & Scholarships',
    documentLanguage: 'Telugu',
    authority: 'Department of School Education & Literacy',
    benefitSummary: '₹12,000 per year scholarship from Class 9 to Class 12 to prevent school dropouts from low-income families.',
    passage:
      'నేషనల్ మీన్స్ కమ్ మెరిట్ స్కాలర్‌షిప్ ద్వారా ప్రభుత్వ మరియు ఎయిడెడ్ పాఠశాలల్లో 8వ తరగతి చదువుతున్న పేద కుటుంబాల విద్యార్థులకు పరీక్ష ద్వారా 9వ తరగతి నుండి ఇంటర్మీడియట్ వరకు ఏడాదికి రూ. 12,000 ఉపకార వేతనం అందజేస్తారు.',
    eligibility: [
      'Studying in Class 8 in government, local body, or aided schools',
      'Parental annual income below ₹3.50 lakh and minimum 55% marks'
    ],
    documentsRequired: ['Aadhaar Card', 'Income Certificate', 'Class 7 Marksheet', 'School Bonafide'],
    helpline: '0120-6619540',
    officialPortal: 'https://scholarships.gov.in'
  },
  {
    id: 'pre-matric-minority-sc-st',
    title: 'Pre-Matric Scholarship for School Students (Class 1–10)',
    regionalTitle: 'پری میٹرک تعلیمی وظیفہ اسکیم',
    category: 'Education & Scholarships',
    documentLanguage: 'Urdu',
    authority: 'Ministry of Social Justice / Tribal Affairs / Minority Affairs',
    benefitSummary: 'Annual books, uniform, and day-scholar/hosteller stipend for school children from economically weaker families.',
    passage:
      'پری میٹرک اسکالرشپ اسکیم کے تحت غریب اور پسماندہ خاندانوں کے پہلی سے دسویں جماعت تک کے طلبہ و طالبات کو کتابوں، یونیفارم اور ماہانہ تعلیمی اخراجات کے لیے سالانہ وظیفہ براہ راست بینک کھاتے میں دیا جاتا ہے۔',
    eligibility: [
      'Students in Class 1–10 (or 9–10 depending on category) from low-income households',
      'Minimum 50% marks in previous annual examination'
    ],
    documentsRequired: ['Aadhaar Card', 'School Enrollment ID', 'Income & Category Certificate', 'Bank Account'],
    helpline: '0120-6619540',
    officialPortal: 'https://scholarships.gov.in'
  },
  {
    id: 'pm-yasasvi-scholarship',
    title: 'PM-YASASVI Top-Class School & College Award (OBC/EBC/DNT)',
    regionalTitle: 'पीएम यशस्वी छात्रवृत्ति योजना',
    category: 'Education & Scholarships',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Social Justice & Empowerment',
    benefitSummary: 'Up to ₹75,000/yr (Class 9–10) and ₹1,25,000/yr (Class 11–12) tuition + hostel grant for OBC, EBC, and DNT students.',
    passage:
      'पीएम यशस्वी योजना के अंतर्गत ओबीसी, आर्थिक रूप से पिछड़े (EBC) और विमुक्त घुमंतू समुदाय के छात्रों को शीर्ष आवासीय विद्यालयों और कॉलेजों में पढ़ाई व छात्रावास शुल्क के लिए प्रति वर्ष 75,000 से 1,25,000 रुपये तक की छात्रवृत्ति दी जाती है।',
    eligibility: [
      'OBC, EBC, and DNT students with family annual income up to ₹2.50 lakh',
      'Admitted to notified top-class schools or central universities'
    ],
    documentsRequired: ['Aadhaar Card', 'Income Certificate', 'OBC/EBC/DNT Certificate', 'Admission Proof'],
    helpline: '011-23381001',
    officialPortal: 'https://yet.nta.ac.in'
  },
  {
    id: 'state-merit-vivekananda-scholarship',
    title: 'State Merit-cum-Means Higher Education Scholarship',
    regionalTitle: 'স্বামী বিবেকানন্দ মেরিট-কাম-মিনস স্কলারশিপ',
    category: 'Education & Scholarships',
    documentLanguage: 'Bengali',
    authority: 'State Higher Education Departments',
    benefitSummary: '₹1,000 to ₹5,000 per month stipend for HS, undergraduate, postgraduate, B.Tech, MBBS, and research scholars.',
    passage:
      'রাজ্যের মেধাবী ও আর্থিকভাবে পিছিয়ে থাকা ছাত্রছাত্রীদের উচ্চমাধ্যমিক, স্নাতক, ইঞ্জিনিয়ারিং, মেডিকেল এবং স্নাতকোত্তর পড়াশোনার জন্য প্রতি মাসে ১,০০০ থেকে ৫,০০০ টাকা পর্যন্ত মেধা বৃত্তি সরাসরি ছাত্রছাত্রীর ব্যাঙ্ক অ্যাকাউন্টে দেওয়া হয়।',
    eligibility: [
      'Minimum 60% marks in last qualifying board/university examination',
      'Family annual income up to ₹2.5 lakh'
    ],
    documentsRequired: ['Marksheet', 'Admission Receipt', 'Income Certificate', 'Bank Passbook'],
    helpline: '1800-102-8014',
    officialPortal: 'https://svmcm.wbhed.gov.in'
  },
  {
    id: 'free-coaching-shreshta-dace',
    title: 'Free Coaching for UPSC, SSC, JEE, NEET & Banking (DACE / SHRESHTA)',
    regionalTitle: 'निःशुल्क प्रतियोगी परीक्षा कोचिंग सहायता',
    category: 'Education & Scholarships',
    documentLanguage: 'English',
    authority: 'Dr. Ambedkar Foundation / MoSJE',
    benefitSummary: '100% free exam coaching plus ₹4,000/month stipend for UPSC, State PSC, JEE, NEET, CLAT, and banking aspirants.',
    passage:
      'The Free Coaching Scheme (DACE and SHRESHTA) sponsors 100% of coaching tuition fees up to ₹75,000 plus a ₹4,000 monthly stipend for deserving low-income, SC, and OBC students preparing for Civil Services (UPSC/State PSC), JEE, NEET, CAT, GATE, SSC, and Banking examinations.',
    eligibility: [
      'Family annual income up to ₹8 lakh',
      'Minimum qualifying marks in Class 12 or Graduation depending on exam stream'
    ],
    documentsRequired: ['Aadhaar Card', 'Income Certificate', 'Caste Certificate', 'Previous Marksheet'],
    helpline: '011-23320572',
    officialPortal: 'https://coaching.dosje.gov.in'
  },

  // ================= LIVELIHOOD, JOBS & MSME (10) =================
  {
    id: 'pm-mudra-yojana',
    title: 'Pradhan Mantri MUDRA Yojana (Shishu, Kishor, Tarun)',
    regionalTitle: 'প্রধানমন্ত্রী মুদ্রা যোজনা — ক্ষুদ্র ব্যবসা ঋণ',
    category: 'Livelihood & MSME',
    documentLanguage: 'Bengali',
    authority: 'Ministry of Finance & MUDRA Ltd.',
    benefitSummary: 'Collateral-free business loans up to ₹20 lakh for small shops, tailoring, food stalls, dairy, and micro-manufacturing.',
    passage:
      'প্রধানমন্ত্রী মুদ্রা যোজনার অধীনে ছোট দোকান, দর্জি, মুদিখানা, বিউটি পার্লার, খাবারের দোকান, পোল্ট্রি ও ক্ষুদ্র ব্যবসার জন্য কোনো জামানত বা গ্যারান্টি ছাড়াই ৫০,০০০ টাকা (শিশু) থেকে ১০ লক্ষ বা ২০ লক্ষ টাকা (তরুণ) পর্যন্ত কম সুদে ব্যবসা ঋণ পাওয়া যায়।',
    eligibility: [
      'Non-corporate, non-farm small and micro enterprises in manufacturing, trading, or services',
      'Women entrepreneurs receive concessional interest rates under Mahila Udyami'
    ],
    documentsRequired: ['Aadhaar & PAN', 'Business Plan / Quotation', 'Address Proof', 'Bank Statement'],
    helpline: '1800-180-1111',
    officialPortal: 'https://www.mudra.org.in'
  },
  {
    id: 'pm-vishwakarma-yojana',
    title: 'PM Vishwakarma Artisan & Craftsperson Support',
    regionalTitle: 'पीएम विश्वकर्मा कारीगर सहायता योजना',
    category: 'Livelihood & MSME',
    documentLanguage: 'English',
    authority: 'Ministry of Micro, Small & Medium Enterprises',
    benefitSummary: '₹15,000 toolkit grant, ₹500/day training stipend, and ₹1–3 lakh collateral-free credit at 5% interest for 18 traditional trades.',
    passage:
      'PM Vishwakarma supports traditional artisans and craftspeople including carpenters, blacksmiths, goldsmiths, potters, cobblers, masons, tailors, barbers, washermen, and basket weavers. Beneficiaries receive skill upskilling with ₹500 daily stipend, a ₹15,000 modern toolkit voucher, and collateral-free enterprise credit up to ₹3 lakh at a fixed 5% interest rate.',
    eligibility: [
      'Self-employed artisans aged 18+ working in 18 notified traditional crafts',
      'One member per family eligible; government employees excluded'
    ],
    documentsRequired: ['Aadhaar Card', 'Mobile Linked to Aadhaar', 'Bank Account', 'Ration Card'],
    helpline: '1800-267-7777',
    officialPortal: 'https://pmvishwakarma.gov.in'
  },
  {
    id: 'pm-svanidhi-street-vendor',
    title: 'PM SVANidhi Street Vendor Micro-Credit',
    regionalTitle: 'पीएम स्वनिधि पथ विक्रेता ऋण योजना',
    category: 'Livelihood & MSME',
    documentLanguage: 'English',
    authority: 'Ministry of Housing and Urban Affairs',
    benefitSummary: 'Collateral-free working capital loans of ₹10,000, ₹20,000, and ₹50,000 with 7% interest subsidy for street vendors.',
    passage:
      'PM SVANidhi empowers street vendors, hawkers, vegetable sellers, tea stall owners, and cart pullers with affordable working capital loans starting at ₹10,000, stepping up to ₹20,000 and ₹50,000 on timely repayment, plus 7% interest subsidy and ₹1,200 annual cashback on UPI digital transactions.',
    eligibility: [
      'Urban and peri-urban street vendors vending prior to survey or holding ULB LoR',
      'No collateral or guarantor required'
    ],
    documentsRequired: ['Vending Certificate / Letter of Recommendation', 'Aadhaar Card', 'Bank Account'],
    helpline: '1800-11-6116',
    officialPortal: 'https://pmsvanidhi.mohua.gov.in'
  },
  {
    id: 'skill-india-pmkvy',
    title: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0) & Apprenticeship',
    regionalTitle: 'प्रधानमंत्री कौशल विकास एवं रोजगार प्रशिक्षण',
    category: 'Livelihood & MSME',
    documentLanguage: 'English',
    authority: 'Ministry of Skill Development & Entrepreneurship',
    benefitSummary: 'Free NSQF-certified job training in electrician, solar technician, nursing, coding, and automotive repair with placement assistance.',
    passage:
      'PMKVY 4.0 provides free industry-aligned short-term skill training and Recognition of Prior Learning (RPL) certification for youth aged 15–45 in high-demand job roles including electrician, solar panel installer, healthcare assistant, CNC operator, tailoring, and IT support, connected to Rozgar Melas and apprenticeship stipends.',
    eligibility: [
      'Indian youth (school/college dropouts or unemployed job seekers) aged 15–45 years',
      'Free training, assessment, and Skill India Digital certification'
    ],
    documentsRequired: ['Aadhaar Card', 'Bank Account', 'Educational Certificate (if applicable)'],
    helpline: '88000-55555',
    officialPortal: 'https://www.skillindiadigital.gov.in'
  },
  {
    id: 'pmegp-manufacturing-subsidy',
    title: 'PMEGP Margin Money Subsidy for New Factories & Service Units',
    regionalTitle: 'प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)',
    category: 'Livelihood & MSME',
    documentLanguage: 'Hindi',
    authority: 'KVIC & Ministry of MSME',
    benefitSummary: '15% to 35% government subsidy on project loans up to ₹50 lakh (manufacturing) or ₹20 lakh (service) for new businesses.',
    passage:
      'प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP) के तहत नया लघु उद्योग, आटा चक्की, मसाला यूनिट, बेकरी, रिपेयरिंग वर्कशॉप या सर्विस बिजनेस शुरू करने पर 50 लाख रुपये तक के प्रोजेक्ट लोन पर ग्रामीण एवं विशेष वर्ग (महिला, SC/ST/OBC) को 25 से 35 प्रतिशत तक की सरकारी सब्सिडी मिलती है।',
    eligibility: [
      'Any individual aged 18+ establishing a new micro enterprise',
      'At least Class 8 pass required for projects above ₹10 lakh (manufacturing)'
    ],
    documentsRequired: ['Aadhaar & PAN', 'Project DPR', 'Rural Area Certificate', 'EDP Training Certificate'],
    helpline: '1800-3000-0034',
    officialPortal: 'https://www.kviconline.gov.in/pmegpeportal'
  },
  {
    id: 'stand-up-india-enterprise',
    title: 'Stand-Up India Greenfield Enterprise Loan (₹10L to ₹1 Cr)',
    regionalTitle: 'स्टैंड अप इंडिया उद्यम ऋण योजना',
    category: 'Livelihood & MSME',
    documentLanguage: 'English',
    authority: 'Ministry of Finance & SIDBI',
    benefitSummary: 'Composite bank loans between ₹10 lakh and ₹1 crore for SC/ST and women entrepreneurs launching first-time ventures.',
    passage:
      'Stand-Up India facilitates bank loans between ₹10 lakh and ₹1 crore to at least one Scheduled Caste or Scheduled Tribe borrower and at least one Woman borrower per bank branch for setting up a greenfield enterprise in manufacturing, services, trading, or agri-allied sectors.',
    eligibility: [
      'SC/ST and/or Women entrepreneurs aged 18+ starting a first-time greenfield business',
      '51% shareholding must be held by SC/ST or Woman entrepreneur in non-individual firms'
    ],
    documentsRequired: ['Identity & Address Proof', 'Caste Certificate (if SC/ST)', 'Business Plan & Quotations'],
    helpline: '1800-180-1111',
    officialPortal: 'https://www.standupmitra.in'
  },
  {
    id: 'naps-apprenticeship-stipend',
    title: 'National Apprenticeship Promotion Scheme (NAPS Paid On-Job Training)',
    regionalTitle: 'தேசிய தொழிற்பழகுநர் ஊக்கத்தொகை திட்டம்',
    category: 'Livelihood & MSME',
    documentLanguage: 'Tamil',
    authority: 'Directorate General of Training (DGT)',
    benefitSummary: 'Paid 6–12 month factory, IT, and engineering apprenticeships with ₹5,000–₹9,000+ monthly stipend and DBT support.',
    passage:
      'தேசிய தொழிற்பழகுநர் பயிற்சி திட்டத்தின் (NAPS) மூலம் ஐடிஐ, டிப்ளமோ, பட்டதாரி மற்றும் 10/12ஆம் வகுப்பு முடித்த இளைஞர்கள் முன்னணி தொழிற்சாலைகள் மற்றும் நிறுவனங்களில் மாதம் ₹5,000 முதல் ₹9,000 வரை உதவித்தொகையுடன் நேரடி வேலைப் பயிற்சி பெறலாம்.',
    eligibility: [
      'Youth aged 14–35 years (Class 5 to Graduates, ITI, Diploma)',
      'Registered on apprenticeshipindia.gov.in portal'
    ],
    documentsRequired: ['Aadhaar Card', 'Bank Account', 'Educational / ITI Marksheet'],
    helpline: '1800-123-9626',
    officialPortal: 'https://www.apprenticeshipindia.gov.in'
  },
  {
    id: 'mgnrega-rural-employment',
    title: 'MGNREGA 100-Day Guaranteed Rural Wage Employment',
    regionalTitle: 'मनरेगा — 100 दिन ग्रामीण रोजगार गारंटी',
    category: 'Livelihood & MSME',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Rural Development',
    benefitSummary: 'Legal guarantee of 100 days paid unskilled manual work per rural household within 15 days of demand or unemployment allowance.',
    passage:
      'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम (मनरेगा) के तहत प्रत्येक ग्रामीण परिवार के वयस्क सदस्यों को ग्राम पंचायत में मांगने पर 15 दिनों के भीतर कम से कम 100 दिनों का गारंटीकृत रोजगार और सीधे बैंक खाते में मजदूरी भुगतान मिलता है। काम न मिलने पर बेरोजगारी भत्ता देय है।',
    eligibility: [
      'Adult members of any rural household willing to do unskilled manual work',
      'Job Card issued free by Gram Panchayat within 15 days'
    ],
    documentsRequired: ['Aadhaar Card', 'Residence Proof', 'Bank / Post Office Passbook'],
    helpline: '1800-11-0707',
    officialPortal: 'https://nrega.nic.in'
  },
  {
    id: 'nrlm-women-shg',
    title: 'Deendayal Antyodaya Yojana (NRLM Women Self-Help Group Credit)',
    regionalTitle: 'ମହିଳା ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ (SHG) ଋଣ ସହାୟତା',
    category: 'Livelihood & MSME',
    documentLanguage: 'Odia',
    authority: 'Ministry of Rural Development',
    benefitSummary: 'Revolving fund up to ₹30,000 and collateral-free bank credit up to ₹20 lakh at low interest for women SHGs.',
    passage:
      'ଦୀନଦୟାଲ ଅନ୍ତ୍ୟୋଦୟ ଯୋଜନା (NRLM) ଅଧୀନରେ ଗ୍ରାମୀଣ ମହିଳା ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ (SHG) ମାନଙ୍କୁ ଛୋଟ ବ୍ୟବସାୟ, ସିଲେଇ, ଖାଦ୍ୟ ପ୍ରକ୍ରିୟାକରଣ ଓ କୃଷି ଉଦ୍ୟୋଗ ପାଇଁ ରିଭଲଭିଂ ଫଣ୍ଡ ଏବଂ ବିନା ବନ୍ଧକରେ କମ ସୁଧରେ ୨୦ ଲକ୍ଷ ଟଙ୍କା ପର୍ଯ୍ୟନ୍ତ ବ୍ୟାଙ୍କ ଋଣ ମିଳିଥାଏ।',
    eligibility: [
      'Rural women forming a 10–20 member Self-Help Group',
      'Interest subvention reducing effective interest to 4%–7% on prompt repayment'
    ],
    documentsRequired: ['SHG Resolution Register', 'Member Aadhaar Cards', 'Group Savings Bank Account'],
    helpline: '1800-11-6446',
    officialPortal: 'https://aajeevika.gov.in'
  },
  {
    id: 'lakhpati-didi-drone',
    title: 'Lakhpati Didi & Namo Drone Didi Rural Enterprise',
    regionalTitle: 'લખપતિ દીદી અને ડ્રોન દીદી યોજના',
    category: 'Livelihood & MSME',
    documentLanguage: 'Gujarati',
    authority: 'Ministry of Rural Development & Agriculture',
    benefitSummary: 'Skill training, interest-free SHG enterprise loans, and 80% subsidy on agricultural spraying drones for rural women.',
    passage:
      'લખપતિ દીદી અને ડ્રોન દીદી યોજના હેઠળ સ્વ-સહાય જૂથની ગ્રામીણ બહેનોને વાર્ષિક ૧ લાખ રૂપિયાથી વધુ આવક ઊભી કરવા વ્યવસાયિક તાલીમ, વગર વ્યાજની લોન અને ખેતરમાં દવા છંટકાવ માટે ડ્રોન ખરીદવા ૮૦ ટકા સબસિડી મળે છે.',
    eligibility: [
      'Active members of Deendayal Antyodaya NRLM Self-Help Groups',
      'Trained women drone pilots receive commercial spraying contracts'
    ],
    documentsRequired: ['SHG Membership ID', 'Aadhaar Card', 'Bank Account'],
    helpline: '1800-11-6446',
    officialPortal: 'https://lakhpatididi.gov.in'
  },

  // ================= HOUSING, ENERGY & URBAN CIVIC (8) =================
  {
    id: 'pm-awas-yojana',
    title: 'Pradhan Mantri Awas Yojana (Gramin & Urban 2.0)',
    regionalTitle: 'प्रधानमंत्री आवास योजना — पक्का घर सहायता',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Rural Development / MoHUA',
    benefitSummary: '₹1.20 lakh–₹2.50 lakh housing grant or interest subsidy to build a pucca house with toilet, water, and electricity.',
    passage:
      'प्रधानमंत्री आवास योजना के तहत बेघर और कच्चे मकान में रहने वाले गरीब, निम्न आय और मध्यम आय वर्ग के परिवारों को पक्का घर बनाने या खरीदने के लिए ग्रामीण क्षेत्र में 1.20 लाख से 1.30 लाख रुपये और शहरी क्षेत्र में 2.50 लाख रुपये तक की आर्थिक सहायता एवं होम लोन पर ब्याज सब्सिडी दी जाती है।',
    eligibility: [
      'Families without a pucca house anywhere in India',
      'Priority to women-headed households, SC/ST, widows, and persons with disabilities'
    ],
    documentsRequired: ['Aadhaar Card', 'Income Certificate', 'Land / Plot Document (for BLC)', 'Job Card / SECC ID'],
    helpline: '1800-11-6446',
    officialPortal: 'https://pmaymis.gov.in'
  },
  {
    id: 'pm-surya-ghar-solar',
    title: 'PM Surya Ghar: Muft Bijli Yojana (Rooftop Solar)',
    regionalTitle: 'पीएम सूर्य घर मुफ्त बिजली योजना',
    category: 'Housing & Urban Civic',
    documentLanguage: 'English',
    authority: 'Ministry of New and Renewable Energy',
    benefitSummary: 'Up to ₹78,000 subsidy for rooftop solar installation and up to 300 units of free electricity per month for homes.',
    passage:
      'PM Surya Ghar: Muft Bijli Yojana provides direct central subsidy of ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW or above residential rooftop solar panels, enabling households to generate up to 300 units of free electricity monthly and sell surplus power back to the DISCOM via net metering.',
    eligibility: [
      'Indian residential electricity consumers owning a roof suitable for solar panels',
      'Valid domestic electricity connection with local DISCOM'
    ],
    documentsRequired: ['Latest Electricity Bill', 'Aadhaar Card', 'Roof Ownership Proof', 'Cancelled Cheque'],
    helpline: '15555',
    officialPortal: 'https://pmsuryaghar.gov.in'
  },
  {
    id: 'jal-jeevan-har-ghar-jal',
    title: 'Jal Jeevan Mission (Har Ghar Jal Household Tap Water)',
    regionalTitle: 'जल जीवन मिशन — हर घर नल से स्वच्छ जल',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Hindi',
    authority: 'Department of Drinking Water & Sanitation',
    benefitSummary: 'Functional household tap water connection (55 litres per person daily) for every rural home plus village water testing.',
    passage:
      'जल जीवन मिशन (हर घर जल) के अंतर्गत हर ग्रामीण घर में पाइपलाइन के माध्यम से नियमित और स्वच्छ पेयजल नल कनेक्शन दिया जाता है। गांव की पानी समिति और ग्राम पंचायत के माध्यम से जल गुणवत्ता जांच व हैंडपंप-पाइपलाइन मरम्मत की जाती है।',
    eligibility: [
      'Every rural household across India without a functional tap connection',
      'Schools, Anganwadis, and Gram Panchayat buildings included'
    ],
    documentsRequired: ['Aadhaar Card', 'Village Residence Proof'],
    helpline: '1800-11-1255',
    officialPortal: 'https://jaljeevanmission.gov.in'
  },
  {
    id: 'swachh-bharat-toilet-grant',
    title: 'Swachh Bharat Mission Household Toilet Grant (₹12,000)',
    regionalTitle: 'स्वच्छ भारत मिशन — घरगुती शौचालय अनुदान',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Marathi',
    authority: 'Ministry of Jal Shakti / MoHUA',
    benefitSummary: '₹12,000 direct financial incentive to construct an individual household sanitary toilet in rural or urban areas.',
    passage:
      'स्वच्छ भारत मिशन अंतर्गत ज्या ग्रामीण आणि शहरी गरीब कुटुंबांकडे घरात शौचालय नाही, त्यांना वैयक्तिक घरगुती शौचालय बांधण्यासाठी १२,००० रुपये आर्थिक अनुदान दोन टप्प्यांत थेट बँक खात्यात दिले जाते.',
    eligibility: [
      'BPL, SC/ST, small/marginal farmer, landless, or women-headed households without a toilet',
      'Verified by Gram Panchayat / Municipal Ward Officer'
    ],
    documentsRequired: ['Aadhaar Card', 'Bank Passbook', 'Geo-tagged Site Photo'],
    helpline: '1969',
    officialPortal: 'https://sbm.gov.in'
  },
  {
    id: 'pm-ujjwala-lpg',
    title: 'Pradhan Mantri Ujjwala Yojana 2.0 (Free LPG Gas Connection)',
    regionalTitle: 'प्रधानमंत्री उज्ज्वला योजना — मुफ्त रसोई गैस कनेक्शन',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Petroleum & Natural Gas',
    benefitSummary: 'Deposit-free LPG gas connection, free first refill & stove, plus ₹300 per cylinder targeted refill subsidy for women.',
    passage:
      'प्रधानमंत्री उज्ज्वला योजना 2.0 के तहत गरीब परिवारों की वयस्क महिलाओं को बिना सिक्योरिटी डिपॉजिट के मुफ्त एलपीजी गैस कनेक्शन, पहला सिलेंडर और चूल्हा निःशुल्क दिया जाता है तथा प्रत्येक रिफिल सिलेंडर पर 300 रुपये की सब्सिडी सीधे खाते में आती है।',
    eligibility: [
      'Adult women aged 18+ from BPL, AAY, SC/ST, forest dweller, or SECC households',
      'No existing LPG connection in the same household; migrant self-declaration accepted'
    ],
    documentsRequired: ['Aadhaar Card', 'Ration Card / Migrant Self-Declaration', 'Bank Account'],
    helpline: '1800-266-6696',
    officialPortal: 'https://www.pmuy.gov.in'
  },
  {
    id: 'amrut-urban-civic-services',
    title: 'AMRUT 2.0 Urban Water, Drainage & Streetlight Citizen Charter',
    regionalTitle: 'ನಗರ ಕುಡಿಯುವ ನೀರು, ಒಳಚರಂಡಿ ಮತ್ತು ಬೀದಿ ದೀಪ ಸೇವೆ',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Kannada',
    authority: 'Ministry of Housing & Urban Affairs / Municipal Corporations',
    benefitSummary: 'Urban piped water connection, stormwater drainage desilting, sewerage, and LED streetlight maintenance.',
    passage:
      'ಅಮೃತ್ ೨.೦ ನಗರ ಮೂಲಸೌಕರ್ಯ ಯೋಜನೆಯಡಿ ನಗರ ಮತ್ತು ಪಟ್ಟಣ ವ್ಯಾಪ್ತಿಯ ಮನೆಗಳಿಗೆ ಕೊಳಾಯಿ ನೀರಿನ ಸಂಪರ್ಕ, ಒಳಚರಂಡಿ ದುರಸ್ತಿ, ಮಳೆ ನೀರು ಚರಂಡಿ ಸ್ವಚ್ಛತೆ ಹಾಗೂ ಬೀದಿ ದೀಪಗಳ ನಿರ್ವಹಣೆ ನಾಗರಿಕ ಸೇವಾ ಚಾರ್ಟರ್ ಮೂಲಕ ಒದಗಿಸಲಾಗುತ್ತದೆ.',
    eligibility: [
      'Residents of notified municipalities, nagar panchayats, and municipal corporations',
      'Concessional tap connection charges for EWS urban households'
    ],
    documentsRequired: ['Property Tax Receipt / Utility Bill', 'Aadhaar Card'],
    helpline: '1533 / Municipal Helpline',
    officialPortal: 'https://amrut.mohua.gov.in'
  },
  {
    id: 'saubhagya-household-electricity',
    title: 'Saubhagya & Rural Household Electricity Connection Scheme',
    regionalTitle: 'সৌভাগ্য — ঘৰে ঘৰে বিনামূলীয়া বিদ্যুৎ সংযোগ',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Assamese',
    authority: 'Ministry of Power / State DISCOMs',
    benefitSummary: 'Free last-mile domestic electricity meter, service cable, and LED lighting connection for unelectrified rural & urban homes.',
    passage:
      'সৌভাগ্য আঁচনিৰ অধীনত বিদ্যুৎ সংযোগ নথকা গ্ৰাম্য আৰু চহৰীয়া দৰিদ্ৰ পৰিয়ালসমূহক বিনামূলীয়াকৈ নতুন ঘৰুৱা বিদ্যুৎ মিটাৰ, চাৰ্ভিচ কেবল আৰু এলইডি লাইটৰ সংযোগ প্ৰদান কৰা হয়।',
    eligibility: [
      'All unelectrified households in rural and poor urban settlements',
      'Solar power packs provided in remote off-grid areas'
    ],
    documentsRequired: ['Aadhaar / Voter ID', 'Household Address Proof'],
    helpline: '1912',
    officialPortal: 'https://saubhagya.gov.in'
  },
  {
    id: 'svamitva-property-card',
    title: 'SVAMITVA Village Property Card & Abadi Land Title',
    regionalTitle: 'स्वामित्व योजना — गांव घर संपत्ति कार्ड',
    category: 'Housing & Urban Civic',
    documentLanguage: 'English',
    authority: 'Ministry of Panchayati Raj & Survey of India',
    benefitSummary: 'Legal Record of Rights (Property Card) via drone survey for rural residential houses, enabling bank loans & ending disputes.',
    passage:
      'SVAMITVA uses drone surveying to issue official legal Property Cards (Gharauni / Sanad) to rural homeowners living in village Abadi areas, allowing families to use their residential property as financial collateral for bank loans and settle boundary disputes permanently.',
    eligibility: [
      'Homeowners in surveyed village Abadi inhabited areas across participating states'
    ],
    documentsRequired: ['Aadhaar Card', 'Possession Proof during Gram Sabha Verification'],
    helpline: '1800-11-6446',
    officialPortal: 'https://svamitva.nic.in'
  },

  // ================= WOMEN, CHILD & SOCIAL SECURITY (8) =================
  {
    id: 'pm-matru-vandana-ujjwala',
    title: 'Pradhan Mantri Matru Vandana Yojana (Maternity Cash Benefit)',
    regionalTitle: 'ప్రధానమంత్రి మాతృ వందన యోజన',
    category: 'Women & Social Security',
    documentLanguage: 'Telugu',
    authority: 'Ministry of Women & Child Development',
    benefitSummary: '₹5,000–₹6,000 direct cash benefit for pregnant women and lactating mothers for nutrition and safe institutional delivery.',
    passage:
      'ప్రధానమంత్రి మాతృ వందన యోజన కింద గర్భిణీ స్త్రీలు మరియు పాలిచ్చే తల్లులకు పోషకాహారం, వైద్య పరీక్షలు మరియు ఆసుపత్రిలో సురక్షిత ప్రసవం కోసం మొదటి బిడ్డకు రూ. 5,000 మరియు రెండవ ఆడపిల్లకు రూ. 6,000 నేరుగా బ్యాంకు ఖాతాలో జమ చేయబడతాయి.',
    eligibility: [
      'Pregnant and lactating women aged 19+ from economically weaker sections',
      'Registered at Anganwadi Centre or government health facility'
    ],
    documentsRequired: ['Aadhaar Card', 'MCP (Mother & Child Protection) Card', 'Bank Passbook'],
    helpline: '14408',
    officialPortal: 'https://pmmvy.wcd.gov.in'
  },
  {
    id: 'sukanya-samriddhi-yojana',
    title: 'Sukanya Samriddhi Yojana (Girl Child Savings)',
    regionalTitle: 'सुकन्या समृद्धि योजना',
    category: 'Women & Social Security',
    documentLanguage: 'English',
    authority: 'Department of Posts & Ministry of Finance',
    benefitSummary: 'High-interest (8.2% p.a.) tax-free savings account for girls under age 10 for higher education and future security.',
    passage:
      'Sukanya Samriddhi Yojana is a small deposit savings scheme for a girl child below 10 years of age, offering 8.2% annual compound interest and triple tax exemption under Section 80C. Parents or guardians can open an account at any Post Office or bank starting from ₹250 per year to fund her college education or marriage after age 18.',
    eligibility: [
      'Girl child resident Indian aged below 10 years at account opening',
      'Maximum two accounts per family (exceptions for twins/triplets)'
    ],
    documentsRequired: ['Girl Child Birth Certificate', 'Parent Aadhaar & PAN', 'Address Proof'],
    helpline: '1800-266-6868',
    officialPortal: 'https://www.indiapost.gov.in'
  },
  {
    id: 'atal-pension-yojana',
    title: 'Atal Pension Yojana & Old-Age Social Security Pension',
    regionalTitle: 'अटल पेंशन एवं वृद्धावस्था सामाजिक सुरक्षा योजना',
    category: 'Women & Social Security',
    documentLanguage: 'English',
    authority: 'PFRDA & Ministry of Rural Development',
    benefitSummary: 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for unorganized sector workers and senior citizens.',
    passage:
      'Atal Pension Yojana guarantees a fixed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 starting at age 60 for domestic workers, drivers, daily-wage labourers, and small shopkeepers, with full pension continuing to the spouse after death. Indigent seniors aged 60+ below poverty line also qualify for IGNOAPS monthly old-age pension.',
    eligibility: [
      'Unorganized sector Indian citizens aged 18–40 years (non-income-taxpayers) for APY',
      'BPL seniors aged 60+ eligible for non-contributory IGNOAPS pension'
    ],
    documentsRequired: ['Aadhaar Card', 'Savings Bank or Post Office Account', 'Mobile Number'],
    helpline: '1800-110-069',
    officialPortal: 'https://www.npscra.nsdl.co.in'
  },
  {
    id: 'e-shram-unorganized-worker',
    title: 'e-Shram Unorganized Worker Registration & Accident Insurance',
    regionalTitle: 'ई-श्रम असंगठित श्रमिक पंजीकरण व दुर्घटना बीमा',
    category: 'Women & Social Security',
    documentLanguage: 'English',
    authority: 'Ministry of Labour & Employment',
    benefitSummary: 'Free UAN card for construction workers, gig riders, domestic helpers, and farm labourers with ₹2 lakh accidental insurance cover.',
    passage:
      'e-Shram portal provides a Universal Account Number (UAN) and social security card for unorganized workers including construction labourers, gig delivery workers, domestic maids, migrant workers, and street vendors. Registered workers get ₹2 lakh accidental death and permanent disability cover under PMSBY plus priority access to disaster relief and ration portability.',
    eligibility: [
      'Unorganized workers aged 16–59 who are not members of EPFO or ESIC'
    ],
    documentsRequired: ['Aadhaar Card', 'Aadhaar-linked Mobile Number', 'Bank Account'],
    helpline: '14434',
    officialPortal: 'https://eshram.gov.in'
  },
  {
    id: 'sakhi-one-stop-centre',
    title: 'Sakhi One Stop Centre & Women Helpline (181) Crisis Support',
    regionalTitle: 'सखी वन स्टॉप सेंटर एवं महिला हेल्पलाइन 181',
    category: 'Women & Social Security',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Women & Child Development',
    benefitSummary: '24x7 emergency police rescue, temporary shelter, medical aid, counselling, and free legal support for women facing violence.',
    passage:
      'सखी वन स्टॉप सेंटर और महिला हेल्पलाइन 181 के माध्यम से घरेलू हिंसा, दहेज उत्पीड़न, कार्यस्थल शोषण या किसी भी संकट का सामना कर रही महिलाओं को एक ही छत के नीचे 24 घंटे पुलिस सहायता, चिकित्सा उपचार, मनोवैज्ञानिक परामर्श, अस्थायी आश्रय और मुफ्त कानूनी मदद मिलती है।',
    eligibility: [
      'Any woman or girl facing violence in private or public spaces, irrespective of age or income'
    ],
    documentsRequired: ['No documents mandatory for emergency assistance'],
    helpline: '181 / 112',
    officialPortal: 'https://missionshakti.wcd.gov.in'
  },
  {
    id: 'widow-disability-pension-nsap',
    title: 'Indira Gandhi National Widow & Disability Pension (NSAP)',
    regionalTitle: 'ਵਿਧਵਾ ਅਤੇ ਦਿਵਿਆਂਗ ਪੈਨਸ਼ਨ ਯੋਜਨਾ',
    category: 'Women & Social Security',
    documentLanguage: 'Punjabi',
    authority: 'Ministry of Rural Development (NSAP)',
    benefitSummary: 'Monthly social security pension (central + state top-up) for BPL widows (age 40+) and persons with severe disabilities (80%+).',
    passage:
      'ਇੰਦਰਾ ਗਾਂਧੀ ਰਾਸ਼ਟਰੀ ਵਿਧਵਾ ਪੈਨਸ਼ਨ ਅਤੇ ਦਿਵਿਆਂਗ ਪੈਨਸ਼ਨ ਯੋਜਨਾ (NSAP) ਅਧੀਨ ਗਰੀਬੀ ਰੇਖਾ ਤੋਂ ਹੇਠਾਂ ਰਹਿਣ ਵਾਲੀਆਂ ਵਿਧਵਾ ਔਰਤਾਂ ਅਤੇ 80 ਫੀਸਦੀ ਤੋਂ ਵੱਧ ਦਿਵਿਆਂਗ ਵਿਅਕਤੀਆਂ ਨੂੰ ਹਰ ਮਹੀਨੇ ਸਿੱਧੀ ਪੈਨਸ਼ਨ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।',
    eligibility: [
      'BPL widows aged 40–79 years (IGNWPS)',
      'BPL persons aged 18–79 with 80%+ or multiple disabilities (IGNDPS)'
    ],
    documentsRequired: ['Aadhaar Card', 'Husband Death Certificate / UDID Disability Card', 'BPL Proof', 'Bank Passbook'],
    helpline: '1800-11-6446',
    officialPortal: 'https://nsap.nic.in'
  },
  {
    id: 'mission-vatsalya-child-sponsorship',
    title: 'Mission Vatsalya Child Sponsorship & Orphan Care (₹4,000/month)',
    regionalTitle: 'மிஷன் வாத்சல்யா குழந்தைகள் பாதுகாப்பு உதவி',
    category: 'Women & Social Security',
    documentLanguage: 'Tamil',
    authority: 'Ministry of Women & Child Development',
    benefitSummary: '₹4,000 monthly sponsorship grant for orphaned, single-parent, or vulnerable children up to age 18 for schooling and nutrition.',
    passage:
      'மிஷன் வாத்சல்யா திட்டத்தின் கீழ் பெற்றோரை இழந்த குழந்தைகள், விதவைத் தாய்மார்களின் குழந்தைகள் மற்றும் பின்தங்கிய குடும்பக் குழந்தைகளின் கல்வி மற்றும் ஊட்டச்சத்துக்காக 18 வயது வரை மாதம் ₹4,000 நிதியுதவி வழங்கப்படுகிறது.',
    eligibility: [
      'Children under 18 who lost one/both parents or belong to destitute families',
      'Annual family income below ₹72,000 (rural) / ₹96,000 (urban)'
    ],
    documentsRequired: ['Child Birth Certificate', 'Parent Death/Income Proof', 'School Enrollment', 'Bank Account'],
    helpline: '1098 (Childline)',
    officialPortal: 'https://missionvatsalya.wcd.gov.in'
  },
  {
    id: 'pmjjby-pmsby-micro-insurance',
    title: 'PM Jeevan Jyoti Bima (₹436/yr) & Suraksha Bima (₹20/yr)',
    regionalTitle: 'पीएम जीवन ज्योति एवं सुरक्षा बीमा योजना',
    category: 'Women & Social Security',
    documentLanguage: 'English',
    authority: 'Department of Financial Services',
    benefitSummary: '₹2 lakh life cover (for ₹436/year) and ₹2 lakh accidental death/disability cover (for ₹20/year) via any bank account.',
    passage:
      'Pradhan Mantri Jeevan Jyoti Bima Yojana offers ₹2 lakh life insurance cover from any cause of death for ₹436/year (ages 18–50). Pradhan Mantri Suraksha Bima Yojana offers ₹2 lakh accidental death or total disability cover for just ₹20/year (ages 18–70), auto-debited from any savings bank or Jan Dhan account.',
    eligibility: [
      'Any savings bank or Post Office account holder aged 18–50 (PMJJBY) or 18–70 (PMSBY)'
    ],
    documentsRequired: ['Bank Account', 'Aadhaar KYC', 'Nominee Details'],
    helpline: '1800-180-1111',
    officialPortal: 'https://jansuraksha.gov.in'
  },

  // ================= LEGAL AID, RIGHTS & CITIZEN PROTECTION (8) =================
  {
    id: 'nalsa-free-legal-aid',
    title: 'NALSA Free Legal Aid & Tele-Law Citizen Clinic',
    regionalTitle: 'निःशुल्क विधिक सहायता एवं टेली-लॉ सेवा',
    category: 'Legal Aid & Rights',
    documentLanguage: 'English',
    authority: 'National Legal Services Authority (NALSA) & Dept of Justice',
    benefitSummary: 'Free advocate representation, court fee waiver, and legal advice for land disputes, domestic violence, wages, and Lok Adalat.',
    passage:
      'Under Section 12 of the Legal Services Authorities Act, NALSA and State/District Legal Services Authorities provide completely free lawyers, drafting of petitions, and court fee exemption to women, children, SC/ST citizens, industrial workers, victims of domestic violence, and citizens below state income thresholds. Citizens can also consult advocates via Tele-Law at any CSC center for property, wage theft, or family disputes.',
    eligibility: [
      'Women and children irrespective of income',
      'SC/ST members, industrial workmen, persons with disabilities, and low-income citizens'
    ],
    documentsRequired: ['Aadhaar / Identity Proof', 'Income Affidavit or Category Certificate', 'Case Papers / Notice'],
    helpline: '15100',
    officialPortal: 'https://nalsa.gov.in'
  },
  {
    id: 'rti-online-grievance',
    title: 'Right to Information (RTI) & Consumer Protection Act Helpline',
    regionalTitle: 'सूचना का अधिकार एवं उपभोक्ता संरक्षण शिकायत',
    category: 'Legal Aid & Rights',
    documentLanguage: 'English',
    authority: 'DoPT & Department of Consumer Affairs',
    benefitSummary: 'File an RTI for ₹10 to demand official government records within 30 days, or seek refund/redressal against defective goods & fraud.',
    passage:
      'Every Indian citizen can file a Right to Information (RTI) application online or by post for just ₹10 (free for BPL cardholders) to obtain certified answers on delayed ration cards, pension status, land mutation, or road contracts within 30 days. For online shopping fraud, defective products, overcharging, or insurance claim denial, file a free complaint on the National Consumer Helpline or e-Daakhil consumer commission.',
    eligibility: [
      'Any citizen of India seeking public authority records (RTI)',
      'Any consumer cheated by goods, services, e-commerce, or banking deficiency'
    ],
    documentsRequired: ['Application Text / Receipt / Invoice', 'BPL Card (for RTI fee exemption)'],
    helpline: '1915 (Consumer) / rtionline.gov.in',
    officialPortal: 'https://consumerhelpline.gov.in'
  },
  {
    id: 'rera-homebuyer-protection',
    title: 'RERA Homebuyer Protection & Builder Delay Compensation',
    regionalTitle: 'रेरा — घर खरीदार संरक्षण व विलंब मुआवजा',
    category: 'Legal Aid & Rights',
    documentLanguage: 'English',
    authority: 'State Real Estate Regulatory Authorities (RERA)',
    benefitSummary: 'Seek full refund with interest or monthly delay compensation against builders delaying flat possession or changing plans.',
    passage:
      'Under the Real Estate (Regulation and Development) Act (RERA), homebuyers facing delayed flat possession, hidden carpet-area reduction, structural defects (5-year builder liability), or unapproved project changes can file an online complaint before their State RERA Adjudicating Officer to claim full refund with interest or possession delay compensation within 60 days.',
    eligibility: [
      'Allottees/buyers of flats, plots, or commercial units in RERA-registered projects'
    ],
    documentsRequired: ['Builder-Buyer Agreement', 'Payment Receipts', 'Allotment Letter'],
    helpline: 'State RERA Portal',
    officialPortal: 'https://www.myscheme.gov.in'
  },
  {
    id: 'cyber-fraud-1930-sanchar',
    title: 'National Cyber Crime Helpline (1930) & Sanchar Saathi Mobile Block',
    regionalTitle: 'साइबर ठगी हेल्पलाइन 1930 एवं संचार साथी',
    category: 'Legal Aid & Rights',
    documentLanguage: 'Hindi',
    authority: 'I4C (MHA) & Department of Telecommunications',
    benefitSummary: 'Freeze stolen money immediately after UPI/OTP/bank cyber fraud via 1930, and block stolen phones via CEIR Sanchar Saathi.',
    passage:
      'यदि आपके साथ यूपीआई (UPI), ओटीपी, केवाईसी या ऑनलाइन बैंकिंग धोखाधड़ी हुई है तो तुरंत 1930 हेल्पलाइन पर कॉल करें या cybercrime.gov.in पर शिकायत दर्ज करें ताकि ठगों के बैंक खाते में पैसा फ्रीज किया जा सके। चोरी हुए मोबाइल को ब्लॉक करने के लिए संचार साथी (CEIR) पोर्टल का उपयोग करें।',
    eligibility: [
      'Any victim of financial cyber fraud, fake loan app harassment, or stolen mobile phone',
      'Report within the golden hour (first 2 hours) for highest fund recovery'
    ],
    documentsRequired: ['Bank Transaction UTR / Reference', 'Screenshot of Fraud Message', 'Police FIR / Lost Report (for CEIR)'],
    helpline: '1930',
    officialPortal: 'https://cybercrime.gov.in'
  },
  {
    id: 'shebox-posh-workplace-safety',
    title: 'SHe-Box Workplace Sexual Harassment Complaint (POSH Act)',
    regionalTitle: 'कार्यस्थल सुरक्षा — शी-बॉक्स शिकायत पोर्टल',
    category: 'Legal Aid & Rights',
    documentLanguage: 'English',
    authority: 'Ministry of Women & Child Development',
    benefitSummary: 'Confidential online portal for women in organized or unorganized workplaces to file POSH complaints to Internal/Local Committees.',
    passage:
      'SHe-Box (Sexual Harassment Electronic Box) enables any woman working in government offices, private companies, factories, domestic help, or schools to file a confidential workplace sexual harassment complaint directly routed to the employer Internal Committee (IC) or District Local Committee (LC) under the POSH Act 2013.',
    eligibility: [
      'Any working woman (regular, contractual, intern, or domestic worker) across India'
    ],
    documentsRequired: ['Written Incident Summary', 'Supporting Emails / Witnesses (optional)'],
    helpline: '181',
    officialPortal: 'https://shebox.wcd.gov.in'
  },
  {
    id: 'labour-wage-epfo-conciliation',
    title: 'Samadhan Labour Portal — Unpaid Wages, PF & Gratuity Redressal',
    regionalTitle: 'कामगार वेतन, पीएफ व थकबाकी तक्रार (समाधान)',
    category: 'Legal Aid & Rights',
    documentLanguage: 'Marathi',
    authority: 'Ministry of Labour & Employment / EPFO',
    benefitSummary: 'Recover unpaid salary, wrongful termination dues, maternity leave denial, EPF withdrawal issues, and gratuity.',
    passage:
      'जर कंपनी किंवा मालकाने पगार थकवला असेल, विनाकारण कामावरून काढले असेल, ग्रॅच्युइटी किंवा पीएफ (EPFO) रक्कम अडकवली असेल तर कामगार समाधान पोर्टल आणि EPFiGMS वर मोफत तक्रार दाखल करून कामगार आयुक्तांच्या मध्यस्थीने थकबाकी मिळवता येते.',
    eligibility: [
      'Workers, salaried employees, and contractual staff facing wage theft or PF/ESI disputes'
    ],
    documentsRequired: ['Appointment Letter / Salary Slip / Bank Statement', 'UAN Number (for PF)'],
    helpline: '14434 / 1800-118-005',
    officialPortal: 'https://samadhan.labour.gov.in'
  },
  {
    id: 'onorc-ration-portability',
    title: 'One Nation One Ration Card (ONORC) Migrant Food Security',
    regionalTitle: 'वन नेशन वन राशन कार्ड — प्रवासी राशन पोर्टेबिलिटी',
    category: 'Legal Aid & Rights',
    documentLanguage: 'Hindi',
    authority: 'Department of Food & Public Distribution',
    benefitSummary: 'Collect free subsidized NFSA wheat/rice from any fair price shop anywhere in India using Aadhaar biometric authentication.',
    passage:
      'वन नेशन वन राशन कार्ड (ONORC) योजना के तहत प्रवासी मजदूर और परिवार देश के किसी भी राज्य या शहर में अपने राशन कार्ड नंबर या आधार बायोमेट्रिक के जरिए नजदीकी सरकारी राशन दुकान (कोटा) से अपना मासिक मुफ्त अनाज ले सकते हैं।',
    eligibility: [
      'All NFSA Antyodaya (AAY) and Priority Household (PHH) ration cardholders across India'
    ],
    documentsRequired: ['Aadhaar Card or Ration Card Number'],
    helpline: '1967 / 14445',
    officialPortal: 'https://nfsa.gov.in'
  },
  {
    id: 'senior-citizen-maintenance-act',
    title: 'Senior Citizens Maintenance & Property Protection Tribunal',
    regionalTitle: 'മുതിർന്ന പൗരന്മാരുടെ സംരക്ഷണ നിയമം',
    category: 'Legal Aid & Rights',
    documentLanguage: 'Malayalam',
    authority: 'Ministry of Social Justice / District SDM Tribunals',
    benefitSummary: 'Fast-track SDM tribunal orders for monthly maintenance from children/heirs and cancellation of conditional property transfers if neglected.',
    passage:
      'മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും ക്ഷേമ നിയമം 2007 പ്രകാരം മക്കൾ സംരക്ഷിക്കാത്ത പക്ഷം മുതിർന്ന പൗരന്മാർക്ക് വക്കീലിന്റെ സഹായമില്ലാതെ തന്നെ ആർ.ഡി.ഒ / എസ്.ഡി.എം ട്രിബ്യൂണലിൽ അപേക്ഷ നൽകി പ്രതിമാസ ചെലവ് തുകയും അവഗണിക്കപ്പെട്ടാൽ കൈമാറിയ സ്വത്ത് റദ്ദാക്കാനും അവകാശമുണ്ട്.',
    eligibility: [
      'Indian citizens aged 60 years and above neglected by adult children or legal heirs',
      'Orders typically passed within 90 days without needing private lawyers'
    ],
    documentsRequired: ['Senior Citizen Age Proof (Aadhaar)', 'Property Gift Deed (if cancellation sought)'],
    helpline: '14567 (Elderline)',
    officialPortal: 'https://elderline.dosje.gov.in'
  },
  // ================= EXPANDED NATIONAL & STATE SCHEMES (+40 -> 100 TOTAL) =================
  {
    id: 'pm-kisan-maandhan-pension',
    title: 'Pradhan Mantri Kisan Maandhan Yojana (PM-KMY)',
    regionalTitle: 'प्रधानमंत्री किसान मानधन पेंशन योजना',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Agriculture & Farmers Welfare / LIC',
    benefitSummary: 'Assured ₹3,000 monthly old-age pension after age 60 for small and marginal farmers aged 18–40.',
    passage:
      'प्रधानमंत्री किसान मानधन योजना के अंतर्गत 18 से 40 वर्ष की आयु के छोटे और सीमांत किसानों को 60 वर्ष की आयु पूरी होने के बाद प्रति माह 3,000 रुपये की निश्चित पेंशन मिलती है। किसान द्वारा जमा किए जाने वाले मासिक अंशदान (55 से 200 रुपये) के बराबर राशि केंद्र सरकार भी पेंशन कोष में जमा करती है।',
    eligibility: [
      'Small and marginal farmers aged 18–40 years owning up to 2 hectares of cultivable land',
      'Spouse receives 50% family pension upon subscriber demise'
    ],
    documentsRequired: ['Aadhaar Card', 'PM-KISAN / Land Record', 'Savings Bank Account'],
    helpline: '1800-267-6888',
    officialPortal: 'https://maandhan.in'
  },
  {
    id: 'agri-infrastructure-fund-aif',
    title: 'Agriculture Infrastructure Fund (AIF) Cold Storage & Warehouse Loan',
    regionalTitle: 'कृषि अवसंरचना कोष (शीतगृह एवं गोदाम)',
    category: 'Agriculture & Farmers',
    documentLanguage: 'English',
    authority: 'Department of Agriculture & Farmers Welfare',
    benefitSummary: '3% annual interest subvention and CGTMSE credit guarantee up to ₹2 crore for post-harvest cold storage, grading units, and silos.',
    passage:
      'Agriculture Infrastructure Fund provides medium-to-long term debt financing for post-harvest management projects including village warehouses, cold storage rooms, ripening chambers, primary processing units, and e-marketing hubs. Loans up to ₹2 crore receive 3% interest subvention for up to 7 years plus credit guarantee coverage.',
    eligibility: [
      'Farmers, FPOs, PACS, agri-entrepreneurs, and rural startups',
      'Projects located in India for post-harvest storage or value addition'
    ],
    documentsRequired: ['Detailed Project Report (DPR)', 'Aadhaar / PAN', 'Land Lease or Ownership Deed'],
    helpline: '1800-180-1551',
    officialPortal: 'https://agriinfra.dac.gov.in'
  },
  {
    id: 'pm-krishi-sinchayee-drip',
    title: 'PM Krishi Sinchayee Yojana — Drip & Sprinkler Micro-Irrigation',
    regionalTitle: 'ટપક અને ફુવારા સિંચાઈ સહાય યોજના',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Gujarati',
    authority: 'Ministry of Agriculture / State Micro-Irrigation Mission',
    benefitSummary: '45% to 55% capital subsidy for farmers installing water-saving drip and sprinkler irrigation pipes in fields.',
    passage:
      'પ્રધાનમંત્રી કૃષિ સિંચાઈ યોજના હેઠળ ખેડૂતોને ખેતરમાં પાણીની બચત કરતી ટપક સિંચાઈ અને ફુવારા પદ્ધતિ લગાવવા માટે નાના અને સીમાંત ખેડૂતોને 55 ટકા અને અન્ય ખેડૂતોને 45 ટકા સબસિડી સીધી મંજૂર કરવામાં આવે છે.',
    eligibility: [
      'Farmers with valid agricultural land record (7/12 extract) and reliable water source',
      'Higher 55% subsidy tier for small & marginal farmers'
    ],
    documentsRequired: ['Aadhaar Card', '7/12 Land Extract', 'Bank Passbook', 'Electricity Bill / Borewell Proof'],
    helpline: '1800-233-4000',
    officialPortal: 'https://pmksy.gov.in'
  },
  {
    id: 'national-beekeeping-honey',
    title: 'National Beekeeping & Honey Mission (NBHM) Apiculture Aid',
    regionalTitle: 'ਰਾਸ਼ਟਰੀ ਮਧੂ ਮੱਖੀ ਪਾਲਣ ਅਤੇ ਸ਼ਹਿਦ ਮਿਸ਼ਨ',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Punjabi',
    authority: 'National Bee Board',
    benefitSummary: 'Subsidized bee boxes, colonies, honey extraction equipment, and FSSAI traceability registration for rural apiary entrepreneurs.',
    passage:
      'ਰਾਸ਼ਟਰੀ ਮਧੂ ਮੱਖੀ ਪਾਲਣ ਅਤੇ ਸ਼ਹਿਦ ਮਿਸ਼ਨ (ਮਿੱਠੀ ਕ੍ਰਾਂਤੀ) ਤਹਿਤ ਕਿਸਾਨਾਂ ਅਤੇ ਬੇਰੁਜ਼ਗਾਰ ਨੌਜਵਾਨਾਂ ਨੂੰ ਮਧੂ ਮੱਖੀ ਦੇ ਬਕਸੇ, ਕਾਲੋਨੀਆਂ, ਸ਼ਹਿਦ ਕੱਢਣ ਵਾਲੀਆਂ ਮਸ਼ੀਨਾਂ ਅਤੇ ਮੁਫ਼ਤ ਸਿਖਲਾਈ ਉੱਤੇ ਸਬਸਿਡੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।',
    eligibility: [
      'Farmers, rural youth, women SHGs, and beekeeping FPOs',
      'Must complete recognized 5-day scientific apiculture training'
    ],
    documentsRequired: ['Aadhaar Card', 'Madhukranti Portal Registration', 'Bank Account'],
    helpline: '011-23325265',
    officialPortal: 'https://nbb.gov.in'
  },
  {
    id: 'paramparagat-bamboo-horticulture',
    title: 'Mission for Integrated Development of Horticulture & Bamboo (MIDH)',
    regionalTitle: 'সমন্বিত উদ্যানশস্য আৰু বাঁহ খেতি অভিযান',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Assamese',
    authority: 'Ministry of Agriculture & Farmers Welfare',
    benefitSummary: '50% financial subsidy for polyhouse farming, fruit orchards, banana/citrus planting, cold rooms, and bamboo plantations.',
    passage:
      'সমন্বিত উদ্যানশস্য উন্নয়ন অভিযান (MIDH) আৰু ৰাষ্ট্ৰীয় বাঁহ মিছনৰ অধীনত খেতিয়কসকলক ফলৰ বাগিচা, পলিহাউচ, পাচলি খেতি, বাঁহ ৰোপণ আৰু পুলিসালৰ বাবে ৫০ শতাংশ পৰ্যন্ত চৰকাৰী সাহায্য প্ৰদান কৰা হয়।',
    eligibility: [
      'Horticulture farmers, SHGs, and North-East bamboo growers',
      'Special 85:15/90:10 funding norm in Himalayan and North-Eastern states'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Patta / Dag Chitha', 'Bank Passbook'],
    helpline: '1800-180-1551',
    officialPortal: 'https://midh.gov.in'
  },
  {
    id: 'fasal-bima-horticulture-restructured',
    title: 'Restructured Weather Based Crop Insurance (RWBCIS) for Horticulture',
    regionalTitle: 'हवामान आधारित फळबाग पीक विमो येवजण',
    category: 'Agriculture & Farmers',
    documentLanguage: 'Konkani',
    authority: 'Ministry of Agriculture & State Horticulture Boards',
    benefitSummary: 'Automatic weather-station triggered payouts for coconut, arecanut, mango, cashew, and banana growers against excess rain or heat.',
    passage:
      'हवामान आधारित फळबाग पीक विमो येवजणे खाला नाल्ल, पोफळी, आंबो, काजू आनी केळी लावपी शेतकारांक चड पावस, वारें वा तापमान वाडल्यार स्वयंचलित हवामान केंद्राचे नोंदी प्रमाण सरळ बँक खात्यांत नुकसान भरपाय मेळटा.',
    eligibility: [
      'Horticulture & plantation farmers in notified revenue circles',
      'Payout triggered automatically by block AWS rainfall/temperature index'
    ],
    documentsRequired: ['Aadhaar Card', 'Krishi Card / Form I & XIV', 'Bank Account'],
    helpline: '14447',
    officialPortal: 'https://pmfby.gov.in'
  },
  {
    id: 'pm-abhim-ayushman-mandir',
    title: 'Ayushman Arogya Mandir Free Primary Screening & Diagnostics',
    regionalTitle: 'आयुष्मान आरोग्य मंदिर निःशुल्क जांच केंद्र',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Hindi',
    authority: 'National Health Mission (NHM)',
    benefitSummary: 'Free blood sugar, hypertension, oral/cervical cancer screening, antenatal checkups, and essential diagnostic tests at village clinics.',
    passage:
      'आयुष्मान आरोग्य मंदिर (स्वास्थ्य एवं कल्याण केंद्र) पर ग्राम और वार्ड स्तर के नागरिकों को मधुमेह, रक्तचाप, टीबी, गर्भवती महिलाओं की जांच, आंख-दांत परीक्षण और 63 से अधिक लैब जांचें तथा आवश्यक दवाइयां बिना किसी शुल्क के उपलब्ध कराई जाती हैं।',
    eligibility: [
      'Open to all local residents without income card barriers',
      'Community Health Officer (CHO) and tele-consultation linked to district hospitals'
    ],
    documentsRequired: ['ABHA Health ID or Mobile Number (walk-in allowed)'],
    helpline: '104 / 1075',
    officialPortal: 'https://ab-hwc.nhp.gov.in'
  },
  {
    id: 'esic-medical-maternity-benefit',
    title: 'ESIC Employees State Insurance Cashless Medical & Maternity Cover',
    regionalTitle: 'ईएसआईसी कर्मचारी चिकित्सा एवं मातृत्व लाभ',
    category: 'Healthcare & Insurance',
    documentLanguage: 'English',
    authority: 'Employees’ State Insurance Corporation (Ministry of Labour)',
    benefitSummary: 'Full cashless medical treatment for insured workers (earning up to ₹21,000/month) and dependents plus 26 weeks paid maternity leave.',
    passage:
      'ESIC provides comprehensive cashless outpatient, super-specialty hospitalization, sickness cash allowance (70% wages), disablement pension, and 26 weeks of paid maternity benefit to insured employees in factories, shops, and establishments earning up to ₹21,000 per month (₹25,000 for Divyang workers).',
    eligibility: [
      'Employees in covered establishments earning ₹21,000/month or less',
      'Covers worker, spouse, dependent children, and dependent parents'
    ],
    documentsRequired: ['ESIC e-Pehchan Card / Insurance Number', 'Aadhaar Card'],
    helpline: '1800-11-2526',
    officialPortal: 'https://www.esic.gov.in'
  },
  {
    id: 'pm-vaya-vandana-senior-70',
    title: 'Ayushman Vaya Vandana Card — ₹5 Lakh Free Cover for All 70+ Seniors',
    regionalTitle: 'ആയുഷ്മാൻ വയ വന്ദന 70+ മുതിർന്ന പൗര ആരോഗ്യ കാർഡ്',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Malayalam',
    authority: 'National Health Authority (NHA)',
    benefitSummary: 'Universal ₹5 lakh annual free hospital treatment cover for every Indian citizen aged 70 and above regardless of income.',
    passage:
      'വരുമാന പരിധിയില്ലാതെ 70 വയസ്സും അതിനുമുകളിലും പ്രായമുള്ള എല്ലാ ഇന്ത്യൻ പൗരന്മാർക്കും ആയുഷ്മാൻ വയ വന്ദന കാർഡ് വഴി എംപാനൽ ചെയ്ത ആശുപത്രികളിൽ പ്രതിവർഷം 5 ലക്ഷം രൂപ വരെ സൗജന്യ ചികിത്സ ലഭിക്കും.',
    eligibility: [
      'Every Indian citizen aged 70 years or older as per Aadhaar date of birth',
      'No BPL or income limit; additional ₹5L top-up over existing family PM-JAY cover'
    ],
    documentsRequired: ['Aadhaar Card showing Age 70+'],
    helpline: '14555',
    officialPortal: 'https://beneficiary.nha.gov.in'
  },
  {
    id: 'cghs-pensioner-health',
    title: 'Central Government Health Scheme (CGHS) for Employees & Pensioners',
    regionalTitle: 'केंद्रीय सरकार स्वास्थ्य योजना (CGHS)',
    category: 'Healthcare & Insurance',
    documentLanguage: 'English',
    authority: 'Ministry of Health & Family Welfare',
    benefitSummary: 'Cashless OPD wellness consultations, chronic medicine supply, and empanelled hospital indoor care for central employees and pensioners.',
    passage:
      'CGHS delivers comprehensive outpatient medical care, Ayush clinics, diagnostic investigations, and cashless inpatient treatment at empanelled hospitals for serving Central Government employees, Central pensioners, freedom fighters, and their eligible family dependents.',
    eligibility: [
      'Central Government servants and pensioners residing in CGHS-covered cities',
      'Lifetime CGHS card option available for retired pensioners'
    ],
    documentsRequired: ['CGHS Plastic Card', 'PPO (for Pensioners)', 'Aadhaar'],
    helpline: '1800-208-8900',
    officialPortal: 'https://cghs.gov.in'
  },
  {
    id: 'poshan-abhiyaan-icds',
    title: 'Mission Saksham Anganwadi & POSHAN 2.0 Nutrition Support',
    regionalTitle: 'सक्षम आंगनवाड़ी आ पोषण २.० बाल पोषण योजना',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Maithili',
    authority: 'Ministry of Women & Child Development',
    benefitSummary: 'Free hot cooked meals, take-home ration, growth monitoring, and IFA supplements for children (0–6 yrs), adolescent girls, and mothers.',
    passage:
      'सक्षम आंगनवाड़ी आ पोषण २.० अभियानक अंतर्गत ० सँ ६ वर्षक बच्चा, गर्भवती महिला आ धात्री माए केँ आंगनवाड़ी केंद्र सँ निःशुल्क गर्म पोषक भोजन, टेक-होम राशन आ कुपोषण जांच सेवा भेटैत अछि।',
    eligibility: [
      'Children aged 6 months to 6 years, pregnant/lactating mothers, and adolescent girls',
      'Tracked via Poshan Tracker at nearest village/ward Anganwadi Centre'
    ],
    documentsRequired: ['Aadhaar of Mother / Child Birth Record', 'Anganwadi Registration'],
    helpline: '14408',
    officialPortal: 'https://poshantracker.in'
  },
  {
    id: 'rashtriya-bal-swasthya-rbsk',
    title: 'Rashtriya Bal Swasthya Karyakram (RBSK) Free Child Surgery',
    regionalTitle: 'ରାଷ୍ଟ୍ରୀୟ ବାଳ ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଯ୍ୟକ୍ରମ (ମାଗଣା ଶିଶୁ ଚିକିତ୍ସା)',
    category: 'Healthcare & Insurance',
    documentLanguage: 'Odia',
    authority: 'Ministry of Health & Family Welfare / DEIC',
    benefitSummary: 'Free screening and tertiary surgery for children (0–18 yrs) with congenital heart defects, cleft lip, clubfoot, and developmental delays.',
    passage:
      'ରାଷ୍ଟ୍ରୀୟ ବାଳ ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଯ୍ୟକ୍ରମ (RBSK) ଅଧୀନରେ ୦ ରୁ ୧୮ ବର୍ଷର ଶିଶୁମାନଙ୍କ ଜନ୍ମଜାତ ହୃଦରୋଗ, ଓଠ ଫଟା, ବଙ୍କା ପାଦ ଏବଂ ୩୦ ପ୍ରକାର ସ୍ୱାସ୍ଥ୍ୟ ସମସ୍ୟାର ମାଗଣା ପରୀକ୍ଷା ଓ ବଡ଼ ଡାକ୍ତରଖାନାରେ ସମ୍ପୂର୍ଣ୍ଣ ମାଗଣା ଅସ୍ତ୍ରୋପଚାର କରାଯାଏ।',
    eligibility: [
      'Children aged 0–18 years screened at Anganwadis or government/aided schools',
      'Zero out-of-pocket surgery, travel, and follow-up medicine cost via DEIC'
    ],
    documentsRequired: ['School / Anganwadi Referral Card', 'RBSK Child ID', 'Aadhaar'],
    helpline: '104',
    officialPortal: 'https://rbsk.mohfw.gov.in'
  },
  {
    id: 'pm-poshan-midday-meal',
    title: 'PM POSHAN (Mid-Day Meal) Free School Nutrition Scheme',
    regionalTitle: 'पीएम पोषण मध्याह्न भोजन योजना',
    category: 'Education & Scholarships',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Education',
    benefitSummary: 'Free hot cooked nutritious daily lunch for all students studying in Balvatika and Classes 1 to 8 in government and aided schools.',
    passage:
      'पीएम पोषण योजना के तहत देश के सभी सरकारी और सरकारी सहायता प्राप्त विद्यालयों में बालवाटिका तथा कक्षा 1 से 8 तक पढ़ने वाले सभी विद्यार्थियों को प्रतिदिन ताजा, गर्म और पौष्टिक मध्याह्न भोजन तथा सूक्ष्म पोषक तत्व निःशुल्क प्रदान किए जाते हैं।',
    eligibility: [
      'All children enrolled in Balvatika and Classes I–VIII of government/government-aided schools',
      'Includes fortified grains, pulses, seasonal vegetables, and cooking cost norm'
    ],
    documentsRequired: ['School Enrollment Register (no separate fee or card needed)'],
    helpline: '1800-11-2100',
    officialPortal: 'https://pmposhan.education.gov.in'
  },
  {
    id: 'aicte-saksham-swanath',
    title: 'AICTE Saksham (Divyang) & Swanath (Orphan) Technical Scholarship',
    regionalTitle: 'एआईसीटीई सक्षम एवं स्वनाथ छात्रवृत्ति योजना',
    category: 'Education & Scholarships',
    documentLanguage: 'English',
    authority: 'All India Council for Technical Education (AICTE)',
    benefitSummary: '₹50,000 per year tuition and book grant for differently-abled students and orphaned/martyr-ward students in engineering & diploma.',
    passage:
      'AICTE Saksham provides ₹50,000 per annum to every differently-abled student (>=40% disability) admitted to an AICTE-approved Degree or Diploma course, while Swanath supports orphans, children whose parents died of COVID-19, and wards of armed forces martyrs.',
    eligibility: [
      'Admitted to 1st or 2nd year (lateral entry) of AICTE-approved Diploma/Degree programme',
      'Annual family income below ₹8 lakh'
    ],
    documentsRequired: ['Disability Certificate / Parent Death Certificate', 'College Bonafide', 'Income Certificate'],
    helpline: '011-29581000',
    officialPortal: 'https://scholarships.gov.in'
  },
  {
    id: 'kanyashree-prakalpa-girl-education',
    title: 'Kanyashree Prakalpa & Adolescent Girl Education Grant',
    regionalTitle: 'কন্যাশ্রী প্রকল্প ও কিশোরী শিক্ষা অনুদান',
    category: 'Education & Scholarships',
    documentLanguage: 'Bengali',
    authority: 'Department of Women Development & Social Welfare (State Mission)',
    benefitSummary: 'Annual scholarship of ₹1,000 for schoolgirls aged 13–18 and one-time ₹25,000 higher education grant at age 18 if unmarried.',
    passage:
      'কন্যাশ্রী প্রকল্পের মাধ্যমে ১৩ থেকে ১৮ বছর বয়সী স্কুল ও কলেজের ছাত্রীদের পড়াশোনা চালিয়ে যাওয়ার জন্য বার্ষিক ১,০০০ টাকা বৃত্তি এবং ১৮ বছর পূর্ণ হলে অবিবাহিত থাকলে উচ্চশিক্ষার জন্য এককালীন ২৫,০০০ টাকা সরাসরি ব্যাঙ্ক অ্যাকাউন্টে দেওয়া হয়।',
    eligibility: [
      'Unmarried girl students aged 13–19 enrolled in school, college, or vocational training',
      'Prevents school dropout and early child marriage'
    ],
    documentsRequired: ['Birth Certificate', 'Institution Enrollment Verification', 'Girl Student Bank Passbook'],
    helpline: '1800-345-5505',
    officialPortal: 'https://www.wbkanyashree.gov.in'
  },
  {
    id: 'pm-shri-eklavya-residential',
    title: 'Eklavya Model Residential Schools (EMRS) Free Tribal Boarding',
    regionalTitle: 'ᱮᱠᱞᱚᱵᱽᱭᱚ ᱟᱥᱲᱟ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱯᱷᱨᱤ ᱚᱞᱚᱜ',
    category: 'Education & Scholarships',
    documentLanguage: 'Santali',
    authority: 'National Education Society for Tribal Students (NESTS)',
    benefitSummary: 'Completely free residential CBSE education (Classes 6–12), hostel lodging, nutritious meals, uniforms, and books for Scheduled Tribe students.',
    passage:
      'ᱮᱠᱞᱚᱵᱽᱭᱚ ᱢᱚᱰᱮᱞ ᱟवासीय ᱟᱥᱲᱟ (EMRS) ᱨᱮ ᱟᱹᱫᱤᱵᱟᱹᱥᱤ (ST) ᱜᱤᱫᱽᱨᱟᱹ ᱠᱚ ᱞᱟᱹᱜᱤᱫ ᱛᱩᱨᱩᱭ ᱪᱟᱱᱚᱪ ᱠᱷᱚᱱ ᱜᱮᱞᱵᱟᱨ ᱪᱟᱱᱚᱪ ᱫᱷᱟᱹᱵᱤᱡ ᱥᱤ.ᱵᱤ.ᱮᱥ.ᱤ. ᱤᱛᱩᱱ, ᱦᱚᱥᱴᱮᱞ ᱛᱟᱦᱮᱸᱱ, ᱡᱚᱢᱟᱜ, ᱞᱩᱜᱽᱲᱤ ᱟᱨ ᱯᱚᱛᱚᱵ ᱥᱟᱱᱟᱢ ᱯᱷᱨᱤ ᱛᱮ ᱧᱟᱢᱚᱜᱼᱟ᱾',
    eligibility: [
      'Scheduled Tribe (ST) students passing Class 5 entrance test for Class 6 admission',
      'Reserved seats also for Particularly Vulnerable Tribal Groups (PVTGs)'
    ],
    documentsRequired: ['ST Caste Certificate', 'Class 5 Passing Marksheet', 'Aadhaar Card'],
    helpline: '011-22240112',
    officialPortal: 'https://nests.tribal.gov.in'
  },
  {
    id: 'inspire-dst-science-scholarship',
    title: 'DST INSPIRE Scholarship for Higher Education (SHE) in Pure Sciences',
    regionalTitle: 'विज्ञान एवं प्रौद्योगिकी इंस्पायर छात्रवृत्ति',
    category: 'Education & Scholarships',
    documentLanguage: 'English',
    authority: 'Department of Science & Technology (DST)',
    benefitSummary: '₹80,000 per year (₹60,000 scholarship + ₹20,000 summer research mentorship) for top 1% Class 12 students pursuing B.Sc./M.Sc.',
    passage:
      'DST INSPIRE-SHE awards ₹80,000 annually for up to 5 years to meritorious young scholars in the top 1% of Class 12 board exams or JEE/NEET rankers who pursue Natural and Basic Sciences (Physics, Chemistry, Mathematics, Biology, Statistics, Earth Sciences) at B.Sc., BS, or Integrated M.Sc. level.',
    eligibility: [
      'Aged 17–22 years, top 1% in Class 12 Board OR JEE/NEET top-10,000 rank pursuing Basic Sciences',
      'Subject to maintaining 60% / 7.0 CGPA annually'
    ],
    documentsRequired: ['Class 12 Advisory Note / Marksheet', 'Endorsement Certificate from University'],
    helpline: '0124-6690020',
    officialPortal: 'https://online-inspire.gov.in'
  },
  {
    id: 'sanskrit-bhasha-gurukul-scholarship',
    title: 'Central Sanskrit University Merit Scholarship (Prak-Shastri to Acharya)',
    regionalTitle: 'केन्द्रीयसंस्कृतविश्वविद्यालय-छात्रवृत्तियोजना',
    category: 'Education & Scholarships',
    documentLanguage: 'Sanskrit',
    authority: 'Central Sanskrit University (Ministry of Education)',
    benefitSummary: 'Monthly scholarship stipend from ₹800 to ₹2,500 per month for students studying Sanskrit, Pali, or Prakrit from Class 9 to PhD.',
    passage:
      'केन्द्रीयसंस्कृतविश्वविद्यालयेन नवमकक्षातः विद्यावारिधिपर्यन्तं (प्राक्-शास्त्री, शास्त्री, आचार्यः) संस्कृत-पाली-प्राकृतभाषायाः अध्ययने रतेभ्यः मेधाविछात्रेभ्यः प्रतिमासं छात्रवृत्तिसहायता प्रदीयते।',
    eligibility: [
      'Regular students studying Sanskrit/Pali/Prakrit with minimum 60% marks in previous exam',
      'Relaxation in qualifying marks for SC/ST/OBC/Divyang candidates'
    ],
    documentsRequired: ['Previous Marksheet', 'Bonafide Certificate from Sanskrit Vidyalaya/University', 'Bank Passbook'],
    helpline: '011-28524993',
    officialPortal: 'https://www.sanskrit.nic.in'
  },
  {
    id: 'deendayal-ddu-gky-placement',
    title: 'DDU-GKY Free Residential Rural Youth Skill & Job Placement',
    regionalTitle: 'दीनदयाल उपाध्याय ग्रामीण कौशल्य योजना',
    category: 'Livelihood & MSME',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Rural Development',
    benefitSummary: '100% free residential skill training, uniform, tablet/books, and guaranteed formal job placement for rural youth aged 15–35.',
    passage:
      'दीनदयाल उपाध्याय ग्रामीण कौशल्य योजना (DDU-GKY) के अंतर्गत ग्रामीण गरीब परिवारों के 15 से 35 वर्ष के युवाओं को बिना किसी शुल्क के आवासीय कौशल प्रशिक्षण, भोजन, छात्रावास और प्रशिक्षण के बाद न्यूनतम वेतन के साथ पक्की नौकरी प्लेसमेंट तथा 1 वर्ष की ट्रैकिंग सहायता दी जाती है।',
    eligibility: [
      'Rural youth aged 15–35 years (up to 45 yrs for women, PVTGs, and Divyang)',
      'Priority to MGNREGA, BPL, Antyodaya, and SHG households'
    ],
    documentsRequired: ['Aadhaar Card', 'Ration Card / MGNREGA Job Card', 'School Certificate'],
    helpline: '1800-11-6446',
    officialPortal: 'https://ddugky.gov.in'
  },
  {
    id: 'pm-rozgar-protsahan-ncs',
    title: 'National Career Service (NCS) Free Job Portal & Career Counselling',
    regionalTitle: 'नेशनल करियर सर्विस पोर्टल एवं रोजगार सहायता',
    category: 'Livelihood & MSME',
    documentLanguage: 'English',
    authority: 'Ministry of Labour & Employment',
    benefitSummary: 'Free verified job matching, Model Career Centres, Rozgar Melas, and free digital resume/interview prep across India.',
    passage:
      'National Career Service (NCS) connects Indian jobseekers across formal, blue-collar, gig, and local service trades with verified employers, Model Career Centres, skill providers, and district job fairs (Rozgar Melas) completely free of charge.',
    eligibility: [
      'Any Indian citizen seeking full-time, part-time, apprenticeship, or local employment',
      'Zero registration or placement fee charged to candidates'
    ],
    documentsRequired: ['Aadhaar / e-Shram / UAN / PAN Number', 'Mobile Number'],
    helpline: '1514 (Toll-Free)',
    officialPortal: 'https://www.ncs.gov.in'
  },
  {
    id: 'cgtmse-msme-collateral-guarantee',
    title: 'CGTMSE Collateral-Free MSME Business Loan Guarantee up to ₹5 Crore',
    regionalTitle: 'सीजीटीएमएसई बिना गारंटी एमएसएमई ऋण गारंटी',
    category: 'Livelihood & MSME',
    documentLanguage: 'English',
    authority: 'SIDBI & Ministry of MSME',
    benefitSummary: '75%–85% credit guarantee cover enabling banks to sanction MSME term loans and working capital up to ₹5 crore without third-party collateral.',
    passage:
      'Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE) guarantees collateral-free business loans up to ₹5 crore extended by scheduled commercial banks and NBFCs to new and existing micro and small manufacturing, retail, and service enterprises, with 85% guarantee for women and micro units.',
    eligibility: [
      'Registered Udyam MSMEs in manufacturing or service sectors',
      'No third-party guarantee or property mortgage required for covered limits'
    ],
    documentsRequired: ['Udyam Registration Certificate', 'Business Project Report', 'GST / KYC Documents'],
    helpline: '1800-22-2659',
    officialPortal: 'https://www.cgtmse.in'
  },
  {
    id: 'khadi-gramodyog-artisan-loan',
    title: 'KVIC Gramodyog Vikas Yojana — Pottery, Honey & Artisan Toolkit Grant',
    regionalTitle: 'खादी आणि ग्रामोद्योग कारागीर औजार व कर्ज योजना',
    category: 'Livelihood & MSME',
    documentLanguage: 'Marathi',
    authority: 'Khadi and Village Industries Commission (KVIC)',
    benefitSummary: 'Free electric potter wheels, agarbatti machines, footwear repair kits, and rural village industry margin money subsidy.',
    passage:
      'खादी आणि ग्रामोद्योग आयोगाच्या ग्रामोद्योग विकास योजनेअंतर्गत कुंभार कामासाठी इलेक्ट्रिक चाक, मधमाशी पालन पेट्या, अगरबत्ती व दोना-पत्रावळ बनवण्याचे मशीन तसेच चर्मकार कारागिरांना मोफत आधुनिक टूलकिट आणि प्रशिक्षण दिले जाते.',
    eligibility: [
      'Traditional village artisans aged 18–55 years across pottery, leather, beekeeping, and bamboo',
      'Selected through district KVIC offices and DIC committees'
    ],
    documentsRequired: ['Aadhaar Card', 'Artisan Skill Proof', 'Bank Account'],
    helpline: '022-26716680',
    officialPortal: 'https://www.kvic.gov.in'
  },
  {
    id: 'handloom-weavers-mudra-bunkar',
    title: 'National Handloom Development Programme & Bunkar Mudra Loom Credit',
    regionalTitle: 'ꯈꯨꯠ-ꯁꯥ ꯂꯣꯡ ꯐꯤꯁꯥꯕꯥ ꯁꯤꯟꯃꯤꯁꯤꯡꯒꯤ ꯂꯪ-ꯂꯥ ꯁꯕꯁꯤꯗꯤ',
    category: 'Livelihood & MSME',
    documentLanguage: 'Manipuri (Meitei)',
    authority: 'Office of Development Commissioner for Handlooms',
    benefitSummary: '15% hank yarn price subsidy, 90% grant for upgraded jacquard looms & solar lighting, and 6% concessional Weaver Mudra loans.',
    passage:
      'ꯅꯦꯁꯅꯦꯜ ꯍꯦꯟꯗꯂꯨꯝ ꯗꯦꯚꯂꯄꯃꯦꯟꯠ ꯄ꯭ꯔꯣꯒ꯭ꯔꯥꯝꯒꯤ ꯃꯈꯥꯗꯥ ꯐꯤꯁꯥꯕꯥ ꯁꯤꯟꯃꯤꯁꯤꯡꯗꯥ ꯂꯪ-ꯂꯥ ꯂꯩꯕꯗꯥ ꯆꯥꯗꯥ ꯱꯵ ꯁꯕꯁꯤꯗꯤ, ꯑꯅꯧꯕꯥ ꯀꯣꯟ ꯑꯃꯁꯨꯡ ꯁꯣꯂꯥꯔ ꯂꯥꯏꯠꯀꯤꯗꯃꯛ ꯆꯥꯗꯥ ꯹꯰ ꯃꯇꯦꯡ ꯑꯃꯁꯨꯡ ꯃꯨꯗ꯭ꯔꯥ ꯂꯣꯟ ꯐꯪꯍꯜꯂꯤ꯫',
    eligibility: [
      'Handloom weavers holding Pehchan Weaver ID Card or cooperative membership',
      'Covers raw material transport reimbursement and margin money up to ₹10,000'
    ],
    documentsRequired: ['Weaver Pehchan ID Card', 'Aadhaar Card', 'Bank Passbook'],
    helpline: '1800-208-9988',
    officialPortal: 'https://handlooms.nic.in'
  },
  {
    id: 'startup-india-seed-fund',
    title: 'Startup India Seed Fund Scheme (SISFS) Prototype & Market Grant',
    regionalTitle: 'स्टार्टअप इंडिया सीड फंड योजना',
    category: 'Livelihood & MSME',
    documentLanguage: 'English',
    authority: 'DPIIT (Ministry of Commerce & Industry)',
    benefitSummary: 'Up to ₹20 lakh non-dilutive grant for proof-of-concept/prototype and up to ₹50 lakh convertible debt via DPIIT incubators.',
    passage:
      'Startup India Seed Fund Scheme provides early-stage financial assistance to DPIIT-recognized Indian startups for proof of concept, prototype development, product trials, market entry, and commercialization—offering up to ₹20 lakh as grant and up to ₹50 lakh through convertible debentures.',
    eligibility: [
      'DPIIT-recognized startup incorporated in India less than 2 years ago',
      'Must apply online through up to 3 DPIIT-selected incubators'
    ],
    documentsRequired: ['DPIIT Startup Recognition Certificate', 'Pitch Deck & Milestone Budget', 'Bank Account'],
    helpline: '1800-115-565',
    officialPortal: 'https://seedfund.startupindia.gov.in'
  },
  {
    id: 'pm-awas-urban-clss-2',
    title: 'PMAY-Urban 2.0 Interest Subsidy Scheme (ISS) for Home Buyers',
    regionalTitle: 'पीएम आवास शहरी २.० ब्याज सब्सिडी योजना',
    category: 'Housing & Urban Civic',
    documentLanguage: 'English',
    authority: 'Ministry of Housing & Urban Affairs (MoHUA)',
    benefitSummary: '4% interest subsidy up to ₹1.80 lakh on home loans up to ₹25 lakh for EWS, LIG, and MIG urban families buying or building their first home.',
    passage:
      'Under PMAY-Urban 2.0 Interest Subsidy Scheme, Economically Weaker Section, Lower Income, and Middle Income Group urban families (annual income up to ₹9 lakh) with no pucca house anywhere in India receive a 4% home loan interest subsidy on the first ₹8 lakh loan amount, paid in 5 yearly installments.',
    eligibility: [
      'Urban families (EWS <=₹3L, LIG <=₹6L, MIG <=₹9L annual income) owning no pucca house',
      'Property value up to ₹35 lakh and home loan up to ₹25 lakh'
    ],
    documentsRequired: ['Aadhaar of All Family Members', 'Income Certificate', 'Home Loan Sanction & Sale Deed'],
    helpline: '1800-11-6163',
    officialPortal: 'https://pmaymis.gov.in'
  },
  {
    id: 'atal-bhujal-watershed',
    title: 'Atal Bhujal Yojana & Amrit Sarovar Groundwater Recharge Aid',
    regionalTitle: 'अटल भूजल एवं अमृत सरोवर जल संरक्षण योजना',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Hindi',
    authority: 'Ministry of Jal Shakti',
    benefitSummary: 'Community-led groundwater recharge pits, check dams, farm ponds, and water security budgeting in water-stressed blocks.',
    passage:
      'अटल भूजल योजना के अंतर्गत भूजल संकट वाले ग्राम पंचायतों को जल बजट बनाने, वर्षा जल संचयन, चेक डैम, सोखता गड्ढे और टपक सिंचाई को बढ़ावा देने के लिए सीधे पंचायत स्तर पर प्रोत्साहन अनुदान दिया जाता है।',
    eligibility: [
      'Gram Panchayats and Water User Groups in identified water-stressed districts',
      'Supports rainwater harvesting structures and piezometer aquifer monitoring'
    ],
    documentsRequired: ['Gram Panchayat Water Security Plan', 'MGNREGA / Block Resolution'],
    helpline: '1800-11-0096',
    officialPortal: 'https://ataljal.mowr.gov.in'
  },
  {
    id: 'pm-ebus-metro-divyang-concession',
    title: 'UDID Divyangjan Card — Rail, Bus Concession & Free Assistive Devices (ADIP)',
    regionalTitle: 'यूडीआईडी दिव्यांग कार्ड व निःशुल्क सहायक उपकरण',
    category: 'Housing & Urban Civic',
    documentLanguage: 'English',
    authority: 'Department of Empowerment of Persons with Disabilities (DEPwD)',
    benefitSummary: 'Single Unique Disability ID card enabling up to 75% rail fare concession, state bus passes, and free motorized tricycles/hearing aids.',
    passage:
      'Swavlamban UDID Card acts as the nationwide single identity document for persons with disabilities (>=40%), unlocking up to 75% Indian Railways fare concession, free/subsidized state transport passes, ADIP free motorized tricycles, smart canes, and hearing aids.',
    eligibility: [
      'Any Indian citizen with >=40% benchmark disability certified under RPwD Act',
      'ADIP free assistive devices available for monthly family income up to ₹22,500'
    ],
    documentsRequired: ['Aadhaar Card', 'Medical Disability Assessment', 'Passport Photo'],
    helpline: '1800-11-4515',
    officialPortal: 'https://www.swavlambancard.gov.in'
  },
  {
    id: 'deendayal-jan-aajeevika-shelter',
    title: 'DAY-NULM Urban Homeless Shelters & Street Micro-Enterprise Aid',
    regionalTitle: 'دین دیال شہری بے گھر پناہ گاہ اور روزگار اسکیم',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Urdu',
    authority: 'Ministry of Housing & Urban Affairs',
    benefitSummary: 'Free 24x7 municipal night shelters (Rain Basera) with bedding & drinking water plus ₹2 lakh subsidized urban self-employment loans.',
    passage:
      'دین دیال انتیودیہ یوجنا شہری آجیویکا مشن (DAY-NULM) کے تحت بے گھر شہری مزدوروں کو مفت رین بسیرا رہائش، بستر، پینے کا پانی اور غریب شہری خاندانوں کو 2 لاکھ روپے تک کے کم سود والے کاروباری قرضے دیے جاتے ہیں۔',
    eligibility: [
      'Urban homeless individuals for 24x7 municipal Shelter for Urban Homeless (SUH)',
      'Urban BPL / low-income individuals or SHGs for self-employment interest subsidy'
    ],
    documentsRequired: ['No documents needed for emergency night shelter; Aadhaar for SEP loan'],
    helpline: '1800-11-6163',
    officialPortal: 'https://nulm.gov.in'
  },
  {
    id: 'saubhagya-hill-border-grid',
    title: 'PM-JANMAN & Hill/Border Off-Grid Solar Household Electrification',
    regionalTitle: 'पहाड़ी ते सरहदी घरें आस्तै सोलर बिजली कनेक्शन',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Dogri',
    authority: 'Ministry of New & Renewable Energy / Power',
    benefitSummary: 'Free 0.3 kW–1 kW off-grid solar home lighting and DC microgrid power supply for remote hill, forest, and border hamlets.',
    passage:
      'पहाड़ी, जंगली ते सरहदी इलाकें च जित्थें बिजली दी तार नेईं पुज्जी सकदी, उत्थें हर गरीब घर गी मुफ्त सोलर पैनल, बैटरी ते एलईडी बल्ब कनेक्शन दित्ता जंदा ऐ ताकि बच्चें दी पढ़ाई ते घरै दा चानन चलै।',
    eligibility: [
      'Un-electrified households in remote hilly, tribal, PVTG, and border villages',
      'Includes 5-year battery and solar controller maintenance warranty'
    ],
    documentsRequired: ['Aadhaar Card', 'Village / Panchayat Household Verification'],
    helpline: '1912 / 1800-180-3333',
    officialPortal: 'https://pmjanman.tribal.gov.in'
  },
  {
    id: 'smart-cities-water-kiosk',
    title: 'AMRUT 2.0 Urban Household Tap Water & Sewer Connection Grant',
    regionalTitle: 'अमृत २.० सहरी घर धारा पानी र ढल अनुदान योजना',
    category: 'Housing & Urban Civic',
    documentLanguage: 'Nepali',
    authority: 'Ministry of Housing & Urban Affairs / Municipal Bodies',
    benefitSummary: 'Subsidized municipal drinking water tap connections, 24x7 drink-from-tap quality, and household sewer network hookups in towns.',
    passage:
      'अमृत २.० सहरी योजना अन्तर्गत नगरपालिका र नगर पञ्चायतका घरपरिवारलाई सफा पिउने पानीको धारा जडान, ढल निकास पाइपलाइन र स्थानीय पोखरी-पार्क संरक्षणका लागि अनुदान सहायता उपलब्ध गराइन्छ।',
    eligibility: [
      'Households in all 4,800+ statutory towns and municipalities across India',
      'Special zero-connection-fee waivers for EWS slums and urban poor households'
    ],
    documentsRequired: ['Municipal Property Tax / Holding Receipt', 'Aadhaar Card', 'Ration Card'],
    helpline: '1800-11-6163',
    officialPortal: 'https://amrut.gov.in'
  },
  {
    id: 'mahila-samman-savings-certificate',
    title: 'Mahila Samman Savings Certificate (7.5% Fixed Women Deposit)',
    regionalTitle: 'महिला सम्मान बचत प्रमाणपत्र योजना',
    category: 'Women & Social Security',
    documentLanguage: 'English',
    authority: 'Department of Posts & Public Sector Banks',
    benefitSummary: 'Government-backed 2-year savings deposit exclusively for women and girls earning 7.5% annual interest compounded quarterly.',
    passage:
      'Mahila Samman Savings Certificate is a risk-free Government of India small savings scheme for women and minor girls offering a fixed 7.5% per annum interest rate compounded quarterly for 2 years on deposits from ₹1,000 up to ₹2 lakh, with partial 40% withdrawal allowed after 1 year.',
    eligibility: [
      'Any adult woman or guardian on behalf of a minor girl child residing in India',
      'Minimum deposit ₹1,000; maximum ₹2,00,000'
    ],
    documentsRequired: ['Aadhaar Card', 'PAN Card', 'Passport Photo', 'Pay-in-slip at Post Office/Bank'],
    helpline: '1800-266-6868',
    officialPortal: 'https://www.indiapost.gov.in'
  },
  {
    id: 'beti-bachao-ladli-lakshmi',
    title: 'Ladli Laxmi & State Girl Child Education Milestone Bond',
    regionalTitle: 'लाड़ली लक्ष्मी एवं कन्या शिक्षा प्रोत्साहन योजना',
    category: 'Women & Social Security',
    documentLanguage: 'Hindi',
    authority: 'State Women & Child Development Departments',
    benefitSummary: 'Milestone cash scholarships at Class 6, 9, 11, 12, college admission, and ₹1 lakh maturity benefit at age 21 for girl children.',
    passage:
      'लाड़ली लक्ष्मी और कन्या उत्थान योजनाओं के तहत बेटी के जन्म के बाद पंजीकरण कराने पर कक्षा 6, कक्षा 9, कक्षा 11 व 12 में छात्रवृत्ति तथा स्नातक प्रवेश व 21 वर्ष की आयु पूरी करने पर कुल 1 लाख रुपये से अधिक की एकमुश्त सहायता दी जाती है।',
    eligibility: [
      'Girl child born in resident non-income-tax-paying families (up to two daughters)',
      'Conditioned on school attendance and age 18+ at marriage'
    ],
    documentsRequired: ['Girl Birth Certificate', 'Samagra / Family ID', 'Mother-Daughter Aadhaar & Bank Account'],
    helpline: '181 / 1098',
    officialPortal: 'https://ladlilaxmi.mp.gov.in'
  },
  {
    id: 'indira-gandhi-old-age-ignoaps',
    title: 'Indira Gandhi National Old Age Pension (IGNOAPS) for Seniors',
    regionalTitle: 'बुढ़ापा पेंशन सरकारी मासिक सहायता (IGNOAPS)',
    category: 'Women & Social Security',
    documentLanguage: 'Kashmiri',
    authority: 'Ministry of Rural Development (NSAP)',
    benefitSummary: 'Monthly direct bank pension for Below Poverty Line senior citizens aged 60+ with enhanced state top-up amounts.',
    passage:
      'اندرا گاندھی نیشنل اولڈ ایج پینشن سکیم (IGNOAPS) تحت 60 ؤری کھۄتہٕ زیٛادٕ عمرٕکؠ غریب بزرگ شہریَن ہر رؠتہٕ بینک کھاتس منز براہ راست بُڈھاپہٕ پینشن (مرکز تہٕ ریاستی امداد) دِنہٕ یِوان چھےٚ۔',
    eligibility: [
      'Indian citizens aged 60 years and above belonging to BPL household list',
      'Higher central + state pension slab for seniors aged 80 years and above'
    ],
    documentsRequired: ['Age Proof / Aadhaar Card', 'BPL Ration Card', 'Aadhaar-seeded Bank Account'],
    helpline: '14567',
    officialPortal: 'https://nsap.nic.in'
  },
  {
    id: 'smile-transgender-garima-greh',
    title: 'SMILE Garima Greh — Transgender Identity, Shelter, Health & Skill Aid',
    regionalTitle: 'स्माइल गरिमा गृह ट्रांसजेंडर कल्याण एवं स्वास्थ्य सहायता',
    category: 'Women & Social Security',
    documentLanguage: 'English',
    authority: 'Ministry of Social Justice & Empowerment',
    benefitSummary: 'National Portal Transgender ID Certificate, ₹5 lakh Ayushman TG Plus health cover, Garima Greh shelter, and skill stipends.',
    passage:
      'Under SMILE (Support for Marginalized Individuals for Livelihood and Enterprise), transgender persons receive an official District Magistrate Transgender ID Card online, ₹5 lakh annual Ayushman Bharat TG Plus medical insurance including gender-affirming care, safe Garima Greh shelter, and PM-DAKSH skill stipends.',
    eligibility: [
      'Transgender individuals applying via National Portal for Transgender Persons',
      'Also covers rehabilitation and shelter for persons engaged in begging'
    ],
    documentsRequired: ['Self-declared Affidavit on National Portal', 'Aadhaar / Bank Passbook'],
    helpline: '14417 / 011-23383853',
    officialPortal: 'https://transgender.dosje.gov.in'
  },
  {
    id: 'pm-care-children-orphan-aid',
    title: 'PM CARES for Children — Orphaned Youth Education, Health & ₹10L Corpus',
    regionalTitle: 'बिमा-बिफा गैयै गथफोरनि थाखाय पीएम केयार्स हेफाजाब',
    category: 'Women & Social Security',
    documentLanguage: 'Bodo',
    authority: 'Ministry of Women & Child Development',
    benefitSummary: 'Free school/college education, ₹20,000 yearly scholarship, ₹5L Ayushman health cover, and ₹10 lakh post-office corpus at age 23.',
    passage:
      'पीएम केयार्स फर चिल्ड्रेन बिथांखि नि गेजेरजों बिमा-बिफा गैयै जांनाय गथफोरनो सोलोंथाय, ५ लाख रांनि आयुष्मान सावस्रि बिमा, बोसोरफ्रोमबो २०,००० रां फरायसा बिमुं आरो २३ बोसोर बैसो जाब्ला १० लाख रांनि दाकघर थुबुर मदद होनाय जायो।',
    eligibility: [
      'Children who lost both parents, surviving parent, or legal guardian',
      'Monthly allowance from age 18 and ₹10 lakh lump sum at age 23'
    ],
    documentsRequired: ['Parent Death Certificates', 'Child Birth / Aadhaar Record', 'District Magistrate Approval'],
    helpline: '1098 (Childline)',
    officialPortal: 'https://pmcaresforchildren.in'
  },
  {
    id: 'tele-law-nyaya-bandhu',
    title: 'Tele-Law & Nyaya Bandhu — Free Video Consultation with Lawyers at CSC',
    regionalTitle: 'टेली-लॉ एवं न्याय बंधु निःशुल्क विधिक परामर्श',
    category: 'Legal Aid & Rights',
    documentLanguage: 'Hindi',
    authority: 'Department of Justice (Ministry of Law & Justice)',
    benefitSummary: 'Free pre-litigation video legal advice from panel advocates at Village Common Service Centres (CSCs) or Tele-Law Citizen App.',
    passage:
      'टेली-लॉ और न्याय बंधु सेवा के माध्यम से ग्रामीण और शहरी नागरिक अपने नजदीकी कॉमन सर्विस सेंटर (CSC) या टेली-लॉ मोबाइल ऐप द्वारा जमीन, पारिवारिक विवाद, मजदूरी, घरेलू हिंसा और उपभोक्ता मामलों पर अनुभवी वकीलों से सीधे वीडियो कॉल पर निःशुल्क कानूनी सलाह ले सकते हैं।',
    eligibility: [
      'Women, SC/ST, children, senior citizens, industrial workers, and low-income citizens (<₹3L) get free advice',
      'Available across 2.5 lakh+ Gram Panchayat CSCs'
    ],
    documentsRequired: ['Mobile Number / Aadhaar for CSC Tele-Law Citizen Registration'],
    helpline: '15100 / 1800-345-3500',
    officialPortal: 'https://www.tele-law.in'
  },
  {
    id: 'epfo-edli-pf-withdrawal',
    title: 'EPFO PF Advance, EPS-95 Pension & ₹7 Lakh EDLI Life Insurance',
    regionalTitle: 'ईपीएफओ पीएफ निकासी एवं ₹7 लाख बीमा लाभ',
    category: 'Legal Aid & Rights',
    documentLanguage: 'English',
    authority: 'Employees’ Provident Fund Organisation (EPFO)',
    benefitSummary: 'Online auto-settled PF advance for illness/housing/marriage, monthly EPS-95 worker pension, and up to ₹7 lakh family insurance.',
    passage:
      'Every salaried worker enrolled under EPFO UAN is entitled to online tax-free PF partial advances for medical emergencies, housing, or marriage within 3–7 days via UMANG/EPFO portal, monthly pension after 10 years of service, and up to ₹7 lakh EDLI life insurance payout to the nominee in case of death while in service.',
    eligibility: [
      'Salaried employees contributing via Universal Account Number (UAN)',
      'Auto-claim settlement up to ₹1 lakh for illness, education, and housing'
    ],
    documentsRequired: ['Active UAN', 'Aadhaar-linked Bank Account', 'e-Nomination Completed'],
    helpline: '14470 / 1800-118-005',
    officialPortal: 'https://www.epfindia.gov.in'
  },
  {
    id: 'consumer-edaakhil-1915',
    title: 'National Consumer Helpline 1915 & e-Daakhil Zero-Fee Consumer Court',
    regionalTitle: 'قومي صارف هيلپ لائين 1915 ۽ اي-داخل شڪايت',
    category: 'Legal Aid & Rights',
    documentLanguage: 'Sindhi',
    authority: 'Department of Consumer Affairs / NCDRC',
    benefitSummary: 'File complaints against e-commerce fraud, defective appliances, delayed flight refunds, or builder deficiency online with ₹0 fee up to ₹5L.',
    passage:
      'قومي صارف هيلپ لائين 1915 ۽ اي-داخل (e-Daakhil) پورٽل ذريعي شهري خراب سامان، آن لائن شاپنگ فراڊ، بينڪ اضافي ڪٽوتي يا بلڊر دير خلاف گھر ويٺي آن لائن صارف عدالت ۾ شڪايت داخل ڪري سگهن ٿا (5 لک تائين ڪيس جي ڪابه فيس ناهي).',
    eligibility: [
      'Any consumer who purchased goods or paid for services in India (online or offline)',
      'Zero court fee for claims up to ₹5 lakh in District Consumer Commission'
    ],
    documentsRequired: ['Invoice / Payment Receipt', 'Screenshot of Defect / Rejection', 'Aadhaar'],
    helpline: '1915 / 8800001915',
    officialPortal: 'https://edaakhil.nic.in'
  },
  {
    id: 'lok-adalat-fast-dispute',
    title: 'National & Permanent Lok Adalat — Free Fast-Track Dispute Settlement',
    regionalTitle: 'ರಾಷ್ಟ್ರೀಯ ಮತ್ತು ಶಾಶ್ವತ ಲೋಕ ಅದಾಲತ್ ಉಚಿತ ನ್ಯಾಯ',
    category: 'Legal Aid & Rights',
    documentLanguage: 'Kannada',
    authority: 'National Legal Services Authority (NALSA)',
    benefitSummary: 'Zero-court-fee binding amicable settlement for bank loan disputes, electricity/water bills, motor accident claims, and cheque bounce.',
    passage:
      'ರಾಷ್ಟ್ರೀಯ ಹಾಗೂ ಶಾಶ್ವತ ಲೋಕ ಅದಾಲತ್‌ಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್ ಸಾಲ, ವಿದ್ಯುತ್/ನೀರಿನ ಬಿಲ್, ಮೋಟಾರ್ ಅಪಘಾತ ಪರಿಹಾರ ಮತ್ತು ಸಿವಿಲ್ ವಿವಾದಗಳನ್ನು ಯಾವುದೇ ನ್ಯಾಯಾಲಯ ಶುಲ್ಕವಿಲ್ಲದೆ ಪರಸ್ಪರ ಒಪ್ಪಂದದ ಮೂಲಕ ಶೀಘ್ರವಾಗಿ ಇತ್ಯರ್ಥಪಡಿಸಲಾಗುತ್ತದೆ.',
    eligibility: [
      'Pending court cases or pre-litigation utility, bank recovery, and family compoundable disputes',
      'Award has same binding legal force as a Civil Court decree; previously paid court fee refunded'
    ],
    documentsRequired: ['Case Notice / Utility Bill / Loan Statement', 'Identity Proof'],
    helpline: '15100',
    officialPortal: 'https://nalsa.gov.in'
  },
  {
    id: 'gram-nyayalaya-mobile-court',
    title: 'Gram Nyayalaya — Doorstep Rural Mobile Court for Wages & Land Claims',
    regionalTitle: 'கிராம நியாயாலயா கிராமப்புற நடமாடும் நீதிமன்றம்',
    category: 'Legal Aid & Rights',
    documentLanguage: 'Tamil',
    authority: 'Department of Justice / State High Courts',
    benefitSummary: 'Simple summary trials at Panchayat headquarters for minimum wages, tenant rights, minor property disputes, and maintenance claims.',
    passage:
      'கிராம நியாயாலயா சட்டத்தின் கீழ் கிராம பஞ்சாயத்து தலைமையிடங்களில் செயல்படும் நடமாடும் நீதிமன்றங்கள் மூலம் குறைந்தபட்ச கூலி, குத்தகை உரிமை, சிறு சொத்து தகராறு மற்றும் ஜீவனாம்ச வழக்குகளுக்கு எளிய முறையில் விரைவான நீதி வழங்கப்படுகிறது.',
    eligibility: [
      'Rural citizens in notified intermediate Panchayat blocks with Gram Nyayalayas',
      'Accepts simple applications and conducts mobile sittings in villages'
    ],
    documentsRequired: ['Written Petition / Wage Slip / Identity Card'],
    helpline: '15100',
    officialPortal: 'https://doj.gov.in'
  }
];

export const DEPARTMENT_EXEMPLARS: DepartmentDefinition[] = [
  {
    id: 'dept-water',
    name: 'Water Supply & Jal Shakti',
    code: 'JAL-01',
    slaHours: 24,
    officerRole: 'Executive Engineer (PHED / Jal Board)',
    seedText:
      'drinking water shortage pipeline leak broken handpump contaminated muddy tap water borewell repair village tank dry जल संकट नल में गंदा पानी हैंडपंप खराब पाइपलाइन लीकेज குடிநீர் குழாய் உடைப்பு পানীয় জলের অভাব పాని లేకపోవడం'
  },
  {
    id: 'dept-power',
    name: 'Electricity & Power Grid',
    code: 'PWR-02',
    slaHours: 12,
    officerRole: 'Sub-Divisional Officer (DISCOM)',
    seedText:
      'power cut transformer burnt electricity outage voltage fluctuation broken electric pole meter billing error streetlight off बिजली कटौती ट्रांसफार्मर जल गया मीटर बिल गलत खंभा टूटा மின்சாரம் துண்டிப்பு বিদ্যুৎ নেই కరెంట్ పోయింది'
  },
  {
    id: 'dept-roads',
    name: 'Roads, Bridges & PWD',
    code: 'PWD-03',
    slaHours: 72,
    officerRole: 'Assistant Engineer (PWD / Municipal Roads)',
    seedText:
      'potholes broken road culvert collapsed waterlogged street drainage blocked bridge repair highway danger सड़क में गड्ढे टूटी सड़क नाली जाम पुलिया टूटी சாலை குழி রাস্তা ভাঙা రహదారి గుంతలు'
  },
  {
    id: 'dept-health',
    name: 'Public Health & Sanitation',
    code: 'HLT-04',
    slaHours: 24,
    officerRole: 'Chief Medical & Sanitation Officer',
    seedText:
      'garbage pile open drain mosquitoes dengue fever primary health centre doctor absent medicine unavailable hospital ambulance कचरा ढेर मच्छर डेंगू अस्पताल डॉक्टर दवाई नहीं है குப்பை மருத்துவமனை আবর্জনা ఆసుపత్రి'
  },
  {
    id: 'dept-agri-rev',
    name: 'Agriculture & Land Revenue',
    code: 'REV-05',
    slaHours: 96,
    officerRole: 'Tehsildar / District Agriculture Officer',
    seedText:
      'crop damage hailstorm compensation land mutation patta record correction fertilizer black marketing canal irrigation पानी सिंचाई फसल नुकसान मुआवजा खसरा खतौनी पटवारी जमीन नामांतरण பயிர் சேதம் জমি খতিয়ান పంట నష్టం'
  },
  {
    id: 'dept-pds',
    name: 'Food, Ration & Civil Supplies',
    code: 'PDS-06',
    slaHours: 48,
    officerRole: 'District Supply Officer (NFSA)',
    seedText:
      'ration card dealer not giving wheat rice kerosene biometric thumb mismatch name deleted fair price shop कोटा डीलर राशन नहीं दे रहा गेहूं चावल अंगूठा मशीन কার্ড রেশন రేషన్ కార్డు ரேஷன் கடை'
  }
];

export const HISTORICAL_COMPLAINTS: GrievanceTicket[] = [
  {
    id: 'GRV-2026-1041',
    citizenText: 'वार्ड 4 के मुख्य चौक पर पिछले पांच दिनों से हैंडपंप खराब है और नल से बहुत गंदा बदबूदार पानी आ रहा है।',
    language: 'Hindi',
    wardOrDistrict: 'Ward 4, Sitapur',
    submittedAt: '2026-12-15 09:40 IST',
    departmentId: 'dept-water',
    departmentName: 'Water Supply & Jal Shakti'
  },
  {
    id: 'GRV-2026-1048',
    citizenText: 'मुख्य बाजार ट्रांसफार्मर कल रात जल गया है, 18 घंटे से पूरे मोहल्ले में बिजली नहीं है।',
    language: 'Hindi',
    wardOrDistrict: 'Sector 2, Rewari',
    submittedAt: '2026-12-15 11:15 IST',
    departmentId: 'dept-power',
    departmentName: 'Electricity & Power Grid'
  },
  {
    id: 'GRV-2026-1052',
    citizenText: 'எங்கள் தெருவில் கடந்த ஒரு வாரமாக குப்பை அள்ளப்படவில்லை, சாக்கடை நீர் தேங்கி கொசு தொல்லை அதிகமாக உள்ளது.',
    language: 'Tamil',
    wardOrDistrict: 'Ward 18, Madurai',
    submittedAt: '2026-12-15 14:20 IST',
    departmentId: 'dept-health',
    departmentName: 'Public Health & Sanitation'
  },
  {
    id: 'GRV-2026-1059',
    citizenText: 'आमच्या गावातील मुख्य रस्त्यावर मोठे खड्डे पडले आहेत आणि पावसामुळे पाणी साचून अपघात होत आहेत.',
    language: 'Marathi',
    wardOrDistrict: 'Taluka Shirur, Pune',
    submittedAt: '2026-12-15 16:05 IST',
    departmentId: 'dept-roads',
    departmentName: 'Roads, Bridges & PWD'
  },
  {
    id: 'GRV-2026-1063',
    citizenText: 'রেশন দোকানের ডিলার গত দুই মাস ধরে সঠিক ওজনের চেয়ে কম চাল ও গম দিচ্ছেন এবং ই-পস মেশিন খারাপ বলে ফিরিয়ে দিচ্ছেন।',
    language: 'Bengali',
    wardOrDistrict: 'Block Barasat, North 24 Parganas',
    submittedAt: '2026-12-15 17:30 IST',
    departmentId: 'dept-pds',
    departmentName: 'Food, Ration & Civil Supplies'
  },
  {
    id: 'GRV-2026-1071',
    citizenText: 'మా గ్రామంలో వడగళ్ల వాన వల్ల వరి పంట పూర్తిగా దెబ్బతింది, పంట నష్టపరిహారం మరియు భూమి పత్రాల సవరణ ఇంకా జరగలేదు.',
    language: 'Telugu',
    wardOrDistrict: 'Nalgonda District',
    submittedAt: '2026-12-16 08:10 IST',
    departmentId: 'dept-agri-rev',
    departmentName: 'Agriculture & Land Revenue'
  },
  {
    id: 'GRV-2026-1075',
    citizenText: 'Streetlights on Station Road have been dark for 10 days and the electricity meter gave an inflated bill of ₹18,000 for a 1-room house.',
    language: 'English',
    wardOrDistrict: 'Ward 9, Kota',
    submittedAt: '2026-12-16 09:05 IST',
    departmentId: 'dept-power',
    departmentName: 'Electricity & Power Grid'
  },
  {
    id: 'GRV-2026-1082',
    citizenText: 'Primary Health Centre has had no doctor on duty for three days and fever medicines are out of stock.',
    language: 'English',
    wardOrDistrict: 'Dharwad Rural',
    submittedAt: '2026-12-16 10:25 IST',
    departmentId: 'dept-health',
    departmentName: 'Public Health & Sanitation'
  }
];

export interface SampleQueryOption {
  label: string;
  language: string;
  query: string;
  englishGloss: string;
}

export const SAMPLE_QUERIES: SampleQueryOption[] = [
  {
    label: 'Crop Rain Loss (Hindi)',
    language: 'Hindi',
    query: 'मेरी धान की फसल बेमौसम बारिश और ओलों से बर्बाद हो गई, मुआवजा बीमा क्लेम कैसे मिलेगा?',
    englishGloss: 'My paddy crop was destroyed by unseasonal rain and hail, how do I get crop insurance compensation?'
  },
  {
    label: 'Girl College Scholarship (Tamil)',
    language: 'Tamil',
    query: 'என் மகளுக்கு பொறியியல் கல்லூரி கட்டணம் செலுத்த கல்வி உதவித்தொகை வேண்டும்',
    englishGloss: 'I need a scholarship to pay engineering college tuition fees for my daughter'
  },
  {
    label: 'Mother Knee Surgery (Marathi)',
    language: 'Marathi',
    query: 'माझ्या आईच्या गुडघ्याच्या शस्त्रक्रियेसाठी रुग्णालयात मोफत उपचार मदत हवी आहे',
    englishGloss: 'Need free hospital treatment support for my mother’s knee surgery'
  },
  {
    label: 'Small Shop Loan (Bengali)',
    language: 'Bengali',
    query: 'ছোট দর্জির দোকান ও ক্ষুদ্র ব্যবসার জন্য জামানত ছাড়া কম সুদে ঋণ চাই',
    englishGloss: 'Want a low-interest collateral-free loan for a small tailoring shop and micro business'
  },
  {
    label: 'Pregnancy Cash Aid (Telugu)',
    language: 'Telugu',
    query: 'గర్భిణీ మహిళలకు పోషకాహారం మరియు ఆసుపత్రి ప్రసవం కోసం ప్రభుత్వ ఆర్థిక సహాయం',
    englishGloss: 'Government financial aid for pregnant women for nutrition and hospital delivery'
  },
  {
    label: 'Rooftop Solar Subsidy (Gujarati)',
    language: 'Gujarati',
    query: 'ઘરની છત પર સોલર પેનલ લગાવવા માટે સબસિડી અને મફત વીજળી યોજના',
    englishGloss: 'Subsidy and free electricity scheme for installing solar panels on house roof'
  },
  {
    label: 'Free Lawyer / Wage Dispute (Kannada)',
    language: 'Kannada',
    query: 'ಕೂಲಿ ಹಣ ಬಾಕಿ ಮತ್ತು ಜಮೀನು ವಿವಾದಕ್ಕೆ ಉಚಿತ ವಕೀಲರ ಕಾನೂನು ನೆರವು ಬೇಕಾಗಿದೆ',
    englishGloss: 'Need free lawyer legal help for unpaid wages and land dispute'
  },
  {
    label: 'UPI Cyber Fraud Freeze (Hinglish)',
    language: 'Hinglish',
    query: 'mere bank account se UPI fraud se 45000 kat gaye, paise freeze karne ke liye kahan complaint kare?',
    englishGloss: 'Lost ₹45,000 via UPI fraud from bank account, where to complain immediately to freeze funds?'
  },
  {
    label: 'Solar Farm Pump (Hindi)',
    language: 'Hindi',
    query: 'खेत में सिंचाई के लिए सोलर पंप लगवाने पर कितनी सब्सिडी मिलेगी?',
    englishGloss: 'How much subsidy for installing a solar irrigation pump on my farm?'
  },
  {
    label: 'Free LPG Cylinder (Hindi)',
    language: 'Hindi',
    query: 'गरीब परिवार की महिला के नाम पर मुफ्त रसोई गैस कनेक्शन और चूल्हा कैसे मिलेगा?',
    englishGloss: 'How to get a free LPG gas connection and stove for a woman from a low-income family?'
  }
];

export interface EvaluationTestCase {
  id: string;
  query: string;
  queryLanguage: string;
  expectedSchemeId: string;
}

export const EVALUATION_BENCHMARK: EvaluationTestCase[] = [
  {
    id: 'EV-01',
    query: 'मेरी फसल बारिश और ओलावृष्टि से खराब हो गई है, फसल बीमा का पैसा कैसे मिलेगा?',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'pm-fasal-bima'
  },
  {
    id: 'EV-02',
    query: 'என் மகளுக்கு கல்லூரி படிப்புக்கு கல்வி உதவித்தொகை மற்றும் விடுதி செலவு உதவி தேவை',
    queryLanguage: 'Tamil',
    expectedSchemeId: 'nsp-post-matric-scholarship'
  },
  {
    id: 'EV-03',
    query: 'माझ्या वडिलांच्या हृदयाच्या आणि गुडघ्याच्या शस्त्रक्रियेसाठी रुग्णालयात ५ लाखापर्यंत मोफत उपचार',
    queryLanguage: 'Marathi',
    expectedSchemeId: 'ayushman-bharat-pmjay'
  },
  {
    id: 'EV-04',
    query: 'আমার ছোট দোকানের ব্যবসার জন্য কোনো জামানত ছাড়াই ব্যাঙ্ক থেকে কম সুদে লোন দরকার',
    queryLanguage: 'Bengali',
    expectedSchemeId: 'pm-mudra-yojana'
  },
  {
    id: 'EV-05',
    query: 'రైతులకు బీజం మరియు ఎరువుల కోసం తక్కువ వడ్డీకి 4 శాతం వడ్డీపై వ్యవసాయ రుణం',
    queryLanguage: 'Telugu',
    expectedSchemeId: 'kisan-credit-card'
  },
  {
    id: 'EV-06',
    query: 'ઘરની છત ઉપર સોલાર પેનલ લગાવીને દર મહિને 300 યુનિટ મફત વીજળી મેળવવા માટે સબસિડી',
    queryLanguage: 'Gujarati',
    expectedSchemeId: 'pm-surya-ghar-solar'
  },
  {
    id: 'EV-07',
    query: 'ಮಹಿಳೆಯರು ಮತ್ತು ಬಡ ಕಾರ್ಮಿಕರಿಗೆ ಜಮೀನು ವಿವಾದಕ್ಕೆ ಉಚಿತ ವಕೀಲರ ಕಾನೂನು ಸಹಾಯ',
    queryLanguage: 'Kannada',
    expectedSchemeId: 'nalsa-free-legal-aid'
  },
  {
    id: 'EV-08',
    query: 'കുറഞ്ഞ വിലയ്ക്ക് പ്രമേഹത്തിനും രക്തസമ്മർദ്ദത്തിനും ജനറിക് മരുന്നുകൾ എവിടെ ലഭിക്കും?',
    queryLanguage: 'Malayalam',
    expectedSchemeId: 'jan-aushadhi-kendra'
  },
  {
    id: 'EV-09',
    query: 'ਕਿਸਾਨਾਂ ਨੂੰ ਸਾਲਾਨਾ 6000 ਰੁਪਏ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਸਿੱਧੀ ਆਰਥਿਕ ਮਦਦ ਵਾਲੀ ਸਕੀਮ',
    queryLanguage: 'Punjabi',
    expectedSchemeId: 'pm-kisan-samman'
  },
  {
    id: 'EV-10',
    query: 'ମାଟି ପରୀକ୍ଷା କରି ଫସଲରେ କେତେ ସାର ପକାଇବେ ଏବଂ ପୋକ ନିୟନ୍ତ୍ରଣ ପରାମର୍ଶ',
    queryLanguage: 'Odia',
    expectedSchemeId: 'soil-health-advisory'
  },
  {
    id: 'EV-11',
    query: 'بڑھئی اور درزی جیسے کاریگروں کو اوزار کٹ اور 5 فیصد سود پر قرض کی سرکاری اسکیم',
    queryLanguage: 'Urdu',
    expectedSchemeId: 'pm-vishwakarma-yojana'
  },
  {
    id: 'EV-12',
    query: 'bina guarantee ke college education loan chahiye jisme 3 percent interest subsidy mile',
    queryLanguage: 'Hinglish',
    expectedSchemeId: 'vidyalakshmi-education-loan'
  },
  {
    id: 'EV-13',
    query: 'कच्चे मकान की जगह पक्का घर बनाने के लिए सरकारी सब्सिडी और आवास सहायता',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'pm-awas-yojana'
  },
  {
    id: 'EV-14',
    query: '10 साल से कम उम्र की बेटी की पढ़ाई के लिए डाकघर बचत खाता और ज्यादा ब्याज',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'sukanya-samriddhi-yojana'
  },
  {
    id: 'EV-15',
    query: 'सब्जी ठेला लगाने वाले और फुटपाथ विक्रेता के लिए 10000 रुपये का बिना गारंटी लोन',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'pm-svanidhi-street-vendor'
  },
  {
    id: 'EV-16',
    query: '60 साल की उम्र के बाद बुजुर्ग मजदूर और ड्राइवर को हर महीने 5000 पेंशन योजना',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'atal-pension-yojana'
  },
  {
    id: 'EV-17',
    query: 'ऑनलाइन शॉपिंग धोखाधड़ी या सरकारी दफ्तर से राशन कार्ड की जानकारी के लिए 10 रुपये की आरटीआई शिकायत',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'rti-online-grievance'
  },
  {
    id: 'EV-18',
    query: 'निर्माण मजदूर और डिलीवरी वर्कर के लिए 2 लाख दुर्घटना बीमा और यूएएन कार्ड पंजीकरण',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'e-shram-unorganized-worker'
  },
  {
    id: 'EV-19',
    query: '70 साल से अधिक उम्र के सभी बुजुर्गों को बिना आय सीमा के 5 लाख मुफ्त अस्पताल इलाज कार्ड',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'pm-vaya-vandana-senior-70'
  },
  {
    id: 'EV-20',
    query: 'નળ અને ટપક સિંચાઈ પાઈપ ખેતરમાં લગાવવા માટે ખેડૂતને 55 ટકા સબસિડી યોજના',
    queryLanguage: 'Gujarati',
    expectedSchemeId: 'pm-krishi-sinchayee-drip'
  },
  {
    id: 'EV-21',
    query: 'গাওঁৰ ঘৰত বিনামূলীয়া বিজুলী সংযোগ আৰু এলইডি বাল্বৰ বাবে কোনখন চৰকাৰী আঁচনি আছে?',
    queryLanguage: 'Assamese',
    expectedSchemeId: 'saubhagya-household-electricity'
  },
  {
    id: 'EV-22',
    query: 'खादी आणि कुंभार कामासाठी मोफत इलेक्ट्रिक चाक आणि कारागीर टूलकिट योजना',
    queryLanguage: 'Marathi',
    expectedSchemeId: 'khadi-gramodyog-artisan-loan'
  },
  {
    id: 'EV-23',
    query: 'आदिवासी बच्चों के लिए कक्षा 6 से 12 तक मुफ्त हॉस्टल, खाना और सीबीएसई पढ़ाई वाला एकलव्य स्कूल',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'pm-shri-eklavya-residential'
  },
  {
    id: 'EV-24',
    query: 'गांव के सीएससी केंद्र से वकील के साथ वीडियो कॉल पर मुफ्त कानूनी सलाह लेने की योजना',
    queryLanguage: 'Hindi',
    expectedSchemeId: 'tele-law-nyaya-bandhu'
  }
];
