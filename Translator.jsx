import React, { useState } from 'react';
import { ArrowLeftRight, Volume2, Copy, X, Globe } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', flag: '🇮🇳' },
  { code: 'sa', name: 'Sanskrit', flag: '🕉️' }
];

const translations = {
  en: {
    title: 'Multi-Language Translator',
    subtitle: 'Translate between Marathi, Hindi, English, Tamil, Telugu & Sanskrit',
    from: 'From',
    to: 'To',
    sourceLabel: 'Source Text',
    translationLabel: 'Translation',
    enterText: 'Enter text to translate...',
    translationAppear: 'Translation will appear here...',
    characters: 'characters',
    translateBtn: 'Translate',
    translating: 'Translating...',
    clearBtn: 'Clear',
    clearText: 'Clear text',
    listen: 'Listen',
    copy: 'Copy',
    errorEnterText: 'Please enter text to translate',
    feature1Title: 'Fast Translation',
    feature1Desc: 'Powered by AI for accurate results',
    feature2Title: 'Text to Speech',
    feature2Desc: 'Listen to translations in any language',
    feature3Title: 'Easy Copy',
    feature3Desc: 'Copy translations with one click'
  },
  hi: {
    title: 'बहुभाषी अनुवादक',
    subtitle: 'मराठी, हिंदी, अंग्रेजी, तमिल, तेलुगु और संस्कृत के बीच अनुवाद करें',
    from: 'से',
    to: 'को',
    sourceLabel: 'स्रोत पाठ',
    translationLabel: 'अनुवाद',
    enterText: 'अनुवाद के लिए पाठ दर्ज करें...',
    translationAppear: 'अनुवाद यहां दिखाई देगा...',
    characters: 'अक्षर',
    translateBtn: 'अनुवाद करें',
    translating: 'अनुवाद हो रहा है...',
    clearBtn: 'साफ़ करें',
    clearText: 'पाठ साफ़ करें',
    listen: 'सुनें',
    copy: 'कॉपी करें',
    errorEnterText: 'कृपया अनुवाद के लिए पाठ दर्ज करें',
    feature1Title: 'तेज़ अनुवाद',
    feature1Desc: 'सटीक परिणामों के लिए AI द्वारा संचालित',
    feature2Title: 'पाठ से वाक्',
    feature2Desc: 'किसी भी भाषा में अनुवाद सुनें',
    feature3Title: 'आसान कॉपी',
    feature3Desc: 'एक क्लिक में अनुवाद कॉपी करें'
  },
  mr: {
    title: 'बहुभाषिक अनुवादक',
    subtitle: 'मराठी, हिंदी, इंग्रजी, तमिळ, तेलुगू आणि संस्कृत यांच्यात भाषांतर करा',
    from: 'पासून',
    to: 'ला',
    sourceLabel: 'स्रोत मजकूर',
    translationLabel: 'भाषांतर',
    enterText: 'भाषांतरासाठी मजकूर प्रविष्ट करा...',
    translationAppear: 'भाषांतर येथे दिसेल...',
    characters: 'अक्षरे',
    translateBtn: 'भाषांतर करा',
    translating: 'भाषांतर होत आहे...',
    clearBtn: 'साफ करा',
    clearText: 'मजकूर साफ करा',
    listen: 'ऐका',
    copy: 'कॉपी करा',
    errorEnterText: 'कृपया भाषांतरासाठी मजकूर प्रविष्ट करा',
    feature1Title: 'जलद भाषांतर',
    feature1Desc: 'अचूक परिणामांसाठी AI द्वारे समर्थित',
    feature2Title: 'मजकूर ते उच्चार',
    feature2Desc: 'कोणत्याही भाषेतील भाषांतर ऐका',
    feature3Title: 'सोपी कॉपी',
    feature3Desc: 'एका क्लिकमध्ये भाषांतर कॉपी करा'
  },
  ta: {
    title: 'பல மொழி மொழிபெயர்ப்பாளர்',
    subtitle: 'மராத்தி, இந்தி, ஆங்கிலம், தமிழ், தெலுங்கு மற்றும் சமஸ்கிருதம் இடையே மொழிபெயர்க்கவும்',
    from: 'இருந்து',
    to: 'க்கு',
    sourceLabel: 'மூல உரை',
    translationLabel: 'மொழிபெயர்ப்பு',
    enterText: 'மொழிபெயர்க்க உரையை உள்ளிடவும்...',
    translationAppear: 'மொழிபெயர்ப்பு இங்கே தோன்றும்...',
    characters: 'எழுத்துகள்',
    translateBtn: 'மொழிபெயர்',
    translating: 'மொழிபெயர்க்கப்படுகிறது...',
    clearBtn: 'அழி',
    clearText: 'உரையை அழிக்கவும்',
    listen: 'கேள்',
    copy: 'நகலெடு',
    errorEnterText: 'மொழிபெயர்க்க உரையை உள்ளிடவும்',
    feature1Title: 'விரைவான மொழிபெயர்ப்பு',
    feature1Desc: 'துல்லியமான முடிவுகளுக்கு AI மூலம் இயக்கப்படுகிறது',
    feature2Title: 'உரை முதல் பேச்சு',
    feature2Desc: 'எந்த மொழியிலும் மொழிபெயர்ப்புகளைக் கேளுங்கள்',
    feature3Title: 'எளிதான நகல்',
    feature3Desc: 'ஒரே கிளிக்கில் மொழிபெயர்ப்புகளை நகலெடுக்கவும்'
  },
  te: {
    title: 'బహుభాషా అనువాదకం',
    subtitle: 'మరాఠీ, హిందీ, ఇంగ్లీష్, తమిళం, తెలుగు మరియు సంస్కృతం మధ్య అనువదించండి',
    from: 'నుండి',
    to: 'కు',
    sourceLabel: 'మూల పాఠం',
    translationLabel: 'అనువాదం',
    enterText: 'అనువదించడానికి పాఠాన్ని నమోదు చేయండి...',
    translationAppear: 'అనువాదం ఇక్కడ కనిపిస్తుంది...',
    characters: 'అక్షరాలు',
    translateBtn: 'అనువదించు',
    translating: 'అనువదిస్తోంది...',
    clearBtn: 'తొలగించు',
    clearText: 'పాఠాన్ని తొలగించండి',
    listen: 'వినండి',
    copy: 'కాపీ',
    errorEnterText: 'దయచేసి అనువదించడానికి పాఠాన్ని నమోదు చేయండి',
    feature1Title: 'వేగవంతమైన అనువాదం',
    feature1Desc: 'ఖచ్చితమైన ఫలితాల కోసం AI ద్వారా శక్తివంతం చేయబడింది',
    feature2Title: 'టెక్స్ట్ టు స్పీచ్',
    feature2Desc: 'ఏ భాషలోనైనా అనువాదాలను వినండి',
    feature3Title: 'సులభమైన కాపీ',
    feature3Desc: 'ఒక క్లిక్‌తో అనువాదాలను కాపీ చేయండి'
  },
  sa: {
    title: 'बहुभाषीयः अनुवादकः',
    subtitle: 'मराठी, हिन्दी, आङ्ग्लभाषा, तमिळ, तेलुगु, संस्कृतं च इत्येषु भाषासु अनुवादं कुर्वन्तु',
    from: 'तः',
    to: 'प्रति',
    sourceLabel: 'मूलपाठः',
    translationLabel: 'अनुवादः',
    enterText: 'अनुवादार्थं पाठं प्रविशन्तु...',
    translationAppear: 'अनुवादः अत्र दृश्यते...',
    characters: 'अक्षराणि',
    translateBtn: 'अनुवादं कुर्वन्तु',
    translating: 'अनुवादः भवति...',
    clearBtn: 'परिष्कुर्वन्तु',
    clearText: 'पाठं परिष्कुर्वन्तु',
    listen: 'शृणोतु',
    copy: 'प्रतिलिपिः',
    errorEnterText: 'कृपया अनुवादार्थं पाठं प्रविशन्तु',
    feature1Title: 'द्रुतगतिः अनुवादः',
    feature1Desc: 'सटीकफलेभ्यः कृत्रिमबुद्ध्या संचालितः',
    feature2Title: 'पाठतः वाचनम्',
    feature2Desc: 'कस्मिंश्चिद् भाषायां अनुवादं शृणोतु',
    feature3Title: 'सुलभः प्रतिलिपिः',
    feature3Desc: 'एकेन क्लिक्केन अनुवादस्य प्रतिलिपिं कुर्वन्तु'
  }
};

export default function Translator() {
  const [interfaceLanguage, setInterfaceLanguage] = useState('en');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('hi');
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState('');

  const t = translations[interfaceLanguage];

  const handleTranslate = async () => {
    if (!sourceText.trim()) {
      setError(t.errorEnterText);
      return;
    }

    setIsTranslating(true);
    setError('');

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `Translate the following text from ${languages.find(l => l.code === sourceLanguage)?.name} to ${languages.find(l => l.code === targetLanguage)?.name}. Only provide the translation, no explanations or additional text:\n\n${sourceText}`
            }
          ]
        })
      });

      const data = await response.json();
      
      if (data.content && data.content[0]) {
        setTranslatedText(data.content[0].text);
      } else {
        setError('Translation failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred during translation. Please try again.');
      console.error('Translation error:', err);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleClear = () => {
    setSourceText('');
    setTranslatedText('');
    setError('');
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  const handleSpeak = (text, langCode) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langCode;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Language Switcher Button */}
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="flex items-center gap-2 bg-white border-2 border-blue-500 text-blue-600 px-4 py-2 rounded-full font-semibold shadow-lg hover:bg-blue-500 hover:text-white transition-all"
          >
            <Globe size={20} />
            <span>{languages.find(l => l.code === interfaceLanguage)?.flag}</span>
            <span>{languages.find(l => l.code === interfaceLanguage)?.name}</span>
            <span className="text-xs">▼</span>
          </button>

          {/* Language Dropdown Menu */}
          {showLanguageMenu && (
            <div className="absolute top-14 right-0 bg-white rounded-xl shadow-2xl p-2 min-w-[200px] animate-fadeIn">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setInterfaceLanguage(lang.code);
                    setShowLanguageMenu(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    interfaceLanguage === lang.code
                      ? 'bg-blue-100 text-blue-600 font-semibold'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            🌐 {t.title}
          </h1>
          <p className="text-gray-600 text-lg">
            {t.subtitle}
          </p>
        </div>

        {/* Main Translator Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          {/* Language Selectors */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
            <div className="flex-1 w-full">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.from}
              </label>
              <select
                value={sourceLanguage}
                onChange={(e) => setSourceLanguage(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSwapLanguages}
              className="mt-6 p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all hover:rotate-180 duration-300"
              title="Swap languages"
            >
              <ArrowLeftRight size={24} />
            </button>

            <div className="flex-1 w-full">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.to}
              </label>
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Translation Boxes */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Source Text */}
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  {t.sourceLabel}
                </label>
                {sourceText && (
                  <button
                    onClick={() => setSourceText('')}
                    className="text-gray-400 hover:text-gray-600"
                    title={t.clearText}
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder={t.enterText}
                className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none text-lg"
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm text-gray-500">
                  {sourceText.length} {t.characters}
                </span>
                <div className="flex gap-2">
                  {sourceText && (
                    <>
                      <button
                        onClick={() => handleSpeak(sourceText, sourceLanguage)}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition"
                        title={t.listen}
                      >
                        <Volume2 size={20} />
                      </button>
                      <button
                        onClick={() => handleCopy(sourceText)}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition"
                        title={t.copy}
                      >
                        <Copy size={20} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Translated Text */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.translationLabel}
              </label>
              <div className="w-full h-64 p-4 border-2 border-gray-200 rounded-lg bg-gray-50 overflow-auto text-lg">
                {isTranslating ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                  </div>
                ) : translatedText ? (
                  <p className="text-gray-800">{translatedText}</p>
                ) : (
                  <p className="text-gray-400">{t.translationAppear}</p>
                )}
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm text-gray-500">
                  {translatedText.length} {t.characters}
                </span>
                <div className="flex gap-2">
                  {translatedText && (
                    <>
                      <button
                        onClick={() => handleSpeak(translatedText, targetLanguage)}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition"
                        title={t.listen}
                      >
                        <Volume2 size={20} />
                      </button>
                      <button
                        onClick={() => handleCopy(translatedText)}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition"
                        title={t.copy}
                      >
                        <Copy size={20} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleTranslate}
              disabled={isTranslating || !sourceText.trim()}
              className={`flex-1 py-4 rounded-lg font-semibold text-lg transition-all ${
                isTranslating || !sourceText.trim()
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {isTranslating ? t.translating : t.translateBtn}
            </button>
            <button
              onClick={handleClear}
              className="px-8 py-4 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
            >
              {t.clearBtn}
            </button>
          </div>
        </div>

        {/* Features Footer */}
        <div className="mt-8 grid md:grid-cols-3 gap-4 text-center">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-semibold text-gray-800 mb-1">{t.feature1Title}</h3>
            <p className="text-sm text-gray-600">{t.feature1Desc}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-2">🔊</div>
            <h3 className="font-semibold text-gray-800 mb-1">{t.feature2Title}</h3>
            <p className="text-sm text-gray-600">{t.feature2Desc}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="text-3xl mb-2">📋</div>
            <h3 className="font-semibold text-gray-800 mb-1">{t.feature3Title}</h3>
            <p className="text-sm text-gray-600">{t.feature3Desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
