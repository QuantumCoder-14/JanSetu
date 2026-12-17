import type { CivicDocument } from '../types/civic.ts';
import { classifySchemeDomain, type SchemeDomainKey } from '../data/schemeTranslations.ts';

export interface NormalizedQueryResult {
  rawQuery: string;
  normalizedQuery: string;
  wasNormalized: boolean;
  detectedDomainHints: SchemeDomainKey[];
}

/**
 * Deterministic, rule-based rural dialect + Indian Voice-ASR homophone normalizer.
 * Zero LLMs or external ML models—strictly deterministic linguistic rules +
 * domain intent phrasing before calling Param 2 Embedding.
 */
export function normalizeCitizenQuery(rawQuery: string): NormalizedQueryResult {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return {
      rawQuery: trimmed,
      normalizedQuery: trimmed,
      wasNormalized: false,
      detectedDomainHints: []
    };
  }

  let text = trimmed;
  let changed = false;
  const domainHints = new Set<SchemeDomainKey>();

  const replaceWithFlag = (pattern: RegExp, replacement: string) => {
    if (pattern.test(text)) {
      text = text.replace(pattern, replacement);
      changed = true;
    }
  };

  // 1. Rural Hindi / Haryanvi / Rajasthani / Bhojpuri colloquial grammar normalization
  replaceWithFlag(/(ना\s*होवे|कोनी\s*होवे|नाहीं\s*होवे|नइखे|नाय\s*हे|ना\s*आवे|नाही\s*आवे)(?![\p{L}\p{M}])/giu, 'नहीं है नहीं मिल रहा');
  replaceWithFlag(/(लगता\s*देव|लगवा\s*देव|लगा\s*देव|दिला\s*देव|करा\s*देव|करवा\s*देव|दे\s*देव)(?![\p{L}\p{M}])/giu, 'लगवाना है दिला दो सहायता चाहिए');
  replaceWithFlag(/(?<![\p{L}\p{M}])(म्हारे|म्हारो|हमार|हमरो)(?![\p{L}\p{M}])/giu, 'हमारे');
  replaceWithFlag(/(?<![\p{L}\p{M}])(थारे|थारो|तोहार)(?![\p{L}\p{M}])/giu, 'तुम्हारे');
  replaceWithFlag(/(?<![\p{L}\p{M}])(खातिर|ताईं|लागी)(?![\p{L}\p{M}])/giu, 'के लिए');
  replaceWithFlag(/(?<![\p{L}\p{M}])(पइसा|रुपिया|रूपया)(?![\p{L}\p{M}])/giu, 'पैसा रुपये');

  const lower = text.toLowerCase();

  // 2. Voice ASR homophone repair + rural shorthand disambiguation
  // Rural shorthand & ASR: "लेट / लैट / लेते / लेटरिंग / लैट्रिन / संडास" -> Latrine / Toilet / शौचालय
  const mentionsToilet =
    /(?<![\p{L}\p{M}])(लेट|लैट|लेते|लैट्रिन|लैटरीन|लेटरिंग|लेटरिन|शौचालय|टॉयलेट|टायलेट|संडास|पाखाना|पखाना)(?![\p{L}\p{M}])|\b(toilet|latrine|shauchalay|washroom|sanitation)\b/iu.test(
      text
    );

  if (mentionsToilet) {
    text = `${text} — लैट्रिन शौचालय टॉयलेट बनवाना है स्वच्छ भारत मिशन घरगुती शौचालय अनुदान`;
    changed = true;
    domainHints.add('water-sanitation-land');
  }

  // Farm + "लाइट / बिजली / पानी / पंप" -> Solar Pump / Rural Electricity / Irrigation
  const mentionsFarm = /(खेत|खेती|किसा|फसल|बोर|सिंच|khet|kisan|farm|field|zameen|जमीन)/i.test(lower);
  const mentionsElectricityOrAsrLight = /(लाइट|लायट|बिजली|करंट|पंप|मोटर|सोलर|light|bijli|pump|solar|motor|bijali)/i.test(lower);

  if (mentionsFarm && !mentionsToilet && mentionsElectricityOrAsrLight) {
    text = `${text} — खेत में बिजली लाइट सोलर सिंचाई पंप कनेक्शन लगवाना है`;
    changed = true;
    domainHints.add('agri-credit-irrigation');
    domainHints.add('solar-power-lpg');
  } else if (!mentionsToilet && mentionsElectricityOrAsrLight && /(घर|मकान|छत|कमरा|झोप|गांव|ghar|house|home|rooftop)/i.test(lower)) {
    text = `${text} — घर में बिजली कनेक्शन और छत पर सोलर पैनल सब्सिडी चाहिए`;
    changed = true;
    domainHints.add('solar-power-lpg');
  } else if (mentionsFarm && !mentionsToilet && /(पानी|नहर|बोरवेल|ड्रीप|सिंच|सूखा|paani|pani|water|irrigation)/i.test(lower)) {
    text = `${text} — खेत की सिंचाई के लिए पानी सोलर पंप और ड्रिप सिंचाई सब्सिडी`;
    changed = true;
    domainHints.add('agri-credit-irrigation');
  }

  // Crop loss / hailstorm / rain
  if (/(फसल|खेती|धान|गेहूं|चना|fasal|crop)/i.test(lower) && /(बारिश|ओल|गड़|नुकसान|बर्बाद|बाढ़|सूखा|खराब|मुआवज|बीमा|rain|hail|damage|loss)/i.test(lower)) {
    domainHints.add('crop-insurance');
  }

  // Farmer income / 6000 / KCC
  if (/(किसान|kisan|farmer)/i.test(lower) && /(6000|2000|किस्त|खात|मंडी|भाव|कर्ज|खाद|बीज|seed|fertilizer|loan)/i.test(lower)) {
    domainHints.add('farmer-income-mandi');
    domainHints.add('agri-credit-irrigation');
  }

  // Health / Surgery / Hospital / Medicine / Dialysis
  if (/(अस्पताल|हस्पताल|इलाज|ईलाज|ऑपरेशन|सर्जरी|दवा|गोली|हार्ट|दिल|घुटने|किडनी|कैंसर|5\s*लाख|hospital|surgery|medicine|doctor|ilaj|dawai)/i.test(lower)) {
    if (/(सस्ती|जेनेरिक|दवाई|दवा|गोली|मधुमेह|शुगर|generic|medicine|dawai|pharmacy)/i.test(lower)) {
      domainHints.add('medicines-screening-dialysis');
    } else {
      domainHints.add('hospital-insurance');
    }
  }

  // MSME / Street Vendor / Artisan vs Education
  if (/(दुकान|धंधा|ठेला|रेहड़ी|सब्जी|व्यापार|कारोबार|मुद्रा|बढ़ई|दर्जी|सिलाई|dukaan|thela|business|shop|mudra|vendor|karigar)/i.test(lower)) {
    domainHints.add('msme-vendor-credit');
    domainHints.add('artisan-skills-jobs');
  }

  if (/(पढ़ाई|कॉलेज|स्कूल|छात्रवृत्ति|फीस|हॉस्टल|शिक्षा|किताब|college|school|scholarship|education|padhai|fees)/i.test(lower)) {
    if (/(लोन|ऋण|loan|subsidy|कोचिंग|coaching)/i.test(lower)) {
      domainHints.add('education-loan-coaching');
    } else {
      domainHints.add('scholarships-schooling');
    }
  }

  // Housing / Water / Gas
  if (/(पक्का\s*घर|मकान|कच्चा|आवास|मकान\s*बना|ghar|awas|house)/i.test(lower)) {
    domainHints.add('housing-shelter');
  }
  if (/(नल|पीने\s*का\s*पानी|हैंडपंप|शौचालय|टॉयलेट|water|tap|handpump|toilet)/i.test(lower)) {
    domainHints.add('water-sanitation-land');
  }

  // Pension / Worker / Women / Girl Child
  if (/(पेंशन|60\s*साल|बुढ़ापा|विधवा|मजदूर|श्रमिक|ई-श्रम|ईश्रम|pension|worker|driver|mazdoor)/i.test(lower)) {
    domainHints.add('pension-worker-insurance');
  }
  if (/(बेटी|लड़की|सुकन्या|गर्भवती|प्रसव|महिला|beti|girl|sukanya|pregnant|maternity)/i.test(lower)) {
    domainHints.add('girl-child-women-safety');
  }

  // Legal / RTI / Consumer / Cyber Fraud
  if (/(वकील|कानूनी|कोर्ट|न्याय|अदालत|मुफ्त\s*वकील|vakil|lawyer|legal|court)/i.test(lower)) {
    domainHints.add('legal-aid-courts');
  }
  if (/(आरटीआई|rti|राशन|धोखाधड़ी|फ्रॉड|साइबर|1930|1915|उपभोक्ता|consumer|fraud|cyber)/i.test(lower)) {
    domainHints.add('rti-consumer-cyber-labour');
  }

  return {
    rawQuery: trimmed,
    normalizedQuery: text.trim(),
    wasNormalized: changed,
    detectedDomainHints: Array.from(domainHints)
  };
}

/**
 * Generates an everyday citizen problem-formulation view ("What citizen need/complaint leads here?")
 * for the 3rd corpus embedding vector (intentVec) so conversational & voice queries match accurately.
 */
export function buildCitizenIntentView(doc: CivicDocument): string {
  const domain = classifySchemeDomain(doc);

  const intentTemplates: Record<SchemeDomainKey, string> = {
    'crop-insurance':
      'खेत की फसल बारिश ओले बाढ़ सूखे से खराब हो गई नुकसान मुआवजा कैसे मिलेगा। Crop damaged by rain hailstorm flood compensation claim.',
    'farmer-income-mandi':
      'किसान को खेती के लिए सालाना आर्थिक मदद किस्त या फसल मंडी में सही दाम पर बेचनी है। Farmer yearly cash support or online mandi MSP.',
    'agri-credit-irrigation':
      'खेत में बिजली लाइट नहीं है, सिंचाई के लिए सोलर पंप लगवाना है या खाद बीज के लिए कम ब्याज कृषि लोन चाहिए। No electricity in farm, need solar irrigation pump or 4% KCC seed loan.',
    'soil-livestock-horticulture':
      'खेत की मिट्टी जांच करानी है, फसल में कीड़े लगे हैं या डेयरी गाय भैंस मछली पालन मधुमक्खी शुरू करनी है। Soil test pest advisory dairy fishery.',
    'hospital-insurance':
      'परिवार में गंभीर बीमारी दिल या घुटने के ऑपरेशन अस्पताल में भर्ती के लिए मुफ्त कैशलेस इलाज चाहिए। Need free hospitalization or cashless surgery cover.',
    'medicines-screening-dialysis':
      'शुगर बीपी की सस्ती जेनेरिक दवाइयां, मुफ्त जांच, किडनी डायलिसिस या टीबी इलाज चाहिए। Affordable medicines dialysis screening or TB care.',
    'maternal-child-nutrition':
      'गर्भवती महिला की डिलीवरी, पोषण आहार, बच्चे के टीके या बाल स्वास्थ्य मदद चाहिए। Safe pregnancy delivery nutrition vaccination child care.',
    'scholarships-schooling':
      'बेटे या बेटी की स्कूल कॉलेज पढ़ाई और हॉस्टल फीस के लिए छात्रवृत्ति चाहिए। Need student scholarship hostel fees or residential school.',
    'education-loan-coaching':
      'बिना गारंटी कॉलेज उच्च शिक्षा लोन ब्याज सब्सिडी या यूपीएससी नीट जेईई मुफ्त कोचिंग चाहिए। Collateral-free college education loan or free exam coaching.',
    'msme-vendor-credit':
      'छोटी दुकान ठेला रेहड़ी सब्जी या नया व्यापार शुरू करने के लिए बिना गारंटी लोन चाहिए। Small shop street vendor business loan without guarantee.',
    'artisan-skills-jobs':
      'कारीगर बढ़ई दर्जी लोहार को औजार किट या युवा को काम सीखने की ट्रेनिंग और नौकरी चाहिए। Artisan toolkit vocational training apprenticeship job.',
    'housing-shelter':
      'कच्चे मकान की जगह पक्का घर बनाने के लिए सरकारी आवास सब्सिडी या बेघर आश्रय चाहिए। Need subsidy to build pucca house or shelter.',
    'solar-power-lpg':
      'घर में बिजली कनेक्शन नहीं है लाइट लगवानी है, छत पर सोलर पैनल 300 यूनिट मुफ्त बिजली या मुफ्त गैस सिलेंडर चाहिए। Need home electricity connection rooftop solar or free LPG.',
    'water-sanitation-land':
      'गांव या शहर के घर में पीने का साफ नल पानी नहीं आ रहा, शौचालय मदद या जमीन प्रॉपर्टी कार्ड चाहिए। Need household tap water toilet grant or property card.',
    'girl-child-women-safety':
      'छोटी बेटी की पढ़ाई शादी के लिए डाकघर बचत खाता, मातृत्व पैसे या महिला संकट सहायता चाहिए। Girl child savings account maternity cash or women crisis help.',
    'pension-worker-insurance':
      '60 साल बाद बुढ़ापा पेंशन, विधवा दिव्यांग पेंशन या मजदूर ड्राइवर दुर्घटना बीमा यूएएन कार्ड चाहिए। Monthly old age widow pension or worker accident insurance.',
    'legal-aid-courts':
      'जमीन या पारिवारिक विवाद के लिए मुफ्त सरकारी वकील कानूनी सलाह या लोक अदालत चाहिए। Need free lawyer legal aid or Lok Adalat dispute help.',
    'rti-consumer-cyber-labour':
      'सरकारी दफ्तर से जानकारी के लिए आरटीआई, ऑनलाइन शॉपिंग फ्रॉड, साइबर ठगी 1930 या बकाया वेतन पीएफ शिकायत करनी है। File RTI consumer fraud cyber helpline or unpaid wages.'
  };

  return `${doc.title} (${doc.regionalTitle}): ${intentTemplates[domain]} ${doc.benefitSummary}`;
}
