export type LangCode = 'en' | 'ta' | 'hi' | 'te' | 'ml';

export interface LangStrings {
  langIndicator: string;
  p2title: string;
  p2sub: string;
  sensorHead: string;
  lblN: string; lblP: string; lblK: string;
  lblMoist: string; lblTemp: string; lblHumid: string;
  cropHead: string; lblCrop: string; lblStage: string; lblArea: string;
  climateHead: string; lblSeason: string; lblRain: string; lblRegion: string;
  analyzeBtn: string;
  p3title: string; p3sub: string;
  overallLabel: string; overallDesc: string;
  npkTitle: string; moistTitle: string; phTitle: string; healthTitle: string; ecoTitle: string;
  suggestBtn: string;
  p4title: string; p4sub: string;
  fertTitle: string; fertSub: string;
  timingTitle: string; timingSub: string;
  warnTitle: string; warnSub: string;
  tipsTitle: string; costTitle: string;
  restartBtn: string;
  locationHead: string; lblLocation: string;
  weatherHead: string; autoWeather: string;
}

export const LANG: Record<LangCode, LangStrings> = {
  en: {
    langIndicator: '🌐 EN',
    p2title: 'Enter Field Data',
    p2sub: 'Sensor readings are auto-filled from ESP32. Pick your location for auto weather.',
    sensorHead: 'ESP32 Sensor Readings',
    lblN: 'Nitrogen', lblP: 'Phosphorus', lblK: 'Potassium',
    lblMoist: 'Moisture', lblTemp: 'Temperature', lblHumid: 'Humidity',
    cropHead: 'Crop Information', lblCrop: 'Crop Type', lblStage: 'Growth Stage', lblArea: 'Field Area (hectares)',
    climateHead: 'Weather & Climate', lblSeason: 'Season', lblRain: 'Rainfall (mm)', lblRegion: 'Region / State',
    analyzeBtn: 'Analyze Now',
    p3title: 'Your Farm Scores', p3sub: 'Based on your soil readings and crop data',
    overallLabel: 'Overall Farm Score', overallDesc: 'Good — Your soil needs moderate attention',
    npkTitle: 'NPK Status', moistTitle: 'Moisture', phTitle: 'Soil pH', healthTitle: 'Soil Health', ecoTitle: 'Eco Score',
    suggestBtn: 'Get Suggestions',
    p4title: 'Recommendations', p4sub: 'Tailored for your field and crop',
    fertTitle: 'Fertilizer Recommendation', fertSub: 'Best match for your soil & crop',
    timingTitle: 'When to Apply', timingSub: 'Based on season & moisture levels',
    warnTitle: 'Warnings & Alerts', warnSub: 'Critical items to address',
    tipsTitle: 'Eco-Friendly Tips', costTitle: 'Estimated Cost',
    restartBtn: '↺ Analyze Another Field',
    locationHead: 'Field Location', lblLocation: 'Tap on the map to select your field',
    weatherHead: 'Auto Weather Data', autoWeather: 'Weather auto-fetched from your location',
  },
  ta: {
    langIndicator: '🌐 தமிழ்',
    p2title: 'வயல் தரவை உள்ளிடவும்',
    p2sub: 'ESP32 சென்சார் தரவு தானாக நிரப்பப்படும். தானியங்கு வானிலைக்கு உங்கள் இடத்தைத் தேர்ந்தெடுக்கவும்.',
    sensorHead: 'ESP32 சென்சார் அளவீடுகள்',
    lblN: 'நைட்ரஜன்', lblP: 'பாஸ்பரஸ்', lblK: 'பொட்டாசியம்',
    lblMoist: 'ஈரப்பதம்', lblTemp: 'வெப்பநிலை', lblHumid: 'ஆவியிப்பு',
    cropHead: 'பயிர் தகவல்', lblCrop: 'பயிர் வகை', lblStage: 'வளர்ச்சி நிலை', lblArea: 'வயல் பரப்பு (ஹெக்டேர்)',
    climateHead: 'வானிலை மற்றும் காலநிலை', lblSeason: 'பருவகாலம்', lblRain: 'மழை அளவு (மிமீ)', lblRegion: 'மாவட்டம் / மாநிலம்',
    analyzeBtn: 'பகுப்பாய்வு செய்',
    p3title: 'உங்கள் வயல் மதிப்பெண்கள்', p3sub: 'மண் அளவீடுகள் மற்றும் பயிர் தரவு அடிப்படையில்',
    overallLabel: 'மொத்த வயல் மதிப்பெண்', overallDesc: 'நல்லது — மண்ணுக்கு மிதமான கவனிப்பு தேவை',
    npkTitle: 'NPK நிலை', moistTitle: 'ஈரப்பதம்', phTitle: 'மண் pH', healthTitle: 'மண் ஆரோக்கியம்', ecoTitle: 'சுற்றுச்சூழல் மதிப்பு',
    suggestBtn: 'பரிந்துரைகளை பெறவும்',
    p4title: 'பரிந்துரைகள்', p4sub: 'உங்கள் வயலுக்கு ஏற்றவாறு',
    fertTitle: 'உர பரிந்துரை', fertSub: 'உங்கள் மண்ணுக்கு சிறந்த தேர்வு',
    timingTitle: 'எப்போது இடவேண்டும்', timingSub: 'பருவகாலம் மற்றும் ஈரப்பதம் அடிப்படையில்',
    warnTitle: 'எச்சரிக்கைகள்', warnSub: 'கவனிக்க வேண்டியவை',
    tipsTitle: 'சூழல் நட்பு குறிப்புகள்', costTitle: 'மதிப்பிடப்பட்ட செலவு',
    restartBtn: '↺ வேறொரு வயலை பகுப்பாய்வு செய்',
    locationHead: 'வயல் இடம்', lblLocation: 'உங்கள் வயலைத் தேர்ந்தெடுக்க வரைபடத்தில் தட்டவும்',
    weatherHead: 'தானியங்கு வானிலை', autoWeather: 'உங்கள் இடத்திலிருந்து வானிலை தானாகப் பெறப்பட்டது',
  },
  hi: {
    langIndicator: '🌐 हिंदी',
    p2title: 'खेत डेटा दर्ज करें',
    p2sub: 'ESP32 सेंसर डेटा स्वतः भरा जाएगा। स्वत: मौसम के लिए अपना स्थान चुनें।',
    sensorHead: 'ESP32 सेंसर रीडिंग',
    lblN: 'नाइट्रोजन', lblP: 'फॉस्फोरस', lblK: 'पोटेशियम',
    lblMoist: 'नमी', lblTemp: 'तापमान', lblHumid: 'आर्द्रता',
    cropHead: 'फसल जानकारी', lblCrop: 'फसल का प्रकार', lblStage: 'विकास अवस्था', lblArea: 'खेत क्षेत्र (हेक्टेयर)',
    climateHead: 'मौसम एवं जलवायु', lblSeason: 'मौसम', lblRain: 'वर्षा (मिमी)', lblRegion: 'क्षेत्र / राज्य',
    analyzeBtn: 'अभी विश्लेषण करें',
    p3title: 'आपके खेत के अंक', p3sub: 'मिट्टी की रीडिंग और फसल डेटा के आधार पर',
    overallLabel: 'कुल खेत अंक', overallDesc: 'अच्छा — मिट्टी को मध्यम देखभाल चाहिए',
    npkTitle: 'NPK स्थिति', moistTitle: 'नमी', phTitle: 'मिट्टी pH', healthTitle: 'मिट्टी स्वास्थ्य', ecoTitle: 'पर्यावरण स्कोर',
    suggestBtn: 'सुझाव प्राप्त करें',
    p4title: 'सिफारिशें', p4sub: 'आपके खेत के अनुसार',
    fertTitle: 'उर्वरक सिफारिश', fertSub: 'आपकी मिट्टी के लिए सर्वश्रेष्ठ',
    timingTitle: 'कब लगाएं', timingSub: 'मौसम और नमी के आधार पर',
    warnTitle: 'चेतावनियाँ', warnSub: 'ध्यान देने योग्य बातें',
    tipsTitle: 'पर्यावरण अनुकूल सुझाव', costTitle: 'अनुमानित लागत',
    restartBtn: '↺ दूसरे खेत का विश्लेषण करें',
    locationHead: 'खेत का स्थान', lblLocation: 'अपना खेत चुनने के लिए मानचित्र पर टैप करें',
    weatherHead: 'स्वत: मौसम डेटा', autoWeather: 'आपके स्थान से मौसम स्वतः प्राप्त',
  },
  te: {
    langIndicator: '🌐 తెలుగు',
    p2title: 'పొలం డేటా నమోదు చేయండి',
    p2sub: 'ESP32 సెన్సర్ డేటా స్వయంచాలకంగా నింపబడుతుంది. ఆటో వాతావరణం కోసం మీ స్థానాన్ని ఎంచుకోండి.',
    sensorHead: 'ESP32 సెన్సర్ రీడింగులు',
    lblN: 'నత్రజని', lblP: 'భాస్వరం', lblK: 'పొటాషియం',
    lblMoist: 'తేమ', lblTemp: 'ఉష్ణోగ్రత', lblHumid: 'ఆర్ద్రత',
    cropHead: 'పంట సమాచారం', lblCrop: 'పంట రకం', lblStage: 'వృద్ధి దశ', lblArea: 'పొలం విస్తీర్ణం (హెక్టార్లు)',
    climateHead: 'వాతావరణం & జలవాయువు', lblSeason: 'ఋతువు', lblRain: 'వర్షపాతం (మిమీ)', lblRegion: 'ప్రాంతం / రాష్ట్రం',
    analyzeBtn: 'ఇప్పుడు విశ్లేషించు',
    p3title: 'మీ పొలం స్కోర్లు', p3sub: 'మట్టి రీడింగులు మరియు పంట డేటా ఆధారంగా',
    overallLabel: 'మొత్తం పొలం స్కోర్', overallDesc: 'మంచిది — మట్టికి మధ్యస్థ శ్రద్ధ అవసరం',
    npkTitle: 'NPK స్థితి', moistTitle: 'తేమ', phTitle: 'మట్టి pH', healthTitle: 'మట్టి ఆరోగ్యం', ecoTitle: 'పర్యావరణ స్కోర్',
    suggestBtn: 'సూచనలు పొందండి',
    p4title: 'సిఫార్సులు', p4sub: 'మీ పొలానికి అనుగుణంగా',
    fertTitle: 'ఎరువు సిఫార్సు', fertSub: 'మీ మట్టికి అనుకూలమైన ఎంపిక',
    timingTitle: 'ఎప్పుడు వేయాలి', timingSub: 'ఋతువు మరియు తేమ ఆధారంగా',
    warnTitle: 'హెచ్చరికలు', warnSub: 'శ్రద్ధ వహించవలసిన అంశాలు',
    tipsTitle: 'పర్యావరణ సూచనలు', costTitle: 'అంచనా వ్యయం',
    restartBtn: '↺ మరొక పొలం విశ్లేషించండి',
    locationHead: 'పొలం స్థానం', lblLocation: 'మీ పొలాన్ని ఎంచుకోవడానికి మ్యాప్ పై టాప్ చేయండి',
    weatherHead: 'ఆటో వాతావరణ డేటా', autoWeather: 'మీ స్థానం నుండి వాతావరణం స్వయంచాలకంగా పొందబడింది',
  },
  ml: {
    langIndicator: '🌐 മലയാളം',
    p2title: 'ഫീൽഡ് ഡേറ്റ നൽകുക',
    p2sub: 'ESP32 സെൻസർ ഡേറ്റ സ്വയം പൂരിപ്പിക്കപ്പെടും. ഓട്ടോ കാലാവസ്ഥയ്ക്കായി നിങ്ങളുടെ സ്ഥാനം തിരഞ്ഞെടുക്കുക.',
    sensorHead: 'ESP32 സെൻസർ റീഡിംഗുകൾ',
    lblN: 'നൈട്രജൻ', lblP: 'ഫോസ്ഫറസ്', lblK: 'പൊട്ടാസ്യം',
    lblMoist: 'ഈർപ്പം', lblTemp: 'താപനില', lblHumid: 'ആർദ്രത',
    cropHead: 'വിള വിവരം', lblCrop: 'വിളയുടെ തരം', lblStage: 'വളർച്ചാ ഘട്ടം', lblArea: 'ഫീൽഡ് വിസ്തൃതി (ഹെക്ടർ)',
    climateHead: 'കാലാവസ്ഥ & ജലവായു', lblSeason: 'ഋതു', lblRain: 'മഴ (മിമി)', lblRegion: 'പ്രദേശം / സംസ്ഥാനം',
    analyzeBtn: 'ഇപ്പോൾ വിശകലനം ചെയ്യുക',
    p3title: 'നിങ്ങളുടെ ഫാം സ്കോറുകൾ', p3sub: 'മണ്ണ് റീഡിംഗുകളും വിള ഡേറ്റയും അടിസ്ഥാനമാക്കി',
    overallLabel: 'മൊത്തം ഫാം സ്കോർ', overallDesc: 'നല്ലത് — മണ്ണിന് മിതമായ ശ്രദ്ധ ആവശ്യമാണ്',
    npkTitle: 'NPK നില', moistTitle: 'ഈർപ്പം', phTitle: 'മണ്ണ് pH', healthTitle: 'മണ്ണ് ആരോഗ്യം', ecoTitle: 'പരിസ്ഥിതി സ്കോർ',
    suggestBtn: 'നിർദ്ദേശങ്ങൾ നേടുക',
    p4title: 'ശുപാർശകൾ', p4sub: 'നിങ്ങളുടെ ഭൂമിക്ക് അനുയോജ്യം',
    fertTitle: 'വളം ശുപാർശ', fertSub: 'നിങ്ങളുടെ മണ്ണിന് അനുകൂലമായ തിരഞ്ഞെടുപ്പ്',
    timingTitle: 'എപ്പോൾ ഇടണം', timingSub: 'ഋതുവും ഈർപ്പവും അടിസ്ഥാനമാക്കി',
    warnTitle: 'മുന്നറിയിപ്പുകൾ', warnSub: 'ശ്രദ്ധിക്കേണ്ട കാര്യങ്ങൾ',
    tipsTitle: 'പരിസ്ഥിതി ഉപദേശങ്ങൾ', costTitle: 'ഏകദേശ ചെലവ്',
    restartBtn: '↺ മറ്റൊരു ഭൂമി വിശകലനം ചെയ്യുക',
    locationHead: 'ഫീൽഡ് സ്ഥാനം', lblLocation: 'നിങ്ങളുടെ ഫീൽഡ് തിരഞ്ഞെടുക്കാൻ മാപ്പിൽ ടാപ്പ് ചെയ്യുക',
    weatherHead: 'ഓട്ടോ കാലാവസ്ഥ ഡേറ്റ', autoWeather: 'നിങ്ങളുടെ സ്ഥാനത്തിൽ നിന്ന് കാലാവസ്ഥ സ്വയം ലഭിച്ചു',
  },
};

export const langOptions = [
  { code: 'en' as LangCode, native: 'English', eng: 'English' },
  { code: 'ta' as LangCode, native: 'தமிழ்', eng: 'Tamil' },
  { code: 'hi' as LangCode, native: 'हिंदी', eng: 'Hindi' },
  { code: 'te' as LangCode, native: 'తెలుగు', eng: 'Telugu' },
  { code: 'ml' as LangCode, native: 'മലയാളം', eng: 'Malayalam' },
];
