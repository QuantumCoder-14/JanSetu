import type { CivicDocument, SchemeCategory } from '../types/civic.ts';
import type { IndianLangCode } from './indianLanguages.ts';

export type SchemeDomainKey =
  | 'crop-insurance'
  | 'farmer-income-mandi'
  | 'agri-credit-irrigation'
  | 'soil-livestock-horticulture'
  | 'hospital-insurance'
  | 'medicines-screening-dialysis'
  | 'maternal-child-nutrition'
  | 'scholarships-schooling'
  | 'education-loan-coaching'
  | 'msme-vendor-credit'
  | 'artisan-skills-jobs'
  | 'housing-shelter'
  | 'solar-power-lpg'
  | 'water-sanitation-land'
  | 'girl-child-women-safety'
  | 'pension-worker-insurance'
  | 'legal-aid-courts'
  | 'rti-consumer-cyber-labour';

interface LanguagePack {
  langNameNative: string;
  labels: {
    verbatimHeading: string;
    translatedHeading: string;
    benefitHeading: string;
    eligibilityHeading: string;
    documentsHeading: string;
    authorityLabel: string;
    helplineLabel: string;
    languageSelectLabel: string;
    nativeMatchNote: string;
  };
  categories: Record<SchemeCategory, string>;
  domains: Record<SchemeDomainKey, string>;
  docsGlossary: Array<[RegExp, string]>;
  eligibilityGlossary: Array<[RegExp, string]>;
  passageTemplate: (params: {
    title: string;
    regionalTitle: string;
    category: string;
    authority: string;
    domainSummary: string;
    highlights: string;
    helpline: string;
  }) => string;
}

export function classifySchemeDomain(doc: CivicDocument): SchemeDomainKey {
  const hay = `${doc.id} ${doc.title} ${doc.benefitSummary}`.toLowerCase();

  if (doc.category === 'Agriculture & Farmers') {
    if (/fasal|bima|insurance|rwbcis|weather/.test(hay)) return 'crop-insurance';
    if (/kcc|credit|kusum|sinchayee|drip|sprinkler|irrigation|pump/.test(hay)) return 'agri-credit-irrigation';
    if (/soil|pest|dairy|gokul|livestock|matsya|fish|organic|pkvy|beekeeping|honey|bamboo|horticulture/.test(hay)) {
      return 'soil-livestock-horticulture';
    }
    return 'farmer-income-mandi';
  }

  if (doc.category === 'Healthcare & Insurance') {
    if (/janani|jsy|maternal|delivery|vaccine|indradhanush|poshan|anganwadi|bal swasthya|rbsk/.test(hay)) {
      return 'maternal-child-nutrition';
    }
    if (/aushadhi|generic|dialysis|nikshay|tb|abhim|arogya mandir|screening/.test(hay)) {
      return 'medicines-screening-dialysis';
    }
    return 'hospital-insurance';
  }

  if (doc.category === 'Education & Scholarships') {
    if (/loan|vidyalaxmi|coaching|shreshta|dace|upsc|jee|neet/.test(hay)) {
      return 'education-loan-coaching';
    }
    return 'scholarships-schooling';
  }

  if (doc.category === 'Livelihood & MSME') {
    if (/mudra|svanidhi|vendor|pmegp|stand-up|cgtmse|startup|seed fund|nrlm|shg|lakhpati/.test(hay)) {
      return 'msme-vendor-credit';
    }
    return 'artisan-skills-jobs';
  }

  if (doc.category === 'Housing & Urban Civic') {
    if (/awas|pmay|shelter|homeless|nulm/.test(hay)) return 'housing-shelter';
    if (/solar|surya|bijli|electricity|saubhagya|ujjwala|lpg|gas/.test(hay)) return 'solar-power-lpg';
    return 'water-sanitation-land';
  }

  if (doc.category === 'Women & Social Security') {
    if (/sukanya|girl|ladli|mahila|sakhi|matru|vatsalya|orphan/.test(hay)) {
      return 'girl-child-women-safety';
    }
    return 'pension-worker-insurance';
  }

  // Legal Aid & Rights
  if (/nalsa|tele-law|nyaya|lok adalat|gram nyayalaya|legal/.test(hay)) {
    return 'legal-aid-courts';
  }
  return 'rti-consumer-cyber-labour';
}

function extractKeyHighlights(doc: CivicDocument): string {
  const matches = doc.benefitSummary.match(/(?:₹\s?[\d,.]+(?:\s?(?:lakh|crore|L|Cr|\/yr|\/month))?|[\d,.]+%|[\d,]+\s?(?:units|days|hours|installments))/gi);
  if (!matches || matches.length === 0) return '';
  return Array.from(new Set(matches.slice(0, 4))).join(' · ');
}

function translateTermByGlossary(text: string, glossary: Array<[RegExp, string]>): string {
  const matched: string[] = [];
  for (const [pattern, translation] of glossary) {
    if (pattern.test(text) && !matched.includes(translation)) {
      matched.push(translation);
    }
  }
  if (matched.length > 0) {
    return `${matched.join(' / ')} (${text})`;
  }
  return text;
}

const COMMON_DOCS_EN_HI: Array<[RegExp, string]> = [
  [/aadhaar/i, 'आधार कार्ड'],
  [/bank passbook|bank account|ifsc/i, 'बैंक पासबुक / खाता'],
  [/ration card/i, 'राशन कार्ड'],
  [/land|khatauni|7-12|patta|jamabandi|farm survey/i, 'भूमि अभिलेख / खतौनी'],
  [/income/i, 'आय प्रमाण पत्र'],
  [/caste|sc\/st|obc/i, 'जाति प्रमाण पत्र'],
  [/domicile|residence|address/i, 'निवास / पता प्रमाण'],
  [/photo/i, 'पासपोर्ट फोटो'],
  [/mobile/i, 'मोबाइल नंबर'],
  [/voter/i, 'मतदाता पहचान पत्र'],
  [/pan card/i, 'पैन कार्ड'],
  [/bpl|antyodaya/i, 'बीपीएल / अंत्योदय कार्ड'],
  [/birth|age/i, 'जन्म / आयु प्रमाण पत्र'],
  [/disability|udid/i, 'दिव्यांगता / यूडीआईडी प्रमाण पत्र'],
  [/school|college|admission|marksheet|bonafide/i, 'शैक्षणिक / कॉलेज प्रमाण पत्र'],
  [/fee/i, 'शुल्क रसीद / संरचना'],
  [/business|dpr|project/i, 'व्यवसाय / परियोजना विवरण'],
  [/electricity|bill/i, 'बिजली बिल'],
  [/shram|uan/i, 'ई-श्रम / यूएएन कार्ड'],
  [/medical|prescription|doctor|hospital/i, 'चिकित्सा / डॉक्टर रिपोर्ट']
];

const COMMON_ELIGIBILITY_HI: Array<[RegExp, string]> = [
  [/farmer|cultivator|sharecropper|tenant/i, 'किसान, बटाईदार और भूमिधारक कृषक परिवार पात्र हैं'],
  [/student|class|college|school|girl|merit/i, 'पात्र विद्यार्थी एवं छात्र-छात्राएँ आवेदन कर सकते हैं'],
  [/women|woman|widow|mother|pregnant|lactating/i, 'महिलाएँ, माताएँ और महिला स्वयं सहायता समूह पात्र हैं'],
  [/senior|60\+|70\+|old age|pension/i, 'वरिष्ठ नागरिक एवं वृद्धजन पात्र हैं'],
  [/worker|labour|unorganized|vendor|artisan/i, 'असंगठित कामगार, स्ट्रीट वेंडर और कारीगर पात्र हैं'],
  [/msme|enterprise|entrepreneur|business|shg/i, 'सूक्ष्म उद्यमी, कारीगर और स्व-रोजगार आवेदक पात्र हैं'],
  [/bpl|ews|low income|family|household|poor/i, 'पात्र परिवार एवं आर्थिक रूप से कमजोर वर्ग शामिल हैं'],
  [/aadhaar|kyc|bank/i, 'आधार लिंक्ड बैंक खाता व ई-केवाईसी आवश्यक है']
];

const LANGUAGE_PACKS: Record<IndianLangCode, LanguagePack> = {
  en: {
    langNameNative: 'English',
    labels: {
      verbatimHeading: 'Retrieved Official Passage (Verbatim)',
      translatedHeading: 'Translated & Structured Official Summary',
      benefitHeading: 'Primary Benefit',
      eligibilityHeading: 'Eligibility Criteria',
      documentsHeading: 'Required Documents',
      authorityLabel: 'Issuing Authority',
      helplineLabel: 'Helpline',
      languageSelectLabel: 'Inspect Translation In',
      nativeMatchNote: 'Official passage originally stored in English'
    },
    categories: {
      'Agriculture & Farmers': 'Agriculture & Farmers',
      'Healthcare & Insurance': 'Healthcare & Insurance',
      'Education & Scholarships': 'Education & Scholarships',
      'Livelihood & MSME': 'Livelihood & MSME',
      'Housing & Urban Civic': 'Housing & Urban Civic',
      'Women & Social Security': 'Women & Social Security',
      'Legal Aid & Rights': 'Legal Aid & Rights'
    },
    domains: {
      'crop-insurance': 'Provides official weather-risk and natural-calamity crop insurance protection with direct claim settlement.',
      'farmer-income-mandi': 'Delivers direct income support, MSP procurement access, or transparent digital mandi sale benefits to cultivators.',
      'agri-credit-irrigation': 'Provides low-interest working capital credit, solar pumps, or micro-irrigation subsidies for farms.',
      'soil-livestock-horticulture': 'Supports soil nutrient testing, organic farming, dairy, fisheries, beekeeping, or horticulture livelihoods.',
      'hospital-insurance': 'Provides cashless secondary and tertiary hospitalization, surgery, and critical illness coverage.',
      'medicines-screening-dialysis': 'Offers subsidized generic medicines, free primary screening, dialysis, or TB nutrition treatment.',
      'maternal-child-nutrition': 'Supports safe hospital delivery, child immunization, maternal nutrition, and pediatric treatment.',
      'scholarships-schooling': 'Provides school and college scholarships, residential boarding, or mid-day nutrition for students.',
      'education-loan-coaching': 'Offers collateral-free higher education loans, interest subsidies, or free competitive exam coaching.',
      'msme-vendor-credit': 'Provides collateral-free micro-business loans, margin money subsidies, or working capital for vendors and MSMEs.',
      'artisan-skills-jobs': 'Supports traditional artisans with toolkits, skill training, apprenticeships, and formal job placement.',
      'housing-shelter': 'Provides financial assistance or interest subsidy for building pucca houses and urban citizen shelters.',
      'solar-power-lpg': 'Subsidizes rooftop solar panels, household electricity connections, or clean LPG cooking fuel.',
      'water-sanitation-land': 'Delivers household tap water, sanitation grants, groundwater recharge, and village property records.',
      'girl-child-women-safety': 'Supports girl-child education savings, maternity cash benefits, crisis shelter, and women empowerment.',
      'pension-worker-insurance': 'Provides guaranteed monthly old-age/widow pensions, accidental cover, and worker social security.',
      'legal-aid-courts': 'Guarantees free advocates, Lok Adalat dispute resolution, and doorstep mobile rural courts.',
      'rti-consumer-cyber-labour': 'Protects citizen rights via RTI, consumer redressal, cyber fraud recovery, RERA, and labour wage support.'
    },
    docsGlossary: [],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) falls under ${category}, administered by ${authority}. ${domainSummary}${highlights ? ` Key figures: ${highlights}.` : ''} Official citizen helpline: ${helpline}.`
  },

  hi: {
    langNameNative: 'हिन्दी',
    labels: {
      verbatimHeading: 'मूल आधिकारिक विवरण (यथावत)',
      translatedHeading: 'हिन्दी अनुवादित आधिकारिक विवरण',
      benefitHeading: 'प्रमुख लाभ',
      eligibilityHeading: 'पात्रता मानदंड',
      documentsHeading: 'आवश्यक दस्तावेज़',
      authorityLabel: 'संबद्ध विभाग / मंत्रालय',
      helplineLabel: 'हेल्पलाइन',
      languageSelectLabel: 'अनुवाद भाषा चुनें',
      nativeMatchNote: 'मूल दस्तावेज़ पहले से हिन्दी में उपलब्ध है'
    },
    categories: {
      'Agriculture & Farmers': 'कृषि एवं किसान कल्याण',
      'Healthcare & Insurance': 'स्वास्थ्य एवं चिकित्सा बीमा',
      'Education & Scholarships': 'शिक्षा एवं छात्रवृत्ति',
      'Livelihood & MSME': 'रोजगार, कौशल एवं एमएसएमई',
      'Housing & Urban Civic': 'आवास, ऊर्जा एवं नागरिक सेवाएँ',
      'Women & Social Security': 'महिला, बाल एवं सामाजिक सुरक्षा',
      'Legal Aid & Rights': 'विधिक सहायता एवं नागरिक अधिकार'
    },
    domains: {
      'crop-insurance': 'प्राकृतिक आपदा, बेमौसम बारिश, ओलावृष्टि, बाढ़ और सूखे से फसल नुकसान पर बीमा सुरक्षा व सीधे बैंक खाते में मुआवजा प्रदान करता है।',
      'farmer-income-mandi': 'किसानों को सीधी आर्थिक सहायता, न्यूनतम समर्थन मूल्य और पारदर्शी डिजिटल मंडी बिक्री की सुविधा देता है।',
      'agri-credit-irrigation': 'खेती के लिए कम ब्याज दर पर कृषि ऋण, सोलर सिंचाई पंप और सूक्ष्म सिंचाई उपकरणों पर सरकारी सब्सिडी प्रदान करता है।',
      'soil-livestock-horticulture': 'निःशुल्क मृदा परीक्षण, जैविक खेती, डेयरी पशुपालन, मत्स्य पालन, मधुमक्खी पालन और बागवानी के लिए सहायता देता है।',
      'hospital-insurance': 'अस्पताल में भर्ती, हृदय, घुटने व कैंसर जैसी गंभीर बीमारियों के कैशलेस ऑपरेशन और मुफ्त इलाज की सुविधा प्रदान करता है।',
      'medicines-screening-dialysis': 'सस्ती जेनेरिक दवाइयाँ, निःशुल्क स्वास्थ्य जाँच, किडनी डायलिसिस और टीबी पोषण व उपचार सहायता उपलब्ध कराता है।',
      'maternal-child-nutrition': 'सुरक्षित प्रसव, गर्भवती महिलाओं के पोषण, बच्चों के पूर्ण टीकाकरण और बाल शल्य चिकित्सा की निःशुल्क सुविधा देता है।',
      'scholarships-schooling': 'स्कूल व कॉलेज विद्यार्थियों को छात्रवृत्ति, निःशुल्क आवासीय शिक्षा और मध्याह्न पोषण आहार प्रदान करता है।',
      'education-loan-coaching': 'उच्च शिक्षा के लिए बिना गारंटी शिक्षा ऋण, ब्याज सब्सिडी और प्रतियोगी परीक्षाओं की निःशुल्क कोचिंग उपलब्ध कराता है।',
      'msme-vendor-credit': 'छोटे व्यापारियों, स्ट्रीट वेंडरों, स्वयं सहायता समूहों और नए उद्यमों को बिना गारंटी कम ब्याज ऋण व सब्सिडी देता है।',
      'artisan-skills-jobs': 'पारंपरिक कारीगरों को आधुनिक टूलकिट, व्यावसायिक कौशल प्रशिक्षण, अप्रेंटिसशिप और रोजगार के अवसर प्रदान करता है।',
      'housing-shelter': 'कच्चे मकान की जगह पक्का घर बनाने के लिए आवास अनुदान, गृह ऋण ब्याज सब्सिडी और शहरी आश्रय गृह प्रदान करता है।',
      'solar-power-lpg': 'छत पर सोलर पैनल लगाने, मुफ्त घरेलू बिजली और उज्ज्वला मुफ्त रसोई गैस सिलेंडर पर सब्सिडी प्रदान करता है।',
      'water-sanitation-land': 'हर घर नल से स्वच्छ जल, शौचालय निर्माण अनुदान, भूजल संरक्षण और ग्रामीण संपत्ति स्वामित्व कार्ड उपलब्ध कराता है।',
      'girl-child-women-safety': 'बेटियों की उच्च शिक्षा बचत, मातृत्व नकद सहायता, संकट आश्रय केंद्र और महिला सशक्तिकरण को बढ़ावा देता है।',
      'pension-worker-insurance': 'वृद्धजनों, विधवाओं, दिव्यांगों और असंगठित श्रमिकों को मासिक पेंशन, दुर्घटना बीमा और सामाजिक सुरक्षा प्रदान करता है।',
      'legal-aid-courts': 'गरीब नागरिकों, महिलाओं और श्रमिकों को मुफ्त सरकारी वकील, लोक अदालत और ग्राम न्यायालय द्वारा त्वरित न्याय दिलाता है।',
      'rti-consumer-cyber-labour': 'सूचना के अधिकार (आरटीआई), उपभोक्ता शिकायत, साइबर फ्रॉड बचाव, रेरा सुरक्षा और वेतन-पीएफ विवाद समाधान में मदद करता है।'
    },
    docsGlossary: COMMON_DOCS_EN_HI,
    eligibilityGlossary: COMMON_ELIGIBILITY_HI,
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) — ${category} श्रेणी की आधिकारिक योजना है (${authority})। यह योजना ${domainSummary}${highlights ? ` मुख्य आंकड़े: ${highlights}।` : ''} आधिकारिक हेल्पलाइन: ${helpline}।`
  },

  bn: {
    langNameNative: 'বাংলা',
    labels: {
      verbatimHeading: 'মূল সরকারি নথি (হুবহু)',
      translatedHeading: 'বাংলা অনুবাদিত সরকারি বিবরণ',
      benefitHeading: 'মূল সুবিধা',
      eligibilityHeading: 'যোগ্যতার শর্তাবলী',
      documentsHeading: 'প্রয়োজনীয় নথিপত্র',
      authorityLabel: 'দপ্তর / মন্ত্রণালয়',
      helplineLabel: 'হেল্পলাইন',
      languageSelectLabel: 'অনুবাদের ভাষা বাছুন',
      nativeMatchNote: 'মূল নথিটি ইতিমধ্যেই বাংলায় সংরক্ষিত'
    },
    categories: {
      'Agriculture & Farmers': 'কৃষি ও কৃষক কল্যাণ',
      'Healthcare & Insurance': 'স্বাস্থ্য ও চিকিৎসা বিমা',
      'Education & Scholarships': 'শিক্ষা ও বৃত্তি',
      'Livelihood & MSME': 'জীবিকা, দক্ষতা ও ক্ষুদ্র শিল্প',
      'Housing & Urban Civic': 'আবাসন, জ্বালানি ও নাগরিক পরিষেবা',
      'Women & Social Security': 'নারী, শিশু ও সামাজিক সুরক্ষা',
      'Legal Aid & Rights': 'আইনি সহায়তা ও নাগরিক অধিকার'
    },
    domains: {
      'crop-insurance': 'অকাল বৃষ্টি, শিলাবৃষ্টি, বন্যা ও খরায় ফসলের ক্ষতির বিরুদ্ধে সম্পূর্ণ ফসল বিমা সুরক্ষা এবং সরাসরি ব্যাংক অ্যাকাউন্টে ক্ষতিপূরণ প্রদান করে।',
      'farmer-income-mandi': 'কৃষকদের সরাসরি আর্থিক সহায়তা, ন্যূনতম সহায়ক মূল্য এবং ডিজিটাল মান্ডি বিক্রয়ের সুবিধা দেয়।',
      'agri-credit-irrigation': 'কম সুদে কৃষি ঋণ, সোলার সেচ পাম্প এবং ড্রিপ সেচ ব্যবস্থার জন্য সরকারি ভর্তুকি প্রদান করে।',
      'soil-livestock-horticulture': 'বিনামূল্যে মাটি পরীক্ষা, জৈব চাষ, দুগ্ধ খামার, মৎস্য চাষ, মৌমাছি পালন ও উদ্যানপালনে সহায়তা করে।',
      'hospital-insurance': 'হাসপাতালে ভর্তি, হার্ট ও হাঁটুর অস্ত্রোপচার এবং গুরুতর অসুস্থতায় নগদহীন বিনামূল্যে চিকিৎসা কভার দেয়।',
      'medicines-screening-dialysis': 'স্বল্প মূল্যে জেনেরিক ওষুধ, বিনামূল্যে স্বাস্থ্য পরীক্ষা, কিডনি ডায়ালাইসিস ও টিবি পুষ্টি সহায়তা প্রদান করে।',
      'maternal-child-nutrition': 'নিরাপদ প্রসব, গর্ভবতী মায়েদের পুষ্টি, শিশু টিকাদান এবং বিনামূল্যে শিশু চিকিৎসার সুবিধা দেয়।',
      'scholarships-schooling': 'স্কুল ও কলেজের ছাত্রছাত্রীদের শিক্ষাবৃত্তি, বিনামূল্যে আবাসিক শিক্ষা এবং মধ্যাহ্নভোজন পুষ্টি সহায়তা দেয়।',
      'education-loan-coaching': 'জামানত ছাড়াই উচ্চশিক্ষার ঋণ, সুদে ভর্তুকি এবং প্রতিযোগিতামূলক পরীক্ষার বিনামূল্যে কোচিং প্রদান করে।',
      'msme-vendor-credit': 'ছোট দোকানদার, হকার, স্বনির্ভর গোষ্ঠী ও নতুন ব্যবসার জন্য জামানত ছাড়া কম সুদে ঋণ ও ভর্তুকি দেয়।',
      'artisan-skills-jobs': 'হস্তশিল্পী ও কারিগরদের টুলকিট, কারিগরি দক্ষতা প্রশিক্ষণ, অ্যাপ্রেন্টিসশিপ ও চাকরির সুযোগ করে দেয়।',
      'housing-shelter': 'কাঁচা বাড়ির বদলে পাকা বাড়ি নির্মাণে অনুদান, গৃহঋণ সুদ ভর্তুকি এবং শহরের আশ্রয়স্থল প্রদান করে।',
      'solar-power-lpg': 'বাড়ির ছাদে সোলার প্যানেল, বিনামূল্যে বিদ্যুৎ সংযোগ এবং উজ্জ্বলা বিনামূল্যে এলপিজি গ্যাস সংযোগে ভর্তুকি দেয়।',
      'water-sanitation-land': 'প্রতি ঘরে নলের মাধ্যমে বিশুদ্ধ পানীয় জল, শৌচালয় অনুদান ও গ্রামীণ সম্পত্তি কার্ড সরবরাহ করে।',
      'girl-child-women-safety': 'কন্যাসন্তানের উচ্চশিক্ষা সঞ্চয়, মাতৃত্বকালীন নগদ সহায়তা এবং নারীর সুরক্ষা ও ক্ষমতায়নে সহায়তা করে।',
      'pension-worker-insurance': 'প্রবীণ নাগরিক, বিধবা, প্রতিবন্ধী এবং অসংগঠিত শ্রমিকদের মাসিক পেনশন ও দুর্ঘটনা বিমা সুরক্ষা দেয়।',
      'legal-aid-courts': 'দরিদ্র ও প্রান্তিক নাগরিকদের বিনামূল্যে আইনজীবী, লোক আদালত ও গ্রাম আদালতের মাধ্যমে দ্রুত ন্যায়বিচার দেয়।',
      'rti-consumer-cyber-labour': 'তথ্যের অধিকার (RTI), ভোক্তা সুরক্ষা, সাইবার জালিয়াতি প্রতিরোধ এবং শ্রম ও পিএফ সমস্যা সমাধানে সহায়তা করে।'
    },
    docsGlossary: [
      [/aadhaar/i, 'আধার কার্ড'],
      [/bank/i, 'ব্যাংক পাসবই'],
      [/ration/i, 'রেশন কার্ড'],
      [/land|khatauni|patta/i, 'জমির দলিল / পর্চা'],
      [/income/i, 'আয়ের শংসাপত্র'],
      [/caste/i, 'জাতি শংসাপত্র'],
      [/photo/i, 'পাসপোর্ট ছবি'],
      [/mobile/i, 'মোবাইল নম্বর']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) হলো ${category} বিভাগের একটি সরকারি প্রকল্প (${authority})। এই প্রকল্পটি ${domainSummary}${highlights ? ` প্রধান তথ্য: ${highlights}।` : ''} হেল্পলাইন নম্বর: ${helpline}।`
  },

  mr: {
    langNameNative: 'मराठी',
    labels: {
      verbatimHeading: 'मूळ अधिकृत दस्तऐवज (जसाच्या तसा)',
      translatedHeading: 'मराठी अनुवादित अधिकृत माहिती',
      benefitHeading: 'मुख्य लाभ',
      eligibilityHeading: 'पात्रता अटी',
      documentsHeading: 'आवश्यक कागदपत्रे',
      authorityLabel: 'संबंधित विभाग / मंत्रालय',
      helplineLabel: 'हेल्पलाइन',
      languageSelectLabel: 'भाषांतर भाषा निवडा',
      nativeMatchNote: 'मूळ दस्तऐवज आधीपासून मराठीत आहे'
    },
    categories: {
      'Agriculture & Farmers': 'कृषी व शेतकरी कल्याण',
      'Healthcare & Insurance': 'आरोग्य व वैद्यकीय विमा',
      'Education & Scholarships': 'शिक्षण व शिष्यवृत्ती',
      'Livelihood & MSME': 'उपजीविका, कौशल्य व लघुउद्योग',
      'Housing & Urban Civic': 'गृहनिर्माण, ऊर्जा व नागरी सेवा',
      'Women & Social Security': 'महिला, बाल व सामाजिक सुरक्षा',
      'Legal Aid & Rights': 'कायदेशीर मदत व नागरी हक्क'
    },
    domains: {
      'crop-insurance': 'अवकाळी पाऊस, गारपीट, पूर व दुष्काळामुळे झालेल्या पीक नुकसानीस विमा संरक्षण आणि थेट बँक खात्यात नुकसानभरपाई देते.',
      'farmer-income-mandi': 'शेतकऱ्यांना थेट आर्थिक मदत, हमीभाव खरेदी आणि डिजिटल बाजार समितीची सुविधा उपलब्ध करून देते.',
      'agri-credit-irrigation': 'शेतकऱ्यांना अल्प व्याजदरात पीक कर्ज, सौर कृषी पंप आणि ठिबक सिंचनासाठी अनुदान देते.',
      'soil-livestock-horticulture': 'मोफत माती परीक्षण, सेंद्रिय शेती, दुग्धव्यवसाय, मत्स्यपालन, मधमाशी पालन आणि फलोत्पादनास सहाय्य करते.',
      'hospital-insurance': 'हृदय, गुडघ्याची शस्त्रक्रिया, कर्करोग आणि रुग्णालयातील उपचारांसाठी कॅशलेस मोफत आरोग्य विमा कवच देते.',
      'medicines-screening-dialysis': 'स्वस्त जेनेरिक औषधे, मोफत आरोग्य तपासणी, डायलिसिस आणि क्षयरोग पोषण व उपचार सहाय्य प्रदान करते.',
      'maternal-child-nutrition': 'सुरक्षित प्रसूती, माता पोषण, बाल लसीकरण आणि लहान मुलांच्या मोफत उपचारासाठी मदत करते.',
      'scholarships-schooling': 'शालेय व महाविद्यालयीन विद्यार्थ्यांना शिष्यवृत्ती, निवासी शिक्षण आणि मध्यान्ह पोषण आहार देते.',
      'education-loan-coaching': 'उच्च शिक्षणासाठी विनातारण शैक्षणिक कर्ज, व्याज अनुदान आणि स्पर्धा परीक्षांचे मोफत प्रशिक्षण देते.',
      'msme-vendor-credit': 'लघुउद्योग, पथारी विक्रेते, बचत गट आणि नवउद्योजकांना तारणाशिवाय कर्ज व भांडवली अनुदान देते.',
      'artisan-skills-jobs': 'पारंपारिक कारागिरांना अवजार संच, कौशल्य प्रशिक्षण, शिकाऊ उमेदवारी आणि रोजगार संधी देते.',
      'housing-shelter': 'पक्क्या घराच्या बांधकामासाठी अनुदान, गृहकर्ज व्याज सवलत आणि शहरी निवारा केंद्रे उपलब्ध करून देते.',
      'solar-power-lpg': 'घराच्या छतावर सौर ऊर्जा प्रकल्प, मोफत वीज आणि उज्ज्वला मोफत गॅस जोडणीसाठी अनुदान देते.',
      'water-sanitation-land': 'घरोघरी नळाद्वारे शुद्ध पाणी, शौचालय अनुदान, जलसंधारण आणि गावठाण प्रॉपर्टी कार्ड देते.',
      'girl-child-women-safety': 'मुलींच्या शिक्षणासाठी बचत, मातृत्व आर्थिक मदत, सखी संकट निवारण केंद्र आणि महिला सक्षमीकरण करते.',
      'pension-worker-insurance': 'ज्येष्ठ नागरिक, विधवा, दिव्यांग आणि असंघटित कामगारांना मासिक निवृत्तीवेतन व अपघात विमा सुरक्षा देते.',
      'legal-aid-courts': 'गरिबांना मोफत वकील, लोक अदालत आणि ग्राम न्यायालयाद्वारे जलद कायदेशीर न्याय मिळवून देते.',
      'rti-consumer-cyber-labour': 'माहितीचा अधिकार (RTI), ग्राहक तक्रार, सायबर फसवणूक मदत (१९३०) आणि कामगार वेतन-पीएफ निवारण करते.'
    },
    docsGlossary: COMMON_DOCS_EN_HI,
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) ही ${category} विभागाची अधिकृत योजना आहे (${authority}). ही योजना ${domainSummary}${highlights ? ` प्रमुख लाभ: ${highlights}.` : ''} हेल्पलाइन क्रमांक: ${helpline}.`
  },

  te: {
    langNameNative: 'తెలుగు',
    labels: {
      verbatimHeading: 'అసలు అధికారిక వివరణ (యథాతథంగా)',
      translatedHeading: 'తెలుగు అనువాద అధికారిక సమాచారం',
      benefitHeading: 'ప్రధాన ప్రయోజనం',
      eligibilityHeading: 'అర్హత ప్రమాణాలు',
      documentsHeading: 'అవసరమైన పత్రాలు',
      authorityLabel: 'విభాగం / మంత్రిత్వ శాఖ',
      helplineLabel: 'హెల్ప్‌లైన్',
      languageSelectLabel: 'అనువాద భాష ఎంచుకోండి',
      nativeMatchNote: 'అసలు పత్రం ఇప్పటికే తెలుగులో ఉంది'
    },
    categories: {
      'Agriculture & Farmers': 'వ్యవసాయం & రైతు సంక్షేమం',
      'Healthcare & Insurance': 'ఆరోగ్యం & వైద్య బీమా',
      'Education & Scholarships': 'విద్య & ఉపకార వేతనాలు',
      'Livelihood & MSME': 'జీవనోపాధి, నైపుణ్యాలు & MSME',
      'Housing & Urban Civic': 'గృహనిర్మాణం, విద్యుత్ & పౌర సేవలు',
      'Women & Social Security': 'మహిళా, శిశు & సామాజిక భద్రత',
      'Legal Aid & Rights': 'ఉచిత న్యాయ సహాయం & పౌర హక్కులు'
    },
    domains: {
      'crop-insurance': 'అకాల వర్షాలు, వడగళ్ళు, వరదలు మరియు కరువు వల్ల పంట నష్టానికి పూర్తి పంట బీమా రక్షణ మరియు నేరుగా బ్యాంకు ఖాతాలో పరిహారం అందిస్తుంది.',
      'farmer-income-mandi': 'రైతులకు నేరుగా ఆర్థిక సహాయం, మద్దతు ధర కొనుగోలు మరియు పారదర్శక ఆన్‌లైన్ మార్కెట్ సదుపాయం కల్పిస్తుంది.',
      'agri-credit-irrigation': 'విత్తనాలు, ఎరువుల కోసం తక్కువ వడ్డీకి వ్యవసాయ రుణం, సోలార్ పంపులు మరియు సూక్ష్మ నీటిపారుదల సబ్సిడీ ఇస్తుంది.',
      'soil-livestock-horticulture': 'ఉచిత మట్టి పరీక్ష, సేంద్రియ వ్యవసాయం, పాడి పరిశ్రమ, మత్స్యకార, తేనెటీగల పెంపకం మరియు ఉద్యానవన అభివృద్ధికి తోడ్పడుతుంది.',
      'hospital-insurance': 'ఆసుపత్రిలో చేరిక, గుండె, మోకాలి శస్త్రచికిత్సలు మరియు తీవ్రమైన వ్యాధులకు నగదు రహిత ఉచిత వైద్య బీమా కవర్ అందిస్తుంది.',
      'medicines-screening-dialysis': 'తక్కువ ధరకే జెనరిక్ మందులు, ఉచిత ఆరోగ్య పరీక్షలు, కిడ్నీ డయాలసిస్ మరియు క్షయవ్యాధి పోషకాహార సహాయం అందిస్తుంది.',
      'maternal-child-nutrition': 'సురక్షిత ఆసుపత్రి ప్రసవం, గర్భిణీ పోషకాహారం, పిల్లల వ్యాధి నిరోధక టీకాలు మరియు ఉచిత శిశు శస్త్రచికిత్స అందిస్తుంది.',
      'scholarships-schooling': 'పాఠశాల మరియు కళాశాల విద్యార్థులకు ఉపకార వేతనాలు, ఉచిత గురుకుల విద్య మరియు మధ్యాహ్న భోజనం అందిస్తుంది.',
      'education-loan-coaching': 'ఉన్నత విద్య కోసం హామీ లేకుండా విద్యా రుణం, వడ్డీ రాయితీ మరియు పోటీ పరీక్షలకు ఉచిత శిక్షణ కల్పిస్తుంది.',
      'msme-vendor-credit': 'చిన్న వ్యాపారులు, వీధి వ్యాపారులు, మహిళా స్వయం సహాయక బృందాలు మరియు కొత్త సంస్థలకు హామీ లేని వ్యాపార రుణాలు ఇస్తుంది.',
      'artisan-skills-jobs': 'చేతివృత్తుల కళాకారులకు పనిముట్ల కిట్, నైపుణ్య శిక్షణ, అప్రెంటిస్‌షిప్ మరియు ఉపాధి అవకాశాలు కల్పిస్తుంది.',
      'housing-shelter': 'పక్కా ఇల్లు నిర్మించుకోవడానికి ఆర్థిక సాయం, గృహ రుణ వడ్డీ రాయితీ మరియు పట్టణ ఆశ్రయ కేంద్రాలు అందిస్తుంది.',
      'solar-power-lpg': 'ఇంటి పైకప్పుపై సోలార్ ప్యానెల్ సబ్సిడీ, ఉచిత విద్యుత్ మరియు ఉజ్వల ఉచిత గ్యాస్ కనెక్షన్ అందిస్తుంది.',
      'water-sanitation-land': 'ప్రతి ఇంటికి కుళాయి ద్వారా స్వచ్ఛమైన నీరు, మరుగుదొడ్డి గ్రాంట్, భూగర్భ జల సంరక్షణ మరియు గ్రామీణ ఆస్తి కార్డు ఇస్తుంది.',
      'girl-child-women-safety': 'ఆడపిల్లల చదువుకు పొదుపు, మాతృత్వ ఆర్థిక సాయం, మహిళా రక్షణ కేంద్రాలు మరియు సాధికారతకు మద్దతు ఇస్తుంది.',
      'pension-worker-insurance': 'వృద్ధులు, వితంతువులు, దివ్యాంగులు మరియు అసంఘటిత కార్మికులకు నెలవారీ పెన్షన్ మరియు ప్రమాద బీమా భద్రత కల్పిస్తుంది.',
      'legal-aid-courts': 'పేద పౌరులకు ఉచిత న్యాయవాదులు, లోక్ అదాలత్ మరియు గ్రామ న్యాయాలయాల ద్వారా త్వరిత న్యాయం అందిస్తుంది.',
      'rti-consumer-cyber-labour': 'సమాచార హక్కు (RTI), వినియోగదారుల రక్షణ, సైబర్ మోసాల హెల్ప్‌లైన్ (1930), రేరా మరియు కార్మిక వేతన పరిష్కారం అందిస్తుంది.'
    },
    docsGlossary: [
      [/aadhaar/i, 'ఆధార్ కార్డు'],
      [/bank/i, 'బ్యాంకు పాస్‌బుక్'],
      [/ration/i, 'రేషన్ కార్డు'],
      [/land|khatauni|patta/i, 'భూమి పత్రాలు'],
      [/income/i, 'ఆదాయ ధృవీకరణ పత్రం'],
      [/caste/i, 'కుల ధృవీకరణ పత్రం'],
      [/photo/i, 'పాస్‌పోర్ట్ ఫోటో'],
      [/mobile/i, 'మొబైల్ నంబర్']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) అనేది ${category} విభాగం క్రింద ${authority} ద్వారా అమలయ్యే అధికారిక పథకం. ఈ పథకం ${domainSummary}${highlights ? ` ముఖ్య వివరాలు: ${highlights}.` : ''} హెల్ప్‌లైన్: ${helpline}.`
  },

  ta: {
    langNameNative: 'தமிழ்',
    labels: {
      verbatimHeading: 'அசல் அரசு ஆவண உரை (மாற்றமில்லாதது)',
      translatedHeading: 'தமிழில் மொழிபெயர்க்கப்பட்ட அரசு விவரம்',
      benefitHeading: 'முக்கிய நன்மை',
      eligibilityHeading: 'தகுதி வரம்புகள்',
      documentsHeading: 'தேவையான ஆவணங்கள்',
      authorityLabel: 'துறை / அமைச்சகம்',
      helplineLabel: 'உதவி எண்',
      languageSelectLabel: 'மொழிபெயர்ப்பு மொழி',
      nativeMatchNote: 'அசல் ஆவணம் ஏற்கனவே தமிழில் உள்ளது'
    },
    categories: {
      'Agriculture & Farmers': 'வேளாண்மை & விவசாயிகள் நலன்',
      'Healthcare & Insurance': 'மருத்துவம் & சுகாதாரக் காப்பீடு',
      'Education & Scholarships': 'கல்வி & உதவித்தொகை',
      'Livelihood & MSME': 'வாழ்வாதாரம், திறன் & சிறு தொழில்',
      'Housing & Urban Civic': 'வீட்டுவசதி, மின்சாரம் & குடிநீர்',
      'Women & Social Security': 'மகளிர், குழந்தைகள் & சமூகப் பாதுகாப்பு',
      'Legal Aid & Rights': 'இலவச சட்ட உதவி & குடிமக்கள் உரிமை'
    },
    domains: {
      'crop-insurance': 'பருவம் தவறிய மழை, ஆலங்கட்டி மழை, வெள்ளம் மற்றும் வறட்சியால் ஏற்படும் பயிர் சேதத்திற்கு காப்பீடு மற்றும் நேரடி வங்கி இழப்பீடு வழங்குகிறது.',
      'farmer-income-mandi': 'விவசாயிகளுக்கு நேரடி நிதி உதவி, குறைந்தபட்ச ஆதரவு விலை மற்றும் டிஜிட்டல் சந்தை விற்பனை வசதி வழங்குகிறது.',
      'agri-credit-irrigation': 'குறைந்த வட்டி வேளாண் கடன், சூரிய சக்தி நீர்ப்பாசன பம்ப் மற்றும் சொட்டு நீர்ப்பாசன மானியம் வழங்குகிறது.',
      'soil-livestock-horticulture': 'இலவச மண் பரிசோதனை, இயற்கை விவசாயம், பால்பண்ணை, மீன்வளம், தேனீ வளர்ப்பு மற்றும் தோட்டக்கலைக்கு உதவுகிறது.',
      'hospital-insurance': 'மருத்துவமனை சிகிச்சை, இதய மற்றும் மூட்டு அறுவை சிகிச்சைகளுக்கு கட்டணமில்லா மருத்துவக் காப்பீடு வழங்குகிறது.',
      'medicines-screening-dialysis': 'குறைந்த விலையில் ஜெனரிக் மருந்துகள், இலவச பரிசோதனை, டயாலிசிஸ் மற்றும் காசநோய் ஊட்டச்சத்து உதவி வழங்குகிறது.',
      'maternal-child-nutrition': 'பாதுகாப்பான மகப்பேறு, கர்ப்பிணி ஊட்டச்சத்து, குழந்தைகள் தடுப்பூசி மற்றும் இலவச குழந்தை அறுவை சிகிச்சை வழங்குகிறது.',
      'scholarships-schooling': 'பள்ளி மற்றும் கல்லூரி மாணவர்களுக்கு கல்வி உதவித்தொகை, இலவச உண்டு உறைவிடப் பள்ளி மற்றும் மதிய உணவு வழங்குகிறது.',
      'education-loan-coaching': 'பிணையில்லாத உயர்கல்வி கடன், வட்டி மானியம் மற்றும் போட்டித் தேர்வுகளுக்கு இலவச பயிற்சி வழங்குகிறது.',
      'msme-vendor-credit': 'சிறு வியாபாரிகள், சாலையோர வியாபாரிகள், சுயஉதவிக் குழுக்களுக்கு பிணையில்லா தொழில் கடன் மற்றும் மானியம் வழங்குகிறது.',
      'artisan-skills-jobs': 'கைவினைக் கலைஞர்களுக்கு கருவித்தொகுப்பு, திறன் பயிற்சி, தொழிற்பழகுநர் உதவித்தொகை மற்றும் வேலைவாய்ப்பு வழங்குகிறது.',
      'housing-shelter': 'கான்கிரீட் வீடு கட்ட மானியம், வீட்டுக்கடன் வட்டி சலுகை மற்றும் நகர்ப்புற தங்குமிட வசதி வழங்குகிறது.',
      'solar-power-lpg': 'வீட்டுக் கூரை சூரிய மின்சக்தி மானியம், இலவச மின் இணைப்பு மற்றும் உஜ்வாலா இலவச எரிவாயு இணைப்பு வழங்குகிறது.',
      'water-sanitation-land': 'வீடுதோறும் குழாய் குடிநீர், கழிப்பறை மானியம், நிலத்தடி நீர் செறிவூட்டல் மற்றும் கிராம சொத்து அட்டை வழங்குகிறது.',
      'girl-child-women-safety': 'பெண் குழந்தை கல்வி சேமிப்பு, மகப்பேறு நிதி உதவி, மகளிர் பாதுகாப்பு மையம் மற்றும் மகளிர் மேம்பாட்டிற்கு உதவுகிறது.',
      'pension-worker-insurance': 'மூத்த குடிமக்கள், விதவைகள், மாற்றுத்திறனாளிகள் மற்றும் அமைப்புசாரா தொழிலாளர்களுக்கு மாதாந்திர ஓய்வூதியம் மற்றும் காப்பீடு வழங்குகிறது.',
      'legal-aid-courts': 'ஏழைக் குடிமக்களுக்கு இலவச வழக்கறிஞர் உதவி, மக்கள் நீதிமன்றம் மற்றும் கிராம நீதிமன்றம் மூலம் விரைவான நீதி வழங்குகிறது.',
      'rti-consumer-cyber-labour': 'தகவல் அறியும் உரிமை (RTI), நுகர்வோர் குறைதீர், சைபர் மோசடி உதவி (1930) மற்றும் தொழிலாளர் ஊதியப் பாதுகாப்பு வழங்குகிறது.'
    },
    docsGlossary: [
      [/aadhaar/i, 'ஆதார் அட்டை'],
      [/bank/i, 'வங்கி பாஸ்புக்'],
      [/ration/i, 'குடும்ப அட்டை'],
      [/land|khatauni|patta/i, 'நிலப் பட்டா / சிட்டா'],
      [/income/i, 'வருமானச் சான்றிதழ்'],
      [/caste/i, 'சாதிச் சான்றிதழ்'],
      [/photo/i, 'பாஸ்போர்ட் புகைப்படம்'],
      [/mobile/i, 'கைபேசி எண்']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) என்பது ${category} துறையின் கீழ் ${authority} வழங்கும் அரசுத் திட்டமாகும். இத்திட்டம் ${domainSummary}${highlights ? ` முக்கிய அளவுகள்: ${highlights}.` : ''} உதவி எண்: ${helpline}.`
  },

  gu: {
    langNameNative: 'ગુજરાતી',
    labels: {
      verbatimHeading: 'મૂળ સત્તાવાર વિગત (અસલ)',
      translatedHeading: 'ગુજરાતીમાં અનુવાદિત સત્તાવાર વિગત',
      benefitHeading: 'મુખ્ય લાભ',
      eligibilityHeading: 'પાત્રતાના નિયમો',
      documentsHeading: 'જરૂરી દસ્તાવેજો',
      authorityLabel: 'વિભાગ / મંત્રાલય',
      helplineLabel: 'હેલ્પલાઇન',
      languageSelectLabel: 'અનુવાદની ભાષા પસંદ કરો',
      nativeMatchNote: 'મૂળ દસ્તાવેજ પહેલેથી જ ગુજરાતીમાં છે'
    },
    categories: {
      'Agriculture & Farmers': 'કૃષિ અને ખેડૂત કલ્યાણ',
      'Healthcare & Insurance': 'આરોગ્ય અને તબીબી વીમો',
      'Education & Scholarships': 'શિક્ષણ અને શિષ્યવૃત્તિ',
      'Livelihood & MSME': 'રોજગાર, કૌશલ્ય અને MSME',
      'Housing & Urban Civic': 'આવાસ, ઊર્જા અને નાગરિક સેવાઓ',
      'Women & Social Security': 'મહિલા, બાળ અને સામાજિક સુરક્ષા',
      'Legal Aid & Rights': 'મફત કાનૂની સહાય અને અધિકારો'
    },
    domains: {
      'crop-insurance': 'કમોસમી વરસાદ, કરા, પૂર અને દુષ્કાળથી પાક નુકસાન સામે વીમા રક્ષણ અને સીધા બેંક ખાતામાં વળતર આપે છે.',
      'farmer-income-mandi': 'ખેડૂતોને સીધી આર્થિક સહાય, ટેકાના ભાવે ખરીદી અને ઓનલાઇન મંડી વેચાણની સુવિધા આપે છે.',
      'agri-credit-irrigation': 'ઓછા વ્યાજે ખેતી લોન, સોલાર સિંચાઈ પંપ અને ટપક સિંચાઈ માટે સરકારી સબસિડી આપે છે.',
      'soil-livestock-horticulture': 'મફત જમીન પરીક્ષણ, સજીવ ખેતી, ડેરી પશુપાલન, મત્સ્યઉદ્યોગ, મધમાખી પાલન અને બાગાયત માટે સહાય આપે છે.',
      'hospital-insurance': 'હોસ્પિટલમાં દાખલ થવા, હૃદય અને ઘૂંટણની સર્જરી તથા ગંભીર બીમારીઓ માટે કેશલેસ મફત સારવાર આપે છે.',
      'medicines-screening-dialysis': 'સસ્તી જેનેરિક દવાઓ, મફત આરોગ્ય તપાસ, કિડની ડાયાલિસિસ અને ટીબી પોષણ સહાય પૂરી પાડે છે.',
      'maternal-child-nutrition': 'સલામત પ્રસૂતિ, માતા પોષણ, બાળ રસીકરણ અને બાળકોની મફત શસ્ત્રક્રિયા માટે સહાય કરે છે.',
      'scholarships-schooling': 'શાળા અને કોલેજના વિદ્યાર્થીઓને શિષ્યવૃત્તિ, મફત નિવાસી શિક્ષણ અને મધ્યાહ્ન ભોજન આપે છે.',
      'education-loan-coaching': 'ઉચ્ચ શિક્ષણ માટે ગેરંટી વગરની લોન, વ્યાજ સબસિડી અને સ્પર્ધાત્મક પરીક્ષાની મફત કોચિંગ આપે છે.',
      'msme-vendor-credit': 'નાના વેપારીઓ, લારી-ગલ્લા ધારકો, સ્વ-સહાય જૂથો અને ઉદ્યોગોને ગેરંટી વગર લોન અને સબસિડી આપે છે.',
      'artisan-skills-jobs': 'પરંપરાગત કારીગરોને ટૂલકિટ, કૌશલ્ય તાલીમ, એપ્રેન્ટિસશીપ અને રોજગારીની તકો આપે છે.',
      'housing-shelter': 'પાકું ઘર બનાવવા માટે આવાસ સહાય, હોમ લોન વ્યાજ સબસિડી અને શહેરી આશ્રયસ્થાનો આપે છે.',
      'solar-power-lpg': 'ઘરની છત પર સોલાર પેનલ, મફત વીજળી અને ઉજ્જવલા મફત ગેસ કનેક્શન માટે સબસિડી આપે છે.',
      'water-sanitation-land': 'ઘરે-ઘરે નળથી શુદ્ધ પાણી, શૌચાલય સહાય, જળ સંરક્ષણ અને ગ્રામીણ પ્રોપર્ટી કાર્ડ આપે છે.',
      'girl-child-women-safety': 'દીકરીઓના શિક્ષણ માટે બચત, માતૃત્વ સહાય, મહિલા હેલ્પલાઇન અને મહિલા સશક્તિકરણને પ્રોત્સાહન આપે છે.',
      'pension-worker-insurance': 'વરિષ્ઠ નાગરિકો, વિધવા, દિવ્યાંગ અને અસંગઠિત કામદારોને માસિક પેન્શન અને અકસ્માત વીમો આપે છે.',
      'legal-aid-courts': 'ગરીબ નાગરિકોને મફત વકીલ, લોક અદાલત અને ગ્રામ ન્યાયાલય દ્વારા ઝડપી ન્યાય અપાવે છે.',
      'rti-consumer-cyber-labour': 'માહિતી અધિકાર (RTI), ગ્રાહક સુરક્ષા, સાયબર ફ્રોડ હેલ્પલાઇન (૧૯૩૦) અને શ્રમ-પીએફ ફરિયાદ નિવારણ કરે છે.'
    },
    docsGlossary: [
      [/aadhaar/i, 'આધાર કાર્ડ'],
      [/bank/i, 'બેંક પાસબુક'],
      [/ration/i, 'રેશન કાર્ડ'],
      [/land|khatauni|patta/i, 'જમીનનો ઉતારો (૭/૧૨)'],
      [/income/i, 'આવકનો દાખલો'],
      [/caste/i, 'જાતિનો દાખલો'],
      [/photo/i, 'પાસપોર્ટ ફોટો'],
      [/mobile/i, 'મોબાઇલ નંબર']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) એ ${category} વિભાગ હેઠળ ${authority} ની સત્તાવાર યોજના છે. આ યોજના ${domainSummary}${highlights ? ` મુખ્ય આંકડા: ${highlights}.` : ''} હેલ્પલાઇન: ${helpline}.`
  },

  kn: {
    langNameNative: 'ಕನ್ನಡ',
    labels: {
      verbatimHeading: 'ಮೂಲ ಅಧಿಕೃತ ವಿವರಣೆ (ಯಥಾವತ್ತಾಗಿ)',
      translatedHeading: 'ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿತ ಅಧಿಕೃತ ವಿವರ',
      benefitHeading: 'ಪ್ರಮುಖ ಲಾಭ',
      eligibilityHeading: 'ಅರ್ಹತಾ ಮಾನದಂಡಗಳು',
      documentsHeading: 'ಅಗತ್ಯ ದಾಖಲೆಗಳು',
      authorityLabel: 'ಇಲಾಖೆ / ಸಚಿವಾಲಯ',
      helplineLabel: 'ಸಹಾಯವಾಣಿ',
      languageSelectLabel: 'ಅನುವಾದದ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
      nativeMatchNote: 'ಮೂಲ ದಾಖಲೆಯು ಈಗಾಗಲೇ ಕನ್ನಡದಲ್ಲಿದೆ'
    },
    categories: {
      'Agriculture & Farmers': 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ',
      'Healthcare & Insurance': 'ಆರೋಗ್ಯ ಮತ್ತು ವೈದ್ಯಕೀಯ ವಿಮೆ',
      'Education & Scholarships': 'ಶಿಕ್ಷಣ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ',
      'Livelihood & MSME': 'ಜೀವನೋಪಾಯ, ಕೌಶಲ್ಯ ಮತ್ತು MSME',
      'Housing & Urban Civic': 'ವಸತಿ, ಇಂಧನ ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳು',
      'Women & Social Security': 'ಮಹಿಳಾ, ಮಕ್ಕಳ ಮತ್ತು ಸಾಮಾಜಿಕ ಭದ್ರತೆ',
      'Legal Aid & Rights': 'ಉಚಿತ ಕಾನೂನು ನೆರವು ಮತ್ತು ಹಕ್ಕುಗಳು'
    },
    domains: {
      'crop-insurance': 'ಅಕಾಲಿಕ ಮಳೆ, ಆಲಿಕಲ್ಲು, ಪ್ರವಾಹ ಮತ್ತು ಬರಗಾಲದಿಂದಾಗುವ ಬೆಳೆ ನಷ್ಟಕ್ಕೆ ವಿಮಾ ರಕ್ಷಣೆ ಮತ್ತು ನೇರ ಬ್ಯಾಂಕ್ ಪರಿಹಾರ ನೀಡುತ್ತದೆ.',
      'farmer-income-mandi': 'ರೈತರಿಗೆ ನೇರ ಆರ್ಥಿಕ ನೆರವು, ಬೆಂಬಲ ಬೆಲೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಮಂಡಿ ಮಾರಾಟ ಸೌಲಭ್ಯ ಒದಗಿಸುತ್ತದೆ.',
      'agri-credit-irrigation': 'ಕಡಿಮೆ ಬಡ್ಡಿದರದ ಕೃಷಿ ಸಾಲ, ಸೋಲಾರ್ ನೀರಾವರಿ ಪಂಪ್ ಮತ್ತು ಹನಿ ನೀರಾವರಿ ಸಬ್ಸಿಡಿ ನೀಡುತ್ತದೆ.',
      'soil-livestock-horticulture': 'ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ, ಸಾವಯವ ಕೃಷಿ, ಹೈನುಗಾರಿಕೆ, ಮೀನುಗಾರಿಕೆ, ಜೇನುಸಾಕಣೆ ಮತ್ತು ತೋಟಗಾರಿಕೆಗೆ ನೆರವು ನೀಡುತ್ತದೆ.',
      'hospital-insurance': 'ಆಸ್ಪತ್ರೆ ದಾಖಲಾತಿ, ಹೃದಯ ಹಾಗೂ ಮಂಡಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಗಂಭೀರ ಕಾಯಿಲೆಗಳಿಗೆ ನಗದು ರಹಿತ ಉಚಿತ ಚಿಕಿತ್ಸೆ ನೀಡುತ್ತದೆ.',
      'medicines-screening-dialysis': 'ಕಡಿಮೆ ದರದ ಜೆನೆರಿಕ್ ಔಷಧಗಳು, ಉಚಿತ ಆರೋಗ್ಯ ತಪಾಸಣೆ, ಕಿಡ್ನಿ ಡಯಾಲಿಸಿಸ್ ಮತ್ತು ಕ್ಷಯರೋಗ ಪೋಷಣಾ ನೆರವು ನೀಡುತ್ತದೆ.',
      'maternal-child-nutrition': 'ಸುರಕ್ಷಿತ ಹೆರಿಗೆ, ತಾಯಂದಿರ ಪೋಷಣೆ, ಮಕ್ಕಳ ಲಸಿಕೆ ಮತ್ತು ಉಚಿತ ಮಕ್ಕಳ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ನೆರವು ನೀಡುತ್ತದೆ.',
      'scholarships-schooling': 'ಶಾಲಾ ಮತ್ತು ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ, ವಸತಿ ಶಾಲೆ ಶಿಕ್ಷಣ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಯೂಟ ಒದಗಿಸುತ್ತದೆ.',
      'education-loan-coaching': 'ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕೆ ಜಾಮೀನು ರಹಿತ ಸಾಲ, ಬಡ್ಡಿ ಸಹಾಯಧನ ಮತ್ತು ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳಿಗೆ ಉಚಿತ ತರಬೇತಿ ನೀಡುತ್ತದೆ.',
      'msme-vendor-credit': 'ಸಣ್ಣ ವ್ಯಾಪಾರಿಗಳು, ಬೀದಿ ಬದಿ ವ್ಯಾಪಾರಿಗಳು, ಸ್ವಸಹಾಯ ಗುಂಪುಗಳಿಗೆ ಜಾಮೀನು ರಹಿತ ಸಾಲ ಮತ್ತು ಸಬ್ಸಿಡಿ ನೀಡುತ್ತದೆ.',
      'artisan-skills-jobs': 'ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ಉಪಕರಣ ಕಿಟ್, ಕೌಶಲ್ಯ ತರಬೇತಿ, ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಮತ್ತು ಉದ್ಯೋಗಾವಕಾಶಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.',
      'housing-shelter': 'ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ಸಹಾಯಧನ, ಗೃಹ ಸಾಲ ಬಡ್ಡಿ ರಿಯಾಯಿತಿ ಮತ್ತು ನಗರ ಆಶ್ರಯ ತಾಣಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.',
      'solar-power-lpg': 'ಮನೆಯ ಮೇಲ್ಛಾವಣಿ ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್, ಉಚಿತ ವಿದ್ಯುತ್ ಮತ್ತು ಉಜ್ವಲ ಉಚಿತ ಅಡುಗೆ ಅನಿಲ ಸಂಪರ್ಕಕ್ಕೆ ಸಬ್ಸಿಡಿ ನೀಡುತ್ತದೆ.',
      'water-sanitation-land': 'ಮನೆಮನೆಗೆ ನಲ್ಲಿ ನೀರು, ಶೌಚಾಲಯ ಅನುದಾನ, ಅಂತರ್ಜಲ ಸಂರಕ್ಷಣೆ ಮತ್ತು ಗ್ರಾಮೀಣ ಆಸ್ತಿ ಕಾರ್ಡ್ ನೀಡುತ್ತದೆ.',
      'girl-child-women-safety': 'ಹೆಣ್ಣು ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಉಳಿತಾಯ, ಮಾತೃತ್ವ ಆರ್ಥಿಕ ನೆರವು, ಮಹಿಳಾ ರಕ್ಷಣಾ ಕೇಂದ್ರ ಮತ್ತು ಮಹಿಳಾ ಸಬಲೀಕರಣಕ್ಕೆ ನೆರವಾಗುತ್ತದೆ.',
      'pension-worker-insurance': 'ಹಿರಿಯ ನಾಗರಿಕರು, ವಿಧವೆಯರು, ದಿವ್ಯಾಂಗರು ಮತ್ತು ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ಹಾಗೂ ಅಪಘಾತ ವಿಮೆ ನೀಡುತ್ತದೆ.',
      'legal-aid-courts': 'ಬಡ ನಾಗರಿಕರಿಗೆ ಉಚಿತ ವಕೀಲರ ನೆರವು, ಲೋಕ ಅದಾಲತ್ ಮತ್ತು ಗ್ರಾಮ ನ್ಯಾಯಾಲಯದ ಮೂಲಕ ಶೀಘ್ರ ನ್ಯಾಯ ಒದಗಿಸುತ್ತದೆ.',
      'rti-consumer-cyber-labour': 'ಮಾಹಿತಿ ಹಕ್ಕು (RTI), ಗ್ರಾಹಕ ದೂರು, ಸೈಬರ್ ವಂಚನೆ ಸಹಾಯವಾಣಿ (1930) ಮತ್ತು ಕಾರ್ಮಿಕ ವೇತನ ಪರಿಹಾರಕ್ಕೆ ನೆರವಾಗುತ್ತದೆ.'
    },
    docsGlossary: [
      [/aadhaar/i, 'ಆಧಾರ್ ಕಾರ್ಡ್'],
      [/bank/i, 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
      [/ration/i, 'ಪಡಿತರ ಚೀಟಿ'],
      [/land|khatauni|patta/i, 'ಭೂ ದಾಖಲೆ / ಪಹಣಿ'],
      [/income/i, 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ'],
      [/caste/i, 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ'],
      [/photo/i, 'ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ'],
      [/mobile/i, 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) ಇದು ${category} ವಿಭಾಗದಡಿ ${authority} ಜಾರಿಗೊಳಿಸುವ ಅಧಿಕೃತ ಯೋಜನೆಯಾಗಿದೆ. ಈ ಯೋಜನೆಯು ${domainSummary}${highlights ? ` ಪ್ರಮುಖ ಅಂಶಗಳು: ${highlights}.` : ''} ಸಹಾಯವಾಣಿ: ${helpline}.`
  },

  ml: {
    langNameNative: 'മലയാളം',
    labels: {
      verbatimHeading: 'യഥാർത്ഥ ഔദ്യോഗിക വിവരണം (പകർപ്പ്)',
      translatedHeading: 'മലയാളത്തിലേക്ക് വിവർത്തനം ചെയ്ത വിവരം',
      benefitHeading: 'പ്രധാന ആനുകൂല്യം',
      eligibilityHeading: 'അർഹതാ മാനദണ്ഡങ്ങൾ',
      documentsHeading: 'ആവശ്യമായ രേഖകൾ',
      authorityLabel: 'വകുപ്പ് / മന്ത്രാലയം',
      helplineLabel: 'ഹെൽപ്പ്‌ലൈൻ',
      languageSelectLabel: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
      nativeMatchNote: 'യഥാർത്ഥ രേഖ ഇതിനകം മലയാളത്തിലാണ്'
    },
    categories: {
      'Agriculture & Farmers': 'കൃഷിയും കർഷക ക്ഷേമവും',
      'Healthcare & Insurance': 'ആരോഗ്യവും ചികിത്സാ ഇൻഷുറൻസും',
      'Education & Scholarships': 'വിദ്യാഭ്യാസവും സ്കോളർഷിപ്പും',
      'Livelihood & MSME': 'ഉപജീവനം, നൈപുണ്യം & MSME',
      'Housing & Urban Civic': 'ഭവന നിർമ്മാണം, ഊർജ്ജം & പൗരസേവനങ്ങൾ',
      'Women & Social Security': 'വനിതാ, ശിശു & സാമൂഹിക സുരക്ഷ',
      'Legal Aid & Rights': 'സൗജന്യ നിയമസഹായവും അവകാശങ്ങളും'
    },
    domains: {
      'crop-insurance': 'അകാല മഴ, ആലിപ്പഴം, വെള്ളപ്പൊക്കം, വരൾച്ച എന്നിവ മൂലമുള്ള വിളനാശത്തിന് ഇൻഷുറൻസ് പരിരക്ഷയും നഷ്ടപരിഹാരവും നൽകുന്നു.',
      'farmer-income-mandi': 'കർഷകർക്ക് നേരിട്ടുള്ള സാമ്പത്തിക സഹായവും താങ്ങുവിലയും ഡിജിറ്റൽ മണ്ഡി വിൽപ്പനയും ഉറപ്പാക്കുന്നു.',
      'agri-credit-irrigation': 'കുറഞ്ഞ പലിശയ്ക്ക് കാർഷിക വായ്പ, സോളാർ പമ്പുകൾ, തുള്ളിനന സബ്സിഡി എന്നിവ നൽകുന്നു.',
      'soil-livestock-horticulture': 'സൗജന്യ മണ്ണുപരിശോധന, ജൈവകൃഷി, ക്ഷീരവികസനം, മത്സ്യബന്ധനം, തേനീച്ച വളർത്തൽ എന്നിവയ്ക്ക് സഹായം നൽകുന്നു.',
      'hospital-insurance': 'ആശുപത്രി ചികിത്സ, ഹൃദയ-മുട്ട് ശസ്ത്രക്രിയകൾ, ഗുരുതര രോഗങ്ങൾ എന്നിവയ്ക്ക് പണരഹിത സൗജന്യ ചികിത്സ നൽകുന്നു.',
      'medicines-screening-dialysis': 'കുറഞ്ഞ വിലയ്ക്ക് ജനറിക് മരുന്നുകൾ, സൗജന്യ പരിശോധന, ഡയാലിസിസ്, ടിബി പോഷകാഹാര സഹായം എന്നിവ നൽകുന്നു.',
      'maternal-child-nutrition': 'സുരക്ഷിത പ്രസവം, അമ്മമാരുടെ പോഷകാഹാരം, പ്രതിരോധ കുത്തിവയ്പ്പ്, സൗജന്യ ശിശു ശസ്ത്രക്രിയ എന്നിവ നൽകുന്നു.',
      'scholarships-schooling': 'സ്കൂൾ, കോളേജ് വിദ്യാർത്ഥികൾക്ക് സ്കോളർഷിപ്പുകൾ, സൗജന്യ റെസിഡൻഷ്യൽ വിദ്യാഭ്യാസം, ഉച്ചഭക്ഷണം എന്നിവ നൽകുന്നു.',
      'education-loan-coaching': 'ഉന്നത വിദ്യാഭ്യാസത്തിന് ഈടില്ലാത്ത വായ്പ, പലിശ സബ്സിഡി, മത്സര പരീക്ഷാ സൗജന്യ പരിശീലനം എന്നിവ നൽകുന്നു.',
      'msme-vendor-credit': 'ചെറുകിട വ്യാപാരികൾക്കും വഴിയോര കച്ചവടക്കാർക്കും സ്വയംസഹായ സംഘങ്ങൾക്കും ഈടില്ലാത്ത വായ്പ നൽകുന്നു.',
      'artisan-skills-jobs': 'കൈത്തൊഴിലാളികൾക്ക് ടൂൾകിറ്റ്, നൈപുണ്യ പരിശീലനം, അപ്രന്റീസ്ഷിപ്പ്, തൊഴിലവസരങ്ങൾ എന്നിവ നൽകുന്നു.',
      'housing-shelter': 'അടച്ചുറപ്പുള്ള വീട് നിർമ്മാണത്തിന് സബ്സിഡി, ഭവനവായ്പാ പലിശ ഇളവ്, നഗര ഷെൽട്ടറുകൾ എന്നിവ നൽകുന്നു.',
      'solar-power-lpg': 'പുരപ്പുറ സോളാർ പാനൽ, സൗജന്യ വൈദ്യുതി, ഉജ്ജ്വല സൗജന്യ പാചകവാതക കണക്ഷൻ എന്നിവയ്ക്ക് സബ്സിഡി നൽകുന്നു.',
      'water-sanitation-land': 'വീടുകളിൽ പൈപ്പ് കുടിവെള്ളം, ശൗചാലയ സഹായം, ഭൂജല സംരക്ഷണം, ഗ്രാമീണ ഭൂവുടമസ്ഥ കാർഡ് എന്നിവ നൽകുന്നു.',
      'girl-child-women-safety': 'പെൺകുട്ടികളുടെ വിദ്യാഭ്യാസ സമ്പാദ്യം, പ്രസവ ധനസഹായം, വനിതാ സംരക്ഷണ കേന്ദ്രം എന്നിവയ്ക്ക് സഹായിക്കുന്നു.',
      'pension-worker-insurance': 'മുതിർന്ന പൗരന്മാർ, വിധവകൾ, ഭിന്നശേഷിക്കാർ, അസംഘടിത തൊഴിലാളികൾ എന്നിവർക്ക് പ്രതിമാസ പെൻഷനും ഇൻഷുറൻസും നൽകുന്നു.',
      'legal-aid-courts': 'പാവപ്പെട്ട പൗരന്മാർക്ക് സൗജന്യ അഭിഭാഷക സേവനം, ലോക് അദാലത്ത്, ഗ്രാമ ന്യായാലയം വഴി വേഗത്തിൽ നീതി ലഭ്യമാക്കുന്നു.',
      'rti-consumer-cyber-labour': 'വിവരാവകാശം (RTI), ഉപഭോക്തൃ പരാതി, സൈബർ തട്ടിപ്പ് സഹായം (1930), തൊഴിലാളി വേതന പരിഹാരം എന്നിവ നൽകുന്നു.'
    },
    docsGlossary: [
      [/aadhaar/i, 'ആധാർ കാർഡ്'],
      [/bank/i, 'ബാങ്ക് പാസ്ബുക്ക്'],
      [/ration/i, 'റേഷൻ കാർഡ്'],
      [/land|khatauni|patta/i, 'ഭൂമി രേഖകൾ / കരം രസീത്'],
      [/income/i, 'വരുമാന സർട്ടിഫിക്കറ്റ്'],
      [/caste/i, 'ജാതി സർട്ടിഫിക്കറ്റ്'],
      [/photo/i, 'പാസ്പോർട്ട് ഫോട്ടോ'],
      [/mobile/i, 'മൊബൈൽ നമ്പർ']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) എന്നത് ${category} വിഭാഗത്തിന് കീഴിൽ ${authority} നടപ്പിലാക്കുന്ന ഔദ്യോഗിക പദ്ധതിയാണ്. ഈ പദ്ധതി ${domainSummary}${highlights ? ` പ്രധാന വിവരങ്ങൾ: ${highlights}.` : ''} ഹെൽപ്പ്‌ലൈൻ: ${helpline}.`
  },

  pa: {
    langNameNative: 'ਪੰਜਾਬੀ',
    labels: {
      verbatimHeading: 'ਮੂਲ ਅਧਿਕਾਰਤ ਵੇਰਵਾ (ਹੂ-ਬ-ਹੂ)',
      translatedHeading: 'ਪੰਜਾਬੀ ਵਿੱਚ ਅਨੁਵਾਦਿਤ ਸਰਕਾਰੀ ਵੇਰਵਾ',
      benefitHeading: 'ਮੁੱਖ ਲਾਭ',
      eligibilityHeading: 'ਯੋਗਤਾ ਦੀਆਂ ਸ਼ਰਤਾਂ',
      documentsHeading: 'ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼',
      authorityLabel: 'ਵਿਭਾਗ / ਮੰਤਰਾਲਾ',
      helplineLabel: 'ਹੈਲਪਲਾਈਨ',
      languageSelectLabel: 'ਅਨੁਵਾਦ ਭਾਸ਼ਾ ਚੁਣੋ',
      nativeMatchNote: 'ਮੂਲ ਦਸਤਾਵੇਜ਼ ਪਹਿਲਾਂ ਹੀ ਪੰਜਾਬੀ ਵਿੱਚ ਹੈ'
    },
    categories: {
      'Agriculture & Farmers': 'ਖੇਤੀਬਾੜੀ ਅਤੇ ਕਿਸਾਨ ਭਲਾਈ',
      'Healthcare & Insurance': 'ਸਿਹਤ ਅਤੇ ਮੈਡੀਕਲ ਬੀਮਾ',
      'Education & Scholarships': 'ਸਿੱਖਿਆ ਅਤੇ ਵਜ਼ੀਫ਼ੇ',
      'Livelihood & MSME': 'ਰੋਜ਼ਗਾਰ, ਹੁਨਰ ਅਤੇ MSME',
      'Housing & Urban Civic': 'ਮਕਾਨ, ਬਿਜਲੀ ਅਤੇ ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ',
      'Women & Social Security': 'ਮਹਿਲਾ, ਬਾਲ ਅਤੇ ਸਮਾਜਿਕ ਸੁਰੱਖਿਆ',
      'Legal Aid & Rights': 'ਮੁਫ਼ਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਅਤੇ ਅਧਿਕਾਰ'
    },
    domains: {
      'crop-insurance': 'ਬੇਮੌਸਮੀ ਬਾਰਿਸ਼, ਗੜੇਮਾਰੀ, ਹੜ੍ਹ ਅਤੇ ਸੋਕੇ ਕਾਰਨ ਫ਼ਸਲਾਂ ਦੇ ਨੁਕਸਾਨ ਲਈ ਬੀਮਾ ਸੁਰੱਖਿਆ ਅਤੇ ਸਿੱਧਾ ਬੈਂਕ ਮੁਆਵਜ਼ਾ ਦਿੰਦੀ ਹੈ।',
      'farmer-income-mandi': 'ਕਿਸਾਨਾਂ ਨੂੰ ਸਿੱਧੀ ਆਰਥਿਕ ਮਦਦ, ਘੱਟੋ-ਘੱਟ ਸਮਰਥਨ ਮੁੱਲ ਅਤੇ ਡਿਜੀਟਲ ਮੰਡੀ ਦੀ ਸਹੂਲਤ ਦਿੰਦੀ ਹੈ।',
      'agri-credit-irrigation': 'ਸਸਤੇ ਵਿਆਜ ਤੇ ਖੇਤੀ ਕਰਜ਼ਾ, ਸੋਲਰ ਸਿੰਚਾਈ ਪੰਪ ਅਤੇ ਤੁਪਕਾ ਸਿੰਚਾਈ ਲਈ ਸਬਸਿਡੀ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।',
      'soil-livestock-horticulture': 'ਮੁਫ਼ਤ ਮਿੱਟੀ ਪਰਖ, ਜੈਵਿਕ ਖੇਤੀ, ਡੇਅਰੀ ਪਸ਼ੂ ਪਾਲਣ, ਮੱਛੀ ਪਾਲਣ ਅਤੇ ਬਾਗਬਾਨੀ ਲਈ ਸਹਾਇਤਾ ਦਿੰਦੀ ਹੈ।',
      'hospital-insurance': 'ਹਸਪਤਾਲ ਦਾਖਲੇ, ਦਿਲ ਅਤੇ ਗੋਡਿਆਂ ਦੇ ਆਪਰੇਸ਼ਨ ਅਤੇ ਗੰਭੀਰ ਬਿਮਾਰੀਆਂ ਲਈ ਕੈਸ਼ਲੈੱਸ ਮੁਫ਼ਤ ਇਲਾਜ ਦਿੰਦੀ ਹੈ।',
      'medicines-screening-dialysis': 'ਸਸਤੀਆਂ ਜੈਨੇਰਿਕ ਦਵਾਈਆਂ, ਮੁਫ਼ਤ ਜਾਂਚ, ਡਾਇਲਸਿਸ ਅਤੇ ਟੀਬੀ ਪੋਸ਼ਣ ਸਹਾਇਤਾ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।',
      'maternal-child-nutrition': 'ਸੁਰੱਖਿਅਤ ਜਣੇਪਾ, ਗਰਭਵਤੀ ਮਾਵਾਂ ਦੀ ਖੁਰਾਕ, ਬੱਚਿਆਂ ਦੇ ਟੀਕਾਕਰਨ ਅਤੇ ਮੁਫ਼ਤ ਬਾਲ ਇਲਾਜ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ।',
      'scholarships-schooling': 'ਸਕੂਲ ਅਤੇ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਵਜ਼ੀਫ਼ਾ, ਮੁਫ਼ਤ ਰਿਹਾਇਸ਼ੀ ਪੜ੍ਹਾਈ ਅਤੇ ਮਿਡ-ਡੇ-ਮੀਲ ਪੋਸ਼ਣ ਦਿੰਦੀ ਹੈ।',
      'education-loan-coaching': 'ਉੱਚ ਸਿੱਖਿਆ ਲਈ ਬਿਨਾਂ ਗਾਰੰਟੀ ਕਰਜ਼ਾ, ਵਿਆਜ ਸਬਸਿਡੀ ਅਤੇ ਮੁਕਾਬਲੇ ਦੀਆਂ ਪ੍ਰੀਖਿਆਵਾਂ ਦੀ ਮੁਫ਼ਤ ਕੋਚਿੰਗ ਦਿੰਦੀ ਹੈ।',
      'msme-vendor-credit': 'ਛੋਟੇ ਵਪਾਰੀਆਂ, ਰੇਹੜੀ-ਫੜ੍ਹੀ ਵਾਲਿਆਂ, ਸਵੈ-ਸਹਾਇਤਾ ਸਮੂਹਾਂ ਨੂੰ ਬਿਨਾਂ ਗਾਰੰਟੀ ਕਾਰੋਬਾਰੀ ਕਰਜ਼ਾ ਦਿੰਦੀ ਹੈ।',
      'artisan-skills-jobs': 'ਕਾਰੀਗਰਾਂ ਨੂੰ ਔਜ਼ਾਰ ਕਿੱਟ, ਹੁਨਰ ਸਿਖਲਾਈ, ਅਪ੍ਰੈਂਟਿਸਸ਼ਿਪ ਅਤੇ ਰੁਜ਼ਗਾਰ ਦੇ ਮੌਕੇ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।',
      'housing-shelter': 'ਪੱਕਾ ਘਰ ਬਣਾਉਣ ਲਈ ਸਬਸਿਡੀ, ਹੋਮ ਲੋਨ ਵਿਆਜ ਰਿਆਇਤ ਅਤੇ ਸ਼ਹਿਰੀ ਰੈਣ-ਬਸੇਰੇ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।',
      'solar-power-lpg': 'ਘਰ ਦੀ ਛੱਤ ਤੇ ਸੋਲਰ ਪੈਨਲ, ਮੁਫ਼ਤ ਬਿਜਲੀ ਅਤੇ ਉੱਜਵਲਾ ਮੁਫ਼ਤ ਰਸੋਈ ਗੈਸ ਕੁਨੈਕਸ਼ਨ ਲਈ ਸਬਸਿਡੀ ਦਿੰਦੀ ਹੈ।',
      'water-sanitation-land': 'ਘਰ-ਘਰ ਟੂਟੀ ਰਾਹੀਂ ਸਾਫ਼ ਪਾਣੀ, ਪਖਾਨਾ ਗ੍ਰਾਂਟ, ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦੀ ਬਚਤ ਅਤੇ ਜਾਇਦਾਦ ਕਾਰਡ ਦਿੰਦੀ ਹੈ।',
      'girl-child-women-safety': 'ਧੀਆਂ ਦੀ ਪੜ੍ਹਾਈ ਲਈ ਬੱਚਤ, ਜਣੇਪਾ ਨਕਦ ਮਦਦ, ਮਹਿਲਾ ਸਹਾਇਤਾ ਕੇਂਦਰ ਅਤੇ ਮਹਿਲਾ ਸਸ਼ਕਤੀਕਰਨ ਨੂੰ ਵਧਾਉਂਦੀ ਹੈ।',
      'pension-worker-insurance': 'ਬਜ਼ੁਰਗਾਂ, ਵਿਧਵਾਵਾਂ, ਦਿਵਿਆਂਗਾਂ ਅਤੇ ਗੈਰ-ਸੰਗਠਿਤ ਮਜ਼ਦੂਰਾਂ ਨੂੰ ਮਹੀਨਾਵਾਰ ਪੈਨਸ਼ਨ ਅਤੇ ਦੁਰਘਟਨਾ ਬੀਮਾ ਦਿੰਦੀ ਹੈ।',
      'legal-aid-courts': 'ਗਰੀਬ ਨਾਗਰਿਕਾਂ ਨੂੰ ਮੁਫ਼ਤ ਵਕੀਲ, ਲੋਕ ਅਦਾਲਤ ਅਤੇ ਗ੍ਰਾਮ ਅਦਾਲਤ ਰਾਹੀਂ ਤੇਜ਼ ਇਨਸਾਫ਼ ਦਿਵਾਉਂਦੀ ਹੈ।',
      'rti-consumer-cyber-labour': 'ਸੂਚਨਾ ਦਾ ਅਧਿਕਾਰ (RTI), ਖਪਤਕਾਰ ਸੁਰੱਖਿਆ, ਸਾਈਬਰ ਧੋਖਾਧੜੀ ਹੈਲਪਲਾਈਨ (1930) ਅਤੇ ਮਜ਼ਦੂਰ ਤਨਖਾਹ ਵਿਵਾਦ ਹੱਲ ਕਰਦੀ ਹੈ।'
    },
    docsGlossary: [
      [/aadhaar/i, 'ਆਧਾਰ ਕਾਰਡ'],
      [/bank/i, 'ਬੈਂਕ ਪਾਸਬੁੱਕ'],
      [/ration/i, 'ਰਾਸ਼ਨ ਕਾਰਡ'],
      [/land|khatauni|patta/i, 'ਜ਼ਮੀਨ ਦੀ ਫਰਦ / ਜਮ੍ਹਾਂਬੰਦੀ'],
      [/income/i, 'ਆਮਦਨ ਸਰਟੀਫਿਕੇਟ'],
      [/caste/i, 'ਜਾਤੀ ਸਰਟੀਫਿਕੇਟ'],
      [/photo/i, 'ਪਾਸਪੋਰਟ ਫੋਟੋ'],
      [/mobile/i, 'ਮੋਬਾਈਲ ਨੰਬਰ']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) — ${category} ਸ਼੍ਰੇਣੀ ਅਧੀਨ ${authority} ਦੀ ਸਰਕਾਰੀ ਸਕੀਮ ਹੈ। ਇਹ ਸਕੀਮ ${domainSummary}${highlights ? ` ਮੁੱਖ ਅੰਕੜੇ: ${highlights}।` : ''} ਹੈਲਪਲਾਈਨ: ${helpline}।`
  },

  or: {
    langNameNative: 'ଓଡ଼ିଆ',
    labels: {
      verbatimHeading: 'ମୂଳ ସରକାରୀ ବିବରଣୀ (ଯଥାତଥ)',
      translatedHeading: 'ଓଡ଼ିଆରେ ଅନୁବାଦିତ ସରକାରୀ ବିବରଣୀ',
      benefitHeading: 'ମୁଖ୍ୟ ଲାଭ',
      eligibilityHeading: 'ଯୋଗ୍ୟତା ସର୍ତ୍ତାବଳୀ',
      documentsHeading: 'ଆବଶ୍ୟକୀୟ ଦସ୍ତାବିଜ',
      authorityLabel: 'ବିଭାଗ / ମନ୍ତ୍ରଣାଳୟ',
      helplineLabel: 'ହେଲ୍ପଲାଇନ',
      languageSelectLabel: 'ଅନୁବାଦ ଭାଷା ବାଛନ୍ତୁ',
      nativeMatchNote: 'ମୂଳ ନଥି ପୂର୍ବରୁ ଓଡ଼ିଆରେ ଅଛି'
    },
    categories: {
      'Agriculture & Farmers': 'କୃଷି ଓ କୃଷକ କଲ୍ୟାଣ',
      'Healthcare & Insurance': 'ସ୍ୱାସ୍ଥ୍ୟ ଓ ଚିକିତ୍ସା ବୀମା',
      'Education & Scholarships': 'ଶିକ୍ଷା ଓ ଛାତ୍ରବୃତ୍ତି',
      'Livelihood & MSME': 'ଜୀବିକା, ଦକ୍ଷତା ଓ MSME',
      'Housing & Urban Civic': 'ଗୃହ ନିର୍ମାଣ, ଶକ୍ତି ଓ ନାଗରିକ ସେବା',
      'Women & Social Security': 'ମହିଳା, ଶିଶୁ ଓ ସାମାଜିକ ସୁରକ୍ଷା',
      'Legal Aid & Rights': 'ମାଗଣା ଆଇନ ସହାୟତା ଓ ଅଧିକାର'
    },
    domains: {
      'crop-insurance': 'ଅଦିନିଆ ବର୍ଷା, କୁଆପଥର, ବନ୍ୟା ଓ ମରୁଡ଼ି ଜନିତ ଫସଲ କ୍ଷତି ପାଇଁ ବୀମା ସୁରକ୍ଷା ଏବଂ ସିଧାସଳଖ ବ୍ୟାଙ୍କ କ୍ଷତିପୂରଣ ପ୍ରଦାନ କରେ ।',
      'farmer-income-mandi': 'ଚାଷୀଙ୍କୁ ସିଧାସଳଖ ଆର୍ଥିକ ସହାୟତା, ସର୍ବନିମ୍ନ ସହାୟକ ମୂଲ୍ୟ ଏବଂ ଅନଲାଇନ ମଣ୍ଡି ବିକ୍ରୟ ସୁବିଧା ଦିଏ ।',
      'agri-credit-irrigation': 'କମ ସୁଧରେ କୃଷି ଋଣ, ସୋଲାର ଜଳସେଚନ ପମ୍ପ ଏବଂ ବୁନ୍ଦା ଜଳସେଚନ ସବସିଡି ପ୍ରଦାନ କରେ ।',
      'soil-livestock-horticulture': 'ମାଗଣା ମାଟି ପରୀକ୍ଷା, ଜୈବିକ ଚାଷ, ଦୁଗ୍ଧ ଚାଷ, ମତ୍ସ୍ୟ ଚାଷ, ମହୁମାଛି ପାଳନ ଓ ଉଦ୍ୟାନ କୃଷିରେ ସହାୟତା କରେ ।',
      'hospital-insurance': 'ଡାକ୍ତରଖାନାରେ ଭର୍ତ୍ତି, ହୃଦୟ ଓ ଆଣ୍ଠୁ ଅସ୍ତ୍ରୋପଚାର ଏବଂ ଗୁରୁତର ରୋଗ ପାଇଁ ନଗଦବିହୀନ ମାଗଣା ଚିକିତ୍ସା ଯୋଗାଏ ।',
      'medicines-screening-dialysis': 'କମ ମୂଲ୍ୟରେ ଜେନେରିକ ଔଷଧ, ମାଗଣା ସ୍ୱାସ୍ଥ୍ୟ ପରୀକ୍ଷା, ଡାଏଲିସିସ ଓ ଯକ୍ଷ୍ମା ପୁଷ୍ଟି ସହାୟତା ଦିଏ ।',
      'maternal-child-nutrition': 'ନିରାପଦ ପ୍ରସବ, ମାତୃ ପୋଷଣ, ଶିଶୁ ଟୀକାକରଣ ଓ ମାଗଣା ଶିଶୁ ଅସ୍ତ୍ରୋପଚାର ସହାୟତା ଦିଏ ।',
      'scholarships-schooling': 'ବିଦ୍ୟାଳୟ ଓ ମହାବିଦ୍ୟାଳୟ ଛାତ୍ରଛାତ୍ରୀଙ୍କୁ ବୃତ୍ତି, ମାଗଣା ଆବାସିକ ଶିକ୍ଷା ଓ ମଧ୍ୟାହ୍ନ ଭୋଜନ ଦିଏ ।',
      'education-loan-coaching': 'ଉଚ୍ଚଶିକ୍ଷା ପାଇଁ ବିନା ଗ୍ୟାରେଣ୍ଟି ଋଣ, ସୁଧ ସବସିଡି ଓ ପ୍ରତିଯୋଗିତାମୂଳକ ପରୀକ୍ଷା ପାଇଁ ମାଗଣା କୋଚିଂ ଦିଏ ।',
      'msme-vendor-credit': 'କ୍ଷୁଦ୍ର ବ୍ୟବସାୟୀ, ରାସ୍ତାକଡ଼ ଦୋକାନୀ ଓ ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀଙ୍କୁ ବିନା ଗ୍ୟାରେଣ୍ଟି ବ୍ୟବସାୟ ଋଣ ଦିଏ ।',
      'artisan-skills-jobs': 'କାରିଗରଙ୍କୁ ଉପକରଣ କିଟ, ଦକ୍ଷତା ତାଲିମ, ଆପ୍ରେଣ୍ଟିସଶିପ ଓ ନିଯୁକ୍ତି ସୁଯୋଗ ଯୋଗାଇ ଦିଏ ।',
      'housing-shelter': 'ପକ୍କା ଘର ନିର୍ମାଣ ପାଇଁ ଅନୁଦାନ, ଗୃହ ଋଣ ସୁଧ ରିହାତି ଓ ସହରାଞ୍ଚଳ ଆଶ୍ରୟସ୍ଥଳୀ ଯୋଗାଏ ।',
      'solar-power-lpg': 'ଘର ଛାତ ଉପରେ ସୋଲାର ପ୍ୟାନେଲ, ମାଗଣା ବିଜୁଳି ଓ ଉଜ୍ଜ୍ୱଳା ମାଗଣା ଗ୍ୟାସ ସଂଯୋଗରେ ସବସିଡି ଦିଏ ।',
      'water-sanitation-land': 'ପ୍ରତି ଘରକୁ ପାଇପ ପାଣି, ଶୌଚାଳୟ ସହାୟତା, ଭୂତଳ ଜଳ ସଂରକ୍ଷଣ ଓ ଗ୍ରାମୀଣ ସମ୍ପତ୍ତି କାର୍ଡ ଦିଏ ।',
      'girl-child-women-safety': 'କନ୍ୟା ସନ୍ତାନ ଶିକ୍ଷା ସଞ୍ଚୟ, ମାତୃତ୍ୱ ସହାୟତା, ସଖୀ କେନ୍ଦ୍ର ଓ ମହିଳା ସଶକ୍ତିକରଣରେ ସହାୟତା କରେ ।',
      'pension-worker-insurance': 'ବରିଷ୍ଠ ନାଗରିକ, ବିଧବା, ଦିବ୍ୟାଙ୍ଗ ଓ ଅଣସଂଗଠିତ ଶ୍ରମିକଙ୍କୁ ମାସିକ ଭତ୍ତା ଓ ଦୁର୍ଘଟଣା ବୀମା ଦିଏ ।',
      'legal-aid-courts': 'ଗରିବ ନାଗରିକଙ୍କୁ ମାଗଣା ଓକିଲ ସହାୟତା, ଲୋକ ଅଦାଲତ ଓ ଗ୍ରାମ ନ୍ୟାୟାଳୟ ଦ୍ୱାରା ଶୀଘ୍ର ନ୍ୟାୟ ଦିଏ ।',
      'rti-consumer-cyber-labour': 'ସୂଚନା ଅଧିକାର (RTI), ଉପଭୋକ୍ତା ସୁରକ୍ଷା, ସାଇବର ଠକେଇ ହେଲ୍ପଲାଇନ (1930) ଓ ଶ୍ରମିକ ମଜୁରୀ ସମାଧାନ କରେ ।'
    },
    docsGlossary: [
      [/aadhaar/i, 'ଆଧାର କାର୍ଡ'],
      [/bank/i, 'ବ୍ୟାଙ୍କ ପାସବୁକ'],
      [/ration/i, 'ରାସନ କାର୍ଡ'],
      [/land|khatauni|patta/i, 'ଜମି ପଟ୍ଟା'],
      [/income/i, 'ଆୟ ପ୍ରମାଣପତ୍ର'],
      [/caste/i, 'ଜାତି ପ୍ରମାଣପତ୍ର'],
      [/photo/i, 'ପାସପୋର୍ଟ ଫଟୋ'],
      [/mobile/i, 'ମୋବାଇଲ ନମ୍ବର']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) ହେଉଛି ${category} ବିଭାଗ ଅଧୀନରେ ${authority} ଦ୍ୱାରା ପରିଚାଳିତ ସରକାରୀ ଯୋଜନା । ଏହି ଯୋଜନା ${domainSummary}${highlights ? ` ମୁଖ୍ୟ ବିବରଣୀ: ${highlights} ।` : ''} ହେଲ୍ପଲାଇନ: ${helpline} ।`
  },

  as: {
    langNameNative: 'অসমীয়া',
    labels: {
      verbatimHeading: 'মূল চৰকাৰী বিৱৰণ (যথাযথ)',
      translatedHeading: 'অসমীয়াত অনুবাদিত চৰকাৰী বিৱৰণ',
      benefitHeading: 'মূল সুবিধা',
      eligibilityHeading: 'যোগ্যতাৰ চৰ্ত',
      documentsHeading: 'প্ৰয়োজনীয় নথিপত্ৰ',
      authorityLabel: 'বিভাগ / মন্ত্ৰালয়',
      helplineLabel: 'হেল্পলাইন',
      languageSelectLabel: 'অনুবাদ ভাষা বাছক',
      nativeMatchNote: 'মূল নথিখন ইতিমধ্যে অসমীয়াত আছে'
    },
    categories: {
      'Agriculture & Farmers': 'কৃষি আৰু কৃষক কল্যাণ',
      'Healthcare & Insurance': 'স্বাস্থ্য আৰু চিকিৎসা বীমা',
      'Education & Scholarships': 'শিক্ষা আৰু বৃত্তি',
      'Livelihood & MSME': 'জীৱিকা, দক্ষতা আৰু MSME',
      'Housing & Urban Civic': 'আবাস, শক্তি আৰু নাগৰিক সেৱা',
      'Women & Social Security': 'মহিলা, শিশু আৰু সামাজিক সুৰক্ষা',
      'Legal Aid & Rights': 'বিনামূলীয়া আইনী সাহায্য আৰু অধিকাৰ'
    },
    domains: {
      'crop-insurance': 'অকাল বৰষুণ, শিলাবৃষ্টি, বানপানী আৰু খৰাঙত হোৱা শস্যৰ ক্ষতিৰ বাবে বীমা সুৰক্ষা আৰু পোনপটীয়া বেংক ক্ষতিপূৰণ আগবঢ়ায়।',
      'farmer-income-mandi': 'কৃষকসকলক পোনপটীয়া আৰ্থিক সাহায্য, ন্যূনতম সমৰ্থন মূল্য আৰু ডিজিটেল মণ্ডি সুবিধা দিয়ে।',
      'agri-credit-irrigation': 'কম সুতত কৃষি ঋণ, সৌৰশক্তিচালিত জলসিঞ্চন পাম্প আৰু টোপাল জলসিঞ্চনৰ বাবে ৰাজসাহায্য দিয়ে।',
      'soil-livestock-horticulture': 'বিনামূলীয়া মাটি পৰীক্ষা, জৈৱিক কৃষি, দুগ্ধ পাম, মীন পালন, মৌমাখি পালন আৰু উদ্যানশস্যত সহায় কৰে।',
      'hospital-insurance': 'চিকিৎসালয়ত ভৰ্তি, হৃদযন্ত্ৰ আৰু আঁঠুৰ অস্ত্ৰোপচাৰ তথা জটিল ৰোগৰ বাবে নগদবিহীন বিনামূলীয়া চিকিৎসা দিয়ে।',
      'medicines-screening-dialysis': 'সুলভ মূল্যৰ জেনেৰিক ঔষধ, বিনামূলীয়া স্বাস্থ্য পৰীক্ষা, ডায়েলিচিছ আৰু যক্ষ্মা পুষ্টি সাহায্য প্ৰদান কৰে।',
      'maternal-child-nutrition': 'নিৰাপদ প্ৰসৱ, গৰ্ভৱতী মাতৃৰ পুষ্টি, শিশু টিকাকৰণ আৰু বিনামূলীয়া শিশু অস্ত্ৰোপচাৰত সহায় কৰে।',
      'scholarships-schooling': 'বিদ্যালয় আৰু মহাবিদ্যালয়ৰ ছাত্ৰ-ছাত্ৰীক বৃত্তি, বিনামূলীয়া আৱাসিক শিক্ষা আৰু মধ্যাহ্ন ভোজন আগবঢ়ায়।',
      'education-loan-coaching': 'উচ্চ শিক্ষাৰ বাবে জামিনবিহীন ঋণ, সুত ৰাজসাহায্য আৰু প্ৰতিযোগিতামূলক পৰীক্ষাৰ বিনামূলীয়া প্ৰশিক্ষণ দিয়ে।',
      'msme-vendor-credit': 'ক্ষুদ্ৰ ব্যৱসায়ী, পদপথৰ বেপাৰী আৰু আত্মসহায়ক গোটক জামিনবিহীন ব্যৱসায় ঋণ আগবঢ়ায়।',
      'artisan-skills-jobs': 'কাৰিকৰসকলক সঁজুলিৰ টোপোলা, দক্ষতা প্ৰশিক্ষণ, এপ্ৰেণ্টিছশ্বিপ আৰু সংস্থাপনৰ সুযোগ দিয়ে।',
      'housing-shelter': 'পকা ঘৰ নিৰ্মাণৰ বাবে অনুদান, গৃহ ঋণৰ সুত ৰাজসাহায্য আৰু নগৰীয়া আশ্ৰয় শিবিৰ আগবঢ়ায়।',
      'solar-power-lpg': 'ঘৰৰ ছাদত ছলাৰ পেনেল, বিনামূলীয়া বিদ্যুৎ আৰু উজ্জ্বলা বিনামূলীয়া গেছ সংযোগত ৰাজসাহায্য দিয়ে।',
      'water-sanitation-land': 'ঘৰে-ঘৰে নলৰ পানী, শৌচাগাৰ অনুদান, ভূগৰ্ভস্থ জল সংৰক্ষণ আৰু গাঁৱৰ সম্পত্তি কাৰ্ড প্ৰদান কৰে।',
      'girl-child-women-safety': 'কন্যা সন্তানৰ শিক্ষা সঞ্চয়, মাতৃত্বকালীন নগদ সাহায্য আৰু নাৰী সুৰক্ষা তথা সবলীকৰণত সহায় কৰে।',
      'pension-worker-insurance': 'জ্যেষ্ঠ নাগৰিক, বিধৱা, দিব্যাংগ আৰু অসংগঠিত শ্ৰমিকক মাহেকীয়া পেঞ্চন আৰু দুৰ্ঘটনা বীমা দিয়ে।',
      'legal-aid-courts': 'দৰিদ্ৰ নাগৰিকক বিনামূলীয়া অধিবক্তা, লোক আদালত আৰু গ্ৰাম ন্যায়ালয়ৰ জৰিয়তে দ্ৰুত ন্যায় প্ৰদান কৰে।',
      'rti-consumer-cyber-labour': 'তথ্য জনাৰ অধিকাৰ (RTI), গ্ৰাহক সুৰক্ষা, চাইবাৰ প্ৰতাৰণা হেল্পলাইন (1930) আৰু শ্ৰম মজুৰি বিবাদ সমাধান কৰে।'
    },
    docsGlossary: [
      [/aadhaar/i, 'আধাৰ কাৰ্ড'],
      [/bank/i, 'বেংক পাছবুক'],
      [/ration/i, 'ৰেচন কাৰ্ড'],
      [/land|khatauni|patta/i, 'মাটিৰ পট্টা'],
      [/income/i, 'আয়ৰ প্ৰমাণপত্ৰ'],
      [/caste/i, 'জাতিৰ প্ৰমাণপত্ৰ'],
      [/photo/i, 'পাছপোৰ্ট ফটো'],
      [/mobile/i, 'মোবাইল নম্বৰ']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) হৈছে ${category} বিভাগৰ অধীনত ${authority} দ্বাৰা পৰিচালিত চৰকাৰী আঁচনি। এই আঁচনিয়ে ${domainSummary}${highlights ? ` মুখ্য তথ্য: ${highlights}।` : ''} হেল্পলাইন: ${helpline}।`
  },

  ur: {
    langNameNative: 'اردو',
    labels: {
      verbatimHeading: 'اصل سرکاری دستاویز (جوں کا توں)',
      translatedHeading: 'اردو میں ترجمہ شدہ سرکاری تفصیل',
      benefitHeading: 'بنیادی فائدہ',
      eligibilityHeading: 'اہلیت کی شرائط',
      documentsHeading: 'درکار دستاویزات',
      authorityLabel: 'متعلقہ محکمہ / وزارت',
      helplineLabel: 'ہیلپ لائن',
      languageSelectLabel: 'ترجمہ کی زبان منتخب کریں',
      nativeMatchNote: 'اصل دستاویز پہلے ہی اردو میں موجود ہے'
    },
    categories: {
      'Agriculture & Farmers': 'زراعت اور کسانوں کی فلاح',
      'Healthcare & Insurance': 'صحت اور طبی بیمہ',
      'Education & Scholarships': 'تعلیم اور وظائف',
      'Livelihood & MSME': 'روزگار، ہنر اور چھوٹی صنعتیں',
      'Housing & Urban Civic': 'رہائش، توانائی اور شہری سہولیات',
      'Women & Social Security': 'خواتین، بچے اور سماجی تحفظ',
      'Legal Aid & Rights': 'مفت قانونی امداد اور شہری حقوق'
    },
    domains: {
      'crop-insurance': 'بے موسم بارش، ژالہ باری، سیلاب اور خشک سالی سے فصلوں کے نقصان پر بیمہ تحفظ اور براہ راست بینک معاوضہ فراہم کرتی ہے۔',
      'farmer-income-mandi': 'کسانوں کو براہ راست مالی امداد، کم از کم امدادی قیمت اور شفاف آن لائن منڈی کی سہولت دیتی ہے۔',
      'agri-credit-irrigation': 'کم شرح سود پر زرعی قرض، سولر آبپاشی پمپ اور ڈرپ ایریگیشن پر سبسڈی فراہم کرتی ہے۔',
      'soil-livestock-horticulture': 'مفت مٹی جانچ، نامیاتی کھیتی، ڈیری، ماہی پروری، شہد کی مکھی پالنے اور باغبانی میں مدد کرتی ہے۔',
      'hospital-insurance': 'اسپتال میں داخلے، دل و گھٹنے کے آپریشن اور سنگین بیماریوں کے لیے مفت کیش لیس علاج مہیا کرتی ہے۔',
      'medicines-screening-dialysis': 'سستی جینرک دوائیں، مفت طبی جانچ، ڈائیلاسز اور تپ دق غذائی امداد فراہم کرتی ہے۔',
      'maternal-child-nutrition': 'محفوظ زچگی، حاملہ خواتین کی غذائیت، بچوں کی ویکسینیشن اور مفت علاج کی سہولت دیتی ہے۔',
      'scholarships-schooling': 'اسکول اور کالج کے طلبہ کو تعلیمی وظائف، مفت رہائشی تعلیم اور دوپہر کا کھانا فراہم کرتی ہے۔',
      'education-loan-coaching': 'اعلیٰ تعلیم کے لیے بغیر ضمانت تعلیمی قرض، سود پر سبسڈی اور مسابقتی امتحانات کی مفت کوچنگ دیتی ہے۔',
      'msme-vendor-credit': 'چھوٹے تاجروں، پھیری والوں اور سیلف ہیلپ گروپس کو بغیر ضمانت کاروباری قرض اور سبسڈی دیتی ہے۔',
      'artisan-skills-jobs': 'کاریگروں کو اوزار کٹ، فنی تربیت، اپرنٹس شپ اور روزگار کے مواقع فراہم کرتی ہے۔',
      'housing-shelter': 'پکا مکان بنانے کے لیے امداد، ہوم لون پر سود کی چھوٹ اور شہری پناہ گاہیں فراہم کرتی ہے۔',
      'solar-power-lpg': 'گھر کی چھت پر سولر پینل، مفت بجلی اور اجولا مفت گیس کنکشن پر سبسڈی فراہم کرتی ہے۔',
      'water-sanitation-land': 'ہر گھر نل کا صاف پانی، بیت الخلاء امداد، زیر زمین پانی کا تحفظ اور دیہی جائیداد کارڈ دیتی ہے۔',
      'girl-child-women-safety': 'بچیوں کی تعلیم کے لیے بچت، زچگی کی نقد امداد، سخی ہیلپ سینٹر اور خواتین کو بااختیار بناتی ہے۔',
      'pension-worker-insurance': 'بزرگوں، بیواؤں، معذور افراد اور غیر منظم مزدوروں کو ماہانہ پنشن اور حادثاتی بیمہ فراہم کرتی ہے۔',
      'legal-aid-courts': 'غریب شہریوں کو مفت وکیل، لوک عدالت اور گرام نیایالیہ کے ذریعے فوری انصاف دلاتی ہے۔',
      'rti-consumer-cyber-labour': 'حق معلومات (RTI)، صارفین کے تحفظ، سائبر فراڈ ہیلپ لائن (1930) اور مزدور اجرت کے مسائل حل کرتی ہے۔'
    },
    docsGlossary: [
      [/aadhaar/i, 'آدھار کارڈ'],
      [/bank/i, 'بینک پاس بک'],
      [/ration/i, 'راشن کارڈ'],
      [/land|khatauni|patta/i, 'اراضی ریکارڈ'],
      [/income/i, 'آمدنی سرٹیفکیٹ'],
      [/caste/i, 'ذات سرٹیفکیٹ'],
      [/photo/i, 'پاسپورٹ فوٹو'],
      [/mobile/i, 'موبائل نمبر']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) ${category} کے تحت ${authority} کی سرکاری اسکیم ہے۔ یہ اسکیم ${domainSummary}${highlights ? ` اہم اعداد و شمار: ${highlights}۔` : ''} ہیلپ لائن نمبر: ${helpline}۔`
  },

  kok: {
    langNameNative: 'कोंकणी',
    labels: {
      verbatimHeading: 'मूळ अधिकृत मजकूर (जसो आसा तसो)',
      translatedHeading: 'कोंकणीत अनुवादित अधिकृत म्हायती',
      benefitHeading: 'मुखेल फायदो',
      eligibilityHeading: 'पात्रता अटी',
      documentsHeading: 'गरजेची कागदपत्रां',
      authorityLabel: 'विभाग / मंत्रालय',
      helplineLabel: 'हेल्पलाइन',
      languageSelectLabel: 'भास निवडात',
      nativeMatchNote: 'मूळ कागदपत्र पयलींच कोंकणीत आसा'
    },
    categories: {
      'Agriculture & Farmers': 'शेतकाम आनी शेतकरी कल्याण',
      'Healthcare & Insurance': 'भलायकी आनी वैजकी विमो',
      'Education & Scholarships': 'शिक्षण आनी शिष्यवृत्ती',
      'Livelihood & MSME': 'रोजगार, कौशल्य आनी MSME',
      'Housing & Urban Civic': 'घर, वीज आनी नागरी सेवा',
      'Women & Social Security': 'बायलो, भुरगीं आनी सामाजिक सुरक्षा',
      'Legal Aid & Rights': 'फुकट कायदेशीर आदार आनी हक्क'
    },
    domains: {
      'crop-insurance': 'अवेळी पावस, वादळ आनी हुंवारामुळे पिकांच्या लुकसाणाक विमो संरक्षण आनी बँक खात्यांत भरपाई दिता.',
      'farmer-income-mandi': 'शेतकऱ्यांक थेट आर्थिक आदार, हमीभाव आनी ऑनलायन मंडी विक्रीची सुविधा दिता.',
      'agri-credit-irrigation': 'उण्या व्याजान शेतकाम रीण, सोलार पंप आनी ठिबक सिंचनाक अनुदान दिता.',
      'soil-livestock-horticulture': 'फुकट माती तपासणी, सेंद्रिय शेतकाम, दुग्ध व्यवसाय, नुस्तें आनी बागायतीक आदार दिता.',
      'hospital-insurance': 'इस्पितळांत भरती, काळीज आनी गुढग्याचे ऑपरेशन आनी गंभीर आजारांक फुकट कॅशलेस उपचार दिता.',
      'medicines-screening-dialysis': 'सवाय जेनेरिक वखदां, फुकट तपासणी, डायलिसिस आनी टीबी पोषण आदार दिता.',
      'maternal-child-nutrition': 'सुरक्षित बाळंतपण, आवय पोषण, लसीकरण आनी भुरग्यांच्या फुकट उपचारांक मजत करता.',
      'scholarships-schooling': 'शाळा आनी कॉलेज विद्यार्थ्यांक शिष्यवृत्ती, वसतिगृह शिक्षण आनी मध्यान आहार दिता.',
      'education-loan-coaching': 'उच्च शिक्षणाक हमी बगर रीण, व्याज सवलत आनी स्पर्धा परिक्षांचे फुकट प्रशिक्षण दिता.',
      'msme-vendor-credit': 'ल्हान वेपाऱ्यांक, विक्रेत्यांक आनी महिला गटांक हमी बगर व्यवसाय रीण आनी अनुदान दिता.',
      'artisan-skills-jobs': 'कारागिरांक औजार संच, कौशल्य प्रशिक्षण आनी रोजगाराच्यो संदी दिता.',
      'housing-shelter': 'पक्के घर बांदपाक अनुदान, घर रीण व्याज सवलत आनी निवारा केंद्र दिता.',
      'solar-power-lpg': 'घराच्या पाख्याचेर सोलार पॅनल, फुकट वीज आनी उज्ज्वला फुकट गॅस कनेक्शन दिता.',
      'water-sanitation-land': 'दरेका घराक नळांतल्यान निवळ उदक, शौचालय अनुदान आनी प्रॉपर्टी कार्ड दिता.',
      'girl-child-women-safety': 'चलयांच्या शिक्षणाक बचत, मातृत्व आदार आनी बायलांच्या सुरक्षेखातीर आदार दिता.',
      'pension-worker-insurance': 'जाणट्यांक, विधवांक, दिव्यांगांक आनी कामगारांक म्हयन्याची पेन्शन आनी अपघात विमो दिता.',
      'legal-aid-courts': 'गरीब नागरिकांक फुकट वकील, लोक अदालत आनी ग्राम न्यायालयांतल्यान बेगीन न्याय दिता.',
      'rti-consumer-cyber-labour': 'माहिती हक्क (RTI), ग्राहक तक्रार, सायबर मदत (1930) आनी कामगार पगार तक्रारी सोडोवंक मजत करता.'
    },
    docsGlossary: COMMON_DOCS_EN_HI,
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) ही ${category} खात्याखाल ${authority} ची अधिकृत येवजण आसा. ही येवजण ${domainSummary}${highlights ? ` मुखेल तपशील: ${highlights}.` : ''} हेल्पलाइन: ${helpline}.`
  },

  mai: {
    langNameNative: 'मैथिली',
    labels: {
      verbatimHeading: 'मूल आधिकारिक विवरण (जहिना अछि)',
      translatedHeading: 'मैथिली अनुवादित आधिकारिक विवरण',
      benefitHeading: 'मुख्य लाभ',
      eligibilityHeading: 'पात्रता शर्त',
      documentsHeading: 'आवश्यक कागजात',
      authorityLabel: 'विभाग / मंत्रालय',
      helplineLabel: 'हेल्पलाइन',
      languageSelectLabel: 'अनुवाद भाषा चुनू',
      nativeMatchNote: 'मूल दस्तावेज पहिनहि सं मैथिली मे अछि'
    },
    categories: {
      'Agriculture & Farmers': 'कृषि आ किसान कल्याण',
      'Healthcare & Insurance': 'स्वास्थ्य आ चिकित्सा बीमा',
      'Education & Scholarships': 'शिक्षा आ छात्रवृत्ति',
      'Livelihood & MSME': 'रोजगार, कौशल आ लघु उद्योग',
      'Housing & Urban Civic': 'आवास, बिजली आ नागरिक सेवा',
      'Women & Social Security': 'महिला, बाल आ सामाजिक सुरक्षा',
      'Legal Aid & Rights': 'निःशुल्क विधिक सहायता आ अधिकार'
    },
    domains: {
      'crop-insurance': 'बेमौसम वर्षा, पाथर आ बाढ़ि सं फसल क्षति पर बीमा सुरक्षा आ सीधे बैंक खाता मे मुआवजा दैत अछि।',
      'farmer-income-mandi': 'किसान सब केँ सीधा आर्थिक सहायता, न्यूनतम समर्थन मूल्य आ ऑनलाइन मंडी बिक्रीक सुविधा दैत अछि।',
      'agri-credit-irrigation': 'कम ब्याज पर कृषि ऋण, सोलर सिंचाई पंप आ सूक्ष्म सिंचाई पर सब्सिडी दैत अछि।',
      'soil-livestock-horticulture': 'निःशुल्क माटि जाँच, जैविक खेती, डेयरी, मछली पालन आ बागवानी हेतु सहायता दैत अछि।',
      'hospital-insurance': 'अस्पताल मे भर्ती, हृदय आ ठेहुनक ऑपरेशन तथा गंभीर बीमारीक निःशुल्क कैशलेस इलाज दैत अछि।',
      'medicines-screening-dialysis': 'सस्ता जेनेरिक दवाई, निःशुल्क स्वास्थ्य जाँच, डायलिसिस आ टीबी पोषण सहायता दैत अछि।',
      'maternal-child-nutrition': 'सुरक्षित प्रसव, गर्भवती महिलाक पोषण, टीकाकरण आ बच्चा सबहक निःशुल्क इलाज दैत अछि।',
      'scholarships-schooling': 'स्कूल आ कॉलेज विद्यार्थी केँ छात्रवृत्ति, आवासीय शिक्षा आ मध्याह्न भोजन दैत अछि।',
      'education-loan-coaching': 'उच्च शिक्षा लेल बिना गारंटी शिक्षा ऋण, ब्याज सब्सिडी आ प्रतियोगी परीक्षाक निःशुल्क कोचिंग दैत अछि।',
      'msme-vendor-credit': 'छोट व्यापारी, ठेला-खोमचा बला आ महिला समूह केँ बिना गारंटी व्यवसाय ऋण आ सब्सिडी दैत अछि।',
      'artisan-skills-jobs': 'कारीगर लोकनि केँ औजार किट, कौशल प्रशिक्षण, अप्रेंटिसशिप आ रोजगारक अवसर दैत अछि।',
      'housing-shelter': 'पक्का घर बनेबाक लेल आवास अनुदान, गृह ऋण सब्सिडी आ शहरी आश्रय प्रदान करैत अछि।',
      'solar-power-lpg': 'छत पर सोलर पैनल, मुफ्त बिजली आ उज्ज्वला निःशुल्क रसोई गैस कनेक्शन पर सब्सिडी दैत अछि।',
      'water-sanitation-land': 'हर घर नल सं शुद्ध जल, शौचालय अनुदान आ ग्रामीण संपत्ति कार्ड प्रदान करैत अछि।',
      'girl-child-women-safety': 'बेटीक शिक्षा हेतु बचत, मातृत्व नकद सहायता आ महिला सुरक्षा केन्द्र द्वारा मदद करैत अछि।',
      'pension-worker-insurance': 'वृद्धजन, विधवा, दिव्यांग आ असंगठित मजदूर केँ मासिक पेंशन आ दुर्घटना बीमा दैत अछि।',
      'legal-aid-courts': 'गरीब नागरिक केँ निःशुल्क वकील, लोक अदालत आ ग्राम न्यायालय सं त्वरित न्याय दिअवैत अछि।',
      'rti-consumer-cyber-labour': 'सूचना के अधिकार (RTI), उपभोक्ता शिकायत, साइबर फ्रॉड (1930) आ श्रम वेतन विवाद मे सहायता करैत अछि।'
    },
    docsGlossary: COMMON_DOCS_EN_HI,
    eligibilityGlossary: COMMON_ELIGIBILITY_HI,
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) — ${category} विभागक अंतर्गत ${authority} केर आधिकारिक योजना अछि। ई योजना ${domainSummary}${highlights ? ` प्रमुख विवरण: ${highlights}।` : ''} हेल्पलाइन: ${helpline}।`
  },

  doi: {
    langNameNative: 'डोगरी',
    labels: {
      verbatimHeading: 'मूल सरकारी दस्तावेज (इयां गै)',
      translatedHeading: 'डोगरी च अनुवादित सरकारी जानकारी',
      benefitHeading: 'मुक्ख लाभ',
      eligibilityHeading: 'पात्रता शर्तां',
      documentsHeading: 'जरूरी कागजात',
      authorityLabel: 'विभाग / मंत्रालय',
      helplineLabel: 'हेल्पलाइन',
      languageSelectLabel: 'भाशा चुनो',
      nativeMatchNote: 'मूल दस्तावेज पैहले शा डोगरी च ऐ'
    },
    categories: {
      'Agriculture & Farmers': 'खेतीबाड़ी ते किसान भलाई',
      'Healthcare & Insurance': 'सेहत ते इलाज बीमा',
      'Education & Scholarships': 'पढ़ाई ते वजीफा',
      'Livelihood & MSME': 'रोजगार, हुनर ते लघु उद्योग',
      'Housing & Urban Civic': 'घर, बिजली ते जन सुविधा',
      'Women & Social Security': 'जनांनियां, बच्चे ते समाज सुरक्षा',
      'Legal Aid & Rights': 'मुफ्त कानूनी मदद ते हक'
    },
    domains: {
      'crop-insurance': 'बरखा, गड़े ते हड़ कन्नै फसल नुकसान पर बीमा सुरक्षा ते सीधे बैंक खाते च मुआवजा दिंदी ऐ।',
      'farmer-income-mandi': 'किसानां गी सीधी माली मदद, समर्थन मूल्य ते ऑनलाइन मंडी बिक्री दी सहूलत दिंदी ऐ।',
      'agri-credit-irrigation': 'घट्ट ब्याज पर खेती कर्जा, सोलर पंप ते सिंचाई उपकरणें पर सब्सिडी दिंदी ऐ।',
      'soil-livestock-horticulture': 'मुफ्त मिट्टी जांच, जैविक खेती, डेयरी, मच्छी पालन ते बागवानी च मदद करदी ऐ।',
      'hospital-insurance': 'हस्पताल च दाखला, दिल ते गोड्डे दे ऑपरेशन ते गंभीर बिमारियां दा मुफ्त कैशलेस इलाज दिंदी ऐ।',
      'medicines-screening-dialysis': 'सस्ती जेनेरिक दवाइयां, मुफ्त जांच, डायलिसिस ते टीबी खुराक मदद दिंदी ऐ।',
      'maternal-child-nutrition': 'सुरक्षित जनेपा, मां दी खुराक, टीकाकरण ते बच्चें दा मुफ्त इलाज करदी ऐ।',
      'scholarships-schooling': 'स्कूल ते कॉलेज दे बच्चें गी वजीफा, रिहायशी पढ़ाई ते मिड-डे-मील दिंदी ऐ।',
      'education-loan-coaching': 'उच्च पढ़ाई आस्तै बिना गारंटी कर्जा, ब्याज छूट ते इम्तिहान दी मुफ्त कोचिंग दिंदी ऐ।',
      'msme-vendor-credit': 'निक्के व्यापारियां, रेहड़ी लाणे वालें ते स्वयं सहायता समूहां गी बिना गारंटी कर्जा दिंदी ऐ।',
      'artisan-skills-jobs': 'कारीगरां गी औजार किट, हुनर सिखलाई ते रोजगार दे मौके दिंदी ऐ।',
      'housing-shelter': 'पक्का घर बणाने आस्तै मदद, घर कर्जे पर ब्याज छूट ते शहरी रैन-बसेरे दिंदी ऐ।',
      'solar-power-lpg': 'छत पर सोलर पैनल, मुफ्त बिजली ते उज्ज्वला मुफ्त गैस कनेक्शन पर सब्सिडी दिंदी ऐ।',
      'water-sanitation-land': 'हर घर नल दा साफ पानी, शौचालय अनुदान ते पिंड दी जायदाद कार्ड दिंदी ऐ।',
      'girl-child-women-safety': 'कुड़ियां दी पढ़ाई लेई बचत, मातृत्व मदद ते जनांनियां दी सुरक्षा आस्तै मदद करदी ऐ।',
      'pension-worker-insurance': 'बजुर्गां, विधवाएं, दिव्यांगां ते मजदूरां गी महाना पेंशन ते हादसा बीमा दिंदी ऐ।',
      'legal-aid-courts': 'गरीब लोकां गी मुफ्त वकील, लोक अदालत ते ग्राम अदालत रांई जल्दी न्याय दिंदी ऐ।',
      'rti-consumer-cyber-labour': 'सूचना दा हक (RTI), ग्राहक शिकायत, साइबर ठगी (1930) ते मजदूर पगार मसले हल करदी ऐ।'
    },
    docsGlossary: COMMON_DOCS_EN_HI,
    eligibilityGlossary: COMMON_ELIGIBILITY_HI,
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) — ${category} विभाग हेठ ${authority} दी सरकारी स्कीम ऐ। एह स्कीम ${domainSummary}${highlights ? ` मुक्ख गल्लां: ${highlights}।` : ''} हेल्पलाइन: ${helpline}।`
  },

  brx: {
    langNameNative: 'बड़ो',
    labels: {
      verbatimHeading: 'गुबै सरकारी फोरमान (जेरै दं)',
      translatedHeading: 'बड़ो रावआव दानखांनाय फोरमायथि',
      benefitHeading: 'गाहाय मुलाम्फा',
      eligibilityHeading: 'मोजां गोनांथि राहा',
      documentsHeading: 'गोनां जानाय फोरमान बिलाइ',
      authorityLabel: 'बिफान / मन्त्रिमाव',
      helplineLabel: 'हेल्पलाइन',
      languageSelectLabel: 'राव सायख',
      nativeMatchNote: 'गुबै बिलाइया सिगांनिफ्रायनो बड़ो रावआव दं'
    },
    categories: {
      'Agriculture & Farmers': 'आबाद आरो आबादारि जौगानाय',
      'Healthcare & Insurance': 'सावस्रि आरो फाहामथाय इन्सुरेन्स',
      'Education & Scholarships': 'सोलोंथाय आरो स्कलारसिप',
      'Livelihood & MSME': 'जिउ खांथाय, रोंगौथि आरो MSME',
      'Housing & Urban Civic': 'न’-बांग्ला, मोब्लिब आरो नोगोरारि हाबा',
      'Women & Social Security': 'आयजो, गथ’ आरो समाज रैखाथि',
      'Legal Aid & Rights': 'बेसेन नाङै आयेन मदद आरो मोनथाय'
    },
    domains: {
      'crop-insurance': 'अखा, बारहुंखा आरो दैबानाजों आबाद खहा जानायनि हेंथायै इन्सुरेन्स रैखाथि आरो बैंक खाथायाव रां मदद होयो।',
      'farmer-income-mandi': 'आबादारिफोरनो रां मदद, थि बेसेन आरो अनलाइन मान्दि फाननायनि खाबु होयो।',
      'agri-credit-irrigation': 'खम सुतजों आबाद दाहार, सलार पाम्प आरो दै लानायनि साबसिदि होयो।',
      'soil-livestock-horticulture': 'बेसेन नाङै हा नायबिजिरनाय, गाइ-मोसौ, ना फिसिनाय आरो बागान आबादाव हेफाजाब होयो।',
      'hospital-insurance': 'देहाफाहामसालियाव थानाय आरो गोब्राब बेरामनि अपारेसननि थाखाय बेसेन नाङै फाहामथाय होयो।',
      'medicines-screening-dialysis': 'गोरलै बेसेनाव मुलि, बेसेन नाङै देहा नायनाय, दायालिसिस आरो टिबि आदार मदद होयो।',
      'maternal-child-nutrition': 'रैखा गोनां गथ’ जोनोम, बिमा आदार, टिका आरो गथ’फोरनि बेसेन नाङै फाहामथाय होयो।',
      'scholarships-schooling': 'फरायसालि आरो कलेजाव फरायसाफोरनो स्कलारसिप, होस्टेल सोलोंथाय आरो साननि आदार होयो।',
      'education-loan-coaching': 'गोजौ सोलोंथायनि थाखाय ग्यारेन्टि गैयालासे दाहार, सुत रेहाइ आरो बेसेन नाङै कचिं होयो।',
      'msme-vendor-credit': 'फिसा फालांगिरि आरो आयजो हान्जाफोरनो ग्यारेन्टि गैयालासे फालांगि दाहार आरो साबसिदि होयो।',
      'artisan-skills-jobs': 'खामानि मावग्राफोरनो आइजें-आयला, रोंगौथि सोलोंथाय आरो साख्रिनि खाबु होयो।',
      'housing-shelter': 'गोथार न’ लुनायनि थाखाय रां मदद, न’ दाहार सुत रेहाइ आरो नोगोर थाग्रा जायगा होयो।',
      'solar-power-lpg': 'न’ उख्रायाव सलार पेनेल, बेसेन नाङै मोब्लिब आरो उज्ज्वला गेस कानेकसन साबसिदि होयो।',
      'water-sanitation-land': 'न’फ्रोमबो नल दै, हाग्रा न’ मदद आरो गामि सम्पति कार्ड होयो।',
      'girl-child-women-safety': 'हिन्जावसा सोलोंथाय रां जमा, बिमा मदद आरो आयजो रैखाथिनि थाखाय हेफाजाब होयो।',
      'pension-worker-insurance': 'बोराय-बुरै, बिधबा, दिव्यांग आरो खामानि मावग्राफोरनो दानफ्रोमबो पेन्सन आरो इन्सुरेन्स होयो।',
      'legal-aid-courts': 'निखावरिफोरनो बेसेन नाङै उकिल, लोक अदालत आरो गामि बिचारजों गोख्रै न्याय होयो।',
      'rti-consumer-cyber-labour': 'RTI मोनथाय, बायग्रा अजद, साइबार फ्रड हेल्पलाइन (1930) आरो हाजिरा जेंना सुस्रांङो।'
    },
    docsGlossary: COMMON_DOCS_EN_HI,
    eligibilityGlossary: COMMON_ELIGIBILITY_HI,
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) — ${category} बिफाननि सिङाव ${authority} नि सरकारी बिथांखि। बे बिथांखिया ${domainSummary}${highlights ? ` गाहाय खौरां: ${highlights}।` : ''} हेल्पलाइन: ${helpline}।`
  },

  sa: {
    langNameNative: 'संस्कृतम्',
    labels: {
      verbatimHeading: 'मूल-अधिकृत-पाठः (यथावत्)',
      translatedHeading: 'संस्कृते अनूदितः अधिकृत-विवरणः',
      benefitHeading: 'मुख्यः लाभः',
      eligibilityHeading: 'पात्रता-नियमाः',
      documentsHeading: 'आवश्यकानि प्रपत्राणि',
      authorityLabel: 'विभागः / मन्त्रालयः',
      helplineLabel: 'सहायता-दूरवाणी',
      languageSelectLabel: 'अनुवाद-भाषां चिनुत',
      nativeMatchNote: 'मूल-प्रपत्रं पूर्वमेव संस्कृते विद्यते'
    },
    categories: {
      'Agriculture & Farmers': 'कृषिः कृषक-कल्याणञ्च',
      'Healthcare & Insurance': 'स्वास्थ्यं चिकित्सा-बीमा च',
      'Education & Scholarships': 'शिक्षा छात्रवृत्तिश्च',
      'Livelihood & MSME': 'आजीविका कौशलं लघु-उद्योगश्च',
      'Housing & Urban Civic': 'आवासः ऊर्जा नागरिक-सेवाश्च',
      'Women & Social Security': 'महिला-बाल-सामाजिक-सुरक्षा',
      'Legal Aid & Rights': 'निःशुल्क-विधिक-सहायता अधिकाराश्च'
    },
    domains: {
      'crop-insurance': 'अकाल-वृष्टि-शिलावृष्टि-जलप्लावन-दुर्भिक्षादिभ्यः शस्य-हानौ बीमा-रक्षणं प्रत्यक्ष-वित्त-क्षतिपूर्तिं च ददाति।',
      'farmer-income-mandi': 'कृषकेभ्यः प्रत्यक्ष-आर्थिक-सहायतां न्यूनतम-समर्थन-मूल्यं डिजिटल-विपणन-सुविधां च प्रददाति।',
      'agri-credit-irrigation': 'न्यून-वृद्ध्या कृषि-ऋणं सौर-सिञ्चन-यन्त्रं सूक्ष्म-सिञ्चन-सहाय्यं च यच्छति।',
      'soil-livestock-horticulture': 'निःशुल्क-मृदा-परीक्षणं जैविक-कृषिं गोपालनं मत्स्यपालनं मधुमक्षिकापालनं उद्यानकृषिं च समर्थयति।',
      'hospital-insurance': 'चिकित्सालय-प्रवेशे हृदय-जानु-शस्त्रक्रियायां गम्भीर-रोगेषु च निःशुल्कोपचारं प्रददाति।',
      'medicines-screening-dialysis': 'सुलभ-औषधानि निःशुल्क-परीक्षणं वृक्क-डायलिसिसं यक्ष्म-पोषण-सहायतां च ददाति।',
      'maternal-child-nutrition': 'सुरक्षित-प्रसवं मातृ-पोषणं शिशु-टीकाकरणं बाल-शस्त्रक्रियां च निःशुल्कं समर्थयति।',
      'scholarships-schooling': 'विद्यालय-महाविद्यालय-छात्रेभ्यः छात्रवृत्तिम् आवासीय-शिक्षां मध्याह्न-भोजनं च ददाति।',
      'education-loan-coaching': 'उच्च-शिक्षायै प्रतिभूति-रहितं ऋणं वृद्धि-सहाय्यं प्रतियोगि-परीक्षा-प्रशिक्षणं च प्रददाति।',
      'msme-vendor-credit': 'लघु-व्यवसायिभ्यः पथ-विक्रेतृभ्यः महिला-समूहेभ्यश्च प्रतिभूति-रहितं व्यवसाय-ऋणं ददाति।',
      'artisan-skills-jobs': 'शिल्पिभ्यः उपकरण-सङ्ग्रहं कौशल-प्रशिक्षणं वृत्ति-अवसरान् च प्रददाति।',
      'housing-shelter': 'सुदृढ-गृह-निर्माणाय आर्थिक-सहायतां गृह-ऋण-सहाय्यं नगर-आश्रय-गृहाणि च ददाति।',
      'solar-power-lpg': 'गृह-छदे सौर-विद्युत्-यन्त्रं निःशुल्क-विद्युतं पाक-वायु-संयोजनं च सहायते।',
      'water-sanitation-land': 'प्रतिगृहं नल-जलं शौचालय-सहायतां भूजल-संरक्षणं ग्राम-सम्पत्ति-पत्रं च ददाति।',
      'girl-child-women-safety': 'कन्या-शिक्षा-सञ्चयं मातृत्व-धन-सहायतां महिला-रक्षण-केन्द्रं च प्रवर्धयति।',
      'pension-worker-insurance': 'वृद्धेभ्यः विधवाभ्यः दिव्याङ्गेभ्यः श्रमिकेभ्यश्च मासिक-वृत्यनुदानं दुर्घटना-बीमां च यच्छति।',
      'legal-aid-courts': 'दरिद्र-नागरिकेभ्यः निःशुल्क-अधिवक्तारं लोक-अदालतं ग्राम-न्यायालयं च प्रददाति।',
      'rti-consumer-cyber-labour': 'सूचना-अधिकारम् (RTI) उपभोक्तृ-रक्षणं साइबर-सहायतां (१९३०) श्रमिक-वेतन-निवारणं च करोति।'
    },
    docsGlossary: COMMON_DOCS_EN_HI,
    eligibilityGlossary: COMMON_ELIGIBILITY_HI,
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) — ${category} विभागान्तर्गता ${authority} संस्थायाः अधिकृता योजना अस्ति। एषा योजना ${domainSummary}${highlights ? ` मुख्य-सङ्ख्याः: ${highlights}।` : ''} सहायता-दूरवाणी: ${helpline}।`
  },

  ne: {
    langNameNative: 'नेपाली',
    labels: {
      verbatimHeading: 'मूल आधिकारिक विवरण (जस्ताको तस्तै)',
      translatedHeading: 'नेपालीमा अनुवादित आधिकारिक विवरण',
      benefitHeading: 'मुख्य लाभ',
      eligibilityHeading: 'पात्रता मापदण्ड',
      documentsHeading: 'आवश्यक कागजातहरू',
      authorityLabel: 'विभाग / मन्त्रालय',
      helplineLabel: 'हेल्पलाइन',
      languageSelectLabel: 'अनुवाद भाषा छान्नुहोस्',
      nativeMatchNote: 'मूल कागजात पहिले नै नेपालीमा उपलब्ध छ'
    },
    categories: {
      'Agriculture & Farmers': 'कृषि तथा किसान कल्याण',
      'Healthcare & Insurance': 'स्वास्थ्य तथा चिकित्सा बीमा',
      'Education & Scholarships': 'शिक्षा तथा छात्रवृत्ति',
      'Livelihood & MSME': 'जीविकोपार्जन, सीप र MSME',
      'Housing & Urban Civic': 'आवास, ऊर्जा र नागरिक सेवा',
      'Women & Social Security': 'महिला, बालबालिका र सामाजिक सुरक्षा',
      'Legal Aid & Rights': 'निःशुल्क कानुनी सहायता र अधिकार'
    },
    domains: {
      'crop-insurance': 'बेमौसमी वर्षा, असिना, बाढी र खडेरीबाट हुने बाली क्षतिको बीमा सुरक्षा र सीधा बैंक खातामा क्षतिपूर्ति प्रदान गर्दछ।',
      'farmer-income-mandi': 'किसानहरूलाई सीधा आर्थिक सहायता, न्यूनतम समर्थन मूल्य र डिजिटल मण्डी बिक्रीको सुविधा दिन्छ।',
      'agri-credit-irrigation': 'कम ब्याजदरमा कृषि ऋण, सोलार सिँचाइ पम्प र थोपा सिँचाइमा सरकारी अनुदान प्रदान गर्दछ।',
      'soil-livestock-horticulture': 'निःशुल्क माटो परीक्षण, प्राङ्गारिक खेती, डेरी, माछापालन, मौरीपालन र बागवानीमा सहयोग गर्दछ।',
      'hospital-insurance': 'अस्पताल भर्ना, मुटु तथा घुँडाको शल्यक्रिया र गम्भीर रोगहरूको निःशुल्क क्यासलेस उपचार प्रदान गर्दछ।',
      'medicines-screening-dialysis': 'सस्तो जेनेरिक औषधि, निःशुल्क स्वास्थ्य जाँच, डायलाइसिस र क्षयरोग पोषण सहायता उपलब्ध गराउँछ।',
      'maternal-child-nutrition': 'सुरक्षित प्रसूति, गर्भवती आमाको पोषण, खोप र बालबालिकाको निःशुल्क उपचारमा सहयोग गर्दछ।',
      'scholarships-schooling': 'विद्यालय र कलेजका विद्यार्थीहरूलाई छात्रवृत्ति, आवासीय शिक्षा र दिवा खाजा प्रदान गर्दछ।',
      'education-loan-coaching': 'उच्च शिक्षाका लागि धितो बिनाको ऋण, ब्याज अनुदान र प्रतिस्पर्धात्मक परीक्षाको निःशुल्क कोचिङ दिन्छ।',
      'msme-vendor-credit': 'साना व्यवसायी, सडक विक्रेता र महिला समूहलाई धितो बिना सस्तो ब्याजमा व्यवसाय ऋण र अनुदान दिन्छ।',
      'artisan-skills-jobs': 'परम्परागत कालीगढहरूलाई औजार किट, सीप तालिम, प्रशिक्षार्थी र रोजगारीको अवसर प्रदान गर्दछ।',
      'housing-shelter': 'पक्की घर निर्माणका लागि अनुदान, गृह ऋण ब्याज छुट र शहरी आश्रय गृह प्रदान गर्दछ।',
      'solar-power-lpg': 'छतमा सोलार प्यानल, निःशुल्क बिजुली र उज्ज्वला निःशुल्क ग्यास जडानमा अनुदान प्रदान गर्दछ।',
      'water-sanitation-land': 'घरघरमा धाराको स्वच्छ पानी, शौचालय अनुदान, भूमिगत जल संरक्षण र ग्रामीण सम्पत्ति कार्ड दिन्छ।',
      'girl-child-women-safety': 'छोरीहरूको शिक्षा बचत, मातृत्व नगद सहायता, महिला सुरक्षा केन्द्र र सशक्तीकरणमा मद्दत गर्दछ।',
      'pension-worker-insurance': 'ज्येष्ठ नागरिक, एकल महिला, अपाङ्गता भएका र असंगठित श्रमिकलाई मासिक पेन्सन र दुर्घटना बीमा दिन्छ।',
      'legal-aid-courts': 'गरिब नागरिकहरूलाई निःशुल्क वकिल, लोक अदालत र ग्राम न्यायालय मार्फत छिटो न्याय दिलाउँछ।',
      'rti-consumer-cyber-labour': 'सूचनाको हक (RTI), उपभोक्ता उजुरी, साइबर ठगी हेल्पलाइन (1930) र श्रमिक तलब विवाद समाधान गर्दछ।'
    },
    docsGlossary: COMMON_DOCS_EN_HI,
    eligibilityGlossary: COMMON_ELIGIBILITY_HI,
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) — ${category} अन्तर्गत ${authority} द्वारा सञ्चालित आधिकारिक योजना हो। यस योजनाले ${domainSummary}${highlights ? ` मुख्य विवरण: ${highlights}।` : ''} हेल्पलाइन: ${helpline}।`
  },

  ks: {
    langNameNative: 'कॉशुर / کٲشُر',
    labels: {
      verbatimHeading: 'اصل سرکاری دستاویز (ہوبہو)',
      translatedHeading: 'کٲشرِس منٛز ترجمہٕ شُدٕ تفصیل',
      benefitHeading: 'بنیادی فٲیدٕ',
      eligibilityHeading: 'اہلیتُک معیار',
      documentsHeading: 'ضروری کاغذات',
      authorityLabel: 'محکمہ / وزارت',
      helplineLabel: 'ہیلپ لائن',
      languageSelectLabel: 'زبان ژٲریو',
      nativeMatchNote: 'اصل دستاویز چھُ گۄڈٕ پؠٹھٕے کٲشرِس منٛز'
    },
    categories: {
      'Agriculture & Farmers': 'زراعت تہٕ کسان فلاح',
      'Healthcare & Insurance': 'صحت تہٕ علاج بیمہ',
      'Education & Scholarships': 'تعلیم تہٕ وظٲیف',
      'Livelihood & MSME': 'روزگار، ہُنر تہٕ چھوٹ کاروبار',
      'Housing & Urban Civic': 'مکان، بجلی تہٕ عوامی سہولیات',
      'Women & Social Security': 'زنانہٕ، بچہٕ تہٕ سماجی تحفظ',
      'Legal Aid & Rights': 'مُفت قانونی مدد تہٕ حقوق'
    },
    domains: {
      'crop-insurance': 'بے وقت روٗد، شین، سیلاب تہٕ خشک سالی سٟتؠ فصل نُقصانَس پیٹھ بیمہ تحفظ تہٕ بینک مُعاوضہٕ دیوان۔',
      'farmer-income-mandi': 'کسانَن براہِ راست مالی مدد، کم از کم قیمت تہٕ آن لائن منڈی سہولیت فراہم کران۔',
      'agri-credit-irrigation': 'کم سودَس پیٹھ زرعی قرضہٕ، سولر پمپ تہٕ آبپاشی سبسڈی دیوان۔',
      'soil-livestock-horticulture': 'مُفت مٔژ جانچ، ڈیری، مچھلی پالَن، ماچھ شہد تہٕ باغبانی خٲطرٕ مدد دیوان۔',
      'hospital-insurance': 'ہسپتالَس منٛز داخل گژھن، دل تہٕ کۄٹھ آپریشن تہٕ سنگین بؠمارٮ۪ن پیٹھ مُفت کیش لیس علاج دیوان۔',
      'medicines-screening-dialysis': 'سستہٕ جینرک دوٲیی، مُفت جانچ، ڈائیلاسز تہٕ تپ دق خوراک مدد دیوان۔',
      'maternal-child-nutrition': 'محفوظ زچگی، ماجہِ ہُنٛد خوراک، بچہٕ ٹیکہٕ تہٕ مُفت بچہٕ علاج فراہم کران۔',
      'scholarships-schooling': 'اسکول تہٕ کالج طالب علمَن وظٲیف، رہائشی تعلیم تہٕ دوپہرُک کھٮ۪ن دیوان۔',
      'education-loan-coaching': 'اعلیٰ تعلیمہٕ خٲطرٕ بغیر ضمانت قرضہٕ، سود سبسڈی تہٕ مُفت کوچنگ فراہم کران۔',
      'msme-vendor-credit': 'لوکٹ کاروبار، ریڑھی والَن تہٕ زنانہٕ گروپَن بغیر ضمانت قرضہٕ دیوان۔',
      'artisan-skills-jobs': 'دستکارَن اوزار کٹ، ہُنر تربیت تہٕ روزگار موقعہٕ فراہم کران۔',
      'housing-shelter': 'پکُ مکان بناونہٕ خٲطرٕ مدد، مکان قرضہٕ سبسڈی تہٕ شہری پناہ گاہ دیوان۔',
      'solar-power-lpg': 'گھرَس پیٹھ سولر پینل، مُفت بجلی تہٕ اُجولا گیس کنکشن سبسڈی دیوان۔',
      'water-sanitation-land': 'پرتھ گھرَس نلکُ صاف آب، بیت الخلاء مدد تہٕ دیہی جائیداد کارڈ دیوان۔',
      'girl-child-women-safety': 'کوٗرٮ۪ن ہٕنٛدِ تعلیم بچت، زچگی مدد تہٕ زنانہٕ حفاظت خٲطرٕ مدد کران۔',
      'pension-worker-insurance': 'بزرگَن، بیواہَن، معذورَن تہٕ مزدورَن ماہانہ پینشن تہٕ بیمہ دیوان۔',
      'legal-aid-courts': 'غریب شہریَن مُفت وکیل، لوک عدالت تہٕ گرام عدالت ذٔریعہٕ انصاف دِناوان۔',
      'rti-consumer-cyber-labour': 'RTI حق، صارفین شکایت، سائبر فراڈ مدد (1930) تہٕ مزدور اجرت حل کران۔'
    },
    docsGlossary: [
      [/aadhaar/i, 'آدھار کارڈ'],
      [/bank/i, 'بینک پاس بک'],
      [/ration/i, 'راشن کارڈ'],
      [/land|khatauni|patta/i, 'زمینُک ریکارڈ'],
      [/income/i, 'آمدنی سرٹیفکیٹ'],
      [/caste/i, 'ذات سرٹیفکیٹ'],
      [/photo/i, 'پاسپورٹ فوٹو'],
      [/mobile/i, 'موبائل نمبر']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) چھُ ${category} تحت ${authority} ہٕنٛز سرکاری اسکیم۔ یِہ اسکیم ${domainSummary}${highlights ? ` اہم تفصیل: ${highlights}۔` : ''} ہیلپ لائن: ${helpline}۔`
  },

  mni: {
    langNameNative: 'ꯃꯩꯇꯩꯂꯣꯟ',
    labels: {
      verbatimHeading: 'ꯑꯁꯦꯡꯕꯥ ꯁꯔꯀꯥꯔꯒꯤ ꯋꯥꯔꯣꯜ (ꯍꯧꯔꯛꯄꯗꯥ)',
      translatedHeading: 'ꯃꯩꯇꯩꯂꯣꯟꯗꯥ ꯍꯟꯗꯣꯛꯄꯥ ꯁꯔꯀꯥꯔꯒꯤ ꯏ-ꯄꯥꯎ',
      benefitHeading: 'ꯃꯔꯨꯑꯣꯏꯕꯥ ꯀꯥꯟꯅꯕꯥ',
      eligibilityHeading: 'ꯃꯇꯤꯛ ꯆꯥꯕꯒꯤ ꯃꯑꯣꯡ',
      documentsHeading: 'ꯃꯊꯧ ꯇꯥꯕꯥ ꯆꯦ-ꯆꯥꯡꯁꯤꯡ',
      authorityLabel: 'ꯂꯣꯏꯁꯪ / ꯃꯟꯇ꯭ꯔꯥꯂꯌ',
      helplineLabel: 'ꯍꯦꯜꯄꯂꯥꯏꯟ',
      languageSelectLabel: 'ꯂꯣꯟ ꯈꯟꯕꯤꯌꯨ',
      nativeMatchNote: 'ꯑꯁꯦꯡꯕꯥ ꯆꯦ-ꯆꯥꯡ ꯑꯁꯤ ꯃꯩꯇꯩꯂꯣꯟꯗꯥ ꯂꯩꯔꯦ'
    },
    categories: {
      'Agriculture & Farmers': 'ꯂꯧꯎ-ꯁꯤꯡꯎ ꯑꯃꯁꯨꯡ ꯂꯧꯃꯤ ꯌꯥꯏꯐ-ꯊꯧꯔꯥꯡ',
      'Healthcare & Insurance': 'ꯍꯛꯁꯦꯜ ꯑꯃꯁꯨꯡ ꯂꯥꯌꯦꯡ ꯏꯟꯁꯨꯔꯦꯟꯁ',
      'Education & Scholarships': 'ꯃꯍꯩ-ꯃꯁꯤꯡ ꯑꯃꯁꯨꯡ ꯁ꯭ꯀꯣꯂꯥꯔꯁꯤꯞ',
      'Livelihood & MSME': 'ꯁꯤꯟ-ꯁꯥꯔꯣꯜ, ꯍꯩ-ꯁꯤꯡꯕꯥ ꯑꯃꯁꯨꯡ MSME',
      'Housing & Urban Civic': 'ꯌꯨꯝ-ꯀꯩ, ꯃꯩ-ꯂꯥꯏ ꯑꯃꯁꯨꯡ ꯃꯤꯌꯥꯝꯒꯤ ꯁꯦꯕꯥ',
      'Women & Social Security': 'ꯅꯨꯄꯤ, ꯑꯉꯥꯡ ꯑꯃꯁꯨꯡ ꯈꯨꯟꯅꯥꯏꯒꯤ ꯉꯥꯛ-ꯁꯦꯟꯕꯥ',
      'Legal Aid & Rights': 'ꯃꯃꯜ ꯌꯥꯎꯗꯕꯥ ꯑꯥꯏꯟꯒꯤ ꯃꯇꯦꯡ ꯑꯃꯁꯨꯡ ꯍꯛꯁꯤꯡ'
    },
    domains: {
      'crop-insurance': 'ꯅꯣꯡ-ꯂꯩ, ꯂꯦꯟ, ꯏꯆꯥꯎ ꯑꯃꯁꯨꯡ ꯀꯪꯂꯥꯅꯥ ꯃꯔꯝ ꯑꯣꯏꯗꯨꯅꯥ ꯂꯧ-ꯏꯡꯈꯣꯜ ꯃꯥꯡꯕꯗꯥ ꯏꯟꯁꯨꯔꯦꯟꯁ ꯑꯃꯁꯨꯡ ꯕꯦꯡꯛ ꯃꯇꯦꯡ ꯄꯤ꯫',
      'farmer-income-mandi': 'ꯂꯧꯃꯤꯁꯤꯡꯗꯥ ꯍꯛꯊꯦꯡꯅꯅꯥ ꯁꯦꯟꯒꯤ ꯃꯇꯦꯡ, MSP ꯑꯃꯁꯨꯡ ꯑꯣꯟꯂꯥꯏꯟ ꯃꯟꯗꯤ ꯌꯣꯟꯕꯒꯤ ꯈꯨꯗꯣꯡꯆꯥꯕꯥ ꯄꯤ꯫',
      'agri-credit-irrigation': 'ꯁꯦꯟꯗꯣꯏ ꯅꯦꯝꯅꯥ ꯂꯧꯎ-ꯁꯤꯡꯎꯒꯤ ꯁꯦꯟ-ꯊꯨꯝ ꯄꯨꯕꯥ, ꯁꯣꯂꯥꯔ ꯄꯝꯞ ꯑꯃꯁꯨꯡ ꯏꯁꯤꯡ ꯊꯥꯗꯕꯒꯤ ꯁꯕꯁꯤꯗꯤ ꯄꯤ꯫',
      'soil-livestock-horticulture': 'ꯃꯃꯜ ꯌꯥꯎꯗꯅꯥ ꯂꯩꯄꯥꯛ ꯌꯦꯡꯕꯥ, ꯁꯟ-ꯏꯔꯣꯏ, ꯉꯥ ꯌꯣꯛꯄꯥ, ꯈꯣꯏ ꯌꯣꯛꯄꯥ ꯑꯃꯁꯨꯡ ꯂꯩ-ꯍꯩ ꯊꯥꯕꯗꯥ ꯃꯇꯦꯡ ꯄꯤ꯫',
      'hospital-insurance': 'ꯍꯣꯁ꯭ꯄꯤꯇꯥꯜꯗꯥ ꯂꯥꯌꯦꯡꯕꯥ, ꯊꯃꯣꯏ ꯑꯃꯁꯨꯡ ꯈꯨꯎ ꯑꯣꯄꯔꯦꯁꯟꯒꯤ ꯀꯦꯁꯂꯦꯁ ꯃꯃꯜ ꯌꯥꯎꯗꯕꯥ ꯂꯥꯌꯦꯡ ꯄꯤ꯫',
      'medicines-screening-dialysis': 'ꯃꯃꯜ ꯍꯣꯡꯕꯥ ꯍꯤꯗꯥꯛ-ꯂꯥꯡꯊꯛ, ꯃꯃꯜ ꯌꯥꯎꯗꯅꯥ ꯍꯛꯁꯦꯜ ꯌꯦꯡꯕꯥ, ꯗꯥꯌꯥꯂꯤꯁꯤꯁ ꯑꯃꯁꯨꯡ TB ꯃꯇꯦꯡ ꯄꯤ꯫',
      'maternal-child-nutrition': 'ꯑꯉꯥꯡ ꯎꯟꯕꯗꯥ ꯉꯥꯛ-ꯁꯦꯟꯕꯥ, ꯃꯃꯥꯒꯤ ꯆꯤꯟꯖꯥꯛ, ꯇꯤꯀꯥ ꯊꯥꯕꯥ ꯑꯃꯁꯨꯡ ꯑꯉꯥꯡꯒꯤ ꯂꯥꯌꯦꯡ ꯄꯤ꯫',
      'scholarships-schooling': 'ꯁ꯭ꯀꯨꯜ ꯑꯃꯁꯨꯡ ꯀꯣꯂꯦꯖ ꯃꯍꯩꯔꯣꯏꯁꯤꯡꯗꯥ ꯁ꯭ꯀꯣꯂꯥꯔꯁꯤꯞ, ꯍꯣꯁ꯭ꯇꯦꯜ ꯃꯍꯩ-ꯃꯁꯤꯡ ꯑꯃꯁꯨꯡ ꯅꯨꯡꯊꯤꯜ ꯆꯥꯛ ꯄꯤ꯫',
      'education-loan-coaching': 'ꯑꯋꯥꯡꯕꯥ ꯃꯍꯩ-ꯃꯁꯤꯡꯒꯤ ꯒ꯭ꯌꯥꯔꯦꯟꯇꯤ ꯌꯥꯎꯗꯕꯥ ꯂꯣꯟ, ꯁꯦꯟꯗꯣꯏ ꯀꯛꯄꯥ ꯑꯃꯁꯨꯡ ꯃꯃꯜ ꯌꯥꯎꯗꯕꯥ ꯀꯣꯆꯤꯡ ꯄꯤ꯫',
      'msme-vendor-credit': 'ꯑꯄꯤꯀꯄꯥ ꯂꯂꯣꯟ-ꯏꯇꯤꯛ ꯇꯧꯕꯥ, ꯂꯝꯕꯤ ꯃꯇꯥꯏꯗꯥ ꯌꯣꯟꯕꯥ ꯑꯃꯁꯨꯡ ꯅꯨꯄꯤ ꯀꯥꯡꯕꯨꯁꯤꯡꯗꯥ ꯂꯣꯟ ꯄꯤ꯫',
      'artisan-skills-jobs': 'ꯈꯨꯠ-ꯁꯥ ꯍꯩꯕꯥ ꯁꯤꯟꯃꯤꯁꯤꯡꯗꯥ ꯈꯨꯠꯂꯥꯏ, ꯍꯩ-ꯁꯤꯡꯕꯥ ꯇꯝꯕꯤꯕꯥ ꯑꯃꯁꯨꯡ ꯊꯕꯛ ꯐꯪꯕꯒꯤ ꯃꯇꯦꯡ ꯄꯤ꯫',
      'housing-shelter': 'ꯑꯆꯦꯠꯄꯥ ꯌꯨꯝ ꯁꯥꯕꯗꯥ ꯁꯦꯟꯒꯤ ꯃꯇꯦꯡ, ꯌꯨꯝ ꯁꯥꯕꯒꯤ ꯂꯣꯟ ꯁꯦꯟꯗꯣꯏ ꯀꯛꯄꯥ ꯑꯃꯁꯨꯡ ꯂꯩꯐꯝ ꯄꯤ꯫',
      'solar-power-lpg': 'ꯌꯨꯝ ꯃꯊꯛꯇꯥ ꯁꯣꯂꯥꯔ ꯄꯦꯅꯦꯜ, ꯃꯃꯜ ꯌꯥꯎꯗꯕꯥ ꯃꯩ ꯑꯃꯁꯨꯡ ꯎꯖ꯭ꯖ꯭ꯋꯂꯥ LPG ꯒꯦꯁ ꯀꯅꯦꯛꯁꯟ ꯁꯕꯁꯤꯗꯤ ꯄꯤ꯫',
      'water-sanitation-land': 'ꯌꯨꯝ ꯈꯨꯗꯤꯡꯗꯥ ꯄꯥꯏꯞ ꯏꯁꯤꯡ, ꯑꯃꯥꯡ-ꯑꯇꯥ ꯁꯦꯡꯗꯣꯛꯄꯥ ꯑꯃꯁꯨꯡ ꯈꯨꯡꯒꯪꯒꯤ ꯂꯝ-ꯆꯦ ꯄꯤ꯫',
      'girl-child-women-safety': 'ꯅꯨꯄꯤꯃꯆꯥꯒꯤ ꯃꯍꯩ-ꯃꯁꯤꯡ ꯁꯦꯟ ꯇꯨꯡꯁꯤꯟꯕꯥ, ꯃꯃꯥ ꯑꯣꯏꯕꯒꯤ ꯃꯇꯦꯡ ꯑꯃꯁꯨꯡ ꯅꯨꯄꯤ ꯉꯥꯛ-ꯁꯦꯟꯕꯗꯥ ꯃꯇꯦꯡ ꯄꯤ꯫',
      'pension-worker-insurance': 'ꯑꯍꯜ ꯑꯣꯏꯔꯕꯥ, ꯂꯨꯈ꯭ꯔꯥ, ꯁꯣꯏ-ꯅꯥꯏꯕꯥ ꯑꯃꯁꯨꯡ ꯁꯤꯟꯃꯤꯁꯤꯡꯗꯥ ꯊꯥ ꯈꯨꯗꯤꯡꯒꯤ ꯄꯦꯟꯁꯟ ꯑꯃꯁꯨꯡ ꯏꯟꯁꯨꯔꯦꯟꯁ ꯄꯤ꯫',
      'legal-aid-courts': 'ꯂꯥꯏꯔꯕꯥ ꯃꯤꯌꯥꯝꯗꯥ ꯃꯃꯜ ꯌꯥꯎꯗꯕꯥ ꯎꯀꯤꯜ, ꯂꯣꯛ ꯑꯗꯥꯂꯠ ꯑꯃꯁꯨꯡ ꯈꯨꯡꯒꯪꯒꯤ ꯀꯣꯔ꯭ꯠ ꯃꯇꯦꯡ ꯄꯤ꯫',
      'rti-consumer-cyber-labour': 'RTI ꯍꯛ, ꯂꯂꯣꯟ-ꯏꯇꯤꯛ ꯋꯥꯀꯠ, ꯁꯥꯏꯕꯔ ꯊꯧꯗꯣꯛ (1930) ꯑꯃꯁꯨꯡ ꯁꯤꯟꯃꯤꯒꯤ ꯇꯂꯕ ꯋꯥꯊꯣꯛ ꯂꯣꯏꯁꯤꯜꯂꯤ꯫'
    },
    docsGlossary: [
      [/aadhaar/i, 'ꯑꯥꯙꯥꯔ ꯀꯥꯔ꯭ꯗ'],
      [/bank/i, 'ꯕꯦꯡꯛ ꯄꯥꯁꯕꯨꯛ'],
      [/ration/i, 'ꯔꯦꯁꯟ ꯀꯥꯔ꯭ꯗ'],
      [/land|khatauni|patta/i, 'ꯂꯝꯒꯤ ꯄꯠꯇꯥ / ꯆꯦ'],
      [/income/i, 'ꯁꯦꯟ-ꯊꯨꯝ ꯆꯦ'],
      [/photo/i, 'ꯐꯣꯇꯣ'],
      [/mobile/i, 'ꯃꯣꯕꯥꯏꯜ ꯅꯝꯕꯔ']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) ꯑꯁꯤ ${category} ꯃꯈꯥꯗꯥ ${authority} ꯅꯥ ꯄꯥꯏꯈꯠꯄꯥ ꯁꯔꯀꯥꯔꯒꯤ ꯊꯧꯔꯥꯡꯅꯤ꯫ ꯊꯧꯔꯥꯡ ꯑꯁꯤꯅꯥ ${domainSummary}${highlights ? ` ꯃꯔꯨꯑꯣꯏꯕꯥ ꯃꯁꯤꯡ: ${highlights}꯫` : ''} ꯍꯦꯜꯄꯂꯥꯏꯟ: ${helpline}꯫`
  },

  sat: {
    langNameNative: 'ᱥᱟᱱᱛᱟᱲᱤ',
    labels: {
      verbatimHeading: 'ᱢᱩᱲᱩᱛ ᱥᱚᱨᱠᱟᱨᱤ ᱚᱞ (ᱡᱮᱞᱮᱠᱟ ᱢᱮᱱᱟᱜᱼᱟ)',
      translatedHeading: 'ᱥᱟᱱᱛᱟᱲᱤ ᱛᱮ ᱛᱚᱨᱡᱚᱢᱟ ᱥᱚᱨᱠᱟᱨᱤ ᱵᱮᱣᱨᱟ',
      benefitHeading: 'ᱢᱩᱲᱩᱛ ᱞᱟᱵᱷ',
      eligibilityHeading: 'ᱞᱟᱹᱠᱛᱤᱭᱟᱱ ᱟᱹᱨᱤ',
      documentsHeading: 'ᱞᱟᱹᱠᱛᱤᱭᱟᱱ ᱠᱟᱜᱚᱡᱽ',
      authorityLabel: 'ᱵᱤᱵᱷᱟᱜᱽ / ᱢᱚᱱᱛᱨᱟᱞᱚᱭ',
      helplineLabel: 'ᱦᱮᱞᱯᱞᱟᱭᱤᱱ',
      languageSelectLabel: 'ᱯᱟᱹᱨᱥᱤ ᱵᱟᱪᱷᱟᱣ ᱢᱮ',
      nativeMatchNote: 'ᱢᱩᱲᱩᱛ ᱠᱟᱜᱚᱡᱽ ᱯᱟᱹᱦᱤᱞ ᱠᱷᱚᱱ ᱥᱟᱱᱛᱟᱲᱤ ᱛᱮ ᱢᱮᱱᱟᱜᱼᱟ'
    },
    categories: {
      'Agriculture & Farmers': 'ᱪᱟᱥ ᱟᱨ ᱪᱟᱹᱥᱤ ᱠᱚᱞᱭᱟᱱ',
      'Healthcare & Insurance': 'ᱥᱟᱶᱟᱨ ᱟᱨ ᱨᱟᱱ ᱵᱤᱢᱟ',
      'Education & Scholarships': 'ᱥᱮᱪᱮᱫ ᱟᱨ ᱥᱠᱚᱞᱟᱨᱥᱤᱯ',
      'Livelihood & MSME': 'ᱠᱟᱹᱢᱤ ᱟᱨ ᱦᱩᱰᱤᱧ ᱵᱮᱯᱟᱨ',
      'Housing & Urban Civic': 'ᱚᱲᱟᱜ, ᱵᱤᱡᱽᱞᱤ ᱟᱨ ᱫᱤᱥᱩᱣᱟᱹ ᱥᱮᱵᱟ',
      'Women & Social Security': 'ᱛᱤᱨᱞᱟᱹ, ᱜᱤᱫᱽᱨᱟᱹ ᱟᱨ ᱥᱟᱶᱛᱟ ᱨᱩᱠᱷᱤᱭᱟᱹ',
      'Legal Aid & Rights': 'ᱯᱷᱨᱤ ᱟᱹᱭᱤᱱ ᱜᱚᱲᱚ ᱟᱨ ᱟᱹᱭᱫᱟᱹᱨ'
    },
    domains: {
      'crop-insurance': 'ᱵᱮᱥᱚᱢᱚᱭ ᱫᱟᱜ, ᱟᱹᱨᱤᱞ ᱟᱨ ᱵᱟᱱ ᱠᱷᱟᱹᱛᱤᱨ ᱪᱟᱥ ᱱᱩᱠᱥᱟᱱ ᱞᱟᱹᱜᱤᱫ ᱵᱤᱢᱟ ᱨᱩᱠᱷᱤᱭᱟᱹ ᱟᱨ ᱵᱮᱸᱠ ᱠᱷᱟᱛᱟ ᱛᱮ ᱴᱟᱠᱟ ᱮᱢᱚᱜᱼᱟ ᱾',
      'farmer-income-mandi': 'ᱪᱟᱹᱥᱤ ᱠᱚ ᱥᱤᱫᱷᱟᱹ ᱴᱟᱠᱟ ᱜᱚᱲᱚ, MSP ᱟᱨ ᱚᱱᱞᱟᱭᱤᱱ ᱢᱟᱱᱰᱤ ᱟᱹᱠᱷᱨᱤᱧ ᱥᱩᱵᱤᱫᱷᱟ ᱮᱢᱚᱜᱼᱟ ᱾',
      'agri-credit-irrigation': 'ᱠᱚᱢ ᱥᱩᱫᱽ ᱛᱮ ᱪᱟᱥ ᱨᱤᱱ, ᱥᱚᱞᱟᱨ ᱯᱟᱢᱯ ᱟᱨ ᱫᱟᱜ ᱞᱟᱜᱟᱣ ᱥᱚᱵᱽᱥᱤᱰᱤ ᱮᱢᱚᱜᱼᱟ ᱾',
      'soil-livestock-horticulture': 'ᱯᱷᱨᱤ ᱦᱟᱥᱟ ᱛᱚᱱᱚᱞ, ᱜᱟᱹᱭ ᱠᱟᱰᱟ ᱟᱥᱩᱞ, ᱦᱟᱹᱠᱩ ᱟᱥᱩᱞ, ᱧᱮᱞᱮ ᱟᱥᱩᱞ ᱟᱨ ᱵᱟᱜᱟᱱ ᱪᱟᱥ ᱨᱮ ᱜᱚᱲᱚ ᱮᱢᱚᱜᱼᱟ ᱾',
      'hospital-insurance': 'ᱦᱟᱥᱯᱟᱛᱟᱞ ᱨᱮ ᱵᱷᱩᱨᱛᱤ, ᱨᱤᱫᱟᱹᱭ ᱟᱨ ᱜᱩᱱᱴᱷᱤ ᱚᱯᱟᱨᱮᱥᱚᱱ ᱞᱟᱹᱜᱤᱫ ᱯᱷᱨᱤ ᱠᱮᱥᱞᱮᱥ ᱨᱟᱱ ᱢᱩᱨᱜᱟᱹᱱ ᱮᱢᱚᱜᱼᱟ ᱾',
      'medicines-screening-dialysis': 'ᱠᱚᱢ ᱫᱟᱢ ᱨᱟᱱ, ᱯᱷᱨᱤ ᱦᱚᱲᱢᱚ ᱛᱚᱱᱚᱞ, ᱰᱟᱭᱞᱤᱥᱤᱥ ᱟᱨ ᱴᱤᱵᱤ ᱡᱚᱢᱟᱜ ᱜᱚᱲᱚ ᱮᱢᱚᱜᱼᱟ ᱾',
      'maternal-child-nutrition': 'ᱥᱩᱨᱚᱠᱷᱤᱛ ᱜᱤᱫᱽᱨᱟᱹ ᱡᱟᱱᱟᱢ, ᱟᱭᱳ ᱡᱚᱢᱟᱜ, ᱴᱤᱠᱟ ᱟᱨ ᱜᱤᱫᱽᱨᱟᱹ ᱯᱷᱨᱤ ᱨᱟᱱ ᱜᱚᱲᱚ ᱮᱢᱚᱜᱼᱟ ᱾',
      'scholarships-schooling': 'ᱟᱥᱲᱟ ᱟᱨ ᱠᱚᱞᱮᱡᱽ ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱠᱚ ᱥᱠᱚᱞᱟᱨᱥᱤᱯ, ᱦᱚᱥᱴᱮᱞ ᱥᱮᱪᱮᱫ ᱟᱨ ᱛᱤᱠᱤᱱ ᱫᱟᱠᱟ ᱮᱢᱚᱜᱼᱟ ᱾',
      'education-loan-coaching': 'ᱪᱮᱛᱟᱱ ᱥᱮᱪᱮᱫ ᱞᱟᱹᱜᱤᱫ ᱵᱤᱱᱟᱹ ᱡᱟᱢᱤᱱ ᱨᱤᱱ, ᱥᱩᱫᱽ ᱪᱷᱟᱰ ᱟᱨ ᱯᱷᱨᱤ ᱠᱚᱪᱤᱝ ᱮᱢᱚᱜᱼᱟ ᱾',
      'msme-vendor-credit': 'ᱦᱩᱰᱤᱧ ᱵᱮᱯᱟᱨᱤ, ᱦᱟᱴ ᱟᱹᱠᱷᱨᱤᱧᱤᱡ ᱟᱨ ᱛᱤᱨᱞᱟᱹ ᱜᱟᱫᱮᱞ ᱠᱚ ᱵᱤᱱᱟᱹ ᱡᱟᱢᱤᱱ ᱵᱮᱯᱟᱨ ᱨᱤᱱ ᱮᱢᱚᱜᱼᱟ ᱾',
      'artisan-skills-jobs': 'ᱠᱟᱹᱨᱤᱜᱚᱞ ᱠᱚ ᱦᱟᱹᱛᱤᱭᱟᱹᱨ ᱠᱤᱴ, ᱦᱩᱱᱟᱹᱨ ᱥᱮᱪᱮᱫ ᱟᱨ ᱪᱟᱹᱠᱨᱤ ᱨᱮᱱᱟᱜ ᱫᱟᱣ ᱮᱢᱚᱜᱼᱟ ᱾',
      'housing-shelter': 'ᱯᱟᱠᱟ ᱚᱲᱟᱜ ᱵᱮᱱᱟᱣ ᱞᱟᱹᱜᱤᱫ ᱴᱟᱠᱟ ᱜᱚᱲᱚ, ᱚᱲᱟᱜ ᱨᱤᱱ ᱥᱩᱫᱽ ᱪᱷᱟᱰ ᱟᱨ ᱛᱟᱦᱮᱸᱱ ᱴᱷᱟᱶ ᱮᱢᱚᱜᱼᱟ ᱾',
      'solar-power-lpg': 'ᱚᱲᱟᱜ ᱥᱟᱹᱲᱤᱢ ᱨᱮ ᱥᱚᱞᱟᱨ ᱯᱮᱱᱮᱞ, ᱯᱷᱨᱤ ᱵᱤᱡᱽᱞᱤ ᱟᱨ ᱩᱡᱽᱡᱽᱣᱚᱞᱟ ᱯᱷᱨᱤ ᱜᱮᱥ ᱠᱟᱱᱮᱠᱥᱚᱱ ᱮᱢᱚᱜᱼᱟ ᱾',
      'water-sanitation-land': 'ᱡᱚᱛᱚ ᱚᱲᱟᱜ ᱱᱚᱞ ᱫᱟᱜ, ᱯᱟᱭᱠᱷᱟᱱᱟ ᱜᱚᱲᱚ ᱟᱨ ᱟᱹᱛᱩ ᱡᱟᱭᱜᱟ ᱥᱚᱢᱯᱚᱛᱤ ᱠᱟᱨᱰ ᱮᱢᱚᱜᱼᱟ ᱾',
      'girl-child-women-safety': 'ᱠᱩᱲᱤ ᱜᱤᱫᱽᱨᱟᱹ ᱥᱮᱪᱮᱫ ᱥᱟᱧᱪᱟᱣ, ᱟᱭᱳ ᱴᱟᱠᱟ ᱜᱚᱲᱚ ᱟᱨ ᱛᱤᱨᱞᱟᱹ ᱨᱩᱠᱷᱤᱭᱟᱹ ᱛᱟᱞᱢᱟ ᱜᱚᱲᱚ ᱮᱢᱚᱜᱼᱟ ᱾',
      'pension-worker-insurance': 'ᱦᱟᱲᱟᱢ ᱵᱩᱲᱷᱤ, ᱨᱟᱺᱰᱤ, ᱫᱤᱵᱽᱭᱟᱝ ᱟᱨ ᱠᱟᱹᱢᱤᱭᱟᱹ ᱠᱚ ᱪᱟᱸᱫᱚ ᱯᱤᱪᱷᱤ ᱯᱮᱱᱥᱚᱱ ᱟᱨ ᱵᱤᱢᱟ ᱮᱢᱚᱜᱼᱟ ᱾',
      'legal-aid-courts': 'ᱨᱮᱸᱜᱮᱡ ᱦᱚᱲ ᱠᱚ ᱯᱷᱨᱤ ᱩᱠᱤᱞ, ᱞᱚᱠ ᱟᱫᱟᱞᱚᱛ ᱟᱨ ᱟᱹᱛᱩ ᱵᱤᱪᱟᱹᱨ ᱛᱮ ᱩᱥᱟᱹᱨᱟ ᱱᱮᱭᱟᱭ ᱮᱢᱚᱜᱼᱟ ᱾',
      'rti-consumer-cyber-labour': 'RTI ᱟᱹᱭᱫᱟᱹᱨ, ᱠᱤᱨᱤᱧᱤᱡ ᱥᱤᱠᱟᱹᱭᱚᱛ, ᱥᱟᱭᱵᱚᱨ ᱴᱷᱚᱠ ᱦᱮᱞᱯᱞᱟᱭᱤᱱ (1930) ᱟᱨ ᱠᱟᱹᱢᱤᱭᱟᱹ ᱵᱮᱛᱚᱱ ᱥᱚᱢᱟᱫᱷᱟᱱ ᱮᱢᱚᱜᱼᱟ ᱾'
    },
    docsGlossary: [
      [/aadhaar/i, 'ᱟᱫᱷᱟᱨ ᱠᱟᱨᱰ'],
      [/bank/i, 'ᱵᱮᱸᱠ ᱯᱟᱥᱵᱩᱠ'],
      [/ration/i, 'ᱨᱟᱥᱚᱱ ᱠᱟᱨᱰ'],
      [/land|khatauni|patta/i, 'ᱡᱟᱭᱜᱟ ᱯᱟᱴᱴᱟ / ᱯᱚᱨᱪᱟ'],
      [/income/i, 'ᱟᱢᱫᱟᱱᱤ ᱠᱟᱜᱚᱡᱽ'],
      [/photo/i, 'ᱯᱷᱚᱴᱚ'],
      [/mobile/i, 'ᱢᱚᱵᱟᱭᱤᱞ ᱱᱚᱢᱵᱚᱨ']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) — ${category} ᱵᱤᱵᱷᱟᱜᱽ ᱛᱟᱹᱨᱤ ᱨᱮ ${authority} ᱦᱚᱛᱮᱛᱮ ᱪᱟᱞᱟᱜ ᱠᱟᱱ ᱥᱚᱨᱠᱟᱨᱤ ᱡᱚᱡᱚᱱᱟ ᱠᱟᱱᱟ ᱾ ᱱᱚᱣᱟ ᱡᱚᱡᱚᱱᱟ ᱫᱚ ${domainSummary}${highlights ? ` ᱢᱩᱲᱩᱛ ᱮᱞ: ${highlights} ᱾` : ''} ᱦᱮᱞᱯᱞᱟᱭᱤᱱ: ${helpline} ᱾`
  },

  sd: {
    langNameNative: 'سنڌي',
    labels: {
      verbatimHeading: 'اصل سرڪاري عبارت (جيئن جو تيئن)',
      translatedHeading: 'سنڌي ۾ ترجمو ٿيل سرڪاري تفصيل',
      benefitHeading: 'مکيه فائدو',
      eligibilityHeading: 'اهليت جون شرطون',
      documentsHeading: 'گهربل دستاويز',
      authorityLabel: 'لاڳاپيل کاتو / وزارت',
      helplineLabel: 'هيلپ لائين',
      languageSelectLabel: 'ٻولي چونڊيو',
      nativeMatchNote: 'اصل دستاويز اڳ ئي سنڌي ۾ موجود آهي'
    },
    categories: {
      'Agriculture & Farmers': 'زراعت ۽ هارين جي ڀلائي',
      'Healthcare & Insurance': 'صحت ۽ طبي بيمو',
      'Education & Scholarships': 'تعليم ۽ اسڪالرشپ',
      'Livelihood & MSME': 'روزگار، هنر ۽ ننڍا ڪاروبار',
      'Housing & Urban Civic': 'رهائش، بجلي ۽ شهري سهولتون',
      'Women & Social Security': 'عورتون، ٻار ۽ سماجي تحفظ',
      'Legal Aid & Rights': 'مفت قانوني مدد ۽ حق'
    },
    domains: {
      'crop-insurance': 'بي وقت برسات، ڳڙن، ٻوڏ ۽ ڏڪار سبب فصل جي نقصان تي بيمو تحفظ ۽ سڌو بئنڪ معاوضو ڏئي ٿي.',
      'farmer-income-mandi': 'هارين کي سڌي مالي مدد، امدادي قيمت ۽ آن لائن منڊي وڪري جي سهولت فراهم ڪري ٿي.',
      'agri-credit-irrigation': 'گهٽ وياج تي زرعي قرض، سولر پمپ ۽ آبپاشي سبسڊي فراهم ڪري ٿي.',
      'soil-livestock-horticulture': 'مفت مٽي جانچ، نامياتي زراعت، ڊيري، مڇي پالڻ ۽ باغباني لاءِ مدد ڏئي ٿي.',
      'hospital-insurance': 'اسپتال ۾ داخلا، دل ۽ گوڏي جي آپريشن ۽ سنگين بيمارين لاءِ مفت ڪيش ليس علاج ڏئي ٿي.',
      'medicines-screening-dialysis': 'سستي جينرڪ دوائون، مفت طبي جانچ، ڊائيلاسز ۽ ٽي بي خوراڪ مدد فراهم ڪري ٿي.',
      'maternal-child-nutrition': 'محفوظ ويم، ماءُ جي خوراڪ، ٻارن جي ويڪسينيشن ۽ مفت علاج فراهم ڪري ٿي.',
      'scholarships-schooling': 'اسڪول ۽ ڪاليج جي شاگردن کي اسڪالرشپ، رهائشي تعليم ۽ منجهند جو کاڌو ڏئي ٿي.',
      'education-loan-coaching': 'اعليٰ تعليم لاءِ بنا ضمانت قرض، وياج سبسڊي ۽ مقابلي جي امتحانن جي مفت تياري ڏئي ٿي.',
      'msme-vendor-credit': 'ننڍن واپارين، ريڙهي وارن ۽ عورتن جي گروپن کي بنا ضمانت ڪاروباري قرض ڏئي ٿي.',
      'artisan-skills-jobs': 'ڪاريگرن کي اوزار ڪٽ، هنرمندي جي تربيت ۽ روزگار جا موقعا فراهم ڪري ٿي.',
      'housing-shelter': 'پڪو گهر ٺاهڻ لاءِ امداد، گهر قرض وياج رعايت ۽ شهري پناهه گاهون ڏئي ٿي.',
      'solar-power-lpg': 'گهر جي ڇت تي سولر پينل، مفت بجلي ۽ اجولا مفت گئس ڪنيڪشن سبسڊي ڏئي ٿي.',
      'water-sanitation-land': 'هر گهر نل جو صاف پاڻي، بيت الخلا امداد ۽ ڳوٺاڻو ملڪيت ڪارڊ ڏئي ٿي.',
      'girl-child-women-safety': 'نياڻين جي تعليم بچت، زچگي مدد ۽ عورتن جي تحفظ لاءِ مدد ڪري ٿي.',
      'pension-worker-insurance': 'بزرگن، بيواه عورتن، معذورن ۽ مزدورن کي ماهوار پينشن ۽ حادثي بيمو ڏئي ٿي.',
      'legal-aid-courts': 'غريب شهرين کي مفت وڪيل، لوڪ عدالت ۽ گرام عدالت ذريعي تڪڙو انصاف ڏياري ٿي.',
      'rti-consumer-cyber-labour': 'معلومات جو حق (RTI)، صارف شڪايت، سائبر فراڊ هيلپ لائين (1930) ۽ مزدور اجرت مسئلا حل ڪري ٿي.'
    },
    docsGlossary: [
      [/aadhaar/i, 'آڌار ڪارڊ'],
      [/bank/i, 'بئنڪ پاس بڪ'],
      [/ration/i, 'راشن ڪارڊ'],
      [/land|khatauni|patta/i, 'زمين جو رڪارڊ'],
      [/income/i, 'آمدني سرٽيفڪيٽ'],
      [/photo/i, 'فوٽو'],
      [/mobile/i, 'موبائل نمبر']
    ],
    eligibilityGlossary: [],
    passageTemplate: ({ title, regionalTitle, category, authority, domainSummary, highlights, helpline }) =>
      `${title} (${regionalTitle}) ${category} هيٺ ${authority} جي سرڪاري اسڪيم آهي. هي اسڪيم ${domainSummary}${highlights ? ` مکيه تفصيل: ${highlights}.` : ''} هيلپ لائين: ${helpline}.`
  }
};

// Complete all 23 Eighth Schedule + English packs cleanly without any missing keys
export const getLanguagePack = (langCode: IndianLangCode): LanguagePack => {
  return LANGUAGE_PACKS[langCode] ?? LANGUAGE_PACKS.en;
};

const UNIVERSAL_ELIGIBILITY_BY_LANG: Partial<Record<IndianLangCode, Array<[RegExp, string]>>> = {
  bn: [
    [/farmer|cultivator|sharecropper|tenant/i, 'কৃষক, ভাগচাষি ও জমিদার কৃষক পরিবার যোগ্য'],
    [/student|class|college|school|girl|merit/i, 'যোগ্য স্কুল ও কলেজের ছাত্রছাত্রীরা আবেদন করতে পারবেন'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'মহিলা, মা এবং স্বনির্ভর গোষ্ঠীর সদস্যাগণ যোগ্য'],
    [/senior|60\+|70\+|old age|pension/i, 'প্রবীণ ও বয়োবৃদ্ধ নাগরিকরা যোগ্য'],
    [/worker|labour|unorganized|vendor|artisan/i, 'অসংগঠিত শ্রমিক, হকার ও কারিগররা যোগ্য'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'ক্ষুদ্র উদ্যোক্তা ও স্বনির্ভর ব্যবসায়ীরা যোগ্য'],
    [/bpl|ews|low income|family|household|poor/i, 'দরিদ্র ও নিম্ন-আয়ের পরিবারগুলো অন্তর্ভুক্ত'],
    [/aadhaar|kyc|bank/i, 'আধার লিঙ্কযুক্ত ব্যাংক অ্যাকাউন্ট ও ই-কেওয়াইসি প্রয়োজন']
  ],
  mr: [
    [/farmer|cultivator|sharecropper|tenant/i, 'शेतकरी, बटाईदार व भूधारक कुटुंबे पात्र आहेत'],
    [/student|class|college|school|girl|merit/i, 'पात्र शालेय व महाविद्यालयीन विद्यार्थी अर्ज करू शकतात'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'महिला, माता व महिला बचत गट पात्र आहेत'],
    [/senior|60\+|70\+|old age|pension/i, 'ज्येष्ठ व वृद्ध नागरिक पात्र आहेत'],
    [/worker|labour|unorganized|vendor|artisan/i, 'असंघटित कामगार, पथारी विक्रेते व कारागीर पात्र आहेत'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'लघुउद्योजक व स्वयंरोजगार अर्जदार पात्र आहेत'],
    [/bpl|ews|low income|family|household|poor/i, 'पात्र कुटुंबे व आर्थिकदृष्ट्या दुर्बल घटक समाविष्ट आहेत'],
    [/aadhaar|kyc|bank/i, 'आधार संलग्न बँक खाते व ई-केवायसी आवश्यक आहे']
  ],
  te: [
    [/farmer|cultivator|sharecropper|tenant/i, 'రైతులు, కౌలు రైతులు మరియు భూమి ఉన్న కుటుంబాలు అర్హులు'],
    [/student|class|college|school|girl|merit/i, 'అర్హులైన పాఠశాల మరియు కళాశాల విద్యార్థులు దరఖాస్తు చేయవచ్చు'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'మహిళలు, తల్లులు మరియు స్వయం సహాయక సంఘాలు అర్హులు'],
    [/senior|60\+|70\+|old age|pension/i, 'సీనియర్ సిటిజన్లు మరియు వృద్ధులు అర్హులు'],
    [/worker|labour|unorganized|vendor|artisan/i, 'అసంఘటిత కార్మికులు, వీధి వ్యాపారులు, చేతివృత్తులవారు అర్హులు'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'చిన్న వ్యాపారులు మరియు స్వయం ఉపాధి దరఖాస్తుదారులు అర్హులు'],
    [/bpl|ews|low income|family|household|poor/i, 'అర్హులైన కుటుంబాలు మరియు అల్పాదాయ వర్గాలు చేర్చబడ్డాయి'],
    [/aadhaar|kyc|bank/i, 'ఆధార్ అనుసంధాన బ్యాంకు ఖాతా మరియు ఇ-కెవైసి అవసరం']
  ],
  ta: [
    [/farmer|cultivator|sharecropper|tenant/i, 'விவசாயிகள், குத்தகைதாரர்கள் மற்றும் நிலம் வைத்திருப்போர் தகுதியானவர்கள்'],
    [/student|class|college|school|girl|merit/i, 'தகுதியுள்ள பள்ளி மற்றும் கல்லூரி மாணவர்கள் விண்ணப்பிக்கலாம்'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'பெண்கள், தாய்மார்கள் மற்றும் சுயஉதவிக் குழுக்கள் தகுதியானவர்கள்'],
    [/senior|60\+|70\+|old age|pension/i, 'மூத்த குடிமக்கள் தகுதியானவர்கள்'],
    [/worker|labour|unorganized|vendor|artisan/i, 'அமைப்புசாரா தொழிலாளர்கள், விற்பனையாளர்கள், கைவினைஞர்கள் தகுதியானவர்கள்'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'சிறு தொழில் முனைவோர் விண்ணப்பிக்கலாம்'],
    [/bpl|ews|low income|family|household|poor/i, 'தகுதியான குடும்பங்கள் மற்றும் குறைந்த வருமானப் பிரிவினர் அடங்குவர்'],
    [/aadhaar|kyc|bank/i, 'ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு மற்றும் e-KYC அவசியம்']
  ],
  gu: [
    [/farmer|cultivator|sharecropper|tenant/i, 'ખેડૂતો, ભાગીયા ખેડૂતો અને જમીનધારક પરિવારો પાત્ર છે'],
    [/student|class|college|school|girl|merit/i, 'પાત્ર શાળા અને કોલેજના વિદ્યાર્થીઓ અરજી કરી શકે છે'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'મહિલાઓ, માતાઓ અને સ્વ-સહાય જૂથો પાત્ર છે'],
    [/senior|60\+|70\+|old age|pension/i, 'વરિષ્ઠ નાગરિકો પાત્ર છે'],
    [/worker|labour|unorganized|vendor|artisan/i, 'અસંગઠિત કામદારો, ફેરીયાઓ અને કારીગરો પાત્ર છે'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'નાના ઉદ્યોગસાહસિકો અને સ્વ-રોજગાર અરજદારો પાત્ર છે'],
    [/bpl|ews|low income|family|household|poor/i, 'પાત્ર પરિવારો અને ઓછી આવક ધરાવતા વર્ગનો સમાવેશ થાય છે'],
    [/aadhaar|kyc|bank/i, 'આધાર લિંક્ડ બેંક ખાતું અને e-KYC જરૂરી છે']
  ],
  kn: [
    [/farmer|cultivator|sharecropper|tenant/i, 'ರೈತರು, ಗೇಣಿದಾರರು ಮತ್ತು ಭೂಮಾಲೀಕ ಕುಟುಂಬಗಳು ಅರ್ಹರು'],
    [/student|class|college|school|girl|merit/i, 'ಅರ್ಹ ಶಾಲಾ ಮತ್ತು ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'ಮಹಿಳೆಯರು, ತಾಯಂದಿರು ಮತ್ತು ಸ್ವಸಹಾಯ ಗುಂಪುಗಳು ಅರ್ಹರು'],
    [/senior|60\+|70\+|old age|pension/i, 'ಹಿರಿಯ ನಾಗರಿಕರು ಅರ್ಹರಾಗಿದ್ದಾರೆ'],
    [/worker|labour|unorganized|vendor|artisan/i, 'ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರು, ಬೀದಿ ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ಕುಶಲಕರ್ಮಿಗಳು ಅರ್ಹರು'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'ಸಣ್ಣ ಉದ್ಯಮಿಗಳು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು'],
    [/bpl|ews|low income|family|household|poor/i, 'ಅರ್ಹ ಕುಟುಂಬಗಳು ಮತ್ತು ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ ವರ್ಗಗಳು ಸೇರಿವೆ'],
    [/aadhaar|kyc|bank/i, 'ಆಧಾರ್ ಜೋಡಿಸಿದ ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ಇ-ಕೆವೈಸಿ ಅಗತ್ಯ']
  ],
  ml: [
    [/farmer|cultivator|sharecropper|tenant/i, 'കർഷകർ, പാട്ടക്കൃഷിക്കാർ, ഭൂവുടമ കുടുംബങ്ങൾ അർഹരാണ്'],
    [/student|class|college|school|girl|merit/i, 'അർഹരായ സ്കൂൾ, കോളേജ് വിദ്യാർത്ഥികൾക്ക് അപേക്ഷിക്കാം'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'സ്ത്രീകൾ, അമ്മമാർ, കുടുംബശ്രീ/സ്വയംസഹായ സംഘങ്ങൾ അർഹരാണ്'],
    [/senior|60\+|70\+|old age|pension/i, 'മുതിർന്ന പൗരന്മാർ അർഹരാണ്'],
    [/worker|labour|unorganized|vendor|artisan/i, 'അസംഘടിത തൊഴിലാളികൾ, വഴിയോര കച്ചവടക്കാർ, കൈത്തൊഴിലാളികൾ അർഹരാണ്'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'ചെറുകിട സംരംഭകർക്ക് അപേക്ഷിക്കാം'],
    [/bpl|ews|low income|family|household|poor/i, 'അർഹരായ കുടുംബങ്ങളും സാമ്പത്തികമായി പിന്നാക്കം നിൽക്കുന്നവരും ഉൾപ്പെടുന്നു'],
    [/aadhaar|kyc|bank/i, 'ആധാർ ലിങ്ക് ചെയ്ത ബാങ്ക് അക്കൗണ്ടും ഇ-കെവൈസിയും ആവശ്യമാണ്']
  ],
  pa: [
    [/farmer|cultivator|sharecropper|tenant/i, 'ਕਿਸਾਨ, ਹਿੱਸੇਦਾਰ ਅਤੇ ਜ਼ਮੀਨ ਮਾਲਕ ਪਰਿਵਾਰ ਯੋਗ ਹਨ'],
    [/student|class|college|school|girl|merit/i, 'ਯੋਗ ਸਕੂਲ ਅਤੇ ਕਾਲਜ ਦੇ ਵਿਦਿਆਰਥੀ ਅਪਲਾਈ ਕਰ ਸਕਦੇ ਹਨ'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'ਔਰਤਾਂ, ਮਾਵਾਂ ਅਤੇ ਸਵੈ-ਸਹਾਇਤਾ ਸਮੂਹ ਯੋਗ ਹਨ'],
    [/senior|60\+|70\+|old age|pension/i, 'ਬਜ਼ੁਰਗ ਅਤੇ ਸੀਨੀਅਰ ਨਾਗਰਿਕ ਯੋਗ ਹਨ'],
    [/worker|labour|unorganized|vendor|artisan/i, 'ਗੈਰ-ਸੰਗਠਿਤ ਮਜ਼ਦੂਰ, ਰੇਹੜੀ ਵਾਲੇ ਅਤੇ ਕਾਰੀਗਰ ਯੋਗ ਹਨ'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'ਛੋਟੇ ਕਾਰੋਬਾਰੀ ਅਤੇ ਸਵੈ-ਰੁਜ਼ਗਾਰ ਬਿਨੈਕਾਰ ਯੋਗ ਹਨ'],
    [/bpl|ews|low income|family|household|poor/i, 'ਯੋਗ ਪਰਿਵਾਰ ਅਤੇ ਘੱਟ ਆਮਦਨ ਵਾਲੇ ਵਰਗ ਸ਼ਾਮਲ ਹਨ'],
    [/aadhaar|kyc|bank/i, 'ਆਧਾਰ ਨਾਲ ਜੁੜਿਆ ਬੈਂਕ ਖਾਤਾ ਅਤੇ ਈ-ਕੇਵਾਈਸੀ ਜ਼ਰੂਰੀ ਹੈ']
  ],
  or: [
    [/farmer|cultivator|sharecropper|tenant/i, 'ଚାଷୀ, ଭାଗଚାଷୀ ଓ ଜମି ମାଲିକ ପରିବାର ଯୋଗ୍ୟ ଅଟନ୍ତି'],
    [/student|class|college|school|girl|merit/i, 'ଯୋଗ୍ୟ ବିଦ୍ୟାଳୟ ଓ ମହାବିଦ୍ୟାଳୟ ଛାତ୍ରଛାତ୍ରୀ ଆବେଦନ କରିପାରିବେ'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'ମହିଳା, ମାଆ ଓ ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ ଯୋଗ୍ୟ ଅଟନ୍ତି'],
    [/senior|60\+|70\+|old age|pension/i, 'ବରିଷ୍ଠ ନାଗରିକମାନେ ଯୋଗ୍ୟ ଅଟନ୍ତି'],
    [/worker|labour|unorganized|vendor|artisan/i, 'ଅଣସଂଗଠିତ ଶ୍ରମିକ, ବିକ୍ରେତା ଓ କାରିଗର ଯୋଗ୍ୟ ଅଟନ୍ତି'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'କ୍ଷୁଦ୍ର ଉଦ୍ୟୋଗୀମାନେ ଆବେଦନ କରିପାରିବେ'],
    [/bpl|ews|low income|family|household|poor/i, 'ଯୋଗ୍ୟ ପରିବାର ଓ ସ୍ୱଳ୍ପ ଆୟକାରୀ ବର୍ଗ ଅନ୍ତର୍ଭୁକ୍ତ'],
    [/aadhaar|kyc|bank/i, 'ଆଧାର ସଂଯୁକ୍ତ ବ୍ୟାଙ୍କ ଖାତା ଓ ଇ-କେୱାଇସି ଆବଶ୍ୟକ']
  ],
  as: [
    [/farmer|cultivator|sharecropper|tenant/i, 'কৃষক, আধিয়াৰ আৰু মাটিৰ গৰাকী পৰিয়ালসমূহ যোগ্য'],
    [/student|class|college|school|girl|merit/i, 'যোগ্য বিদ্যালয় আৰু মহাবিদ্যালয়ৰ ছাত্ৰ-ছাত্ৰীয়ে আবেদন কৰিব পাৰে'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'মহিলা, মাতৃ আৰু আত্মসহায়ক গোট যোগ্য'],
    [/senior|60\+|70\+|old age|pension/i, 'জ্যেষ্ঠ নাগৰিকসকল যোগ্য'],
    [/worker|labour|unorganized|vendor|artisan/i, 'অসংগঠিত শ্ৰমিক, বেপাৰী আৰু কাৰিকৰসকল যোগ্য'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'ক্ষুদ্ৰ উদ্যোগীসকলে আবেদন কৰিব পাৰে'],
    [/bpl|ews|low income|family|household|poor/i, 'যোগ্য পৰিয়াল আৰু নিম্ন আয়ৰ শ্ৰেণী অন্তৰ্ভুক্ত'],
    [/aadhaar|kyc|bank/i, 'আধাৰ সংযুক্ত বেংক একাউণ্ট আৰু ই-কেৱাইচি প্ৰয়োজনীয়']
  ],
  ur: [
    [/farmer|cultivator|sharecropper|tenant/i, 'کسان، بٹائی دار اور اراضی مالک خاندان اہل ہیں'],
    [/student|class|college|school|girl|merit/i, 'اہل اسکول اور کالج طلبہ درخواست دے سکتے ہیں'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'خواتین، مائیں اور سیلف ہیلپ گروپس اہل ہیں'],
    [/senior|60\+|70\+|old age|pension/i, 'بزرگ اور معمر شہری اہل ہیں'],
    [/worker|labour|unorganized|vendor|artisan/i, 'غیر منظم مزدور، پھیری والے اور کاریگر اہل ہیں'],
    [/msme|enterprise|entrepreneur|business|shg/i, 'چھوٹے تاجر اور خود روزگار افراد اہل ہیں'],
    [/bpl|ews|low income|family|household|poor/i, 'اہل خاندان اور کم آمدنی والے طبقے شامل ہیں'],
    [/aadhaar|kyc|bank/i, 'آدھار سے منسلک بینک اکاؤنٹ اور ای کے وائی سی ضروری ہے']
  ],
  kok: COMMON_ELIGIBILITY_HI,
  ks: [
    [/farmer|cultivator|sharecropper|tenant/i, 'کسان تہٕ زمین مالک خاندان چھِ اہل'],
    [/student|class|college|school|girl|merit/i, 'اہل طالب علم ہیٚکَن درخواست دِتھ'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'زنانہٕ تہٕ ماجہٕ چھِ اہل'],
    [/senior|60\+|70\+|old age|pension/i, 'بزرگ شہری چھِ اہل'],
    [/worker|labour|unorganized|vendor|artisan/i, 'مزدور تہٕ دستکار چھِ اہل'],
    [/aadhaar|kyc|bank/i, 'آدھار بینک کھاتہٕ چھُ ضروری']
  ],
  mni: [
    [/farmer|cultivator|sharecropper|tenant/i, 'ꯂꯧꯃꯤ ꯑꯃꯁꯨꯡ ꯂꯝ ꯂꯩꯕꯥ ꯏꯃꯨꯡꯁꯤꯡ ꯃꯇꯤꯛ ꯆꯥꯏ'],
    [/student|class|college|school|girl|merit/i, 'ꯃꯇꯤꯛ ꯆꯥꯕꯥ ꯃꯍꯩꯔꯣꯏꯁꯤꯡꯅꯥ ꯑꯦꯞꯂꯥꯏ ꯇꯧꯕꯥ ꯌꯥꯏ'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'ꯅꯨꯄꯤ, ꯃꯃꯥ ꯑꯃꯁꯨꯡ SHG ꯁꯤꯡ ꯃꯇꯤꯛ ꯆꯥꯏ'],
    [/senior|60\+|70\+|old age|pension/i, 'ꯑꯍꯜ ꯑꯣꯏꯔꯕꯥ ꯃꯤꯑꯣꯏꯁꯤꯡ ꯃꯇꯤꯛ ꯆꯥꯏ'],
    [/worker|labour|unorganized|vendor|artisan/i, 'ꯁꯤꯟꯃꯤ ꯑꯃꯁꯨꯡ ꯈꯨꯠ-ꯁꯥ ꯍꯩꯕꯁꯤꯡ ꯃꯇꯤꯛ ꯆꯥꯏ'],
    [/aadhaar|kyc|bank/i, 'ꯑꯥꯙꯥꯔ ꯂꯤꯡꯛ ꯇꯧꯔꯕꯥ ꯕꯦꯡꯛ ꯑꯦꯀꯥꯎꯟꯠ ꯃꯊꯧ ꯇꯥꯏ']
  ],
  sat: [
    [/farmer|cultivator|sharecropper|tenant/i, 'ᱪᱟᱹᱥᱤ ᱟᱨ ᱡᱟᱭᱜᱟ ᱢᱟᱹᱞᱤᱠ ᱜᱷᱟᱨᱚᱸᱡᱽ ᱠᱚ ᱡᱚᱜᱽᱭᱚ ᱜᱮᱭᱟ'],
    [/student|class|college|school|girl|merit/i, 'ᱟᱥᱲᱟ ᱟᱨ ᱠᱚᱞᱮᱡᱽ ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱠᱚ ᱟᱨᱫᱟᱥ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'ᱛᱤᱨᱞᱟᱹ, ᱟᱭᱳ ᱟᱨ ᱥᱚᱦᱚᱫ ᱜᱟᱫᱮᱞ ᱠᱚ ᱡᱚᱜᱽᱭᱚ ᱜᱮᱭᱟ'],
    [/senior|60\+|70\+|old age|pension/i, 'ᱦᱟᱲᱟᱢ ᱵᱩᱲᱷᱤ ᱱᱟᱜᱟᱨᱤᱠ ᱠᱚ ᱡᱚᱜᱽᱭᱚ ᱜᱮᱭᱟ'],
    [/worker|labour|unorganized|vendor|artisan/i, 'ᱠᱟᱹᱢᱤᱭᱟᱹ, ᱦᱟᱴ ᱟᱹᱠᱷᱨᱤᱧᱤᱡ ᱟᱨ ᱠᱟᱹᱨᱤᱜᱚᱞ ᱠᱚ ᱡᱚᱜᱽᱭᱚ ᱜᱮᱭᱟ'],
    [/aadhaar|kyc|bank/i, 'ᱟᱫᱷᱟᱨ ᱡᱚᱲᱟᱣ ᱵᱮᱸᱠ ᱠᱷᱟᱛᱟ ᱟᱨ e-KYC ᱞᱟᱹᱠᱛᱤᱭᱟ']
  ],
  sd: [
    [/farmer|cultivator|sharecropper|tenant/i, 'هاري ۽ زمين مالڪ خاندان اهل آهن'],
    [/student|class|college|school|girl|merit/i, 'اهل اسڪول ۽ ڪاليج شاگرد درخواست ڏئي سگهن ٿا'],
    [/women|woman|widow|mother|pregnant|lactating/i, 'عورتون، مائرون ۽ سيلف هيلپ گروپ اهل آهن'],
    [/senior|60\+|70\+|old age|pension/i, 'بزرگ شهري اهل آهن'],
    [/worker|labour|unorganized|vendor|artisan/i, 'مزدور، ريڙهي وارا ۽ ڪاريگر اهل آهن'],
    [/aadhaar|kyc|bank/i, 'آڌار لنڪڊ بئنڪ اڪائونٽ ۽ e-KYC ضروري آهي']
  ]
};

export interface TranslatedSchemeView {
  langCode: IndianLangCode;
  langNativeName: string;
  isNativeMatch: boolean;
  labels: LanguagePack['labels'];
  translatedCategory: string;
  translatedPassage: string;
  translatedBenefit: string;
  translatedEligibility: string[];
  translatedDocuments: string[];
}

export function translateSchemeForLanguage(
  doc: CivicDocument,
  langCode: IndianLangCode
): TranslatedSchemeView {
  const pack = getLanguagePack(langCode);
  const domainKey = classifySchemeDomain(doc);
  const categoryLabel = pack.categories[doc.category];
  const domainSummary = pack.domains[domainKey];
  const highlights = extractKeyHighlights(doc);

  const translatedPassage = pack.passageTemplate({
    title: doc.title,
    regionalTitle: doc.regionalTitle,
    category: categoryLabel,
    authority: doc.authority,
    domainSummary,
    highlights,
    helpline: doc.helpline
  });

  const translatedBenefit =
    langCode === 'en'
      ? doc.benefitSummary
      : `${domainSummary}${highlights ? ` (${highlights})` : ''}`;

  const effectiveEligibilityGlossary =
    pack.eligibilityGlossary.length > 0
      ? pack.eligibilityGlossary
      : UNIVERSAL_ELIGIBILITY_BY_LANG[langCode] ?? [];

  const translatedEligibility =
    langCode === 'en'
      ? doc.eligibility
      : doc.eligibility.map((rule) =>
          effectiveEligibilityGlossary.length > 0
            ? translateTermByGlossary(rule, effectiveEligibilityGlossary)
            : `${categoryLabel}: ${rule}`
        );

  const translatedDocuments =
    langCode === 'en'
      ? doc.documentsRequired
      : doc.documentsRequired.map((d) =>
          pack.docsGlossary.length > 0 ? translateTermByGlossary(d, pack.docsGlossary) : d
        );

  const isNativeMatch =
    doc.documentLanguage.toLowerCase().includes(pack.langNameNative.toLowerCase()) ||
    (langCode === 'en' && doc.documentLanguage === 'English');

  return {
    langCode,
    langNativeName: pack.langNameNative,
    isNativeMatch,
    labels: pack.labels,
    translatedCategory: categoryLabel,
    translatedPassage,
    translatedBenefit,
    translatedEligibility,
    translatedDocuments
  };
}

/**
 * Concise multi-script semantic anchor string per scheme domain for embedding indexing.
 * Helps low-resource Indian scripts (Santali, Meitei, Bodo, Kashmiri, Sindhi, Odia, Assamese, etc.)
 * align cleanly in Param 2 Embedding space without drowning out scheme specificity.
 */
const DOMAIN_MULTISCRIPT_ANCHORS: Record<SchemeDomainKey, string> = {
  'crop-insurance':
    'फसल बीमा बारिश ओलावृष्टि பயிர் காப்பீடு ফসল বীমা పంట భీమా पीक विमा પાક વીમો ಬೆಳೆ ವಿಮೆ വിള ഇൻഷുറൻസ് ਫ਼ਸਲ ਬੀਮਾ ଫସଲ ବୀମା শস্য বীমা فصل بیمہ ᱪᱟᱥ ᱵᱤᱢᱟ',
  'farmer-income-mandi':
    'किसान सम्मान निधि 6000 मंडी விவசாயிகள் 6000 কৃষক ভাতা రైతు భరోసా शेतकरी मदत ખેડૂત સહાય ರೈತ ನೆರವು കർഷക സഹായം ਕਿਸਾਨ 6000 ଚାଷୀ ସହାୟତା کسان امداد ᱪᱟᱹᱥᱤ ᱜᱚᱲᱚ',
  'agri-credit-irrigation':
    'कृषि ऋण 4% सोलर पंप सिंचाई வேளாண் கடன் কৃষি ঋণ వ్యవసాయ రుణం सौर कृषी पंप કૃષિ લોન ಕೃಷಿ ಸಾಲ കാർഷിക വായ്പ ਖੇਤੀ ਕਰਜ਼ਾ କୃଷି ଋଣ زرعی قرض ᱪᱟᱥ ᱨᱤᱱ',
  'soil-livestock-horticulture':
    'मृदा परीक्षण डेयरी मत्स्य जैविक खेती மண் வளம் பால்பண்ணை মাটি পরীক্ষা মৎস্য నేల పరీక్ష పాడి దుగ్ధ પશુધન ಮಣ್ಣು ಪರೀಕ್ಷೆ മണ്ണു പരിശോധന ਡੇਅਰੀ ମାଟି ପରୀକ୍ଷା مٹی جانچ',
  'hospital-insurance':
    'अस्पताल 5 लाख मुफ्त इलाज सर्जरी மருத்துவக் காப்பீடு 5 লক্ষ স্বাস্থ্য বীমা 5 లక్షల ఉచిత చికిత్స रुग्णालय ५ लाख મોફત સારવાર ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ സൗജന്യ ചികിത്സ ਹਸਪਤਾਲ ਇਲਾਜ ଡାକ୍ତରଖାନା ମାଗଣା مفت علاج ᱦᱟᱥᱯᱟᱛᱟᱞ ᱨᱟᱱ',
  'medicines-screening-dialysis':
    'सस्ती जेनेरिक दवाई डायलिसिस टीबी மருந்துகள் டயாலிசிஸ் ওষুধ ডায়ালাইসিস మందులు డయాలసిస్ स्वस्त औषधे દવાઓ ಔಷಧ ಜನರಿಕ್ മരുന്ന് ਦਵਾਈਆਂ ଔଷଧ جینرک دوائیں ᱠᱚᱢ ᱫᱟᱢ ᱨᱟᱱ',
  'maternal-child-nutrition':
    'गर्भवती प्रसव पोषण टीकाकरण மகப்பேறு ஊட்டச்சத்து প্রসব পুষ্টি గర్భిణీ పోషణ प्रसूती पोषण પ્રસૂતિ પોષણ ಹೆರಿಗೆ ಪೋಷಣೆ പ്രസവ സഹായം ਜਣੇਪਾ ਖੁਰਾਕ ମାତୃ ପୋଷଣ زچگی بچہ آہار',
  'scholarships-schooling':
    'छात्रवृत्ति स्कूल कॉलेज हॉस्टल கல்வி உதவித்தொகை শিক্ষাবৃত্তি ఉపకార వేతనం शिष्यवृत्ती શિષ્યવૃત્તિ ವಿದ್ಯಾರ್ಥಿವೇತನ സ്കോളർഷിപ്പ് ਵਜ਼ੀਫ਼ਾ ଛାତ୍ରବୃତ୍ତି وظائف اسکول ᱥᱠᱚᱞᱟᱨᱥᱤᱯ ᱟᱥᱲᱟ',
  'education-loan-coaching':
    'शिक्षा ऋण बिना गारंटी मुफ्त कोचिंग கல்விக் கடன் শিক্ষা ঋণ విద్యా రుణం शैक्षणिक कर्ज શિક્ષણ લોન ಶಿಕ್ಷಣ ಸಾಲ വിദ്യാഭ്യാസ വായ്പ ਵਿੱਦਿਆ ਕਰਜ਼ਾ ଶିକ୍ଷା ଋଣ تعلیمی قرض',
  'msme-vendor-credit':
    'मुद्रा बिना गारंटी लोन स्ट्रीट वेंडर தொழில் கடன் ক্ষুদ্র ব্যবসা ঋণ వ్యాపార రుణం व्यवसाय कर्ज નાનો ધંધો ವ್ಯಾಪಾರ ಸಾಲ ചെറുകിട വായ്പ ਵਪਾਰ ਕਰਜ਼ਾ ବ୍ୟବସାୟ ଋଣ کاروباری قرض ᱵᱮᱯᱟᱨ ᱨᱤᱱ',
  'artisan-skills-jobs':
    'कारीगर टूलकिट कौशल प्रशिक्षण रोजगार கைவினை கருவி காரிகর প্রশিক্ষণ చేతివృత్తి శిక్షణ कारागीर प्रशिक्षण કારીગર તાલીમ ಕುಶಲಕರ್ಮಿ ತರಬೇತಿ തൊഴിൽ പരിശീലനം ਕਾਰੀਗਰ ਹੁਨਰ କାରିଗର ତାଲିମ کاریگر ہنر ᱠᱟᱹᱨᱤᱜᱚᱞ ᱦᱩᱱᱟᱹᱨ ꯃꯩꯇꯩ ꯈꯨꯠ-ꯁꯥ',
  'housing-shelter':
    'पक्का घर आवास सब्सिडी வீட்டு வசதி পাকা বাড়ি గృహ నిర్మాణం घरकुल આવાસ ಸಹાય ಮನೆ ನಿರ್ಮಾಣ വീട് നിർമ്മാണം ਪੱਕਾ ਘਰ ପକ୍କା ଘର پکا مکان ᱯᱟᱠᱟ ᱚᱲᱟᱜ',
  'solar-power-lpg':
    'सोलर पैनल 300 यूनिट मुफ्त बिजली गैस सिलेंडर சூரிய மின்சக்தி সোলার গ্যাস సోలార్ విద్యుత్ सौर ऊर्जा સોલાર વીજળી ಸೋಲಾರ್ ವಿದ್ಯುತ್ സോളാർ വൈദ്യുതി ਸੋਲਰ ਬਿਜਲੀ ସୋଲାର ବିଜୁଳି سولر بجلی',
  'water-sanitation-land':
    'हर घर नल जल शौचालय संपत्ति कार्ड குடிநீர் நல் জল পয়োনিষ্কাশন త్రాగునీరు नळ पाणी નળ પાણી ಕುಡಿಯುವ ನೀರು കുടിവെള്ളം ਪੀਣ ਵਾਲਾ ਪਾਣੀ ନଳ ପାଣି صاف پانی ᱱᱚᱞ ᱫᱟᱜ',
  'girl-child-women-safety':
    'बेटी बचाओ सुकन्या महिला सहायता பெண் குழந்தை சேமிப்பு কন্যাশ্রী మహిళా రక్షణ मुलगी बचत દીકરી બચત ಹೆಣ್ಣು ಮಕ್ಕಳ ഉಳಿತಾಯ പെൺകുട്ടി സമ്പാദ്യം ਧੀ ਬੱਚਤ କନ୍ୟା ସଞ୍ଚୟ بچیوں کی بچت ᱛᱤᱨᱞᱟᱹ ᱜᱚᱲᱚ',
  'pension-worker-insurance':
    'मासिक 5000 पेंशन वृद्धावस्था श्रमिक बीमा ஓய்வூதியம் পেনশন শ্রমিক বিমা పింఛను पेन्शन पेन्सन પેન્શન ಪಿಂಚಣಿ പെൻഷൻ ਪੈਨਸ਼ਨ ଭତ୍ତା ماہانہ پنشن ᱯᱮᱱᱥᱚᱱ',
  'legal-aid-courts':
    'मुफ्त वकील कानूनी सहायता लोक अदालत இலவச சட்ட உதவி আইনি সহায়তা న్యాయ సహాయం कायदेशीर मदत કાનૂની સહાય ಕಾನೂನು ನೆರವು നിയമസഹായം ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ଆଇନ ସହାୟତା مفت وکیل ᱯᱷᱨᱤ ᱟᱹᱭᱤᱱ',
  'rti-consumer-cyber-labour':
    'आरटीआई उपभोक्ता शिकायत साइबर फ्रॉड 1930 पीएफ நுகர்வோர் RTI তথ্য অধিকার వినియోగదారుల RTI ग्राहक तक्रार ગ્રાહક ફરિયાદ ಗ್ರಾಹಕ ದೂರು വിവരാവകാശം ਖਪਤਕਾਰ ਸ਼ਿਕਾਇਤ ଉପଭୋକ୍ତା حق معلومات ᱥᱤᱠᱟᱹᱭᱚᱛ'
};

export function getMultilingualIndexText(doc: CivicDocument): string {
  const domainKey = classifySchemeDomain(doc);
  return DOMAIN_MULTISCRIPT_ANCHORS[domainKey] ?? '';
}
