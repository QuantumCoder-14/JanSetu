export type IndianLangCode =
  | 'en'
  | 'hi'
  | 'bn'
  | 'mr'
  | 'te'
  | 'ta'
  | 'gu'
  | 'kn'
  | 'ml'
  | 'pa'
  | 'or'
  | 'as'
  | 'ur'
  | 'kok'
  | 'mai'
  | 'doi'
  | 'brx'
  | 'sa'
  | 'ne'
  | 'ks'
  | 'mni'
  | 'sat'
  | 'sd';

export interface IndianLanguageLocale {
  code: IndianLangCode;
  englishName: string;
  nativeName: string;
  scriptName: string;
  rtl?: boolean;
  motto: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  findButton: string;
  navFinder: string;
  navRouter: string;
  navEvaluation: string;
  navAudit: string;
  sampleAction: string;
  sampleCitizenQuery: string;
  sampleQueryGloss: string;
}

export const INDIAN_LANGUAGES: IndianLanguageLocale[] = [
  {
    code: 'en',
    englishName: 'English',
    nativeName: 'English',
    scriptName: 'Latin',
    motto: 'Built in India · Built for India',
    heroTitle: 'Ask in your mother tongue. Find verified public schemes across any script.',
    heroSubtitle:
      'Search 100 Central & State welfare schemes across agriculture, health, scholarships, MSME loans, housing, women welfare, and legal rights in all 22 Eighth Schedule Indian languages and English.',
    searchPlaceholder: 'Describe your need in Hindi, Tamil, Marathi, Bengali, Telugu, or any Indian language...',
    findButton: 'Find Matches',
    navFinder: 'Scheme Finder',
    navRouter: 'Complaint Router',
    navEvaluation: 'Accuracy & Matryoshka',
    navAudit: 'Model Audit',
    sampleAction: 'Try in English',
    sampleCitizenQuery: 'Need collateral-free education loan interest subsidy for engineering college admission',
    sampleQueryGloss: 'Education loan interest subsidy query'
  },
  {
    code: 'hi',
    englishName: 'Hindi',
    nativeName: 'हिन्दी',
    scriptName: 'Devanagari',
    motto: 'भारत में निर्मित · भारत के लिए निर्मित',
    heroTitle: 'अपनी भाषा में पूछें। किसी भी लिपि में प्रमाणित सरकारी योजनाएँ खोजें।',
    heroSubtitle:
      'खेती, स्वास्थ्य, छात्रवृत्ति, मुद्रा ऋण, आवास, महिला कल्याण और कानूनी सहायता से जुड़ी 100 सरकारी योजनाओं को सभी 22 भारतीय भाषाओं और अंग्रेज़ी में खोजें।',
    searchPlaceholder: 'अपनी आवश्यकता हिन्दी या किसी भी भारतीय भाषा में लिखें...',
    findButton: 'योजना खोजें',
    navFinder: 'योजना खोज',
    navRouter: 'शिकायत रूटिंग',
    navEvaluation: 'सटीकता व मापदंड',
    navAudit: 'मॉडल ऑडिट',
    sampleAction: 'हिन्दी में खोजें',
    sampleCitizenQuery: 'मेरी धान की फसल बेमौसम बारिश और ओलों से बर्बाद हो गई, फसल बीमा मुआवजा कैसे मिलेगा?',
    sampleQueryGloss: 'Crop insurance compensation query in Hindi'
  },
  {
    code: 'bn',
    englishName: 'Bengali',
    nativeName: 'বাংলা',
    scriptName: 'Bengali',
    motto: 'ভারতে নির্মিত · ভারতের জন্য নির্মিত',
    heroTitle: 'আপনার নিজের ভাষায় জিজ্ঞাসা করুন। যেকোনো লিপিতে সরকারি প্রকল্প খুঁজুন।',
    heroSubtitle:
      'কৃষি, স্বাস্থ্য, বৃত্তি, ক্ষুদ্র ব্যবসা ঋণ, আবাসন, নারী কল্যাণ ও আইনি সহায়তার ১০০টি কেন্দ্রীয় ও রাজ্য প্রকল্প অনুসন্ধান করুন।',
    searchPlaceholder: 'বাংলা বা যেকোনো ভারতীয় ভাষায় আপনার প্রয়োজন লিখুন...',
    findButton: 'প্রকল্প খুঁজুন',
    navFinder: 'প্রকল্প অনুসন্ধান',
    navRouter: 'অভিযোগ রাউটিং',
    navEvaluation: 'নির্ভুলতা ও মাত্রা',
    navAudit: 'মডেল অডিট',
    sampleAction: 'বাংলায় দেখুন',
    sampleCitizenQuery: 'ছোট দর্জির দোকান ও ক্ষুদ্র ব্যবসার জন্য জামানত ছাড়া কম সুদে ঋণ চাই',
    sampleQueryGloss: 'Collateral-free micro business loan query in Bengali'
  },
  {
    code: 'mr',
    englishName: 'Marathi',
    nativeName: 'मराठी',
    scriptName: 'Devanagari',
    motto: 'भारतात निर्मित · भारतासाठी निर्मित',
    heroTitle: 'तुमच्या भाषेत विचारा. कोणत्याही लिपीतील शासकीय योजना सहज शोधा.',
    heroSubtitle:
      'शेती, आरोग्य विमा, शिष्यवृत्ती, लघुउद्योग कर्ज, घरकुल, महिला कल्याण व मोफत कायदेशीर मदतीच्या १०० योजना एकाच ठिकाणी शोधा.',
    searchPlaceholder: 'तुमची गरज मराठी किंवा कोणत्याही भारतीय भाषेत लिहा...',
    findButton: 'योजना शोधा',
    navFinder: 'योजना शोध',
    navRouter: 'तक्रार निवारण',
    navEvaluation: 'अचूकता तपासणी',
    navAudit: 'मॉडेल ऑडिट',
    sampleAction: 'मराठीत तपासा',
    sampleCitizenQuery: 'माझ्या वडिलांच्या हृदयाच्या आणि गुडघ्याच्या शस्त्रक्रियेसाठी रुग्णालयात ५ लाखापर्यंत मोफत उपचार',
    sampleQueryGloss: 'Cashless heart and knee surgery hospital cover query in Marathi'
  },
  {
    code: 'te',
    englishName: 'Telugu',
    nativeName: 'తెలుగు',
    scriptName: 'Telugu',
    motto: 'భారతదేశంలో నిర్మించబడింది · భారతదేశం కోసం నిర్మించబడింది',
    heroTitle: 'మీ భాషలో అడగండి. ఏ లిపిలో ఉన్న ప్రభుత్వ పథకాలనైనా తక్షణమే పొందండి.',
    heroSubtitle:
      'వ్యవసాయం, ఆరోగ్య బీమా, విద్యార్థి స్కాలర్‌షిప్‌లు, వ్యాపార రుణాలు, గృహ నిర్మాణం మరియు న్యాయ సహాయంపై 100 ప్రభుత్వ పథకాలను శోధించండి.',
    searchPlaceholder: 'మీ అవసరాన్ని తెలుగు లేదా ఏదైనా భారతీయ భాషలో వ్రాయండి...',
    findButton: 'పథకాలు వెతకండి',
    navFinder: 'పథకాల శోధన',
    navRouter: 'ఫిర్యాదుల విభజన',
    navEvaluation: 'ఖచ్చితత్వ పరీక్ష',
    navAudit: 'మోడల్ ఆడిట్',
    sampleAction: 'తెలుగులో ప్రయత్నించండి',
    sampleCitizenQuery: 'గర్భిణీ మహిళలకు పోషకాహారం మరియు ఆసుపత్రి ప్రసవం కోసం ప్రభుత్వ ఆర్థిక సహాయం',
    sampleQueryGloss: 'Maternity nutrition and safe delivery financial aid in Telugu'
  },
  {
    code: 'ta',
    englishName: 'Tamil',
    nativeName: 'தமிழ்',
    scriptName: 'Tamil',
    motto: 'இந்தியாவில் உருவாக்கப்பட்டது · இந்தியாவிற்காக உருவாக்கப்பட்டது',
    heroTitle: 'உங்கள் தாய்மொழியில் கேளுங்கள். எந்த எழுத்துவடிவிலும் அரசு திட்டங்களைக் கண்டறியுங்கள்.',
    heroSubtitle:
      'விவசாயம், மருத்துவக் காப்பீடு, கல்வி உதவித்தொகை, சிறு தொழில் கடன், வீட்டுவசதி மற்றும் இலவச சட்ட உதவிக்கான 100 திட்டங்களைத் தேடுங்கள்.',
    searchPlaceholder: 'உங்கள் தேவையை தமிழ் அல்லது எந்த இந்திய மொழியிலும் உள்ளிடவும்...',
    findButton: 'திட்டங்களைத் தேடு',
    navFinder: 'திட்ட தேடல்',
    navRouter: 'புகார் பிரிப்பு',
    navEvaluation: 'துல்லிய அளவீடு',
    navAudit: 'மாதிரி தணிக்கை',
    sampleAction: 'தமிழில் முயற்சி',
    sampleCitizenQuery: 'என் மகளுக்கு பொறியியல் கல்லூரி படிப்புக்கு கல்வி உதவித்தொகை மற்றும் விடுதி செலவு உதவி தேவை',
    sampleQueryGloss: 'Daughter engineering college scholarship and hostel support in Tamil'
  },
  {
    code: 'gu',
    englishName: 'Gujarati',
    nativeName: 'ગુજરાતી',
    scriptName: 'Gujarati',
    motto: 'ભારતમાં નિર્મિત · ભારત માટે નિર્મિત',
    heroTitle: 'તમારી માતૃભાષામાં પૂછો. કોઈપણ લિપિમાં પ્રમાણિત સરકારી યોજનાઓ શોધો.',
    heroSubtitle:
      'ખેતી, આરોગ્ય વીમો, શિષ્યવૃત્તિ, વ્યવસાય લોન, આવાસ અને કાનૂની સહાયની ૧૦૦ સરકારી યોજનાઓ ૨૨ ભારતીય ભાષાઓમાં શોધો.',
    searchPlaceholder: 'તમારી જરૂરિયાત ગુજરાતી અથવા કોઈપણ ભારતીય ભાષામાં લખો...',
    findButton: 'યોજના શોધો',
    navFinder: 'યોજના શોધ',
    navRouter: 'ફરિયાદ વિભાજન',
    navEvaluation: 'ચોકસાઈ પરીક્ષણ',
    navAudit: 'મોડેલ ઓડિટ',
    sampleAction: 'ગુજરાતીમાં શોધો',
    sampleCitizenQuery: 'ઘરની છત ઉપર સોલાર પેનલ લગાવીને દર મહિને 300 યુનિટ મફત વીજળી મેળવવા માટે સબસિડી',
    sampleQueryGloss: 'Rooftop solar subsidy for 300 units free electricity in Gujarati'
  },
  {
    code: 'kn',
    englishName: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    scriptName: 'Kannada',
    motto: 'ಭಾರತದಲ್ಲಿ ನಿರ್ಮಿತ · ಭಾರತಕ್ಕಾಗಿ ನಿರ್ಮಿತ',
    heroTitle: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೇಳಿ. ಯಾವುದೇ ಲಿಪಿಯಲ್ಲಿರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ.',
    heroSubtitle:
      'ಕೃಷಿ, ಆರೋಗ್ಯ ವಿಮೆ, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಸಣ್ಣ ಉದ್ಯಮ ಸಾಲ, ವಸತಿ ಮತ್ತು ಉಚಿತ ಕಾನೂನು ನೆರವಿನ 100 ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ.',
    searchPlaceholder: 'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಕನ್ನಡ ಅಥವಾ ಯಾವುದೇ ಭಾರತೀಯ ಭಾಷೆಯಲ್ಲಿ ಬರೆಯಿರಿ...',
    findButton: 'ಯೋಜನೆ ಹುಡುಕಿ',
    navFinder: 'ಯೋಜನೆ ಶೋಧಕ',
    navRouter: 'ದೂರು ವಿಂಗಡಣೆ',
    navEvaluation: 'ನಿಖರತೆ ಪರೀಕ್ಷೆ',
    navAudit: 'ಮಾಡೆಲ್ ಆಡಿಟ್',
    sampleAction: 'ಕನ್ನಡದಲ್ಲಿ ಪ್ರಯತ್ನಿಸಿ',
    sampleCitizenQuery: 'ಮಹಿಳೆಯರು ಮತ್ತು ಬಡ ಕಾರ್ಮಿಕರಿಗೆ ಜಮೀನು ವಿವಾದಕ್ಕೆ ಉಚಿತ ವಕೀಲರ ಕಾನೂನು ಸಹಾಯ',
    sampleQueryGloss: 'Free legal aid for women and labourers in Kannada'
  },
  {
    code: 'ml',
    englishName: 'Malayalam',
    nativeName: 'മലയാളം',
    scriptName: 'Malayalam',
    motto: 'ഇന്ത്യയിൽ നിർമ്മിച്ചത് · ഇന്ത്യയ്ക്കായി നിർമ്മിച്ചത്',
    heroTitle: 'നിങ്ങളുടെ ഭാഷയിൽ ചോദിക്കൂ. ഏത് ലിപിയിലുള്ള സർക്കാർ പദ്ധതികളും കണ്ടെത്തൂ.',
    heroSubtitle:
      'കൃഷി, ആരോഗ്യ ഇൻഷുറൻസ്, സ്കോളർഷിപ്പുകൾ, ചെറുകിട വായ്പകൾ, ഭവന നിർമ്മാണം, നിയമസഹായം എന്നിവയ്ക്കുള്ള 100 പദ്ധതികൾ തിരയുക.',
    searchPlaceholder: 'നിങ്ങളുടെ ആവശ്യം മലയാളത്തിലോ മറ്റ് ഇന്ത്യൻ ഭാഷകളിലോ എഴുതുക...',
    findButton: 'പദ്ധതികൾ കണ്ടെത്തുക',
    navFinder: 'പദ്ധതി തിരയൽ',
    navRouter: 'പരാതി വിഭാഗീകരണം',
    navEvaluation: 'കൃത്യത പരിശോധന',
    navAudit: 'മോഡൽ ഓഡിറ്റ്',
    sampleAction: 'മലയാളത്തിൽ തിരയൂ',
    sampleCitizenQuery: 'കുറഞ്ഞ വിലയ്ക്ക് പ്രമേഹത്തിനും രക്തസമ്മർദ്ദത്തിനും ജനറിക് മരുന്നുകൾ എവിടെ ലഭിക്കും?',
    sampleQueryGloss: 'Affordable generic medicines query in Malayalam'
  },
  {
    code: 'pa',
    englishName: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    scriptName: 'Gurmukhi',
    motto: 'ਭਾਰਤ ਵਿੱਚ ਬਣਿਆ · ਭਾਰਤ ਲਈ ਬਣਿਆ',
    heroTitle: 'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਪੁੱਛੋ। ਕਿਸੇ ਵੀ ਲਿਪੀ ਵਿੱਚ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਲੱਭੋ।',
    heroSubtitle:
      'ਖੇਤੀਬਾੜੀ, ਸਿਹਤ ਬੀਮਾ, ਵਜ਼ੀਫ਼ੇ, ਛੋਟੇ ਕਾਰੋਬਾਰੀ ਕਰਜ਼ੇ, ਰਿਹਾਇਸ਼ ਅਤੇ ਕਾਨੂੰਨੀ ਮਦਦ ਦੀਆਂ 100 ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਲੱਭੋ।',
    searchPlaceholder: 'ਆਪਣੀ ਲੋੜ ਪੰਜਾਬੀ ਜਾਂ ਕਿਸੇ ਵੀ ਭਾਰਤੀ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖੋ...',
    findButton: 'ਸਕੀਮਾਂ ਲੱਭੋ',
    navFinder: 'ਸਕੀਮ ਖੋਜ',
    navRouter: 'ਸ਼ਿਕਾਇਤ ਵੰਡ',
    navEvaluation: 'ਸ਼ੁੱਧਤਾ ਪਰਖ',
    navAudit: 'ਮਾਡਲ ਆਡਿਟ',
    sampleAction: 'ਪੰਜਾਬੀ ਵਿੱਚ ਖੋਜੋ',
    sampleCitizenQuery: 'ਕਿਸਾਨਾਂ ਨੂੰ ਸਾਲਾਨਾ 6000 ਰੁਪਏ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਸਿੱਧੀ ਆਰਥਿਕ ਮਦਦ ਵਾਲੀ ਸਕੀਮ',
    sampleQueryGloss: 'Annual ₹6000 direct farmer income aid in Punjabi'
  },
  {
    code: 'or',
    englishName: 'Odia',
    nativeName: 'ଓଡ଼ିଆ',
    scriptName: 'Odia',
    motto: 'ଭାରତରେ ନିର୍ମିତ · ଭାରତ ପାଇଁ ନିର୍ମିତ',
    heroTitle: 'ନିଜ ଭାଷାରେ ପଚାରନ୍ତୁ। ଯେକୌଣସି ଲିପିରେ ପ୍ରମାଣିତ ସରକାରୀ ଯୋଜନା ଖୋଜନ୍ତୁ।',
    heroSubtitle:
      'କୃଷି, ସ୍ୱାସ୍ଥ୍ୟ ବୀମା, ଛାତ୍ରବୃତ୍ତି, କ୍ଷୁଦ୍ର ବ୍ୟବସାୟ ଋଣ, ଆବାସ ଏବଂ ଆଇନ ସହାୟତାର ୧୦୦ଟି ସରକାରୀ ଯୋଜନା ଖୋଜନ୍ତୁ।',
    searchPlaceholder: 'ଆପଣଙ୍କ ଆବଶ୍ୟକତା ଓଡ଼ିଆ କିମ୍ବା ଯେକୌଣସି ଭାରତୀୟ ଭାଷାରେ ଲେଖନ୍ତୁ...',
    findButton: 'ଯୋଜନା ଖୋଜନ୍ତୁ',
    navFinder: 'ଯୋଜନା ସନ୍ଧାନ',
    navRouter: 'ଅଭିଯୋଗ ବିଭାଜନ',
    navEvaluation: 'ସଠିକତା ପରୀକ୍ଷା',
    navAudit: 'ମଡେଲ୍ ଅଡିଟ୍',
    sampleAction: 'ଓଡ଼ିଆରେ ଖୋଜନ୍ତୁ',
    sampleCitizenQuery: 'ମାଟି ପରୀକ୍ଷା କରି ଫସଲରେ କେତେ ସାର ପକାଇବେ ଏବଂ ପୋକ ନିୟନ୍ତ୍ରଣ ପରାମର୍ଶ',
    sampleQueryGloss: 'Soil testing and pest advisory in Odia'
  },
  {
    code: 'as',
    englishName: 'Assamese',
    nativeName: 'অসমীয়া',
    scriptName: 'Bengali-Assamese',
    motto: 'ভাৰতত নিৰ্মিত · ভাৰতৰ বাবে নিৰ্মিত',
    heroTitle: 'আপোনাৰ নিজৰ ভাষাত সুধক। যিকোনো লিপিত চৰকাৰী আঁচনি বিচাৰক।',
    heroSubtitle:
      'কৃষি, স্বাস্থ্য বীমা, জলপানি, ক্ষুদ্ৰ ব্যৱসায়ৰ ঋণ, বাসগৃহ আৰু আইনী সাহায্যৰ ১০০খন কেন্দ্ৰীয় আৰু ৰাজ্যিক আঁচনি অনুসন্ধান কৰক।',
    searchPlaceholder: 'আপোনাৰ প্ৰয়োজন অসমীয়া বা যিকোনো ভাৰতীয় ভাষাত লিখক...',
    findButton: 'আঁচনি বিচাৰক',
    navFinder: 'আঁচনি সন্ধান',
    navRouter: 'অভিযোগ প্ৰেৰণ',
    navEvaluation: 'সঠিকতা পৰীক্ষা',
    navAudit: 'মডেল অডিট',
    sampleAction: 'অসমীয়াত চাওক',
    sampleCitizenQuery: 'গাওঁ অঞ্চলৰ ঘৰত বিনামূলীয়া বিজুলী সংযোগ আৰু এলইডি বাল্বৰ বাবে কোন আঁচনি আছে?',
    sampleQueryGloss: 'Free rural household electricity connection in Assamese'
  },
  {
    code: 'ur',
    englishName: 'Urdu',
    nativeName: 'اردو',
    scriptName: 'Perso-Arabic',
    rtl: true,
    motto: 'بھارت میں تیار · بھارت کے لیے تیار',
    heroTitle: 'اپنی زبان میں پوچھیں۔ کسی بھی رسم الخط میں مستند سرکاری اسکیمیں تلاش کریں۔',
    heroSubtitle:
      'زراعت، صحت انشورنس، تعلیمی وظائف، کاروباری قرضوں، رہائش اور مفت قانونی امداد کی 100 سرکاری اسکیمیں 22 بھارتی زبانوں میں تلاش کریں۔',
    searchPlaceholder: 'اپنی ضرورت اردو یا کسی بھی بھارتی زبان میں لکھیں...',
    findButton: 'اسکیم تلاش کریں',
    navFinder: 'اسکیم تلاش',
    navRouter: 'شکایت روٹنگ',
    navEvaluation: 'درستگی جانچ',
    navAudit: 'ماڈل آڈٹ',
    sampleAction: 'اردو میں آزمائیں',
    sampleCitizenQuery: 'بڑھئی اور درزی جیسے کاریگروں کو اوزار کٹ اور 5 فیصد سود پر قرض کی سرکاری اسکیم',
    sampleQueryGloss: 'Artisan toolkit and 5% loan query in Urdu'
  },
  {
    code: 'kok',
    englishName: 'Konkani',
    nativeName: 'कोंकणी',
    scriptName: 'Devanagari',
    motto: 'भारतांत घडयिल्लें · भारता खातीर घडयिल्लें',
    heroTitle: 'तुमच्या भाशेंत विचारात. खंयचेय लिपींतल्यो सरकारी येवजण्यो सोदात.',
    heroSubtitle:
      'शेतकाम, भलायकी विमो, शिष्यवृत्ती, ल्हान धंद्याचें रीण आनी कायदेशीर मदतीच्यो १०० सरकारी येवजण्यो एकाच जाग्यार मेळयात.',
    searchPlaceholder: 'तुमची गरज कोंकणी वा खंयचेय भारतीय भाशेंत बरयात...',
    findButton: 'येवजण सोदात',
    navFinder: 'येवजण सोद',
    navRouter: 'कागाळ वांटणी',
    navEvaluation: 'अचूकता तपासणी',
    navAudit: 'मॉडेल ऑडिट',
    sampleAction: 'कोंकणींत सोदात',
    sampleCitizenQuery: 'नारळ, सुपारी आनी फळबाग शेतकारांक हवामान पीक विमो आनी नुकसान भरपाय मेळटली?',
    sampleQueryGloss: 'Weather crop insurance for coconut and horticulture farmers in Konkani'
  },
  {
    code: 'mai',
    englishName: 'Maithili',
    nativeName: 'मैथिली',
    scriptName: 'Devanagari',
    motto: 'भारत मे निर्मित · भारतक लेल निर्मित',
    heroTitle: 'अपन मातृभाषा मे पूछू। कोनो लिपि मे प्रमाणित सरकारी योजना खोजू।',
    heroSubtitle:
      'खेती, स्वास्थ्य बीमा, छात्रवृत्ति, व्यवसाय ऋण, आवास आ कानूनी सहायताक १०० सरकारी योजना सब भारतीय भाषा मे खोजू।',
    searchPlaceholder: 'अपन आवश्यकता मैथिली वा कोनो भारतीय भाषा मे लिखू...',
    findButton: 'योजना खोजू',
    navFinder: 'योजना खोज',
    navRouter: 'शिकायत रूटिंग',
    navEvaluation: 'सटीकता जांच',
    navAudit: 'मॉडल ऑडिट',
    sampleAction: 'मैथिली मे देखू',
    sampleCitizenQuery: 'कुपोषित बच्चा आ गर्भवती महिलाक लेल आंगनवाड़ी पोषण आहार आ स्वास्थ्य सहायता',
    sampleQueryGloss: 'Child malnutrition and maternal Anganwadi nutrition query in Maithili'
  },
  {
    code: 'doi',
    englishName: 'Dogri',
    nativeName: 'डोगरी',
    scriptName: 'Devanagari',
    motto: 'भारत च बनेआ · भारत आस्तै बनेआ',
    heroTitle: 'अपनी भाशा च पुच्छो। कुसै बी लिपि च सरकारी योजनां तुप्पौ।',
    heroSubtitle:
      'खेती, सेहत बीमा, बजीफे, छोटे कारोबार कर्जे, घर ते कानूनी मदद दियां १०० सरकारी योजनां खोजो।',
    searchPlaceholder: 'अपनी जरूरत डोगरी जां कुसै बी भारतीय भाशा च लिखो...',
    findButton: 'योजना तुप्पौ',
    navFinder: 'योजना खोज',
    navRouter: 'शकैत रूटिंग',
    navEvaluation: 'ठीकता परख',
    navAudit: 'मॉडल ऑडिट',
    sampleAction: 'डोगरी च अजमाओ',
    sampleCitizenQuery: 'पहाड़ी ते सरहदी ग्रांएं च घरें गी मुफ्त बिजली ते सोलर कनेक्शन किआं मिलग?',
    sampleQueryGloss: 'Free household solar electricity in hill and border villages in Dogri'
  },
  {
    code: 'brx',
    englishName: 'Bodo',
    nativeName: 'बड़ो',
    scriptName: 'Devanagari',
    motto: 'भारतआव बानायनाय · भारतनि थाखाय बानायनाय',
    heroTitle: 'गावनो रावजों सों। जायखिजाया लिरनायाव सरकारी बिथांखि नागिर।',
    heroSubtitle:
      'आबाद, सावस्रि बिमा, फरायसा बिमुं, फिसा फालांगि दावगाहोनाय, न-बांगला आरो आयेन हेफाजाबनि १०० बिथांखिफोरखौ नागिर।',
    searchPlaceholder: 'नोंनि गोनांथिखौ बड़ो एबा भारतनि जायखिजाया रावआव लिर...',
    findButton: 'बिथांखि नागिर',
    navFinder: 'बिथांखि नागिरनाय',
    navRouter: 'अजद राननाय',
    navEvaluation: 'थारथि नायनाय',
    navAudit: 'मडेल अडिट',
    sampleAction: 'बड़ोआव नाय',
    sampleCitizenQuery: 'बिमा-बिफा गैयै गथफोरनो सोलोंथाय, सावस्रि आरो १० लाख रांनि हेफाजाब बिथांखि',
    sampleQueryGloss: 'Orphan children stipend, health and ₹10L corpus aid in Bodo'
  },
  {
    code: 'sa',
    englishName: 'Sanskrit',
    nativeName: 'संस्कृतम्',
    scriptName: 'Devanagari',
    motto: 'भारते निर्मितम् · भारताय निर्मितम्',
    heroTitle: 'स्वभाषया पृच्छन्तु। यस्यामपि लिप्यां सत्याः सर्वकारीययोजनाः अन्विष्यन्तु।',
    heroSubtitle:
      'कृषिः, स्वास्थ्यरक्षा, छात्रवृत्तिः, लघुव्यवसायऋणम्, आवासः, न्यायसहायता च इति १०० लोककल्याणयोजनाः २२ भारतीयभाषासु पश्यन्तु।',
    searchPlaceholder: 'स्वकीयाम् आवश्यकतां संस्कृते अन्यस्यां वा भारतीयभाषायां लिखन्तु...',
    findButton: 'योजनाः अन्विष्यन्तु',
    navFinder: 'योजनान्वेषणम्',
    navRouter: 'अभियोगविभागः',
    navEvaluation: 'सत्यतामानम्',
    navAudit: 'प्रारूपपरीक्षा',
    sampleAction: 'संस्कृते पश्यन्तु',
    sampleCitizenQuery: 'संस्कृत-शास्त्री-आचार्य-छात्रेभ्यः गुरुकुल-पठनाय छात्रवृत्ति-सहायता कथं लभ्यते?',
    sampleQueryGloss: 'Sanskrit Shastri and Acharya student scholarship in Sanskrit'
  },
  {
    code: 'ne',
    englishName: 'Nepali',
    nativeName: 'नेपाली',
    scriptName: 'Devanagari',
    motto: 'भारतमा निर्मित · भारतका लागि निर्मित',
    heroTitle: 'आफ्नै भाषामा सोध्नुहोस्। कुनै पनि लिपिमा प्रमाणित सरकारी योजनाहरू खोज्नुहोस्।',
    heroSubtitle:
      'कृषि, स्वास्थ्य बीमा, छात्रवृत्ति, साना व्यवसाय कर्जा, आवास र निःशुल्क कानुनी सहायताका १०० सरकारी योजनाहरू खोज्नुहोस्।',
    searchPlaceholder: 'आफ्नो आवश्यकता नेपाली वा कुनै पनि भारतीय भाषामा लेख्नुहोस्...',
    findButton: 'योजना खोज्नुहोस्',
    navFinder: 'योजना खोज',
    navRouter: 'गुनासो विभाजन',
    navEvaluation: 'शुद्धता परीक्षण',
    navAudit: 'मोडेल अडिट',
    sampleAction: 'नेपालीमा खोज्नुहोस्',
    sampleCitizenQuery: 'सहरी घरमा सफा पिउने पानीको धारा र ढल जडान अनुदान योजना कसरी पाउने?',
    sampleQueryGloss: 'Urban household tap water and sewer connection grant in Nepali'
  },
  {
    code: 'ks',
    englishName: 'Kashmiri',
    nativeName: 'कॉशुर / کٲشُر',
    scriptName: 'Devanagari / Perso-Arabic',
    motto: 'ہندوستانس منز بناومُت · ہندوستانہٕ خٲطرٕ بناومُت',
    heroTitle: 'پننِس زبانہِ منز پُژھِو۔ کُنہِ تہِ رسم الخطس منز سرکاری سکیمہٕ ژھانڈِو۔',
    heroSubtitle:
      'کاشتکاری، صحت بیمہ، تعلیمی وظیفہ، کاروباری قرضہٕ، مکان تہٕ قانونی امدادچ 100 سرکاری سکیمہٕ وُچھِو۔',
    searchPlaceholder: 'پنُن ضرورت کٲشرِس یا کُنہِ تہِ ہندوستٲنؠ زبانہِ منز لیکھِو...',
    findButton: 'سکیم ژھانڈِو',
    navFinder: 'سکیم ژھانڈُن',
    navRouter: 'شکایت تقسیم',
    navEvaluation: 'صحیح جانچ',
    navAudit: 'ماڈل آڈٹ',
    sampleAction: 'کٲشرِس منز ژھانڈِو',
    sampleCitizenQuery: 'بُزرگ شہریَن ہٕندِ باپتھ ہر رؠتہٕ بُڈھاپہٕ پینشن سرکاری امداد کِتھ کٔنؠ مِلہِ؟',
    sampleQueryGloss: 'Senior citizen monthly old age pension query in Kashmiri'
  },
  {
    code: 'mni',
    englishName: 'Manipuri (Meitei)',
    nativeName: 'ꯃꯩꯇꯩꯂꯣꯟ',
    scriptName: 'Meitei Mayek',
    motto: 'ꯚꯥꯔꯠꯇꯥ ꯁꯥꯕ · ꯚꯥꯔꯠꯀꯤꯗꯃꯛ ꯁꯥꯕ',
    heroTitle: 'ꯅꯍꯥꯛꯀꯤ ꯂꯣꯟꯗꯥ ꯍꯪꯕꯤꯌꯨ꯫ ꯃꯌꯦꯛ ꯑꯃꯍꯦꯛꯇꯗꯥ ꯂꯩꯕꯥ ꯁꯔꯀꯥꯔꯒꯤ ꯊꯧꯔꯥꯡꯁꯤꯡ ꯊꯤꯕꯤꯌꯨ꯫',
    heroSubtitle:
      'ꯂꯧꯎ-ꯁꯤꯡꯎ, ꯍꯛꯁꯦꯜ ꯏꯟꯁꯨꯔꯦꯟꯁ, ꯁ꯭ꯀꯣꯂꯔꯁꯤꯞ, ꯂꯂꯣꯟ-ꯏꯇꯤꯛ ꯂꯣꯟ, ꯌꯨꯝ-ꯀꯩ ꯑꯃꯁꯨꯡ ꯑꯥꯏꯟꯒꯤ ꯃꯇꯦꯡ ꯊꯧꯔꯥꯡ ꯱꯰꯰ ꯊꯤꯕꯤꯌꯨ꯫',
    searchPlaceholder: 'ꯃꯩꯇꯩꯂꯣꯟ ꯅꯠꯇ꯭ꯔꯒꯥ ꯚꯥꯔꯠꯀꯤ ꯂꯣꯟ ꯑꯃꯍꯦꯛꯇꯗꯥ ꯏꯕꯤꯌꯨ...',
    findButton: 'ꯊꯧꯔꯥꯡ ꯊꯤꯕꯤꯌꯨ',
    navFinder: 'ꯊꯧꯔꯥꯡ ꯊꯤꯕꯥ',
    navRouter: 'ꯋꯥꯀꯠ ꯌꯦꯟꯕꯥ',
    navEvaluation: 'ꯆꯨꯝꯅꯥ ꯌꯦꯡꯕꯥ',
    navAudit: 'ꯃꯣꯗꯦꯜ ꯑꯣꯗꯤꯠ',
    sampleAction: 'ꯃꯩꯇꯩꯂꯣꯟꯗꯥ ꯊꯤꯌꯨ',
    sampleCitizenQuery: 'ꯈꯨꯠ-ꯁꯥ ꯂꯣꯡ ꯐꯤꯁꯥꯕꯥ ꯁꯤꯟꯃꯤꯁꯤꯡꯒꯤ ꯂꯪ-ꯂꯥ ꯁꯕꯁꯤꯗꯤ ꯑꯃꯁꯨꯡ ꯁꯦꯜ ꯄꯨꯕꯥ ꯊꯧꯔꯥꯡ',
    sampleQueryGloss: 'Handloom weavers yarn subsidy and loom credit query in Manipuri'
  },
  {
    code: 'sat',
    englishName: 'Santali',
    nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ',
    scriptName: 'Ol Chiki',
    motto: 'ᱥᱤᱧᱚᱛ ᱨᱮ ᱛᱮᱭᱟᱨ · ᱥᱤᱧᱚᱛ ᱞᱟᱹᱜᱤᱫ ᱛᱮᱭᱟᱨ',
    heroTitle: 'ᱟᱯᱱᱟᱨ ᱯᱟᱹᱨᱥᱤ ᱛᱮ ᱠᱩᱞᱤ ᱢᱮ᱾ ᱡᱟᱦᱟᱸ ᱪᱤᱠᱤ ᱛᱮᱦᱚᱸ ᱥᱚᱨᱠᱟᱨᱤ ᱡᱚᱡᱚᱱᱟ ᱧᱟᱢ ᱢᱮ᱾',
    heroSubtitle:
      'ᱪᱟᱥ-ᱵᱟᱥ, ᱥᱟᱶᱛᱟᱨᱤ ᱵᱤᱢᱟ, ᱚᱞᱚᱜ ᱜᱚᱲᱚ, ᱦᱩᱰᱤᱧ ᱵᱮᱯᱟᱨ ᱨᱤᱱ, ᱚᱲᱟᱜ ᱟᱨ ᱟᱹᱭᱤᱱ ᱜᱚᱲᱚ ᱨᱮᱭᱟᱜ ᱑᱐᱐ ᱡᱚᱡᱚᱱᱟ ᱧᱟᱢ ᱢᱮ᱾',
    searchPlaceholder: 'ᱥᱟᱱᱛᱟᱲᱤ ᱥᱮ ᱥᱤᱧᱚᱛ ᱨᱮᱭᱟᱜ ᱡᱟᱦᱟᱸ ᱯᱟᱹᱨᱥᱤ ᱛᱮ ᱚᱞ ᱢᱮ...',
    findButton: 'ᱡᱚᱡᱚᱱᱟ ᱧᱟᱢ ᱢᱮ',
    navFinder: 'ᱡᱚᱡᱚᱱᱟ ᱧᱟᱢ',
    navRouter: 'ᱟᱹᱨᱡᱤ ᱦᱟᱹᱴᱤᱧ',
    navEvaluation: 'ᱴᱷᱤᱠ ᱛᱩᱞᱟᱹᱣ',
    navAudit: 'ᱢᱚᱰᱮᱞ ᱚᱰᱤᱴ',
    sampleAction: 'ᱥᱟᱱᱛᱟᱲᱤ ᱛᱮ ᱧᱮᱞ ᱢᱮ',
    sampleCitizenQuery: 'ᱟᱹᱫᱤᱵᱟᱹᱥᱤ ᱜᱤᱫᱽᱨᱟᱹ ᱠᱚ ᱞᱟᱹᱜᱤᱫ ᱮᱠᱞᱚᱵᱽᱭᱚ ᱟᱥᱲᱟ ᱨᱮ ᱛᱟᱦᱮᱸ ᱠᱟᱛᱮ ᱯᱷᱨᱤ ᱚᱞᱚᱜ',
    sampleQueryGloss: 'Free tribal boarding school education under Eklavya scheme in Santali'
  },
  {
    code: 'sd',
    englishName: 'Sindhi',
    nativeName: 'سنڌي',
    scriptName: 'Arabic',
    rtl: true,
    motto: 'ڀارت ۾ ٺهيل · ڀارت لاءِ ٺهيل',
    heroTitle: 'پنهنجي ٻوليءَ ۾ پڇو. ڪنهن به رسم الخط ۾ سرڪاري اسڪيمون ڳوليو.',
    heroSubtitle:
      'زراعت، صحت بيمو، تعليمي وظيفا، ڪاروباري قرض، گهر ۽ قانوني مدد جون 100 سرڪاري اسڪيمون 22 هندستاني ٻولين ۾ ڳوليو.',
    searchPlaceholder: 'پنهنجي ضرورت سنڌي يا ڪنهن به هندستاني ٻوليءَ ۾ لکو...',
    findButton: 'اسڪيم ڳوليو',
    navFinder: 'اسڪيم ڳولا',
    navRouter: 'شڪايت روٽنگ',
    navEvaluation: 'درستگي جانچ',
    navAudit: 'ماڊل آڊٽ',
    sampleAction: 'سنڌيءَ ۾ آزمايو',
    sampleCitizenQuery: 'آن لائن خريداري دوکي يا خراب سامان جي شڪايت لاءِ صارف عدالت اي-داخل مدد',
    sampleQueryGloss: 'Consumer court e-Daakhil refund complaint query in Sindhi'
  }
];

export const DEFAULT_LANGUAGE_CODE: IndianLangCode = 'en';

export function getLanguageLocale(code: IndianLangCode): IndianLanguageLocale {
  return INDIAN_LANGUAGES.find((l) => l.code === code) ?? INDIAN_LANGUAGES[0];
}
