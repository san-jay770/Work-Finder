import { AppLanguage } from '../types';
import { UI_DICTIONARY, LangCode, TranslationEntry } from './dictionaries';
import { EXTRA_UI_DICTIONARY } from './extraDictionaries';

const COMBINED_DICT: Record<string, TranslationEntry> = {
  ...UI_DICTIONARY,
  ...EXTRA_UI_DICTIONARY,
};

// Lowercase fallback index
const LOWER_DICT: Record<string, TranslationEntry> = {};
for (const [k, v] of Object.entries(COMBINED_DICT)) {
  LOWER_DICT[k.toLowerCase()] = v;
}

// Common standalone vocabulary for sub-phrases & unseen dynamic labels
const TERM_DICT: Record<string, TranslationEntry> = {
  'Search': { ta: 'தேடு', hi: 'खोजें', te: 'వెతకండి', ml: 'തിരയുക' },
  'Filter': { ta: 'வடிகட்டு', hi: 'फ़िल्टर', te: 'ఫిల్టర్', ml: 'ഫിൽട്ടർ' },
  'Save': { ta: 'சேமி', hi: 'सहेजें', te: 'సేవ్', ml: 'സേവ്' },
  'Edit': { ta: 'திருத்து', hi: 'संपादित करें', te: 'సవరించండి', ml: 'തിരുത്തുക' },
  'Delete': { ta: 'நீக்கு', hi: 'हटाएं', te: 'తొలగించండి', ml: 'ഇല്ലാതാക്കുക' },
  'Submit': { ta: 'சமர்ப்பி', hi: 'जमा करें', te: 'సమర్పించండి', ml: 'സമർപ്പിക്കുക' },
  'Confirm': { ta: 'உறுதிசெய்', hi: 'पुष्टि करें', te: 'నిర్ధారించండి', ml: 'സ്ഥിരീകരിക്കുക' },
  'Close': { ta: 'மூடு', hi: 'बंद करें', te: 'మూసివేయండి', ml: 'അടയ്ക്കുക' },
  'Next': { ta: 'அடுத்து', hi: 'अगला', te: 'తర్వాత', ml: 'അടുത്തത്' },
  'Previous': { ta: 'முந்தைய', hi: 'पिछला', te: 'మునుపటి', ml: 'മുമ്പത്തെ' },
  'Optional': { ta: 'விருப்பமானது', hi: 'वैकल्पिक', te: 'ఐచ్ఛికం', ml: 'ഐച്ഛികം' },
  'Required': { ta: 'தேவையானது', hi: 'आवश्यक', te: 'అవసరం', ml: 'ആവശ്യമാണ്' },
  'Skills': { ta: 'திறன்கள்', hi: 'कौशल', te: 'నైపుణ్యాలు', ml: 'കഴിവുകൾ' },
  'Experience': { ta: 'அனுபவம்', hi: 'अनुभव', te: 'అనుభవం', ml: 'പരിചയം' },
  'Salary': { ta: 'சம்பளம்', hi: 'वेतन', te: 'జీతం', ml: 'ശമ്പളം' },
  'Status': { ta: 'நிலை', hi: 'स्थिति', te: 'స్థితి', ml: 'നില' },
  'Active': { ta: 'செயலில்', hi: 'सक्रिय', te: 'క్రియాశీల', ml: 'സജീവം' },
  'New': { ta: 'புதிய', hi: 'नया', te: 'కొత్త', ml: 'പുതിയത്' },
  'Clear': { ta: 'அழி', hi: 'साफ़ करें', te: 'క్లియర్', ml: 'മായ്ക്കുക' },
  'Apply': { ta: 'விண்ணப்பி', hi: 'आवेदन करें', te: 'దరఖాస్తు చేయండి', ml: 'അപേക്ഷിക്കുക' },
  'Loading...': { ta: 'ஏற்றுகிறது...', hi: 'लोड हो रहा है...', te: 'లోడ్ అవుతోంది...', ml: 'ലോഡ് ചെയ്യുന്നു...' },
  'Details': { ta: 'விவரங்கள்', hi: 'विवरण', te: 'వివరాలు', ml: 'വിവരങ്ങൾ' },
  'Jobs': { ta: 'வேலைகள்', hi: 'नौकरियां', te: 'ఉద్యోగాలు', ml: 'ജോലികൾ' },
  'Job': { ta: 'வேலை', hi: 'नौकरी', te: 'ఉద్యోగం', ml: 'ജോലി' },
  'Yes': { ta: 'ஆம்', hi: 'हाँ', te: 'అవును', ml: 'അതെ' },
  'No': { ta: 'இல்லை', hi: 'नहीं', te: 'కాదు', ml: 'അല്ല' },
  'Today': { ta: 'இன்று', hi: 'आज', te: 'ఈరోజు', ml: 'ഇന്ന്' },
  'Just now': { ta: 'இப்போதுதான்', hi: 'अभी-अभी', te: 'ఇప్పుడే', ml: 'ഇപ്പോൾ' },
  'Overview': { ta: 'கண்ணோட்டம்', hi: 'अवलोकन', te: 'అవలోకనం', ml: 'അവലോകനം' },
  'Workers': { ta: 'பணியாளர்கள்', hi: 'कर्मचारी', te: 'కార్మికులు', ml: 'തൊഴിലാളികൾ' },
  'Owners': { ta: 'உரிமையாளர்கள்', hi: 'मालिक', te: 'యజమానులు', ml: 'ഉടമകൾ' },
  'Businesses': { ta: 'நிறுவனங்கள்', hi: 'व्यवसाय', te: 'వ్యాపారాలు', ml: 'ബിസിനസ്സുകൾ' },
  'Verifications': { ta: 'சரிபார்ப்புகள்', hi: 'सत्यापन', te: 'ధృవీకరణలు', ml: 'പരിശോധനകൾ' },
  'Analytics': { ta: 'பகுப்பாய்வு', hi: 'विश्लेषण', te: 'విశ్లేషణలు', ml: 'അനലിറ്റിക്സ്' },
  'Reports': { ta: 'புகார்கள்', hi: 'रिपोर्ट', te: 'నివేదికలు', ml: 'റിപ്പോർട്ടുകൾ' },
  'Send': { ta: 'அனுப்பு', hi: 'भेजें', te: 'పంపండి', ml: 'അയക്കുക' },
  'Upload': { ta: 'பதிவேற்று', hi: 'अपलोड करें', te: 'అప్‌లోడ్', ml: 'അപ്‌ലോഡ്' },
  'Remove': { ta: 'நீக்கு', hi: 'हटाएं', te: 'తొలగించు', ml: 'നീക്കം ചെയ്യുക' },
  'View': { ta: 'பார்', hi: 'देखें', te: 'చూడండి', ml: 'കാണുക' },
  'Fresher': { ta: 'புதியவர்', hi: 'फ्रेशर', te: 'ఫ్రెషర్', ml: 'ഫ്രെഷർ' },
  'Student': { ta: 'மாணவர்', hi: 'छात्र', te: 'విద్యార్థి', ml: 'വിദ്യാർത്ഥി' },
  'Graduate': { ta: 'பட்டதாரி', hi: 'स्नातक', te: 'గ్రాడ్యుయేట్', ml: 'ബിരുദധാരി' },
  'School': { ta: 'பள்ளி', hi: 'स्कूल', te: 'పాఠశాల', ml: 'സ്കൂൾ' },
  'College': { ta: 'கல்லூரி', hi: 'कॉलेज', te: 'కళాశాల', ml: 'കോളേജ്' },
  'Language': { ta: 'மொழி', hi: 'भाषा', te: 'భాష', ml: 'ഭാഷ' },
};

const LANG_NAME_MAP: Record<string, TranslationEntry> = {
  English: { ta: 'ஆங்கிலம்', hi: 'अंग्रेज़ी', te: 'ఇంగ్లీష్', ml: 'ഇംഗ്ലീഷ്' },
  Tamil: { ta: 'தமிழ்', hi: 'तमिल', te: 'తమిళం', ml: 'തമിഴ്' },
  Hindi: { ta: 'இந்தி', hi: 'हिन्दी', te: 'హిందీ', ml: 'ഹിന്ദി' },
  Telugu: { ta: 'தெலுங்கு', hi: 'तेलुगु', te: 'తెలుగు', ml: 'തെലുങ്ക്' },
  Malayalam: { ta: 'மலையாளம்', hi: 'मलयालम', te: 'మలയാളം', ml: 'മലയാളം' },
};

function lookupExact(text: string, lang: LangCode): string | null {
  const entry = COMBINED_DICT[text] || LOWER_DICT[text.toLowerCase()] || TERM_DICT[text];
  if (entry && entry[lang]) return entry[lang];
  return null;
}

function translateDynamic(trimmed: string, lang: LangCode): string | null {
  // 1. Welcome back, Name!
  const welcomeMatch = trimmed.match(/^Welcome back,\s*(.+)!$/i);
  if (welcomeMatch) {
    const name = welcomeMatch[1];
    const map: Record<LangCode, string> = {
      ta: `மீண்டும் வருக, ${name}!`,
      hi: `वापस स्वागत है, ${name}!`,
      te: `తిరిగి స్వాగతం, ${name}!`,
      ml: `തിരികെ സ്വാഗതം, ${name}!`,
    };
    return map[lang];
  }

  // 2. Language set to X
  const langSetMatch = trimmed.match(/^Language set to\s+(.+)$/i);
  if (langSetMatch) {
    const targetName = langSetMatch[1].trim();
    const localizedName = LANG_NAME_MAP[targetName]?.[lang] || targetName;
    const map: Record<LangCode, string> = {
      ta: `மொழி ${localizedName} என அமைக்கப்பட்டது`,
      hi: `भाषा ${localizedName} पर सेट हो गई है`,
      te: `భాష ${localizedName} కు సెట్ చేయబడింది`,
      ml: `ഭാഷ ${localizedName} ആയി സജ്ജീകരിച്ചു`,
    };
    return map[lang];
  }

  // 3. Step X of Y
  const stepMatch = trimmed.match(/^Step\s+(\d+)\s+of\s+(\d+)(.*)$/i);
  if (stepMatch) {
    const [, a, b, rest] = stepMatch;
    const suffix = rest ? ` ${translateText(rest.trim(), lang)}` : '';
    const map: Record<LangCode, string> = {
      ta: `படி ${a} / ${b}${suffix}`,
      hi: `चरण ${a} / ${b}${suffix}`,
      te: `దశ ${a} / ${b}${suffix}`,
      ml: `ഘട്ടം ${a} / ${b}${suffix}`,
    };
    return map[lang];
  }

  // 4. All (N)
  const allMatch = trimmed.match(/^All\s*\((\d+)\)$/i);
  if (allMatch) {
    const n = allMatch[1];
    const map: Record<LangCode, string> = {
      ta: `அனைத்தும் (${n})`,
      hi: `सभी (${n})`,
      te: `అన్నీ (${n})`,
      ml: `എല്ലാം (${n})`,
    };
    return map[lang];
  }

  // 5. View All (N)
  const viewAllMatch = trimmed.match(/^View All\s*\((\d+)\)(.*)$/i);
  if (viewAllMatch) {
    const [, n, rest] = viewAllMatch;
    const map: Record<LangCode, string> = {
      ta: `அனைத்தையும் பார் (${n})${rest}`,
      hi: `सभी देखें (${n})${rest}`,
      te: `అన్నీ చూడండి (${n})${rest}`,
      ml: `എല്ലാം കാണുക (${n})${rest}`,
    };
    return map[lang];
  }

  // 6. Manage Jobs (N)
  const manageJobsMatch = trimmed.match(/^Manage Jobs\s*\((\d+)\)$/i);
  if (manageJobsMatch) {
    const n = manageJobsMatch[1];
    const map: Record<LangCode, string> = {
      ta: `வேலைகளை நிர்வகி (${n})`,
      hi: `नौकरियां प्रबंधित करें (${n})`,
      te: `ఉద్యోగాలను నిర్వహించండి (${n})`,
      ml: `ജോലികൾ നിയന്ത്രിക്കുക (${n})`,
    };
    return map[lang];
  }

  // 7. Show Results (N Jobs)
  const showResultsMatch = trimmed.match(/^Show Results\s*\((\d+)\s*Jobs?\)$/i);
  if (showResultsMatch) {
    const n = showResultsMatch[1];
    const map: Record<LangCode, string> = {
      ta: `முடிவுகளைக் காட்டு (${n} வேலைகள்)`,
      hi: `परिणाम दिखाएं (${n} नौकरियां)`,
      te: `ఫలితాలను చూపించు (${n} ఉద్యోగాలు)`,
      ml: `ഫലങ്ങൾ കാണിക്കുക (${n} ജോലികൾ)`,
    };
    return map[lang];
  }

  // 8. N Jobs Found
  const jobsFoundMatch = trimmed.match(/^(\d+)\s+Jobs?\s+Found$/i);
  if (jobsFoundMatch) {
    const n = jobsFoundMatch[1];
    const map: Record<LangCode, string> = {
      ta: `${n} வேலைகள் கிடைத்தன`,
      hi: `${n} नौकरियां मिलीं`,
      te: `${n} ఉద్యోగాలు దొరికాయి`,
      ml: `${n} ജോലികൾ കണ്ടെത്തി`,
    };
    return map[lang];
  }

  // 9. X km away / • X km away
  const awayMatch = trimmed.match(/^(•\s*)?(.+?)\s+away$/i);
  if (awayMatch) {
    const prefix = awayMatch[1] || '';
    const dist = awayMatch[2];
    const map: Record<LangCode, string> = {
      ta: `${prefix}${dist} தொலைவில்`,
      hi: `${prefix}${dist} दूर`,
      te: `${prefix}${dist} దూరంలో`,
      ml: `${prefix}${dist} അകലെ`,
    };
    return map[lang];
  }

  // 10. Target: Role
  const targetMatch = trimmed.match(/^Target:\s*(.+)$/i);
  if (targetMatch) {
    const role = targetMatch[1];
    const map: Record<LangCode, string> = {
      ta: `இலக்கு: ${role}`,
      hi: `लक्ष्य: ${role}`,
      te: `లక్ష్యం: ${role}`,
      ml: `ലക്ഷ്യം: ${role}`,
    };
    return map[lang];
  }

  // 11. Interview Scheduled: date at time
  const interviewMatch = trimmed.match(/^Interview Scheduled:\s*(.+?)\s+at\s+(.+)$/i);
  if (interviewMatch) {
    const [, d, tm] = interviewMatch;
    const map: Record<LangCode, string> = {
      ta: `நேர்காணல் திட்டமிடப்பட்டது: ${d} (${tm})`,
      hi: `साक्षात्कार निर्धारित: ${d}, ${tm} बजे`,
      te: `ఇంటర్వ్యూ షెడ్యూల్: ${d} న ${tm} కు`,
      ml: `ഇന്റർവ്യൂ ഷെഡ్యూൾ: ${d}ന് ${tm}-ന്`,
    };
    return map[lang];
  }

  return null;
}

/**
 * Translates any English UI string into the active language.
 * Preserves whitespace padding and brand name "Work Finder".
 */
export function translateText(rawText: string, lang: AppLanguage): string {
  if (!rawText || lang === 'en') return rawText;

  // Never translate pure numbers, punctuation, emojis, URLs, emails, or already-non-Latin text
  if (!/[a-zA-Z]/.test(rawText)) return rawText;
  const trimmed = rawText.trim();
  if (!trimmed || trimmed === 'Work Finder' || trimmed === 'WF') return rawText;
  if (/^https?:\/\//i.test(trimmed) || /^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(trimmed)) return rawText;
  if (/^\+91\s?\d/.test(trimmed)) return rawText;

  const leadingWs = rawText.slice(0, rawText.length - rawText.trimStart().length);
  const trailingWs = rawText.slice(rawText.trimEnd().length);

  // 1. Exact lookup
  const exact = lookupExact(trimmed, lang);
  if (exact) return leadingWs + exact + trailingWs;

  // 2. Dynamic regex matchers
  const dyn = translateDynamic(trimmed, lang);
  if (dyn) return leadingWs + dyn + trailingWs;

  // 3. Suffix punctuation stripping (*, :, →)
  const suffixMatch = trimmed.match(/^(.+?)(\s*[*:]|\s*→)$/);
  if (suffixMatch) {
    const base = suffixMatch[1].trim();
    const suffix = suffixMatch[2];
    const baseTranslated = lookupExact(base, lang);
    if (baseTranslated) {
      return leadingWs + baseTranslated + suffix + trailingWs;
    }
  }

  // 4. e.g. placeholder prefix
  if (trimmed.startsWith('e.g. ')) {
    const prefixMap: Record<LangCode, string> = {
      ta: 'உ.ம். ',
      hi: 'उदा. ',
      te: 'ఉదా. ',
      ml: 'ഉദാ. ',
    };
    return leadingWs + prefixMap[lang] + trimmed.slice(5) + trailingWs;
  }

  return rawText;
}
