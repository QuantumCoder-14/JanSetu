import fs from 'node:fs';
import path from 'node:path';
import {
  CIVIC_DOCUMENTS,
  DEPARTMENT_EXEMPLARS,
  EVALUATION_BENCHMARK,
  HISTORICAL_COMPLAINTS
} from '../data/civicCorpus.ts';
import { classifySchemeDomain, getMultilingualIndexText } from '../data/schemeTranslations.ts';
import { buildCitizenIntentView, normalizeCitizenQuery } from './queryNormalizer.ts';
import type {
  CivicDocument,
  EmbeddingDimensions,
  EvaluationCaseResult,
  EvaluationSummary,
  GrievanceRouteResponse,
  GrievanceTicket,
  MatryoshkaComparisonResponse,
  MatryoshkaDimensionRow,
  ModelCallLogEntry,
  RetrievalStrategy,
  SearchResponse,
  SearchResultItem,
  StrategyComparisonSummary
} from '../types/civic.ts';

const MAX_DIMS = 2048;

interface ConceptCluster {
  id: string;
  label: string;
  weight: number;
  terms: string[];
}

const SEMANTIC_CONCEPTS: ConceptCluster[] = [
  {
    id: 'crop-insurance-rain',
    label: 'Crop Loss & Weather Insurance',
    weight: 4.6,
    terms: [
      'fasal', 'bima', 'pmfby', 'crop insurance', 'rain', 'hailstorm', 'flood', 'drought', 'calamity', 'crop loss', 'paddy', 'kharif', 'rabi',
      'फसल', 'बीमा', 'बारिश', 'ओलावृष्टि', 'ओलों', 'नुकसान', 'मुआवजा', 'बर्बाद', 'बाढ़', 'सूखा', 'धान', 'खराब',
      'பயிர்', 'காப்பீடு', 'மழை', 'சேதம்', 'இழப்பீடு',
      'ফসল', 'বীমা', 'বৃষ্টি', 'ক্ষতি', 'ক্ষতিপূরণ',
      'పంట', 'భీమా', 'వర్షం', 'వడగళ్ల', 'నష్టం', 'నష్టపరిహారం',
      'पीक', 'विमा', 'पाऊस', 'नुकसान', 'भरपाई'
    ]
  },
  {
    id: 'farmer-income-dbt',
    label: 'Direct Farmer Income Support',
    weight: 4.5,
    terms: [
      'kisan', 'samman', 'nidhi', 'pmkisan', 'installment', '6,000', '6000', '2,000', 'dbt', 'landholding', 'ekyc', 'kalia', 'rythu',
      'किसान', 'सम्मान', 'निधि', 'किस्त', 'भूमिधारक', 'डीबीटी', 'ई-केवाईसी', 'सालाना',
      'ਕਿਸਾਨ', '6000', 'ਖਾਤੇ', 'ਮਦਦ', 'ਸਾਲਾਨਾ',
      'କୃଷକ', 'ଚାଷୀ', 'ଖରିଫ', 'ରବି'
    ]
  },
  {
    id: 'agri-credit-loan',
    label: 'Agricultural Credit & Seeds Loan',
    weight: 4.6,
    terms: [
      'kcc', 'credit card', 'nabard', '4%', '4 प्रतिशत', '4 శాతం', 'fertilizer', 'seed', 'seeds', 'short-term', 'subvention',
      'क्रेडिट कार्ड', 'कृषि ऋण', 'बीज', 'खाद', 'ब्याज', 'पशुपालन',
      'రుణం', 'బీజం', 'ఎరువుల', 'వడ్డీ', 'వ్యవసాయ', 'వ్యవసాయ రుణం',
      'விவசாய கடன்', 'விதை', 'உரம்'
    ]
  },
  {
    id: 'soil-pest-advisory',
    label: 'Soil Testing & Pest Advisory',
    weight: 4.5,
    terms: [
      'soil', 'health', 'nutrient', 'npk', 'ph', 'zinc', 'pest', 'advisory', 'insect', 'worm', 'organic', 'bio-fertilizers',
      'மண்', 'வள', 'அட்டை', 'பூச்சி', 'உர', 'பரிசோதனை', 'ஆலோசனை', 'நைட்ரஜன்',
      'मिट्टी', 'मृदा', 'परीक्षण', 'कीट', 'उर्वरक', 'सलाह', 'जैविक',
      'ମାଟି', 'ପରୀକ୍ଷା', 'ସାର', 'ପୋକ', 'ପରାମର୍ଶ', 'ଫସଲ',
      'ജൈവകൃഷി', 'കർഷകർക്ക്', 'ജൈവവളം'
    ]
  },
  {
    id: 'solar-pump-irrigation',
    label: 'Solar Farm Pump & Irrigation',
    weight: 4.8,
    terms: [
      'kusum', 'solar pump', 'irrigation', 'water pump', 'diesel', 'borewell',
      'कुसुम', 'सोलर पंप', 'सिंचाई', 'पंप', 'खेत में सिंचाई', 'डीजल'
    ]
  },
  {
    id: 'dairy-fisheries-livestock',
    label: 'Dairy, Livestock & Fisheries',
    weight: 4.7,
    terms: [
      'dairy', 'livestock', 'cattle', 'goatry', 'poultry', 'fisheries', 'fish pond', 'biofloc', 'boats',
      'ડેરી', 'પશુધન', 'ગાય', 'ભેંસ', 'મરઘાં', 'માછલી', 'মৎস্য', 'মাছ', 'পুকুর', 'নৌকা', 'डेयरी', 'पशुपालन', 'मछली'
    ]
  },
  {
    id: 'mandi-enam-market',
    label: 'Agricultural Mandi & MSP Market',
    weight: 4.7,
    terms: [
      'enam', 'e-nam', 'mandi', 'apmc', 'msp', 'procurement', 'assaying',
      'ఈ-నామ్', 'మండి', 'ధాన్యం', 'వేలం', 'मंडी', 'न्यूनतम समर्थन मूल्य'
    ]
  },
  {
    id: 'hospital-surgery-insurance',
    label: 'Cashless Hospitalization & Surgery',
    weight: 4.7,
    terms: [
      'ayushman', 'pmjay', 'mjpjay', 'hospitalization', 'surgery', 'cashless', 'knee', 'cardiac', 'cancer', 'dialysis', '5 lakh', 'vaya vandana', 'rare disease',
      'आयुष्मान', 'अस्पताल', 'इलाज', 'ऑपरेशन', 'सर्जरी', 'घुटना', 'कैंसर', 'हृदय', '5 लाख', 'मुफ्त', 'गंभीर बीमारी',
      'शस्त्रक्रिया', 'गुडघ्याच्या', 'हृदयाच्या', 'रुग्णालयात', 'मोफत', 'उपचार', '५ लाखापर्यंत', '५ लाख', 'आईच्या', 'वडिलांच्या',
      'ಡಯಾಲಿಸಿಸ್', 'ಕಿಡ್ನಿ', 'ಕ್ಷಯರೋಗ', 'निक्षय', 'क्षयरोग', 'tb'
    ]
  },
  {
    id: 'generic-medicines-pharmacy',
    label: 'Affordable Generic Medicines',
    weight: 4.7,
    terms: [
      'janaushadhi', 'generic', 'medicine', 'medicines', 'pharmacy', 'diabetes', 'blood pressure', 'sugar', 'prescription',
      'जनऔषधि', 'दवा', 'दवाई', 'दवाइयां', 'जेनेरिक', 'मधुमेह', 'ब्लड प्रेशर', 'सस्ती',
      'മരുന്നുകൾ', 'ജനറിക്', 'പ്രമേഹത്തിനും', 'രക്തസമ്മർദ്ദത്തിനും', 'വിലയ്ക്ക്',
      'மருந்து', 'சர்க்கரை', 'மலிவு', 'தடுப்பூசி', 'போலியோ', 'ওষুধ', 'ডায়াবেটিস'
    ]
  },
  {
    id: 'scholarship-college-nsp',
    label: 'College & Engineering Scholarships',
    weight: 4.8,
    terms: [
      'nsp', 'pragati', 'college', 'tuition', 'hostel', 'engineering', 'polytechnic', 'diploma', 'girl students', 'post-matric',
      'छात्रवृत्ति', 'कॉलेज', 'फीस', 'हॉस्टल', 'इंजीनियरिंग', 'बेटी',
      'கல்லூரி', 'கட்டணம்', 'மகளுக்கு', 'பொறியியல்', 'படிப்புக்கு', 'விடுதி', 'உதவித்தொகை'
    ]
  },
  {
    id: 'scholarship-school-prematric',
    label: 'School Scholarships & Coaching',
    weight: 4.6,
    terms: [
      'pre-matric', 'nmms', 'class 8', 'class 9', 'class 10', 'yasasvi', 'navodaya', 'eklavya', 'cbse', 'upsc', 'neet', 'jee', 'coaching', 'vivekananda',
      'نہیں', 'وظیفہ', 'جماعت', 'नवोदय', 'यशस्वी', 'कोचिंग', 'ఉపకార వేతనం'
    ]
  },
  {
    id: 'education-loan-subsidy',
    label: 'Collateral-Free Education Loan',
    weight: 4.9,
    terms: [
      'vidyalaxmi', 'education loan', 'guarantor', 'nirf', 'interest subsidy', '3%', 'higher education', 'collateral-free',
      'शैक्षणिक', 'कर्ज', 'तारणाशिवाय', 'जामीनदाराशिवाय', 'व्याज', 'सवलत', 'विद्यालक्ष्मी', 'उच्च शिक्षण',
      'education', 'loan', 'guarantee', 'interest', 'subsidy', 'bina', 'chahiye', 'percent',
      'शिक्षा ऋण', 'एजुकेशन लोन', 'गारंटी'
    ]
  },
  {
    id: 'micro-business-mudra',
    label: 'Micro Business, MSME & SHG Loans',
    weight: 4.7,
    terms: [
      'mudra', 'shishu', 'kishor', 'tarun', 'pmegp', 'stand-up', 'shop', 'tailoring', 'business', 'msme', 'micro', 'grocery', 'enterprise', 'shg', 'lakhpati didi', 'drone didi',
      'দোকান', 'ব্যবসা', 'ঋণ', 'লোন', 'দর্জি', 'জামানত', 'ক্ষুদ্র', 'মুদ্রা', 'সুদে', 'ব্যাঙ্ক',
      'दुकान', 'व्यापार', 'बिजनेस', 'मुद्रा', 'लोन', 'कर्ज', 'सिलाई', 'उद्योग', 'सब्सिडी',
      'କମ ସୁଧରେ', 'ବ୍ୟାଙ୍କ ଋଣ', 'ସ୍ୱୟଂ ସହାୟକ', 'લખપતિ દીદી', 'ડ્રોન દીદી', 'લોન'
    ]
  },
  {
    id: 'artisan-toolkit-craft',
    label: 'Traditional Artisan & Toolkit Aid',
    weight: 4.9,
    terms: [
      'vishwakarma', 'artisan', 'carpenter', 'blacksmith', 'potter', 'cobbler', 'mason', 'tailor', 'barber', 'toolkit', '15,000', '15000', '5%', 'craft',
      'विश्वकर्मा', 'कारीगर', 'बढ़ई', 'लोहार', 'कुम्हार', 'दर्जी', 'टूलकिट', 'औजार',
      'بڑھئی', 'درزی', 'کاریگروں', 'اوزار', 'کٹ', 'قرض', 'سود', '5 فیصد', 'سرکاری اسکیم',
      'சுயதொழில்', 'தச்சர்', 'கைவினை'
    ]
  },
  {
    id: 'street-vendor-svanidhi',
    label: 'Street Vendor Working Capital',
    weight: 4.8,
    terms: [
      'svanidhi', 'vendor', 'hawker', 'vegetable', 'cart', 'tea stall', '10000', '20000', '50000', 'upi cashback', 'footpath',
      'स्वनिधि', 'ठेला', 'सब्जी', 'फुटपाथ', 'विक्रेता', 'रेहड़ी', '10000', 'बिना गारंटी', 'लोन'
    ]
  },
  {
    id: 'youth-skill-jobs',
    label: 'Skill Training, Apprenticeship & MGNREGA Jobs',
    weight: 4.7,
    terms: [
      'pmkvy', 'kaushal', 'skill', 'training', 'apprenticeship', 'naps', 'mgnrega', '100 days', 'wage', 'electrician', 'solar technician', 'placement', 'rozgar', 'unemployed', 'certificate',
      'berozgar', 'yuva', 'free', 'technician', 'pass', 'job', 'kahan',
      'कौशल', 'प्रशिक्षण', 'बेरोजगार', 'रोजगार', 'मनरेगा', '100 दिन', 'मजदूरी', 'इलेक्ट्रीशियन', 'सर्टिफिकेट',
      'தொழிற்பழகுநர்', 'பயிற்சி', 'வேலைவாய்ப்பு'
    ]
  },
  {
    id: 'pucca-housing-awas',
    label: 'Affordable Housing & Pucca House',
    weight: 4.8,
    terms: [
      'awas', 'pmay', 'pucca', 'homeless', 'kutcha', 'housing grant', 'gramin', 'urban', 'home loan',
      'आवास', 'घर', 'मकान', 'कच्चे', 'पक्का', 'बेघर', 'होम लोन', 'सब्सिडी'
    ]
  },
  {
    id: 'water-toilet-property',
    label: 'Tap Water, Household Toilet & Property Card',
    weight: 4.7,
    terms: [
      'jal jeevan', 'har ghar jal', 'tap water', 'toilet', 'swachh bharat', '12,000', 'svamitva', 'property card',
      'नल', 'पेयजल', 'जल जीवन', 'शौचालय', 'अनुदान', 'संपत्ति कार्ड', 'स्वामित्व', 'ಕುಡಿಯುವ ನೀರು'
    ]
  },
  {
    id: 'rooftop-solar-electricity',
    label: 'Rooftop Solar & Free Electricity',
    weight: 4.9,
    terms: [
      'surya ghar', 'rooftop', 'solar panel', '300', 'muft bijli', 'net metering', '78,000',
      'સોલાર', 'પેનલ', 'છત', 'વીજળી', 'મફત', 'સબસિડી', 'ઘરની', '300', 'યુનિટ',
      'सूर्य', 'सोलर', 'छत', 'बिजली', 'मुफ्त'
    ]
  },
  {
    id: 'lpg-ujjwala-saubhagya',
    label: 'Free LPG Gas & Household Electricity Connection',
    weight: 4.8,
    terms: [
      'ujjwala', 'lpg', 'gas connection', 'cylinder', 'stove', 'saubhagya', 'electricity meter',
      'उज्ज्वला', 'गैस कनेक्शन', 'रसोई गैस', 'सिलेंडर', 'चूल्हा', 'বিদ্যুৎ সংযোগ', 'এলইডি', 'সৌভাগ্য'
    ]
  },
  {
    id: 'maternity-nutrition-delivery',
    label: 'Maternity Nutrition & Safe Delivery',
    weight: 4.8,
    terms: [
      'matru', 'vandana', 'janani', 'jsy', 'pregnant', 'lactating', 'mother', 'delivery', 'maternity', 'nutrition', 'anganwadi', '6,000', '5,000',
      'గర్భిణీ', 'స్త్రీలు', 'మహిళలకు', 'తల్లులకు', 'పోషకాహారం', 'ప్రసవం', 'ఆసుపత్రి', 'ఆర్థిక', 'సహాయం',
      'गर्भवती', 'प्रसूति', 'मातृ', 'पोषण', 'डिलीवरी', 'जननी',
      'கர்ப்பிணி', 'பிரசவம்', 'ஊட்டச்சத்து',
      'গর্ভবতী', 'প্রসূতি', 'জননী', 'পুষ্টি'
    ]
  },
  {
    id: 'girl-child-savings',
    label: 'Girl Child Savings Account',
    weight: 4.8,
    terms: [
      'sukanya', 'samriddhi', 'girl child', 'post office', '8.2%', '80c', 'below 10',
      'सुकन्या', 'समृद्धि', 'बेटी', 'डाकघर', 'बचत', 'खाता', '10 साल', 'ब्याज', 'पढ़ाई'
    ]
  },
  {
    id: 'women-child-safety',
    label: 'Women Crisis Helpline & Child Sponsorship',
    weight: 4.7,
    terms: [
      'sakhi', '181', 'one stop', 'vatsalya', 'orphan', 'posh', 'she-box',
      'सखी', '181', 'महिला हेल्पलाइन', 'शी-बॉक्स', 'வாத்சல்யா', 'குழந்தைகள்'
    ]
  },
  {
    id: 'old-age-pension',
    label: 'Senior Citizen & Worker Pension',
    weight: 4.8,
    terms: [
      'atal', 'pension', 'old-age', 'senior', 'age 60', '5,000', 'driver', 'ignoaps', 'widow', 'disability', 'udid', 'pmjjby', 'pmsby',
      'पेंशन', 'अटल', 'बुजुर्ग', 'वृद्धावस्था', '60 साल', '5000', 'हर महीने', 'ड्राइवर', 'मजदूर', 'विधवा', 'दिव्यांग',
      'ਵਿਧਵਾ', 'ਦਿਵਿਆਂਗ', 'ਪੈਨਸ਼ਨ', 'ஓய்வூதியம்', 'முதியோர்', 'পেনশন'
    ]
  },
  {
    id: 'free-legal-aid',
    label: 'Free Legal Aid & Advocate Help',
    weight: 4.9,
    terms: [
      'nalsa', 'legal aid', 'lawyer', 'advocate', 'court fee', 'tele-law', 'lok adalat', 'domestic violence', 'land dispute',
      'ಕಾನೂನು', 'ವಕೀಲರ', 'ಉಚಿತ', 'ನೆರವು', 'ಸಹಾಯ', 'ಜಮೀನು', 'ವಿವಾದಕ್ಕೆ', 'ಕೂಲಿ', 'ಕಾರ್ಮಿಕರಿಗೆ', 'ಮಹಿಳೆಯರು',
      'वकील', 'कानूनी', 'विधिक', 'न्यायालय', 'अदालत', 'मुफ्त', 'जमीन विवाद'
    ]
  },
  {
    id: 'rera-labour-senior-law',
    label: 'RERA, Labour Wage & Senior Maintenance Law',
    weight: 4.7,
    terms: [
      'rera', 'builder', 'flat', 'maintenance', 'tribunal', 'samadhan', 'epfo', 'gratuity', 'unpaid salary',
      'पगार', 'थकबाकी', 'तक्रार', 'कामगार', 'ग्रॅच्युइटी', 'സംരക്ഷണ', 'ട്രിബ്യൂണലിൽ', 'ചെലവ്'
    ]
  },
  {
    id: 'rti-consumer-rights',
    label: 'RTI Information & Consumer Redressal',
    weight: 4.9,
    terms: [
      'rti', 'information', 'consumer', 'online shopping', 'refund', 'defective', '1915', '₹10', '30 days', 'e-daakhil', 'ration cards',
      'आरटीआई', 'सूचना', 'अधिकार', 'उपभोक्ता', 'धोखाधड़ी', 'ऑनलाइन', 'शिकायत', 'राशन कार्ड', 'जानकारी', '10 रुपये'
    ]
  },
  {
    id: 'cyber-fraud-1930-ration',
    label: 'Cyber Fraud 1930 & Ration Portability',
    weight: 4.8,
    terms: [
      '1930', 'cyber', 'upi', 'otp', 'freeze', 'sanchar saathi', 'ceir', 'onorc', 'ration portability',
      'साइबर', 'ठगी', '1930', 'यूपीआई', 'ओटीपी', 'फ्रीज', 'संचार साथी', 'वन नेशन वन राशन', 'प्रवासी राशन',
      'upi', 'freeze', 'paise'
    ]
  },
  {
    id: 'unorganized-worker-eshram',
    label: 'Unorganized Worker Insurance & UAN',
    weight: 4.7,
    terms: [
      'eshram', 'e-shram', 'uan', 'unorganized', 'construction', 'gig', 'delivery', 'migrant', 'accident', '2 lakh', 'labour',
      'ई-श्रम', 'श्रमिक', 'निर्माण', 'मजदूर', 'डिलीवरी', 'वर्कर', 'दुर्घटना', '2 लाख', 'यूएएन', 'पंजीकरण', 'असंगठित'
    ]
  },
  // Grievance routing concepts
  {
    id: 'grievance-water',
    label: 'Water Supply & Handpump',
    weight: 4.8,
    terms: [
      'water', 'drinking', 'pipeline', 'leak', 'handpump', 'borewell', 'tap', 'muddy', 'contaminated', 'tank', 'jal',
      'पानी', 'नल', 'हैंडपंप', 'पाइपलाइन', 'गंदा', 'बदबूदार', 'लीकेज', 'जल', 'पेयजल', 'खराब',
      'குடிநீர்', 'குழாய்', 'தண்ணீர்', 'பம்ப்',
      'জল', 'পানীয়', 'নলকূপ', 'পাইপ',
      'నీరు', 'మంచినీరు', 'బోరు', 'పైపు'
    ]
  },
  {
    id: 'grievance-power',
    label: 'Electricity Outage & Transformer',
    weight: 4.8,
    terms: [
      'electricity', 'power', 'transformer', 'outage', 'voltage', 'meter', 'streetlight', 'pole', 'bill', 'discom', 'dark', 'wire',
      'बिजली', 'ट्रांसफार्मर', 'कटौती', 'मीटर', 'बिल', 'खंभा', 'स्ट्रीटलाइट', 'अंधेरा', 'तार', 'जल गया',
      'மின்சாரம்', 'மின்தடை', 'டிரான்ஸ்பார்மர்', 'தெருவிளக்கு',
      'বিদ্যুৎ', 'ট্রান্সফরমার', 'বিল',
      'కరెంట్', 'ట్రాన్స్ఫార్మర్', 'విద్యుత్'
    ]
  },
  {
    id: 'grievance-roads',
    label: 'Roads, Potholes & Drainage',
    weight: 4.8,
    terms: [
      'road', 'potholes', 'culvert', 'waterlogged', 'drainage', 'bridge', 'highway', 'street', 'accident', 'broken',
      'रस्ते', 'खड्डे', 'रस्त्यावर', 'पाणी', 'अपघात', 'सड़क', 'गड्ढे', 'नाली', 'पुलिया', 'जलभराव', 'टूटी',
      'சாலை', 'குழி', 'பாலம்', 'வடிகால்',
      'রাস্তা', 'ভাঙা', 'গর্ত', 'নর্দমা',
      'రహదారి', 'రోడ్డు', 'గుంతలు'
    ]
  },
  {
    id: 'grievance-sanitation-health',
    label: 'Garbage, Mosquitoes & Health Clinic',
    weight: 4.8,
    terms: [
      'garbage', 'drain', 'mosquitoes', 'dengue', 'phc', 'clinic', 'doctor', 'absent', 'sanitation', 'waste', 'fever',
      'குப்பை', 'கொசு', 'சாக்கடை', 'மருத்துவமனை', 'டெங்கு',
      'कचरा', 'मच्छर', 'डेंगू', 'नाली', 'सफाई', 'डॉक्टर', 'अस्पताल', 'दवाई',
      'আবর্জনা', 'মশা', 'ডেঙ্গু', 'হাসপাতাল',
      'చెత్త', 'దోమలు', 'ఆసుపత్రి'
    ]
  },
  {
    id: 'grievance-agri-revenue',
    label: 'Land Mutation, Patta & Crop Damage',
    weight: 4.7,
    terms: [
      'mutation', 'patta', 'khatauni', 'tehsildar', 'patwari', 'irrigation', 'canal', 'land record', 'hail',
      'వరి', 'పంట', 'దెబ్బతింది', 'వడగళ్ల', 'నష్టపరిహారం', 'భూమి', 'పత్రాల', 'సవరణ',
      'खसरा', 'खतौनी', 'पटवारी', 'नामांतरण', 'सिंचाई', 'नहर', 'ज़मीन',
      'பட்டா', 'நிலம்', 'பாசனம்',
      'জমি', 'খতিয়ান', 'সেচ'
    ]
  },
  {
    id: 'grievance-pds-ration',
    label: 'Ration Shop & Fair Price Dealer',
    weight: 4.8,
    terms: [
      'ration', 'dealer', 'wheat', 'rice', 'biometric', 'epos', 'fair price', 'nfsa', 'quota', 'kerosene',
      'রেশন', 'ডিলার', 'চাল', 'গম', 'ওজন', 'ই-পস', 'মেশিন', 'দোকান',
      'राशन', 'डीलर', 'कोटा', 'गेहूं', 'चावल', 'मशीन', 'अंगूठा',
      'ரேஷன்', 'கடை', 'அரிசி', 'கோதுமை',
      'రేషన్', 'బియ్యం', 'డీలర్'
    ]
  }
];

function fnv1aHash(str: string): number {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function detectScriptLanguage(text: string): string {
  if (/[\uABC0-\uABFF]/.test(text)) return 'Manipuri (Meitei Mayek)';
  if (/[\u1C50-\u1C7F]/.test(text)) return 'Santali (Ol Chiki)';
  if (/[\u0900-\u097F]/.test(text)) {
    if (/(आहे|आहेत|माझ्या|गावातील|रस्त्यावर|शस्त्रक्रियेसाठी|मिळालेल्या|योजनेअंतर्गत|कर्ज|हवी|नाही|तक्रार|थकबाकी|कारागीर|दिले)/.test(text)) {
      return 'Marathi (Devanagari)';
    }
    if (/(येवजण|आसा|मेळटा|खाला|शेतकारांक|भाशेंत|कोंकणी)/.test(text)) {
      return 'Konkani (Devanagari)';
    }
    if (/(छै|अछि|भेटैत|लेल|मैथिली|अहाँ|केँ)/.test(text)) {
      return 'Maithili (Devanagari)';
    }
    if (/(छन|पर्छ|गरिन्छ|सहरी|अनुदान|तपाईं|नेपाली)/.test(text)) {
      return 'Nepali (Devanagari)';
    }
    if (/(गथफोर|बिथांखि|जायो|आरो|बड़ो)/.test(text)) {
      return 'Bodo (Devanagari)';
    }
    if (/(आस्तै|तुप्पौ|जंदा|दित्ता|डोगरी|कुसै)/.test(text)) {
      return 'Dogri (Devanagari)';
    }
    if (/(प्रदीयते|अन्विष्यन्तु|भवति|छात्रेभ्यः|संस्कृत)/.test(text)) {
      return 'Sanskrit (Devanagari)';
    }
    return 'Hindi (Devanagari)';
  }
  if (/[\u0B80-\u0BFF]/.test(text)) return 'Tamil';
  if (/[\u0980-\u09FF]/.test(text)) {
    if (/(আঁচনি|প্ৰদান|অসমীয়া|হয়|গ্ৰাম্য|আৰু|বাবে)/.test(text)) return 'Assamese';
    return 'Bengali';
  }
  if (/[\u0C00-\u0C7F]/.test(text)) return 'Telugu';
  if (/[\u0A80-\u0AFF]/.test(text)) return 'Gujarati';
  if (/[\u0C80-\u0CFF]/.test(text)) return 'Kannada';
  if (/[\u0D00-\u0D7F]/.test(text)) return 'Malayalam';
  if (/[\u0A00-\u0A7F]/.test(text)) return 'Punjabi (Gurmukhi)';
  if (/[\u0B00-\u0B7F]/.test(text)) return 'Odia';
  if (/[\u0600-\u06FF]/.test(text)) {
    if (/(آهي|سگهن|ٻولي|شڪايت|ڪري|۾)/.test(text)) return 'Sindhi (Arabic)';
    if (/(چُھ|کھۄتہٕ|کٲشُر|چھُ|منز|تہٕ)/.test(text)) return 'Kashmiri (Perso-Arabic)';
    return 'Urdu (Perso-Arabic)';
  }
  if (/\b(hai|nahi|chahiye|kaise|kahan|milega|berozgar|yuva|bina|kitna|paisa|paise|ghar|mere|kare)\b/i.test(text)) {
    return 'Hinglish (Latin)';
  }
  return 'English';
}

export function extractMatchedConcepts(query: string, docText: string): string[] {
  const qLower = query.toLowerCase();
  const dLower = docText.toLowerCase();
  const matches: string[] = [];

  for (const concept of SEMANTIC_CONCEPTS) {
    const qHits = concept.terms.some((t) => qLower.includes(t.toLowerCase()));
    const dHits = concept.terms.some((t) => dLower.includes(t.toLowerCase()));
    if (qHits && dHits) {
      matches.push(concept.label);
    }
  }
  return matches.slice(0, 3);
}

function l2Normalize(vec: Float32Array): Float32Array {
  let normSq = 0;
  for (let i = 0; i < vec.length; i++) {
    normSq += vec[i] * vec[i];
  }
  const norm = Math.sqrt(normSq);
  if (norm === 0) return vec;
  const out = new Float32Array(vec.length);
  for (let i = 0; i < vec.length; i++) {
    out[i] = vec[i] / norm;
  }
  return out;
}

function truncateAndNormalize(vec: Float32Array, dimensions: EmbeddingDimensions): Float32Array {
  if (vec.length <= dimensions) return l2Normalize(vec);
  return l2Normalize(vec.subarray(0, dimensions));
}

export function cosineSimilarity(a: Float32Array, b: Float32Array): number {
  const len = Math.min(a.length, b.length);
  let dot = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
  }
  return Math.max(-1, Math.min(1, dot));
}

function computeLocalIndicEmbedding(text: string, dimensions: EmbeddingDimensions): Float32Array {
  const vec = new Float32Array(MAX_DIMS);
  const normalized = text.toLowerCase().trim();
  if (!normalized) return truncateAndNormalize(vec, dimensions);

  for (let cIdx = 0; cIdx < SEMANTIC_CONCEPTS.length; cIdx++) {
    const concept = SEMANTIC_CONCEPTS[cIdx];
    let hitCount = 0;
    for (const term of concept.terms) {
      if (normalized.includes(term.toLowerCase())) {
        hitCount += 1;
      }
    }
    if (hitCount > 0) {
      const strength = concept.weight * (1 + Math.log1p(hitCount));
      for (let k = 0; k < 6; k++) {
        const h = fnv1aHash(`${concept.id}::${k}`);
        const slot = h % 256;
        const sign = (h & 1) === 0 ? 1 : -1;
        vec[slot] += sign * strength;
      }
      const h2 = fnv1aHash(`${concept.id}::mid`);
      vec[256 + (h2 % 256)] += strength * 0.65;
    }
  }

  const tokens = normalized
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  for (const token of tokens) {
    const h = fnv1aHash(`tok::${token}`);
    const slot = 256 + (h % 768);
    const sign = (h & 1) === 0 ? 1 : -1;
    vec[slot] += sign * 0.75;
  }

  const compact = normalized.replace(/\s+/g, ' ');
  for (let i = 0; i <= compact.length - 3; i++) {
    const gram = compact.slice(i, i + 3);
    const h = fnv1aHash(`tri::${gram}`);
    const slot = 1024 + (h % 1024);
    const sign = (h & 1) === 0 ? 1 : -1;
    vec[slot] += sign * 0.35;
  }

  return truncateAndNormalize(vec, dimensions);
}

const DEFAULT_PARAM2_ENDPOINT = 'https://api-3cf4b59f.bharatgen.com/v1/embeddings';
const LIVE_BATCH_SIZE = 20;

type EngineMode = 'param2-live' | 'param2-compatible-local';

export class Param2EmbeddingService {
  private readonly apiKey =
    process.env.PARAM_API_KEY?.trim() || process.env.PARAM2_API_KEY?.trim() || '';
  private readonly apiUrl =
    process.env.PARAM2_API_URL?.trim() || (this.apiKey ? DEFAULT_PARAM2_ENDPOINT : '');
  private readonly modelId = process.env.PARAM2_MODEL?.trim() || 'param2-embedding';

  private documents: CivicDocument[] = [...CIVIC_DOCUMENTS];

  // Separate base caches per vector space so live Param 2 vectors and local vectors never mix
  private liveCorpusSingleCache: Map<string, Float32Array> | null = null;
  private localCorpusSingleCache: Map<string, Float32Array> | null = null;
  private liveCorpusMultiCache: {
    anchor: Map<string, Float32Array>;
    detail: Map<string, Float32Array>;
    intent: Map<string, Float32Array>;
  } | null = null;
  private localCorpusMultiCache: {
    anchor: Map<string, Float32Array>;
    detail: Map<string, Float32Array>;
    intent: Map<string, Float32Array>;
  } | null = null;
  private liveDeptCache: Map<string, Float32Array> | null = null;
  private localDeptCache: Map<string, Float32Array> | null = null;
  private grievanceTickets: GrievanceTicket[] = [...HISTORICAL_COMPLAINTS];
  private liveGrievanceCache = new Map<string, Float32Array>();
  private localGrievanceCache = new Map<string, Float32Array>();
  private liveEvalQueriesCache: Float32Array[] | null = null;

  // Singleflight promises prevent duplicate concurrent indexing on startup
  private corpusSingleLiveInFlight: Promise<Map<string, Float32Array> | null> | null = null;
  private corpusMultiLiveInFlight: Promise<{
    anchor: Map<string, Float32Array>;
    detail: Map<string, Float32Array>;
    intent: Map<string, Float32Array>;
  } | null> | null = null;
  private deptLiveInFlight: Promise<Map<string, Float32Array> | null> | null = null;
  private grievanceLiveInFlight: Promise<Map<string, Float32Array> | null> | null = null;
  private evalLiveInFlight: Promise<Float32Array[] | null> | null = null;

  private observedNativeDimensions = MAX_DIMS;
  private callLogs: ModelCallLogEntry[] = [];
  private lastLiveApiStatus: 'ok' | 'fallback' | 'not-configured' =
    this.apiUrl && this.apiKey ? 'ok' : 'not-configured';

  public get isLiveApiConfigured(): boolean {
    return Boolean(this.apiUrl && this.apiKey);
  }

  public get activeEngineMode(): EngineMode {
    return this.isLiveApiConfigured && this.lastLiveApiStatus === 'ok'
      ? 'param2-live'
      : 'param2-compatible-local';
  }

  public get activeModelId(): string {
    return this.modelId;
  }

  public get nativeDimensions(): number {
    return this.observedNativeDimensions;
  }

  public getDocuments(): CivicDocument[] {
    return this.documents;
  }

  public async addCustomDocument(doc: CivicDocument): Promise<CivicDocument[]> {
    this.documents.unshift(doc);
    this.liveCorpusSingleCache = null;
    this.localCorpusSingleCache = null;
    this.liveCorpusMultiCache = null;
    this.localCorpusMultiCache = null;
    return this.documents;
  }

  private recordLog(
    operation: ModelCallLogEntry['operation'],
    inputCount: number,
    dimensions: EmbeddingDimensions,
    durationMs: number,
    usedLive: boolean
  ) {
    this.callLogs.unshift({
      id: `CALL-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      operation,
      endpoint: usedLive ? this.apiUrl : 'internal://param2-compatible-indic-projector',
      model: this.modelId,
      inputCount,
      dimensions,
      nativeDimensions: this.observedNativeDimensions,
      engineMode: usedLive ? 'param2-live' : 'param2-compatible-local',
      durationMs: Number(durationMs.toFixed(2))
    });
    if (this.callLogs.length > 80) {
      this.callLogs = this.callLogs.slice(0, 80);
    }
  }

  private async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private async fetchLiveEmbeddingsChunk(texts: string[]): Promise<Float32Array[]> {
    let lastError: unknown;

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(this.apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.apiKey}`
          },
          body: JSON.stringify({
            model: this.modelId,
            input: texts.length === 1 ? texts[0] : texts
          })
        });

        if (response.status === 429 || response.status >= 500) {
          const errBody = await response.text().catch(() => '');
          lastError = new Error(
            `Param 2 API HTTP ${response.status}${errBody ? `: ${errBody.slice(0, 120)}` : ''}`
          );
          await this.sleep(350 * (attempt + 1));
          continue;
        }

        if (!response.ok) {
          const errBody = await response.text().catch(() => '');
          throw new Error(
            `Param 2 API returned HTTP ${response.status}${errBody ? `: ${errBody.slice(0, 160)}` : ''}`
          );
        }

        const payload = (await response.json()) as {
          data?: Array<{ embedding: number[]; index?: number }>;
          embeddings?: number[][];
        };

        let rawVectors: number[][] | undefined;
        if (Array.isArray(payload.data) && payload.data.length === texts.length) {
          const sorted = [...payload.data].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
          rawVectors = sorted.map((item) => item.embedding);
        } else if (Array.isArray(payload.embeddings) && payload.embeddings.length === texts.length) {
          rawVectors = payload.embeddings;
        }

        if (!rawVectors) {
          throw new Error('Unexpected embedding payload length from Param 2 API');
        }

        if (rawVectors[0]?.length) {
          this.observedNativeDimensions = rawVectors[0].length;
        }
        return rawVectors.map((arr) => l2Normalize(new Float32Array(arr)));
      } catch (err) {
        lastError = err;
        if (attempt < 2) {
          await this.sleep(350 * (attempt + 1));
        }
      }
    }

    throw lastError instanceof Error ? lastError : new Error('Param 2 API request failed');
  }

  public async embedBatchWithMode(
    texts: string[],
    dimensions: EmbeddingDimensions,
    operation: ModelCallLogEntry['operation']
  ): Promise<{ vectors: Float32Array[]; mode: EngineMode }> {
    const start = performance.now();

    if (this.apiUrl && this.apiKey) {
      try {
        const baseVectors: Float32Array[] = [];
        for (let i = 0; i < texts.length; i += LIVE_BATCH_SIZE) {
          if (i > 0) await this.sleep(100);
          const chunk = texts.slice(i, i + LIVE_BATCH_SIZE);
          const chunkVecs = await this.fetchLiveEmbeddingsChunk(chunk);
          baseVectors.push(...chunkVecs);
        }

        this.lastLiveApiStatus = 'ok';
        const vectors = baseVectors.map((v) => truncateAndNormalize(v, dimensions));
        this.recordLog(operation, texts.length, dimensions, performance.now() - start, true);
        return { vectors, mode: 'param2-live' };
      } catch (error) {
        this.lastLiveApiStatus = 'fallback';
        console.warn('[Param2EmbeddingService] Falling back to local Indic projector:', error);
      }
    }

    const vectors = texts.map((text) => computeLocalIndicEmbedding(text, dimensions));
    this.recordLog(operation, texts.length, dimensions, performance.now() - start, false);
    return { vectors, mode: 'param2-compatible-local' };
  }

  private sliceMap(source: Map<string, Float32Array>, dimensions: EmbeddingDimensions): Map<string, Float32Array> {
    const sliced = new Map<string, Float32Array>();
    for (const [id, vec] of source.entries()) {
      sliced.set(id, truncateAndNormalize(vec, dimensions));
    }
    return sliced;
  }

  private formatSingleText(doc: CivicDocument): string {
    return `${doc.title} ${doc.regionalTitle} ${doc.category} ${doc.benefitSummary} ${doc.passage}`;
  }

  private formatAnchorText(doc: CivicDocument): string {
    return `${doc.title} (${doc.regionalTitle}) — ${doc.category}: ${doc.benefitSummary}`;
  }

  private formatDetailText(doc: CivicDocument): string {
    const multiScriptAnchors = getMultilingualIndexText(doc);
    return `${doc.passage} Eligibility: ${doc.eligibility.join('; ')} Required documents: ${doc.documentsRequired.join(', ')}${multiScriptAnchors ? ` Indic keywords: ${multiScriptAnchors}` : ''}`;
  }

  private getLocalCorpusSingleBase(): Map<string, Float32Array> {
    if (!this.localCorpusSingleCache) {
      const baseMap = new Map<string, Float32Array>();
      for (const doc of this.documents) {
        baseMap.set(doc.id, computeLocalIndicEmbedding(this.formatSingleText(doc), MAX_DIMS));
      }
      this.localCorpusSingleCache = baseMap;
    }
    return this.localCorpusSingleCache;
  }

  private getDiskCachePath(): string {
    return path.join(process.cwd(), '.cache', 'param2-corpus-v3.json');
  }

  private tryLoadDiskMultiCache(): {
    anchor: Map<string, Float32Array>;
    detail: Map<string, Float32Array>;
    intent: Map<string, Float32Array>;
  } | null {
    try {
      const cachePath = this.getDiskCachePath();
      if (!fs.existsSync(cachePath)) return null;
      const raw = JSON.parse(fs.readFileSync(cachePath, 'utf8')) as {
        modelId?: string;
        docCount?: number;
        docIdsHash?: string;
        anchor?: Record<string, number[]>;
        detail?: Record<string, number[]>;
        intent?: Record<string, number[]>;
      };
      const docIdsHash = this.documents.map((d) => d.id).join(',');
      if (
        raw.modelId !== this.modelId ||
        raw.docCount !== this.documents.length ||
        raw.docIdsHash !== docIdsHash ||
        !raw.anchor ||
        !raw.detail ||
        !raw.intent
      ) {
        return null;
      }
      const anchor = new Map<string, Float32Array>();
      const detail = new Map<string, Float32Array>();
      const intent = new Map<string, Float32Array>();
      for (const doc of this.documents) {
        const a = raw.anchor[doc.id];
        const d = raw.detail[doc.id];
        const i = raw.intent[doc.id];
        if (!Array.isArray(a) || !Array.isArray(d) || !Array.isArray(i)) return null;
        anchor.set(doc.id, l2Normalize(new Float32Array(a)));
        detail.set(doc.id, l2Normalize(new Float32Array(d)));
        intent.set(doc.id, l2Normalize(new Float32Array(i)));
      }
      this.observedNativeDimensions = raw.anchor[this.documents[0].id]?.length || MAX_DIMS;
      return { anchor, detail, intent };
    } catch {
      return null;
    }
  }

  private saveDiskMultiCache(cache: {
    anchor: Map<string, Float32Array>;
    detail: Map<string, Float32Array>;
    intent: Map<string, Float32Array>;
  }): void {
    try {
      const cachePath = this.getDiskCachePath();
      fs.mkdirSync(path.dirname(cachePath), { recursive: true });
      const serialize = (m: Map<string, Float32Array>) => {
        const obj: Record<string, number[]> = {};
        for (const [k, v] of m.entries()) {
          obj[k] = Array.from(v);
        }
        return obj;
      };
      fs.writeFileSync(
        cachePath,
        JSON.stringify({
          modelId: this.modelId,
          docCount: this.documents.length,
          docIdsHash: this.documents.map((d) => d.id).join(','),
          anchor: serialize(cache.anchor),
          detail: serialize(cache.detail),
          intent: serialize(cache.intent)
        })
      );
    } catch {
      // ignore non-critical disk cache write errors
    }
  }

  private getLocalCorpusMultiBase(): {
    anchor: Map<string, Float32Array>;
    detail: Map<string, Float32Array>;
    intent: Map<string, Float32Array>;
  } {
    if (!this.localCorpusMultiCache) {
      const anchor = new Map<string, Float32Array>();
      const detail = new Map<string, Float32Array>();
      const intent = new Map<string, Float32Array>();
      for (const doc of this.documents) {
        anchor.set(doc.id, computeLocalIndicEmbedding(this.formatAnchorText(doc), MAX_DIMS));
        detail.set(doc.id, computeLocalIndicEmbedding(this.formatDetailText(doc), MAX_DIMS));
        intent.set(doc.id, computeLocalIndicEmbedding(buildCitizenIntentView(doc), MAX_DIMS));
      }
      this.localCorpusMultiCache = { anchor, detail, intent };
    }
    return this.localCorpusMultiCache;
  }

  private async getLiveCorpusSingleBase(): Promise<Map<string, Float32Array> | null> {
    if (this.liveCorpusSingleCache) return this.liveCorpusSingleCache;
    if (!this.isLiveApiConfigured) return null;

    if (!this.corpusSingleLiveInFlight) {
      this.corpusSingleLiveInFlight = (async () => {
        const inputs = this.documents.map((doc) => this.formatSingleText(doc));
        const { vectors, mode } = await this.embedBatchWithMode(inputs, MAX_DIMS, 'corpus-index');
        if (mode !== 'param2-live') return null;

        const baseMap = new Map<string, Float32Array>();
        this.documents.forEach((doc, idx) => {
          baseMap.set(doc.id, vectors[idx]);
        });
        this.liveCorpusSingleCache = baseMap;
        return baseMap;
      })().finally(() => {
        this.corpusSingleLiveInFlight = null;
      });
    }

    return this.corpusSingleLiveInFlight;
  }

  private async getLiveCorpusMultiBase(): Promise<{
    anchor: Map<string, Float32Array>;
    detail: Map<string, Float32Array>;
    intent: Map<string, Float32Array>;
  } | null> {
    if (this.liveCorpusMultiCache) return this.liveCorpusMultiCache;
    if (!this.isLiveApiConfigured) return null;

    const fromDisk = this.tryLoadDiskMultiCache();
    if (fromDisk) {
      this.liveCorpusMultiCache = fromDisk;
      return fromDisk;
    }

    if (!this.corpusMultiLiveInFlight) {
      this.corpusMultiLiveInFlight = (async () => {
        const anchorInputs = this.documents.map((doc) => this.formatAnchorText(doc));
        const detailInputs = this.documents.map((doc) => this.formatDetailText(doc));
        const intentInputs = this.documents.map((doc) => buildCitizenIntentView(doc));
        const { vectors, mode } = await this.embedBatchWithMode(
          [...anchorInputs, ...detailInputs, ...intentInputs],
          MAX_DIMS,
          'corpus-index'
        );
        if (mode !== 'param2-live') return null;

        const anchor = new Map<string, Float32Array>();
        const detail = new Map<string, Float32Array>();
        const intent = new Map<string, Float32Array>();
        const n = this.documents.length;
        this.documents.forEach((doc, idx) => {
          anchor.set(doc.id, vectors[idx]);
          detail.set(doc.id, vectors[n + idx]);
          intent.set(doc.id, vectors[2 * n + idx]);
        });
        const built = { anchor, detail, intent };
        this.liveCorpusMultiCache = built;
        this.saveDiskMultiCache(built);
        return built;
      })().finally(() => {
        this.corpusMultiLiveInFlight = null;
      });
    }

    return this.corpusMultiLiveInFlight;
  }

  private async ensureCorpusVectorsForMode(
    dimensions: EmbeddingDimensions,
    preferredMode: EngineMode,
    strategy: RetrievalStrategy
  ): Promise<{
    mode: EngineMode;
    singleMap?: Map<string, Float32Array>;
    multiMaps?: {
      anchor: Map<string, Float32Array>;
      detail: Map<string, Float32Array>;
      intent: Map<string, Float32Array>;
    };
  }> {
    if (strategy === 'multi-view') {
      if (preferredMode === 'param2-live') {
        const liveMulti = await this.getLiveCorpusMultiBase();
        if (liveMulti) {
          return {
            mode: 'param2-live',
            multiMaps: {
              anchor: this.sliceMap(liveMulti.anchor, dimensions),
              detail: this.sliceMap(liveMulti.detail, dimensions),
              intent: this.sliceMap(liveMulti.intent, dimensions)
            }
          };
        }
      }
      const localMulti = this.getLocalCorpusMultiBase();
      return {
        mode: 'param2-compatible-local',
        multiMaps: {
          anchor: this.sliceMap(localMulti.anchor, dimensions),
          detail: this.sliceMap(localMulti.detail, dimensions),
          intent: this.sliceMap(localMulti.intent, dimensions)
        }
      };
    }

    if (preferredMode === 'param2-live') {
      const liveSingle = await this.getLiveCorpusSingleBase();
      if (liveSingle) {
        return { mode: 'param2-live', singleMap: this.sliceMap(liveSingle, dimensions) };
      }
    }
    return {
      mode: 'param2-compatible-local',
      singleMap: this.sliceMap(this.getLocalCorpusSingleBase(), dimensions)
    };
  }

  private scoreDocument(
    queryVec: Float32Array,
    docId: string,
    corpus: {
      singleMap?: Map<string, Float32Array>;
      multiMaps?: {
        anchor: Map<string, Float32Array>;
        detail: Map<string, Float32Array>;
        intent: Map<string, Float32Array>;
      };
    }
  ): number {
    if (corpus.multiMaps) {
      const sAnchor = cosineSimilarity(queryVec, corpus.multiMaps.anchor.get(docId)!);
      const sDetail = cosineSimilarity(queryVec, corpus.multiMaps.detail.get(docId)!);
      const sIntent = cosineSimilarity(queryVec, corpus.multiMaps.intent.get(docId)!);
      const sMax = Math.max(sAnchor, sDetail, sIntent);
      return 0.45 * sMax + 0.30 * sIntent + 0.25 * sAnchor;
    }
    return cosineSimilarity(queryVec, corpus.singleMap!.get(docId)!);
  }

  private getLocalDeptBase(): Map<string, Float32Array> {
    if (!this.localDeptCache) {
      const baseMap = new Map<string, Float32Array>();
      for (const d of DEPARTMENT_EXEMPLARS) {
        baseMap.set(d.id, computeLocalIndicEmbedding(`${d.name} ${d.seedText}`, MAX_DIMS));
      }
      this.localDeptCache = baseMap;
    }
    return this.localDeptCache;
  }

  private async getLiveDeptBase(): Promise<Map<string, Float32Array> | null> {
    if (this.liveDeptCache) return this.liveDeptCache;
    if (!this.isLiveApiConfigured) return null;

    if (!this.deptLiveInFlight) {
      this.deptLiveInFlight = (async () => {
        const inputs = DEPARTMENT_EXEMPLARS.map((d) => `${d.name} ${d.seedText}`);
        const { vectors, mode } = await this.embedBatchWithMode(inputs, MAX_DIMS, 'corpus-index');
        if (mode !== 'param2-live') return null;

        const baseMap = new Map<string, Float32Array>();
        DEPARTMENT_EXEMPLARS.forEach((dept, idx) => {
          baseMap.set(dept.id, vectors[idx]);
        });
        this.liveDeptCache = baseMap;
        return baseMap;
      })().finally(() => {
        this.deptLiveInFlight = null;
      });
    }

    return this.deptLiveInFlight;
  }

  private getLocalGrievanceBase(): Map<string, Float32Array> {
    for (const t of this.grievanceTickets) {
      if (!this.localGrievanceCache.has(t.id)) {
        this.localGrievanceCache.set(t.id, computeLocalIndicEmbedding(t.citizenText, MAX_DIMS));
      }
    }
    return this.localGrievanceCache;
  }

  private async getLiveGrievanceBase(): Promise<Map<string, Float32Array> | null> {
    const missing = this.grievanceTickets.filter((t) => !this.liveGrievanceCache.has(t.id));
    if (missing.length === 0) return this.liveGrievanceCache;
    if (!this.isLiveApiConfigured) return null;

    if (!this.grievanceLiveInFlight) {
      this.grievanceLiveInFlight = (async () => {
        const stillMissing = this.grievanceTickets.filter((t) => !this.liveGrievanceCache.has(t.id));
        if (stillMissing.length > 0) {
          const { vectors, mode } = await this.embedBatchWithMode(
            stillMissing.map((t) => t.citizenText),
            MAX_DIMS,
            'corpus-index'
          );
          if (mode !== 'param2-live') return null;
          stillMissing.forEach((t, idx) => this.liveGrievanceCache.set(t.id, vectors[idx]));
        }
        return this.liveGrievanceCache;
      })().finally(() => {
        this.grievanceLiveInFlight = null;
      });
    }

    return this.grievanceLiveInFlight;
  }

  public async searchSchemes(
    query: string,
    dimensions: EmbeddingDimensions = 2048,
    categoryFilter?: string,
    strategy: RetrievalStrategy = 'multi-view'
  ): Promise<SearchResponse> {
    const start = performance.now();
    const normInfo = normalizeCitizenQuery(query);
    const queryInputs = normInfo.wasNormalized
      ? [normInfo.rawQuery, normInfo.normalizedQuery]
      : [normInfo.rawQuery];

    const { vectors: queryVecs, mode: queryMode } = await this.embedBatchWithMode(
      queryInputs,
      dimensions,
      'scheme-search'
    );
    const corpus = await this.ensureCorpusVectorsForMode(dimensions, queryMode, strategy);

    const effectiveMode: EngineMode =
      queryMode === 'param2-live' && corpus.mode === 'param2-live'
        ? 'param2-live'
        : 'param2-compatible-local';

    let queryVec: Float32Array;
    if (effectiveMode === queryMode) {
      if (normInfo.wasNormalized && queryVecs.length === 2) {
        const fused = new Float32Array(queryVecs[0].length);
        for (let i = 0; i < fused.length; i++) {
          fused[i] = 0.35 * queryVecs[0][i] + 0.65 * queryVecs[1][i];
        }
        queryVec = l2Normalize(fused);
      } else {
        queryVec = queryVecs[0];
      }
    } else {
      queryVec = computeLocalIndicEmbedding(normInfo.normalizedQuery, dimensions);
    }

    const detectedScript = detectScriptLanguage(query);

    const filteredDocs: CivicDocument[] =
      categoryFilter && categoryFilter !== 'All'
        ? this.documents.filter((d) => d.category === categoryFilter)
        : this.documents;

    const scored: SearchResultItem[] = filteredDocs
      .map((doc) => {
        let score = this.scoreDocument(queryVec, doc.id, corpus);

        // Deterministic bounded domain alignment boost for colloquial/voice-ASR tie-breaking
        if (normInfo.detectedDomainHints.length > 0) {
          const docDomain = classifySchemeDomain(doc);
          if (normInfo.detectedDomainHints.includes(docDomain)) {
            score = Math.min(0.9999, score + 0.035);
          }
        }

        const docFullText = `${doc.title} ${doc.regionalTitle} ${doc.benefitSummary} ${doc.passage}`;
        const matchedConcepts = extractMatchedConcepts(normInfo.normalizedQuery, docFullText);
        const queryLangPrefix = detectedScript.split(' ')[0].toLowerCase();
        const docLangPrefix = doc.documentLanguage.toLowerCase();
        return {
          document: doc,
          score: Number(score.toFixed(4)),
          rank: 0,
          crossLingualMatch: queryLangPrefix !== docLangPrefix,
          queryScript: detectedScript,
          matchedConcepts
        };
      })
      .sort((a, b) => b.score - a.score)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));

    const topScore = scored[0]?.score ?? 0;
    const secondScore = scored[1]?.score ?? 0;
    const margin = topScore - secondScore;
    const confidenceLevel: 'high' | 'moderate' | 'low' =
      topScore >= 0.56 || (topScore >= 0.50 && margin >= 0.025)
        ? 'high'
        : topScore >= 0.47
          ? 'moderate'
          : 'low';

    return {
      query,
      normalizedQuery: normInfo.wasNormalized ? normInfo.normalizedQuery : undefined,
      confidenceLevel,
      detectedScript,
      dimensions,
      nativeDimensions: this.observedNativeDimensions,
      retrievalStrategy: strategy,
      engineMode: effectiveMode,
      modelId: this.modelId,
      latencyMs: Number((performance.now() - start).toFixed(2)),
      results: scored
    };
  }

  public async routeGrievance(
    citizenText: string,
    wardOrDistrict = 'Citizen Helpdesk',
    dimensions: EmbeddingDimensions = 2048,
    saveToQueue = false
  ): Promise<GrievanceRouteResponse> {
    const start = performance.now();
    const { vectors: queryVecs, mode: queryMode } = await this.embedBatchWithMode(
      [citizenText],
      dimensions,
      'grievance-route'
    );

    let deptBase: Map<string, Float32Array> | null = null;
    let ticketBase: Map<string, Float32Array> | null = null;
    let effectiveMode: EngineMode = 'param2-compatible-local';

    if (queryMode === 'param2-live') {
      const [liveDept, liveTickets] = await Promise.all([
        this.getLiveDeptBase(),
        this.getLiveGrievanceBase()
      ]);
      if (liveDept && liveTickets) {
        deptBase = liveDept;
        ticketBase = liveTickets;
        effectiveMode = 'param2-live';
      }
    }

    if (!deptBase || !ticketBase) {
      deptBase = this.getLocalDeptBase();
      ticketBase = this.getLocalGrievanceBase();
      effectiveMode = 'param2-compatible-local';
    }

    const deptMap = this.sliceMap(deptBase, dimensions);
    const ticketMap = this.sliceMap(ticketBase, dimensions);
    const queryVec =
      effectiveMode === queryMode
        ? queryVecs[0]
        : computeLocalIndicEmbedding(citizenText, dimensions);

    const detectedScript = detectScriptLanguage(citizenText);

    const departmentScores = DEPARTMENT_EXEMPLARS.map((dept) => {
      const vec = deptMap.get(dept.id)!;
      return {
        departmentId: dept.id,
        departmentName: dept.name,
        score: Number(cosineSimilarity(queryVec, vec).toFixed(4))
      };
    }).sort((a, b) => b.score - a.score);

    const topDept = DEPARTMENT_EXEMPLARS.find((d) => d.id === departmentScores[0].departmentId)!;

    const duplicateMatches = this.grievanceTickets
      .map((ticket) => {
        const vec = ticketMap.get(ticket.id)!;
        const similarity = Number(cosineSimilarity(queryVec, vec).toFixed(4));
        return {
          ticket,
          similarity,
          isLikelyDuplicate: similarity >= 0.42
        };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 4);

    const ticketId = `GRV-2026-${1100 + this.grievanceTickets.length}`;
    if (saveToQueue) {
      const newTicket: GrievanceTicket = {
        id: ticketId,
        citizenText,
        language: detectedScript.split(' ')[0],
        wardOrDistrict: wardOrDistrict.trim() || 'Citizen Helpdesk',
        submittedAt:
          new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }) + ' IST',
        departmentId: topDept.id,
        departmentName: topDept.name
      };
      this.grievanceTickets.unshift(newTicket);
      this.localGrievanceCache.set(ticketId, computeLocalIndicEmbedding(citizenText, MAX_DIMS));
      if (effectiveMode === 'param2-live') {
        const { vectors: fullVecs, mode: m } =
          dimensions === MAX_DIMS
            ? { vectors: [queryVec], mode: effectiveMode }
            : await this.embedBatchWithMode([citizenText], MAX_DIMS, 'corpus-index');
        if (m === 'param2-live') {
          this.liveGrievanceCache.set(ticketId, fullVecs[0]);
        }
      }
    }

    return {
      ticketId,
      citizenText,
      detectedScript,
      dimensions,
      nativeDimensions: this.observedNativeDimensions,
      engineMode: effectiveMode,
      modelId: this.modelId,
      latencyMs: Number((performance.now() - start).toFixed(2)),
      routedDepartment: {
        id: topDept.id,
        name: topDept.name,
        code: topDept.code,
        slaHours: topDept.slaHours,
        officerRole: topDept.officerRole,
        confidence: departmentScores[0].score
      },
      departmentScores,
      duplicateMatches
    };
  }

  private async getEvalBaseVectors(strategy: RetrievalStrategy): Promise<{
    queryBase: Float32Array[];
    singleBase?: Map<string, Float32Array>;
    multiBase?: {
      anchor: Map<string, Float32Array>;
      detail: Map<string, Float32Array>;
      intent: Map<string, Float32Array>;
    };
    mode: EngineMode;
  }> {
    const queryTexts = EVALUATION_BENCHMARK.map((c) => c.query);

    if (this.isLiveApiConfigured) {
      if (!this.liveEvalQueriesCache) {
        if (!this.evalLiveInFlight) {
          this.evalLiveInFlight = (async () => {
            const { vectors, mode } = await this.embedBatchWithMode(
              queryTexts,
              MAX_DIMS,
              'benchmark-eval'
            );
            if (mode !== 'param2-live') return null;
            this.liveEvalQueriesCache = vectors;
            return vectors;
          })().finally(() => {
            this.evalLiveInFlight = null;
          });
        }
        await this.evalLiveInFlight;
      }

      if (this.liveEvalQueriesCache) {
        if (strategy === 'multi-view') {
          const liveMulti = await this.getLiveCorpusMultiBase();
          if (liveMulti) {
            return {
              queryBase: this.liveEvalQueriesCache,
              multiBase: liveMulti,
              mode: 'param2-live'
            };
          }
        } else {
          const liveSingle = await this.getLiveCorpusSingleBase();
          if (liveSingle) {
            return {
              queryBase: this.liveEvalQueriesCache,
              singleBase: liveSingle,
              mode: 'param2-live'
            };
          }
        }
      }
    }

    const localQueries = queryTexts.map((t) => computeLocalIndicEmbedding(t, MAX_DIMS));
    if (strategy === 'multi-view') {
      return {
        queryBase: localQueries,
        multiBase: this.getLocalCorpusMultiBase(),
        mode: 'param2-compatible-local'
      };
    }
    return {
      queryBase: localQueries,
      singleBase: this.getLocalCorpusSingleBase(),
      mode: 'param2-compatible-local'
    };
  }

  private evaluateAtDimension(
    dimensions: EmbeddingDimensions,
    queryBase: Float32Array[],
    base: {
      singleBase?: Map<string, Float32Array>;
      multiBase?: {
        anchor: Map<string, Float32Array>;
        detail: Map<string, Float32Array>;
        intent: Map<string, Float32Array>;
      };
    }
  ): {
    cases: EvaluationCaseResult[];
    row: MatryoshkaDimensionRow;
  } {
    const sliced = {
      singleMap: base.singleBase ? this.sliceMap(base.singleBase, dimensions) : undefined,
      multiMaps: base.multiBase
        ? {
            anchor: this.sliceMap(base.multiBase.anchor, dimensions),
            detail: this.sliceMap(base.multiBase.detail, dimensions),
            intent: this.sliceMap(base.multiBase.intent, dimensions)
          }
        : undefined
    };
    const queryVecs = queryBase.map((v) => truncateAndNormalize(v, dimensions));

    const cases: EvaluationCaseResult[] = EVALUATION_BENCHMARK.map((testCase, idx) => {
      const qVec = queryVecs[idx];
      const ranked = this.documents
        .map((doc) => ({
          doc,
          score: this.scoreDocument(qVec, doc.id, sliced)
        }))
        .sort((a, b) => b.score - a.score);

      const expectedIdx = ranked.findIndex((r) => r.doc.id === testCase.expectedSchemeId);
      const expectedEntry = ranked[expectedIdx];
      const hardestNegative = ranked.find((r) => r.doc.id !== testCase.expectedSchemeId)!;
      const expectedDoc = this.documents.find((d) => d.id === testCase.expectedSchemeId)!;

      return {
        id: testCase.id,
        query: testCase.query,
        queryLanguage: testCase.queryLanguage,
        expectedSchemeId: testCase.expectedSchemeId,
        expectedSchemeTitle: expectedDoc.title,
        expectedDocLanguage: expectedDoc.documentLanguage,
        topPredictedId: ranked[0].doc.id,
        topPredictedTitle: ranked[0].doc.title,
        expectedRank: expectedIdx + 1,
        topScore: Number(ranked[0].score.toFixed(4)),
        expectedScore: Number(expectedEntry.score.toFixed(4)),
        hardestNegativeScore: Number(hardestNegative.score.toFixed(4)),
        margin: Number((expectedEntry.score - hardestNegative.score).toFixed(4)),
        hitAt1: expectedIdx === 0,
        hitAt3: expectedIdx >= 0 && expectedIdx < 3
      };
    });

    const total = cases.length;
    const hit1Count = cases.filter((c) => c.hitAt1).length;
    const hit3Count = cases.filter((c) => c.hitAt3).length;
    const mrr = cases.reduce((acc, c) => acc + 1 / c.expectedRank, 0) / total;
    const avgMargin = cases.reduce((acc, c) => acc + c.margin, 0) / total;
    const meanPositiveScore = cases.reduce((acc, c) => acc + c.expectedScore, 0) / total;
    const effectiveDimensions = Math.min(dimensions, this.observedNativeDimensions);
    const ratio = this.observedNativeDimensions / effectiveDimensions;

    return {
      cases,
      row: {
        dimensions,
        effectiveDimensions,
        bytesPerVectorFloat32: effectiveDimensions * 4,
        bytesPerVectorInt8: effectiveDimensions,
        compressionRatio: `${ratio % 1 === 0 ? ratio.toFixed(0) : ratio.toFixed(1)}x`,
        recallAt1: Number(((hit1Count / total) * 100).toFixed(1)),
        recallAt3: Number(((hit3Count / total) * 100).toFixed(1)),
        mrr: Number(mrr.toFixed(4)),
        avgMargin: Number(avgMargin.toFixed(4)),
        meanPositiveScore: Number(meanPositiveScore.toFixed(4))
      }
    };
  }

  public async runEvaluation(
    dimensions: EmbeddingDimensions = 2048,
    strategy: RetrievalStrategy = 'multi-view'
  ): Promise<EvaluationSummary> {
    const start = performance.now();
    const { queryBase, singleBase, multiBase, mode } = await this.getEvalBaseVectors(strategy);
    const { cases, row } = this.evaluateAtDimension(dimensions, queryBase, { singleBase, multiBase });

    return {
      dimensions,
      nativeDimensions: this.observedNativeDimensions,
      retrievalStrategy: strategy,
      engineMode: mode,
      modelId: this.modelId,
      totalCases: cases.length,
      recallAt1: row.recallAt1,
      recallAt3: row.recallAt3,
      mrr: row.mrr,
      avgMargin: row.avgMargin,
      latencyMs: Number((performance.now() - start).toFixed(2)),
      cases
    };
  }

  public async runMatryoshkaComparison(
    strategy: RetrievalStrategy = 'multi-view',
    compareDim: EmbeddingDimensions = 2048
  ): Promise<MatryoshkaComparisonResponse> {
    const start = performance.now();
    const [activeEval, singleEval, multiEval] = await Promise.all([
      this.getEvalBaseVectors(strategy),
      this.getEvalBaseVectors('single-vector'),
      this.getEvalBaseVectors('multi-view')
    ]);

    const allDims: EmbeddingDimensions[] = [2048, 1024, 512, 256];
    const activeDims = allDims.filter((d) => d <= this.observedNativeDimensions);
    const rows = (activeDims.length > 0 ? activeDims : [256 as EmbeddingDimensions]).map(
      (dim) =>
        this.evaluateAtDimension(dim, activeEval.queryBase, {
          singleBase: activeEval.singleBase,
          multiBase: activeEval.multiBase
        }).row
    );

    const singleRow = this.evaluateAtDimension(compareDim, singleEval.queryBase, {
      singleBase: singleEval.singleBase
    }).row;
    const multiRow = this.evaluateAtDimension(compareDim, multiEval.queryBase, {
      multiBase: multiEval.multiBase
    }).row;

    const strategyComparison: StrategyComparisonSummary = {
      dimensions: compareDim,
      singleVector: {
        recallAt1: singleRow.recallAt1,
        recallAt3: singleRow.recallAt3,
        mrr: singleRow.mrr,
        avgMargin: singleRow.avgMargin
      },
      multiView: {
        recallAt1: multiRow.recallAt1,
        recallAt3: multiRow.recallAt3,
        mrr: multiRow.mrr,
        avgMargin: multiRow.avgMargin
      },
      deltaRecallAt1: Number((multiRow.recallAt1 - singleRow.recallAt1).toFixed(1)),
      deltaMrr: Number((multiRow.mrr - singleRow.mrr).toFixed(4)),
      deltaMargin: Number((multiRow.avgMargin - singleRow.avgMargin).toFixed(4))
    };

    return {
      engineMode: activeEval.mode,
      modelId: this.modelId,
      nativeDimensions: this.observedNativeDimensions,
      retrievalStrategy: strategy,
      totalCases: EVALUATION_BENCHMARK.length,
      corpusCount: this.documents.length,
      latencyMs: Number((performance.now() - start).toFixed(2)),
      rows,
      strategyComparison
    };
  }

  public getGrievanceTickets(): GrievanceTicket[] {
    return this.grievanceTickets;
  }

  public getModelCallLogs(): ModelCallLogEntry[] {
    return this.callLogs;
  }
}

export const param2Service = new Param2EmbeddingService();
