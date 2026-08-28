import { LanguageCode, ChatMessage } from '../types';

export interface AssistantResponse {
  message: string;
  isEmergency: boolean;
  suggestedAction?: 'find_facility' | 'call_emergency' | 'escalate' | 'book_appointment';
}

const EMERGENCY_KEYWORDS = [
  'chest pain', 'heart attack', 'difficulty breathing', 'cannot breathe', 'breathlessness',
  'unconscious', 'fainted', 'heavy bleeding', 'severe bleeding', 'snake bite', 'snakebite',
  'poison', 'poisoning', 'pesticide', 'seizure', 'fits', 'convulsion', 'stroke', 'paralysis',
  'sudden weakness', 'face drooping', 'head injury', 'severe burn', 'coughing blood',
  'vomiting blood', 'baby not breathing', 'pregnancy bleeding', 'fluid leaking'
];

const TELUGU_EMERGENCY_KEYWORDS = [
  'ఛాతీ నొప్పి', 'గుండె నొప్పి', 'ఊపిరి ఆడట్లేదు', 'శ్వాస తీసుకోవడం కష్టం', 'స్పృహ తప్పింది',
  'రక్తం కారుతోంది', 'పాము కాటు', 'విషం', 'పురుగుల మందు', 'ఫిట్స్', 'పక్షవాతం',
  'తల దెబ్బ', 'రక్తస్రావం', 'కడుపులో బిడ్డ కదలడం లేదు'
];

const HINDI_EMERGENCY_KEYWORDS = [
  'सीने में दर्द', 'दिल का दौरा', 'सांस लेने में तकलीफ', 'दम घुट रहा है', 'बेहोश',
  'खून बह रहा है', 'सांप का काटना', 'सांप काट लिया', 'जहर', 'कीटनाशक', 'दौरा', 'मिर्गी',
  'लकवा', 'सिर में चोट', 'गर्भावस्था में रक्तस्राव'
];

export function analyzeHealthQuery(query: string, lang: LanguageCode = 'en'): AssistantResponse {
  const lowerQuery = query.toLowerCase().trim();

  // 1. Check for Emergency Triggers
  const isEmergency = 
    EMERGENCY_KEYWORDS.some((kw) => lowerQuery.includes(kw)) ||
    TELUGU_EMERGENCY_KEYWORDS.some((kw) => query.includes(kw)) ||
    HINDI_EMERGENCY_KEYWORDS.some((kw) => query.includes(kw));

  if (isEmergency) {
    if (lang === 'te') {
      return {
        message: `🚨 అత్యవసర హెచ్చరిక:\n\nమీరు పేర్కొన్న లక్షణాలు (ఛాతీ నొప్పి, తీవ్ర శ్వాస ఇబ్బంది, తీవ్ర రక్తస్రావం లేదా పాము కాటు వంటివి) తక్షణ వైద్య అత్యవసర పరిస్థితిని సూచించవచ్చు.\n\nదయచేసి ఏమాత్రం ఆలస్యం చేయకుండా వెంటనే 108 అంబులెన్స్‌కు కాల్ చేయండి లేదా సమీప ప్రభుత్వ CHC / ఆసుపత్రి ఎమర్జెన్సీ విభాగానికి వెళ్లండి. రోగ నిర్ధారణ కోసం ఈ అసిస్టెంట్‌పై ఆధారపడవద్దు.`,
        isEmergency: true,
        suggestedAction: 'call_emergency'
      };
    } else if (lang === 'hi') {
      return {
        message: `🚨 आपातकालीन चेतावनी:\n\nआपके द्वारा बताए गए लक्षण (सीने में दर्द, सांस लेने में अत्यधिक कठिनाई, तेज रक्तस्राव या जहर/सांप का काटना) एक गंभीर आपात स्थिति हो सकते हैं।\n\nकृपया बिना किसी देरी के तुरंत 108 एम्बुलेंस को कॉल करें या निकटतम अस्पताल के इमरजेंसी विभाग में जाएं। निदान या दवा के लिए इस ऐप पर निर्भर न रहें।`,
        isEmergency: true,
        suggestedAction: 'call_emergency'
      };
    } else {
      return {
        message: `🚨 CRITICAL SAFETY WARNING:\n\nThe symptoms you described (such as severe chest pain, extreme difficulty breathing, heavy bleeding, snakebite, or sudden weakness) can indicate a life-threatening medical emergency.\n\nPlease call 108 / Emergency Services immediately or reach the nearest Community Health Centre / Hospital Emergency Ward without delay. Do not rely on this assistant for diagnosis or delay professional emergency care.`,
        isEmergency: true,
        suggestedAction: 'call_emergency'
      };
    }
  }

  // 2. Query regarding Fever / Infection
  if (
    lowerQuery.includes('fever') || lowerQuery.includes('temperature') ||
    lowerQuery.includes('జ్వరం') || lowerQuery.includes('వేడి') ||
    lowerQuery.includes('बुखार') || lowerQuery.includes('ताप') ||
    lowerQuery.includes('காய்ச்சல்') || lowerQuery.includes('ಜ್ವರ')
  ) {
    if (lang === 'te') {
      return {
        message: `🩺 జ్వరం గురించిన సాధారణ ఆరోగ్య సమాచారం:\n\n• విశ్రాంతి: శరీరానికి పూర్తి విశ్రాంతి ఇవ్వండి.\n• హైడ్రేషన్: కాచి చల్లార్చిన నీరు, కొబ్బరి నీళ్లు లేదా గంజి పుష్కలంగా తాగండి.\n• శరీరాన్ని తుడవడం: సాధారణ నీటిలో ముంచిన శుభ్రమైన కాటన్ గుడ్డతో నుదురు మరియు చేతులు తుడవండి.\n\n⚠️ ఎప్పుడు డాక్టర్‌ను కలవాలి:\nజ్వరం 3 రోజులకు మించి కొనసాగినా, తీవ్రమైన వణుకు, వాంతులు లేదా మెడ నొప్పి ఉన్నా సమీప PHC లేదా CHC లో వైద్యుడిని సంప్రదించండి.`,
        isEmergency: false,
        suggestedAction: 'find_facility'
      };
    } else if (lang === 'hi') {
      return {
        message: `🩺 बुखार के बारे में सामान्य स्वास्थ्य मार्गदर्शन:\n\n• आराम: पर्याप्त विश्राम करें और भारी श्रम से बचें।\n• पानी की प्रचुरता: उबला हुआ गुनगुना पानी, नारियल पानी और पतला भोजन लें।\n• शरीर पोछना: सादे पानी की पट्टी माथे और गर्दन पर रखें।\n\n⚠️ डॉक्टर से कब मिलें:\nयदि बुखार 3 दिन से अधिक रहे, बहुत ठंड लगे, या उल्टी हो रही हो, तो नजदीकी प्राथमिक स्वास्थ्य केंद्र (PHC) में डॉक्टर को अवश्य दिखाएं।`,
        isEmergency: false,
        suggestedAction: 'find_facility'
      };
    } else {
      return {
        message: `🩺 General Information on Fever Care:\n\n• Hydration: Drink plenty of clean fluids (boiled water, tender coconut water, ORS, or warm soups) to replace lost fluids.\n• Rest: Avoid strenuous field or physical work and rest in a well-ventilated room.\n• Lukewarm Sponging: Gently wipe the forehead, neck, and limbs with room-temperature water.\n\n⚠️ When to see a doctor:\nIf the fever lasts longer than 3 days, is accompanied by chills/shivering, severe headache, rash, or vomiting, visit your local Primary Health Centre (PHC) for a blood check.`,
        isEmergency: false,
        suggestedAction: 'find_facility'
      };
    }
  }

  // 3. Query regarding Headache / Body ache
  if (
    lowerQuery.includes('headache') || lowerQuery.includes('head ache') || lowerQuery.includes('body pain') ||
    lowerQuery.includes('తల నొప్పి') || lowerQuery.includes('నొప్పులు') ||
    lowerQuery.includes('सिरदर्द') || lowerQuery.includes('सिर दर्द') || lowerQuery.includes('badan dard')
  ) {
    if (lang === 'te') {
      return {
        message: `🩺 తలనొప్పి మరియు అలసట సాధారణ మార్గదర్శకం:\n\n• ఎండలో ఎక్కువసేపు పని చేయడం, నీరు సరిగ్గా తాగకపోవడం, లేదా కంటి శ్రమ వల్ల సాధారణ తలనొప్పి రావచ్చు.\n• చల్లని నీడలో విశ్రాంతి తీసుకోండి, 1-2 గ్లాసుల నీరు లేదా మజ్జిగ తాగండి.\n\n⚠️ హెచ్చరిక: తలనొప్పి చాలా తీవ్రంగా ఉండి, వాంతులు, చూపు మసకబారడం లేదా మెడ బిగుసుకుపోతే వెంటనే వైద్యుడిని సంప్రదించండి.`,
        isEmergency: false,
        suggestedAction: 'escalate'
      };
    } else if (lang === 'hi') {
      return {
        message: `🩺 सिरदर्द और थकान के लिए सामान्य सुझाव:\n\n• धूप में अधिक काम, पानी की कमी या अपर्याप्त नींद सिरदर्द के सामान्य कारण हैं।\n• ठंडी छाया में आराम करें और पर्याप्त पानी या नींबू-पानी पिएं।\n\n⚠️ यदि सिरदर्द अचानक बहुत तेज हो, चक्कर या उल्टी आए, तो तुरंत डॉक्टर को दिखाएं।`,
        isEmergency: false,
        suggestedAction: 'escalate'
      };
    } else {
      return {
        message: `🩺 General Guidance for Headache & Muscle Fatigue:\n\n• Common Causes: Working long hours in the sun, dehydration, eye strain, or skipped meals.\n• Home Comfort: Rest in a quiet, shaded place. Drink 2 glasses of water or buttermilk with a pinch of salt.\n• Gently massage temples or apply a cool cloth.\n\n⚠️ Consult a doctor if the headache is sudden and unusually severe, comes with vision blurriness, stiff neck, or vomiting.`,
        isEmergency: false,
        suggestedAction: 'escalate'
      };
    }
  }

  // 4. Query regarding Dehydration / Diarrhea / Loose motions
  if (
    lowerQuery.includes('dehydration') || lowerQuery.includes('loose motion') || lowerQuery.includes('diarrhea') || lowerQuery.includes('vomiting') ||
    lowerQuery.includes('విరేచనాలు') || lowerQuery.includes('వాంతులు') || lowerQuery.includes('నీరసం') ||
    lowerQuery.includes('दस्त') || lowerQuery.includes('उल्टी') || lowerQuery.includes('पानी की कमी')
  ) {
    if (lang === 'te') {
      return {
        message: `🩺 విరేచనాలు & డీహైడ్రేషన్ నివారణ:\n\n• ఇంట్లోనే తయారు చేసుకునే ORS: 1 లీటరు కాచి చల్లార్చిన నీటిలో 6 చెంచాల చక్కెర + అర చెంచా ఉప్పు కలపండి.\n• మజ్జిగ, గంజి, కొబ్బరి నీళ్లు తరచూ తాగండి.\n• శుభ్రమైన నీరు మరియు తాజాగా వండిన ఆహారాన్ని మాత్రమే తినండి.\n\n⚠️ మూత్రం రాకపోవడం, తీవ్ర నీరసం లేదా రక్తపు విరేచనాలు ఉంటే వెంటనే PHC కి వెళ్లండి.`,
        isEmergency: false,
        suggestedAction: 'find_facility'
      };
    } else {
      return {
        message: `🩺 Guidance for Dehydration & Diarrhea Prevention:\n\n• Home ORS Solution: In 1 liter of boiled and cooled water, mix 6 level teaspoons of sugar and 1/2 teaspoon of salt until completely dissolved.\n• Drink light fluids like buttermilk, rice water (kanji), and tender coconut water.\n• Eat light foods like khichdi or bananas.\n\n⚠️ Seek immediate medical evaluation if you notice reduced urination (no urine for >6 hours), extreme thirst, sunken eyes, or blood in stools.`,
        isEmergency: false,
        suggestedAction: 'find_facility'
      };
    }
  }

  // 5. Query regarding Nearest Hospital / Facility / Doctor
  if (
    lowerQuery.includes('hospital') || lowerQuery.includes('clinic') || lowerQuery.includes('doctor') || lowerQuery.includes('phc') || lowerQuery.includes('chc') ||
    lowerQuery.includes('ఆసుపత్రి') || lowerQuery.includes('డాక్టర్') || lowerQuery.includes('దవాఖాన') ||
    lowerQuery.includes('अस्पताल') || lowerQuery.includes('दवाखाना') || lowerQuery.includes('डॉक्टर')
  ) {
    if (lang === 'te') {
      return {
        message: `🏥 సమీపంలోని ఆరోగ్య కేంద్రాల సమాచారం:\n\nమా 'హెల్త్‌కేర్ లొకేటర్' మ్యాప్ ద్వారా మీకు దగ్గరలో ఉన్న ప్రాథమిక ఆరోగ్య కేంద్రాలు (PHC), కమ్యూనిటీ హెల్త్ సెంటర్లు (CHC), మరియు 24 గంటల ఆసుపత్రుల వివరాలు, ఫోన్ నంబర్లు మరియు దారి తెలుసుకోవచ్చు.`,
        isEmergency: false,
        suggestedAction: 'find_facility'
      };
    } else {
      return {
        message: `🏥 Finding Healthcare Facilities:\n\nYou can use our interactive Healthcare Locator map to view nearby Primary Health Centres (PHC), Community Health Centres (CHC), District Hospitals, Jan Aushadhi Pharmacies, and 24x7 Ambulance hubs with direct phone contacts and GPS directions.`,
        isEmergency: false,
        suggestedAction: 'find_facility'
      };
    }
  }

  // 6. Query regarding Medicine usage
  if (
    lowerQuery.includes('medicine') || lowerQuery.includes('tablet') || lowerQuery.includes('dose') ||
    lowerQuery.includes('మందు') || lowerQuery.includes('గోళీ') ||
    lowerQuery.includes('दवा') || lowerQuery.includes('गोली')
  ) {
    if (lang === 'te') {
      return {
        message: `💊 మందుల వాడకం గురించిన సమాచారం:\n\n• రూరల్ కేర్ ప్లాట్‌ఫామ్ మందులను లేదా మోతాదులను స్వయంగా సూచించదు.\n• మీరు డాక్టర్ ఇచ్చిన ప్రిస్క్రిప్షన్ ప్రకారం మందుల సమయాలను మా 'Medicine Reminders' లో సెట్ చేసుకోవచ్చు.\n• ఏదైనా మందు వాడే ముందు అర్హత కలిగిన వైద్యుడిని లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి.`,
        isEmergency: false,
        suggestedAction: 'escalate'
      };
    } else {
      return {
        message: `💊 Medication Information & Reminder Assistance:\n\n• Safety Reminder: RuralCare does not prescribe medications or advise specific dosages.\n• You can organize and track medicines prescribed by your doctor using our Medicine Reminders schedule.\n• Always follow your registered medical practitioner’s exact instructions and check expiry dates on medicine strips.`,
        isEmergency: false,
        suggestedAction: 'escalate'
      };
    }
  }

  // Default General Response
  if (lang === 'te') {
    return {
      message: `నమస్కారం! నేను మీ రూరల్ కేర్ హెల్త్ అసిస్టెంట్‌ని.\n\nనేను సాధారణ ఆరోగ్య సమాచారం, పరిశుభ్రత మరియు పోషకాహార సూచనలు, సమీప ఆసుపత్రుల వివరాలు మరియు డాక్టర్ అపాయింట్‌మెంట్స్ నిర్వహణలో సహాయపడతాను.\n\nదయచేసి మీ ఆరోగ్య ప్రశ్నను అడగండి లేదా క్రింది ఎంపికలను ఉపయోగించండి. (గుర్తుంచుకోండి: ఇది సాధారణ సమాచారం మాత్రమే, వైద్య నిర్ధారణ కాదు).`,
      isEmergency: false,
      suggestedAction: 'find_facility'
    };
  } else if (lang === 'hi') {
    return {
      message: `नमस्ते! मैं आपका रूरलकेयर स्वास्थ्य सहायक हूँ।\n\nमैं सामान्य स्वास्थ्य जानकारी, पोषण और स्वच्छता मार्गदर्शन, नजदीकी स्वास्थ्य केंद्र खोजने और अपॉइंटमेंट में आपकी सहायता कर सकता हूँ।\n\nकृपया अपना प्रश्न पूछें। (ध्यान दें: यह केवल सामान्य जानकारी है, डॉक्टरी निदान नहीं)।`,
      isEmergency: false,
      suggestedAction: 'find_facility'
    };
  }

  return {
    message: `Hello! I am your RuralCare Health Assistant.\n\nI can provide general health & preventive wellness information, guide you on home comfort care, help you locate nearby PHCs/Hospitals, or connect you with healthcare professionals.\n\nPlease ask your question or pick a suggested topic below.\n\n(Note: RuralCare provides general information only and does not diagnose or prescribe).`,
    isEmergency: false,
    suggestedAction: 'find_facility'
  };
}
