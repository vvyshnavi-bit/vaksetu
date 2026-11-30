(() => {
  const MAX_CHARS = 2000;

  // ─────────────────────────────────────────────
  // TRANSLATIONS (all UI strings per language)
  // ─────────────────────────────────────────────
  const T = {
    'en-IN': {
      tagline: 'Your Voice. Your Rights. Your Solution.',
      serverReady: 'Local Server Ready',
      serverOffline: 'Server Offline',
      serverChecking: 'Checking...',
      step1Title: '1. Choose a Civic Area (Optional)',
      step1Sub: 'Select a category or directly explain your problem by voice or text below.',
      autoCatBtn: 'All Categories (Auto)',
      catA_badge: 'A · Student Services',
      catA_title: 'Scholarships & Education',
      catA_desc: 'Scholarship rejection, eligibility, fee reimbursement, marksheets',
      catB_badge: 'B · Government Schemes',
      catB_title: 'Welfare & Entitlements',
      catB_desc: 'Pensions, ration card, PMAY housing, PM-KISAN, women & child',
      catC_badge: 'C · Civic Services',
      catC_title: 'Certificates & Appeals',
      catC_desc: 'Birth/death, caste/income certificates, delayed applications',
      catD_badge: 'D · Public Infrastructure',
      catD_title: 'Water, Roads & Civic Issues',
      catD_desc: 'Water outage, potholes, streetlights, drainage, garbage',
      step2Title: '2. Speak or Describe Your Problem',
      langLabel: 'Interface & voice language',
      micTap: 'Tap microphone to speak',
      micListening: 'Listening... speak now (tap mic to stop)',
      micCaptured: 'Speech captured! Review text or click Find Solution below.',
      micUnavailable: 'Voice input unavailable in this browser — use text input below',
      inputLabel: 'Your problem (spoken text appears here, or type directly)',
      demosLabel: 'Try priority demos:',
      demo1: 'Demo 1: Scholarship Rejection (AP)',
      demo2: 'Demo 2: Water Supply Outage',
      demo3: 'PM-KISAN Installment',
      demo4: 'Pending Certificate',
      resolveBtn: 'Find Solution & Action Plan',
      clearBtn: 'Clear',
      loadingText: 'Searching local civic database & preparing your resolution plan...',
      errorDismiss: 'Dismiss',
      errTitle_empty: 'Nothing to analyze yet',
      errMsg_empty: 'Please tap the microphone and speak, or describe your civic problem in the text box above.',
      errTitle_long: 'Problem description is too long',
      errMsg_long: 'Please keep your description under 2000 characters.',
      errTitle_server: 'Local server not reachable',
      errMsg_server: 'Make sure Vaksetu was started with start.bat or docker compose up, and opened at http://localhost:8080.',
      errTitle_resolve: 'Could not resolve your request',
      errTitle_connect: 'Connection problem',
      errMsg_connect: 'Could not reach the local Vaksetu server. Make sure it is running and try again.',
      errTitle_copy: 'Nothing to copy',
      errMsg_copy: 'Resolve a civic issue first before copying.',
      errTitle_copyFail: 'Copy failed',
      errMsg_copyFail: 'Automatic clipboard access was blocked. Please select the resolution steps and press Ctrl+C.',
      errTitle_share: 'Nothing to share',
      errMsg_share: 'Resolve a civic issue first before sharing.',
      errTitle_shareUnavail: 'Share unavailable',
      errMsg_shareUnavail: 'Please copy the text manually to share.',
      micErr_notAllowed_title: 'Microphone permission blocked',
      micErr_notAllowed_msg: 'Please allow microphone access in your browser address bar, or describe your problem in the text box below.',
      micErr_noDevice_title: 'No microphone found',
      micErr_noDevice_msg: 'No working microphone was detected on this device. You can still type your problem below.',
      micErr_noSpeech_title: 'No speech detected',
      micErr_noSpeech_msg: 'Nothing was heard. Tap the microphone and speak clearly, or type your problem below.',
      micErr_network_title: 'Voice recognition network error',
      micErr_network_msg: 'Browser speech-to-text could not reach its recognition service. Check your connection or type your problem below.',
      micErr_lang_title: 'Language not supported for voice',
      micErr_lang_msg: 'Speech recognition is unavailable for that language in this browser. Try English (India) or type below.',
      micErr_generic_title: 'Voice input stopped',
      micErr_generic_msg: 'Speech recognition stopped unexpectedly. Tap the microphone again or type your problem below.',
      micErr_noAPI_title: 'Voice input unavailable',
      micErr_noAPI_msg: 'Please use Google Chrome or Microsoft Edge for microphone input, or type your problem below.',
      micErr_start_title: 'Could not start microphone',
      micErr_start_msg: 'Please wait a moment and tap the microphone again, or type your problem below.',
      hearingPrefix: 'Hearing:',
      resultDataNotice: 'Verified vs. Demonstration Data Notice:',
      resultAuthority: 'Relevant Authority:',
      copyBtn: 'Copy Plan',
      copiedBtn: 'Copied!',
      shareBtn: 'Share',
      sharedMsg: 'Shared successfully!',
      shareClipMsg: 'Resolution plan copied to clipboard — ready to paste and share!',
      followUpTitle: 'Additional Details Needed for Exact Routing',
      followUpSub: 'Answer what you know below to narrow down the exact local authority or scheme rules:',
      updatePlanBtn: 'Update Resolution Plan',
      resolutionStepsTitle: 'Practical Resolution Steps',
      requiredDocsTitle: 'Required Documents & Details',
      grievanceTitle: 'Grievance & Escalation Procedure',
      matchesTitle: 'Relevant Civic Database Matches',
      matchesSub: 'Matched from the local structured demonstration database.',
      linksTitle: 'Verified Official Government Links',
      linksSub: 'Authentic public portals — always confirm details on the official site.',
      noItems: 'No specific items listed.',
      noMatches: 'No exact match found in the demonstration database.',
      noLinks: 'No verified portal links available for this query.',
      eligibilityHeading: 'Eligibility (Sample Guidance):',
      rejectionHeading: 'Common Rejection / Failure Reasons:',
      localAuthHeading: 'Local Authority Guidance:',
      deptLabel: 'Department:',
      coverageLabel: 'Coverage:',
      verifiedPortal: 'Verified Official Portal',
      refLink: 'Reference Link',
      problemIdentified: 'Problem Identified',
      footerText: 'VAKSETU · Voice-First Civic Assistance Platform for India · Runs locally with zero paid APIs',
      // Category-specific placeholders
      placeholder_auto: "Example: My scholarship application was rejected. I am a second-year college student from Andhra Pradesh. I don't know why it was rejected.",
      placeholder_student_services: "Describe your scholarship, fee reimbursement or education certificate issue here...",
      placeholder_government_schemes: "Describe your pension, ration card, PMAY, PM-KISAN or other scheme problem...",
      placeholder_civic_services: "Describe your birth/death/caste/income certificate problem or delayed application...",
      placeholder_public_infrastructure: "Describe your water supply, road, streetlight or drainage issue and your locality...",
      // Category-selected hint messages
      catHint_student_services: 'Student Services selected — describe your scholarship, fee or education problem below.',
      catHint_government_schemes: 'Government Schemes selected — describe your pension, ration card or welfare issue below.',
      catHint_civic_services: 'Civic Services selected — describe your certificate or application delay issue below.',
      catHint_public_infrastructure: 'Public Infrastructure selected — describe your water, road or civic complaint below.',
      // Onboarding
      ob_skip: 'Skip',
      ob_next: 'Next',
      ob_back: 'Back',
      ob_start: 'Get Started',
      ob_step_indicator: 'Step {n} of 5',
      ob_steps: [
        { title: 'Welcome to VAKSETU', body: 'VAKSETU helps Indian citizens — students, farmers, women, senior citizens — understand their rights, find government schemes and resolve civic problems. No internet fees. No complex forms. Just speak or type.' },
        { title: 'Choose a Civic Area', body: 'Tap one of the four coloured category cards to narrow your search: Student Services, Government Schemes, Civic Services, or Public Infrastructure. You can also skip this step and explain your problem directly.' },
        { title: 'Speak or Type Your Problem', body: 'Tap the orange microphone button and speak your problem in your language. Or simply type it in the text box. Example: "My scholarship was rejected" or "No water for 3 days in my area."' },
        { title: 'VAKSETU Finds Relevant Information', body: 'VAKSETU searches its local civic database and matches your problem to the right government service, common rejection reasons, required documents and the responsible authority.' },
        { title: 'Follow the Resolution Steps', body: 'Read the step-by-step action plan. It tells you exactly where to go, what documents to bring and how to escalate if needed. Use Copy or Share to send the plan to someone who can help you.' }
      ]
    },
    'hi-IN': {
      tagline: 'आपकी आवाज़। आपके अधिकार। आपका समाधान।',
      serverReady: 'स्थानीय सर्वर तैयार',
      serverOffline: 'सर्वर ऑफलाइन',
      serverChecking: 'जाँच हो रही है...',
      step1Title: '1. नागरिक क्षेत्र चुनें (वैकल्पिक)',
      step1Sub: 'कोई श्रेणी चुनें या सीधे नीचे आवाज़ या टेक्स्ट से अपनी समस्या बताएँ।',
      autoCatBtn: 'सभी श्रेणियाँ (स्वतः)',
      catA_badge: 'अ · छात्र सेवाएँ',
      catA_title: 'छात्रवृत्ति और शिक्षा',
      catA_desc: 'छात्रवृत्ति अस्वीकृति, पात्रता, शुल्क प्रतिपूर्ति, मार्कशीट',
      catB_badge: 'ब · सरकारी योजनाएँ',
      catB_title: 'कल्याण और लाभ',
      catB_desc: 'पेंशन, राशन कार्ड, PMAY आवास, PM-KISAN, महिला एवं बाल योजनाएँ',
      catC_badge: 'स · नागरिक सेवाएँ',
      catC_title: 'प्रमाणपत्र और अपील',
      catC_desc: 'जन्म/मृत्यु, जाति/आय प्रमाणपत्र, विलंबित आवेदन',
      catD_badge: 'द · सार्वजनिक बुनियादी ढाँचा',
      catD_title: 'पानी, सड़क और नागरिक समस्याएँ',
      catD_desc: 'पानी की कटौती, गड्ढे, स्ट्रीट लाइट, नालियाँ, कचरा',
      step2Title: '2. अपनी समस्या बोलें या लिखें',
      langLabel: 'भाषा चुनें',
      micTap: 'माइक्रोफ़ोन दबाएँ और बोलें',
      micListening: 'सुन रहे हैं... अब बोलें (रोकने के लिए फिर दबाएँ)',
      micCaptured: 'आवाज़ दर्ज हो गई! नीचे समाधान खोजें।',
      micUnavailable: 'इस ब्राउज़र में आवाज़ इनपुट उपलब्ध नहीं — नीचे टाइप करें',
      inputLabel: 'आपकी समस्या (बोला गया टेक्स्ट यहाँ आएगा, या सीधे टाइप करें)',
      demosLabel: 'उदाहरण देखें:',
      demo1: 'डेमो 1: छात्रवृत्ति अस्वीकृति (AP)',
      demo2: 'डेमो 2: पानी की समस्या',
      demo3: 'PM-KISAN किस्त',
      demo4: 'लंबित प्रमाणपत्र',
      resolveBtn: 'समाधान और कार्ययोजना खोजें',
      clearBtn: 'साफ करें',
      loadingText: 'नागरिक डेटाबेस में खोज हो रही है...',
      errorDismiss: 'बंद करें',
      errTitle_empty: 'अभी कुछ नहीं मिला',
      errMsg_empty: 'कृपया माइक्रोफ़ोन से बोलें या ऊपर टेक्स्ट बॉक्स में अपनी समस्या लिखें।',
      errTitle_long: 'समस्या का विवरण बहुत लंबा है',
      errMsg_long: 'कृपया 2000 अक्षरों के भीतर रखें।',
      errTitle_server: 'स्थानीय सर्वर से संपर्क नहीं',
      errMsg_server: 'सुनिश्चित करें कि Vaksetu start.bat से शुरू किया गया है।',
      errTitle_resolve: 'अनुरोध हल नहीं हो सका',
      errTitle_connect: 'कनेक्शन समस्या',
      errMsg_connect: 'Vaksetu सर्वर से संपर्क नहीं हो सका। सुनिश्चित करें कि यह चल रहा है।',
      errTitle_copy: 'कॉपी करने के लिए कुछ नहीं',
      errMsg_copy: 'पहले कोई नागरिक समस्या हल करें।',
      errTitle_copyFail: 'कॉपी विफल',
      errMsg_copyFail: 'ब्राउज़र ने क्लिपबोर्ड एक्सेस ब्लॉक किया। कृपया टेक्स्ट चुनकर Ctrl+C दबाएँ।',
      errTitle_share: 'शेयर करने के लिए कुछ नहीं',
      errMsg_share: 'पहले कोई नागरिक समस्या हल करें।',
      errTitle_shareUnavail: 'शेयर उपलब्ध नहीं',
      errMsg_shareUnavail: 'कृपया टेक्स्ट मैन्युअली कॉपी करके शेयर करें।',
      micErr_notAllowed_title: 'माइक्रोफ़ोन अनुमति अवरुद्ध',
      micErr_notAllowed_msg: 'ब्राउज़र में माइक्रोफ़ोन अनुमति दें, या नीचे टाइप करें।',
      micErr_noDevice_title: 'माइक्रोफ़ोन नहीं मिला',
      micErr_noDevice_msg: 'इस डिवाइस पर माइक्रोफ़ोन नहीं मिला। नीचे टाइप करें।',
      micErr_noSpeech_title: 'कोई आवाज़ नहीं मिली',
      micErr_noSpeech_msg: 'कुछ सुनाई नहीं दिया। फिर से बोलें या नीचे टाइप करें।',
      micErr_network_title: 'वॉयस पहचान नेटवर्क त्रुटि',
      micErr_network_msg: 'इंटरनेट कनेक्शन जाँचें या नीचे टाइप करें।',
      micErr_lang_title: 'भाषा समर्थित नहीं',
      micErr_lang_msg: 'इस ब्राउज़र में इस भाषा में वॉयस नहीं चलता। English (India) आज़माएँ या नीचे टाइप करें।',
      micErr_generic_title: 'वॉयस इनपुट रुक गया',
      micErr_generic_msg: 'वॉयस पहचान रुक गई। फिर से दबाएँ या नीचे टाइप करें।',
      micErr_noAPI_title: 'वॉयस इनपुट उपलब्ध नहीं',
      micErr_noAPI_msg: 'Chrome या Edge ब्राउज़र उपयोग करें, या नीचे टाइप करें।',
      micErr_start_title: 'माइक्रोफ़ोन शुरू नहीं हो सका',
      micErr_start_msg: 'थोड़ी देर बाद फिर दबाएँ या नीचे टाइप करें।',
      hearingPrefix: 'सुन रहे हैं:',
      resultDataNotice: 'सत्यापित बनाम प्रदर्शन डेटा:',
      resultAuthority: 'संबंधित प्राधिकरण:',
      copyBtn: 'योजना कॉपी करें',
      copiedBtn: 'कॉपी हो गया!',
      shareBtn: 'शेयर करें',
      sharedMsg: 'सफलतापूर्वक शेयर हुआ!',
      shareClipMsg: 'कार्ययोजना क्लिपबोर्ड में कॉपी हो गई — शेयर करने के लिए पेस्ट करें!',
      followUpTitle: 'सटीक मार्गदर्शन के लिए अतिरिक्त विवरण',
      followUpSub: 'नीचे जो जानकारी आपको पता हो वह भरें:',
      updatePlanBtn: 'कार्ययोजना अपडेट करें',
      resolutionStepsTitle: 'व्यावहारिक समाधान चरण',
      requiredDocsTitle: 'आवश्यक दस्तावेज़ और विवरण',
      grievanceTitle: 'शिकायत और एस्केलेशन प्रक्रिया',
      matchesTitle: 'प्रासंगिक नागरिक डेटाबेस मिलान',
      matchesSub: 'स्थानीय डेटाबेस से मिलान।',
      linksTitle: 'सत्यापित आधिकारिक सरकारी लिंक',
      linksSub: 'प्रामाणिक सरकारी पोर्टल — हमेशा आधिकारिक साइट पर जाँचें।',
      noItems: 'कोई विशिष्ट आइटम सूचीबद्ध नहीं।',
      noMatches: 'डेटाबेस में कोई सटीक मिलान नहीं मिला।',
      noLinks: 'इस प्रश्न के लिए कोई सत्यापित पोर्टल लिंक उपलब्ध नहीं।',
      eligibilityHeading: 'पात्रता (नमूना मार्गदर्शन):',
      rejectionHeading: 'सामान्य अस्वीकृति / विफलता कारण:',
      localAuthHeading: 'स्थानीय प्राधिकरण मार्गदर्शन:',
      deptLabel: 'विभाग:',
      coverageLabel: 'कवरेज:',
      verifiedPortal: 'सत्यापित आधिकारिक पोर्टल',
      refLink: 'संदर्भ लिंक',
      problemIdentified: 'समस्या पहचानी गई',
      footerText: 'VAKSETU · भारत के नागरिकों के लिए आवाज़-प्रथम नागरिक सहायता मंच',
      placeholder_auto: 'उदाहरण: मेरी छात्रवृत्ति आवेदन अस्वीकार हो गया। मैं आंध्र प्रदेश का दूसरे वर्ष का छात्र हूँ।',
      placeholder_student_services: 'अपनी छात्रवृत्ति, शुल्क या शिक्षा प्रमाणपत्र की समस्या यहाँ लिखें...',
      placeholder_government_schemes: 'अपनी पेंशन, राशन कार्ड, PMAY, PM-KISAN या अन्य योजना की समस्या लिखें...',
      placeholder_civic_services: 'अपने प्रमाणपत्र या लंबित आवेदन की समस्या लिखें...',
      placeholder_public_infrastructure: 'अपनी पानी, सड़क, स्ट्रीट लाइट या नाले की समस्या और क्षेत्र बताएँ...',
      catHint_student_services: 'छात्र सेवाएँ चुनी गई — नीचे छात्रवृत्ति, शुल्क या शिक्षा समस्या बताएँ।',
      catHint_government_schemes: 'सरकारी योजनाएँ चुनी गईं — नीचे अपनी पेंशन, राशन या कल्याण समस्या बताएँ।',
      catHint_civic_services: 'नागरिक सेवाएँ चुनी गईं — नीचे प्रमाणपत्र या आवेदन विलंब की समस्या बताएँ।',
      catHint_public_infrastructure: 'सार्वजनिक बुनियादी ढाँचा चुना गया — नीचे पानी, सड़क या नागरिक शिकायत बताएँ।',
      ob_skip: 'छोड़ें',
      ob_next: 'अगला',
      ob_back: 'वापस',
      ob_start: 'शुरू करें',
      ob_step_indicator: 'चरण {n} / 5',
      ob_steps: [
        { title: 'VAKSETU में आपका स्वागत है', body: 'VAKSETU भारतीय नागरिकों — छात्रों, किसानों, महिलाओं, वरिष्ठ नागरिकों — को अपने अधिकार समझने, सरकारी योजनाएँ खोजने और नागरिक समस्याएँ हल करने में मदद करता है।' },
        { title: 'नागरिक क्षेत्र चुनें', body: 'चार रंगीन श्रेणी कार्डों में से एक चुनें: छात्र सेवाएँ, सरकारी योजनाएँ, नागरिक सेवाएँ, या सार्वजनिक बुनियादी ढाँचा। आप इसे छोड़कर सीधे समस्या बता सकते हैं।' },
        { title: 'अपनी समस्या बोलें या टाइप करें', body: 'नारंगी माइक्रोफ़ोन बटन दबाएँ और अपनी भाषा में बोलें। या टेक्स्ट बॉक्स में लिखें। उदाहरण: "मेरी छात्रवृत्ति अस्वीकार हो गई" या "3 दिनों से पानी नहीं आ रहा।"' },
        { title: 'VAKSETU जानकारी खोजता है', body: 'VAKSETU अपने स्थानीय नागरिक डेटाबेस में खोज करता है और आपकी समस्या से संबंधित सरकारी सेवा, सामान्य कारण, आवश्यक दस्तावेज़ और जिम्मेदार प्राधिकरण मिलाता है।' },
        { title: 'समाधान चरणों का पालन करें', body: 'चरण-दर-चरण कार्ययोजना पढ़ें — कहाँ जाना है, क्या दस्तावेज़ लाने हैं, और समस्या न सुलझे तो कैसे एस्केलेट करें। किसी की मदद के लिए कॉपी या शेयर करें।' }
      ]
    },
    'te-IN': {
      tagline: 'మీ గొంతు. మీ హక్కులు. మీ పరిష్కారం.',
      serverReady: 'స్థానిక సర్వర్ సిద్ధంగా ఉంది',
      serverOffline: 'సర్వర్ ఆఫ్‌లైన్',
      serverChecking: 'తనిఖీ జరుగుతోంది...',
      step1Title: '1. పౌర విభాగాన్ని ఎంచుకోండి (ఐచ్ఛికం)',
      step1Sub: 'ఒక వర్గాన్ని ఎంచుకోండి లేదా నేరుగా మీ సమస్యను చెప్పండి.',
      autoCatBtn: 'అన్ని వర్గాలు (స్వయంచాలక)',
      catA_badge: 'అ · విద్యార్థి సేవలు',
      catA_title: 'స్కాలర్‌షిప్ & విద్య',
      catA_desc: 'స్కాలర్‌షిప్ తిరస్కరణ, అర్హత, ఫీజు తిరిగి చెల్లింపు, మార్కుల జాబితా',
      catB_badge: 'బ · ప్రభుత్వ పథకాలు',
      catB_title: 'సంక్షేమం & ప్రయోజనాలు',
      catB_desc: 'పెన్షన్లు, రేషన్ కార్డ్, PMAY గృహాలు, PM-KISAN, మహిళా & శిశు',
      catC_badge: 'స · పౌర సేవలు',
      catC_title: 'ధృవపత్రాలు & అప్పీళ్లు',
      catC_desc: 'జన్మ/మరణ, కుల/ఆదాయ ధృవపత్రాలు, ఆలస్యమైన దరఖాస్తులు',
      catD_badge: 'డ · పార్శ్వ మౌలిక సదుపాయాలు',
      catD_title: 'నీరు, రోడ్లు & పౌర సమస్యలు',
      catD_desc: 'నీటి కోత, గుంటలు, వీధి దీపాలు, మురుగు నీరు, చెత్త',
      step2Title: '2. మీ సమస్యను చెప్పండి లేదా టైప్ చేయండి',
      langLabel: 'భాష ఎంచుకోండి',
      micTap: 'మాట్లాడటానికి మైక్రోఫోన్ నొక్కండి',
      micListening: 'వింటున్నాం... ఇప్పుడు మాట్లాడండి (ఆపడానికి మళ్లీ నొక్కండి)',
      micCaptured: 'మీ మాటలు రికార్డ్ అయ్యాయి! పరిష్కారం కోసం క్రింద క్లిక్ చేయండి.',
      micUnavailable: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు — క్రింద టైప్ చేయండి',
      inputLabel: 'మీ సమస్య (మాట్లాడిన వచనం ఇక్కడ కనిపిస్తుంది, లేదా నేరుగా టైప్ చేయండి)',
      demosLabel: 'ఉదాహరణలు ప్రయత్నించండి:',
      demo1: 'డెమో 1: స్కాలర్‌షిప్ తిరస్కరణ (AP)',
      demo2: 'డెమో 2: నీటి సరఫరా సమస్య',
      demo3: 'PM-KISAN వాయిదా',
      demo4: 'పెండింగ్ ధృవపత్రం',
      resolveBtn: 'పరిష్కారం & చర్య ప్రణాళిక కనుగొనండి',
      clearBtn: 'తుడిచివేయండి',
      loadingText: 'పౌర డేటాబేస్‌లో శోధన జరుగుతోంది...',
      errorDismiss: 'మూసివేయండి',
      errTitle_empty: 'ఇంకా ఏమీ లేదు',
      errMsg_empty: 'దయచేసి మైక్రోఫోన్ నొక్కి మాట్లాడండి లేదా పై టెక్స్ట్ బాక్స్‌లో మీ సమస్యను వివరించండి.',
      errTitle_long: 'సమస్య వివరణ చాలా పొడవుగా ఉంది',
      errMsg_long: 'దయచేసి 2000 అక్షరాల లోపు ఉంచండి.',
      errTitle_server: 'స్థానిక సర్వర్‌కు చేరుకోలేకపోయాం',
      errMsg_server: 'Vaksetu start.bat ద్వారా ప్రారంభించబడిందని నిర్ధారించుకోండి.',
      errTitle_resolve: 'మీ అభ్యర్థనను పరిష్కరించలేకపోయాం',
      errTitle_connect: 'కనెక్షన్ సమస్య',
      errMsg_connect: 'స్థానిక Vaksetu సర్వర్‌కు చేరుకోలేకపోయాం. అది నడుస్తుందని నిర్ధారించుకోండి.',
      errTitle_copy: 'కాపీ చేయడానికి ఏమీ లేదు',
      errMsg_copy: 'ముందుగా ఒక పౌర సమస్యను పరిష్కరించండి.',
      errTitle_copyFail: 'కాపీ విఫలమైంది',
      errMsg_copyFail: 'బ్రౌజర్ క్లిప్‌బోర్డ్ యాక్సెస్‌ను నిరోధించింది. వచనాన్ని ఎంచుకుని Ctrl+C నొక్కండి.',
      errTitle_share: 'భాగస్వామ్యం చేయడానికి ఏమీ లేదు',
      errMsg_share: 'ముందుగా ఒక పౌర సమస్యను పరిష్కరించండి.',
      errTitle_shareUnavail: 'భాగస్వామ్యం అందుబాటులో లేదు',
      errMsg_shareUnavail: 'దయచేసి వచనాన్ని మాన్యువల్‌గా కాపీ చేసి భాగస్వామ్యం చేయండి.',
      micErr_notAllowed_title: 'మైక్రోఫోన్ అనుమతి నిరోధించబడింది',
      micErr_notAllowed_msg: 'బ్రౌజర్‌లో మైక్రోఫోన్ అనుమతి ఇవ్వండి లేదా క్రింద టైప్ చేయండి.',
      micErr_noDevice_title: 'మైక్రోఫోన్ కనుగొనబడలేదు',
      micErr_noDevice_msg: 'ఈ పరికరంలో మైక్రోఫోన్ కనుగొనబడలేదు. క్రింద టైప్ చేయండి.',
      micErr_noSpeech_title: 'మాటలు వినబడలేదు',
      micErr_noSpeech_msg: 'ఏమీ వినబడలేదు. మళ్లీ నొక్కి స్పష్టంగా మాట్లాడండి లేదా క్రింద టైప్ చేయండి.',
      micErr_network_title: 'వాయిస్ రికగ్నిషన్ నెట్‌వర్క్ లోపం',
      micErr_network_msg: 'ఇంటర్నెట్ కనెక్షన్ తనిఖీ చేయండి లేదా క్రింద టైప్ చేయండి.',
      micErr_lang_title: 'భాష మద్దతు లేదు',
      micErr_lang_msg: 'ఈ బ్రౌజర్‌లో ఈ భాషకు వాయిస్ రికగ్నిషన్ అందుబాటులో లేదు. English (India) ప్రయత్నించండి.',
      micErr_generic_title: 'వాయిస్ ఇన్‌పుట్ ఆగిపోయింది',
      micErr_generic_msg: 'వాయిస్ రికగ్నిషన్ ఆగిపోయింది. మళ్లీ నొక్కండి లేదా క్రింద టైప్ చేయండి.',
      micErr_noAPI_title: 'వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు',
      micErr_noAPI_msg: 'Chrome లేదా Edge బ్రౌజర్ ఉపయోగించండి లేదా క్రింద టైప్ చేయండి.',
      micErr_start_title: 'మైక్రోఫోన్ ప్రారంభించలేకపోయాం',
      micErr_start_msg: 'కొంత సేపు వేచి మళ్లీ నొక్కండి లేదా క్రింద టైప్ చేయండి.',
      hearingPrefix: 'వింటున్నాం:',
      resultDataNotice: 'ధృవీకరించిన vs. ప్రదర్శన డేటా:',
      resultAuthority: 'సంబంధిత అధికారం:',
      copyBtn: 'ప్రణాళికను కాపీ చేయండి',
      copiedBtn: 'కాపీ అయింది!',
      shareBtn: 'భాగస్వామ్యం చేయండి',
      sharedMsg: 'విజయవంతంగా భాగస్వామ్యం చేయబడింది!',
      shareClipMsg: 'పరిష్కార ప్రణాళిక క్లిప్‌బోర్డ్‌లో కాపీ అయింది — పేస్ట్ చేసి భాగస్వామ్యం చేయండి!',
      followUpTitle: 'ఖచ్చితమైన మార్గదర్శకత్వానికి అదనపు వివరాలు',
      followUpSub: 'మీకు తెలిసిన సమాచారాన్ని క్రింద నమోదు చేయండి:',
      updatePlanBtn: 'చర్య ప్రణాళికను నవీకరించండి',
      resolutionStepsTitle: 'ఆచరణాత్మక పరిష్కార దశలు',
      requiredDocsTitle: 'అవసరమైన పత్రాలు & వివరాలు',
      grievanceTitle: 'ఫిర్యాదు & ఎస్కలేషన్ విధానం',
      matchesTitle: 'సంబంధిత పౌర డేటాబేస్ సరిపోలికలు',
      matchesSub: 'స్థానిక నిర్మాణాత్మక ప్రదర్శన డేటాబేస్ నుండి సరిపోలింది.',
      linksTitle: 'ధృవీకరించిన అధికారిక ప్రభుత్వ లింక్‌లు',
      linksSub: 'అధికారిక పోర్టల్‌లు — ఎల్లప్పుడూ అధికారిక సైట్‌లో నిర్ధారించండి.',
      noItems: 'నిర్దిష్ట అంశాలు జాబితా చేయబడలేదు.',
      noMatches: 'డేటాబేస్‌లో ఖచ్చితమైన సరిపోలిక కనుగొనబడలేదు.',
      noLinks: 'ఈ ప్రశ్నకు ధృవీకరించిన పోర్టల్ లింక్‌లు అందుబాటులో లేవు.',
      eligibilityHeading: 'అర్హత (నమూనా మార్గదర్శకత్వం):',
      rejectionHeading: 'సాధారణ తిరస్కరణ / వైఫల్య కారణాలు:',
      localAuthHeading: 'స్థానిక అధికారం మార్గదర్శకత్వం:',
      deptLabel: 'విభాగం:',
      coverageLabel: 'కవరేజ్:',
      verifiedPortal: 'ధృవీకరించిన అధికారిక పోర్టల్',
      refLink: 'సూచన లింక్',
      problemIdentified: 'సమస్య గుర్తించబడింది',
      footerText: 'VAKSETU · భారత్ కోసం వాయిస్-ఫస్ట్ పౌర సహాయ వేదిక',
      placeholder_auto: 'ఉదాహరణ: నా స్కాలర్‌షిప్ దరఖాస్తు తిరస్కరించబడింది. నేను ఆంధ్రప్రదేశ్‌కు చెందిన రెండవ సంవత్సరం విద్యార్థిని.',
      placeholder_student_services: 'మీ స్కాలర్‌షిప్, ఫీజు లేదా విద్య ధృవపత్రం సమస్యను ఇక్కడ వివరించండి...',
      placeholder_government_schemes: 'మీ పెన్షన్, రేషన్ కార్డ్, PMAY, PM-KISAN లేదా ఇతర పథకం సమస్యను వివరించండి...',
      placeholder_civic_services: 'మీ ధృవపత్రం లేదా పెండింగ్ దరఖాస్తు సమస్యను వివరించండి...',
      placeholder_public_infrastructure: 'మీ నీరు, రోడ్డు, వీధి దీపం లేదా మురుగు నీటి సమస్యను వివరించండి...',
      catHint_student_services: 'విద్యార్థి సేవలు ఎంచుకోబడ్డాయి — స్కాలర్‌షిప్ లేదా విద్య సమస్యను క్రింద వివరించండి.',
      catHint_government_schemes: 'ప్రభుత్వ పథకాలు ఎంచుకోబడ్డాయి — పెన్షన్, రేషన్ కార్డ్ లేదా సంక్షేమ సమస్యను వివరించండి.',
      catHint_civic_services: 'పౌర సేవలు ఎంచుకోబడ్డాయి — ధృవపత్రం లేదా దరఖాస్తు ఆలస్యం సమస్యను వివరించండి.',
      catHint_public_infrastructure: 'మౌలిక సదుపాయాలు ఎంచుకోబడ్డాయి — నీరు, రోడ్డు లేదా పౌర ఫిర్యాదును వివరించండి.',
      ob_skip: 'దాటవేయండి',
      ob_next: 'తదుపరి',
      ob_back: 'వెనక్కి',
      ob_start: 'ప్రారంభించండి',
      ob_step_indicator: 'దశ {n} / 5',
      ob_steps: [
        { title: 'VAKSETU కి స్వాగతం', body: 'VAKSETU భారత పౌరులకు — విద్యార్థులకు, రైతులకు, మహిళలకు, వృద్ధులకు — వారి హక్కులు అర్థం చేసుకోవడానికి, ప్రభుత్వ పథకాలు కనుగొనడానికి మరియు పౌర సమస్యలను పరిష్కరించడానికి సహాయపడుతుంది.' },
        { title: 'పౌర విభాగం ఎంచుకోండి', body: 'నాలుగు వర్గ కార్డులలో ఒకటి నొక్కండి. మీరు దాన్ని దాటవేసి నేరుగా మీ సమస్యను చెప్పవచ్చు.' },
        { title: 'మీ సమస్యను చెప్పండి లేదా టైప్ చేయండి', body: 'నారింజ మైక్రోఫోన్ బటన్ నొక్కి మీ భాషలో మాట్లాడండి. లేదా టెక్స్ట్ బాక్స్‌లో టైప్ చేయండి.' },
        { title: 'VAKSETU సమాచారాన్ని కనుగొంటుంది', body: 'VAKSETU స్థానిక పౌర డేటాబేస్‌లో శోధించి మీ సమస్యకు సంబంధించిన ప్రభుత్వ సేవ మరియు పత్రాలను సరిపోలిస్తుంది.' },
        { title: 'పరిష్కార దశలను అనుసరించండి', body: 'దశల వారీ చర్య ప్రణాళిక చదవండి. అవసరమైతే కాపీ లేదా షేర్ చేయండి.' }
      ]
    },
    'ta-IN': {
      tagline: 'உங்கள் குரல். உங்கள் உரிமைகள். உங்கள் தீர்வு.',
      serverReady: 'உள்ளூர் சேவையகம் தயார்',
      serverOffline: 'சேவையகம் இல்லை',
      serverChecking: 'சரிபார்க்கிறது...',
      step1Title: '1. குடிமை பகுதியைத் தேர்வுசெய்யுங்கள் (விருப்பத்தேர்வு)',
      step1Sub: 'ஒரு வகையைத் தேர்ந்தெடுங்கள் அல்லது நேரடியாக உங்கள் பிரச்சினையை சொல்லுங்கள்.',
      autoCatBtn: 'அனைத்து வகைகளும் (தானியங்கி)',
      catA_badge: 'அ · மாணவர் சேவைகள்',
      catA_title: 'உதவித்தொகை & கல்வி',
      catA_desc: 'உதவித்தொகை நிராகரிப்பு, தகுதி, கட்டண திருப்பிக்கொடுப்பு, மதிப்பெண் பட்டியல்',
      catB_badge: 'ஆ · அரசு திட்டங்கள்',
      catB_title: 'நலன் & உரிமைகள்',
      catB_desc: 'ஓய்வூதியம், ரேஷன் அட்டை, PMAY வீட்டுவசதி, PM-KISAN, பெண்கள் & குழந்தைகள்',
      catC_badge: 'இ · குடிமை சேவைகள்',
      catC_title: 'சான்றிதழ்கள் & மேல்முறையீடு',
      catC_desc: 'பிறப்பு/இறப்பு, சாதி/வருமான சான்றிதழ்கள், தாமதமான விண்ணப்பங்கள்',
      catD_badge: 'ஈ · பொது உள்கட்டமைப்பு',
      catD_title: 'தண்ணீர், சாலைகள் & குடிமை பிரச்சினைகள்',
      catD_desc: 'தண்ணீர் தடை, குழிகள், தெரு விளக்குகள், வடிகால், குப்பை',
      step2Title: '2. உங்கள் பிரச்சினையை சொல்லுங்கள் அல்லது தட்டச்சு செய்யுங்கள்',
      langLabel: 'மொழியைத் தேர்வு செய்யுங்கள்',
      micTap: 'பேசுவதற்கு மைக்ரோஃபோனை அழுத்துங்கள்',
      micListening: 'கேட்கிறோம்... இப்போது பேசுங்கள் (நிறுத்த மீண்டும் அழுத்துங்கள்)',
      micCaptured: 'பேச்சு பதிவாயிற்று! கீழே தீர்வைக் கண்டறியுங்கள்.',
      micUnavailable: 'இந்த உலாவியில் குரல் உள்ளீடு இல்லை — கீழே தட்டச்சு செய்யுங்கள்',
      inputLabel: 'உங்கள் பிரச்சினை (பேசிய உரை இங்கே தோன்றும் அல்லது நேரடியாக தட்டச்சு செய்யுங்கள்)',
      demosLabel: 'முன்னுரிமை டெமோக்களை முயற்சிக்கவும்:',
      demo1: 'டெமோ 1: உதவித்தொகை நிராகரிப்பு (AP)',
      demo2: 'டெமோ 2: தண்ணீர் வழங்கல் பிரச்சினை',
      demo3: 'PM-KISAN தவணை',
      demo4: 'நிலுவையில் உள்ள சான்றிதழ்',
      resolveBtn: 'தீர்வு & செயல் திட்டத்தைக் கண்டறியுங்கள்',
      clearBtn: 'அழி',
      loadingText: 'குடிமை தரவுத்தளத்தில் தேடுகிறது...',
      errorDismiss: 'மூடு',
      errTitle_empty: 'இன்னும் எதுவும் இல்லை',
      errMsg_empty: 'மைக்ரோஃபோனை அழுத்தி பேசுங்கள் அல்லது உங்கள் பிரச்சினையை உரை பெட்டியில் விவரிக்கவும்.',
      errTitle_long: 'விளக்கம் மிகவும் நீளமாக உள்ளது',
      errMsg_long: '2000 எழுத்துகளுக்குள் வைக்கவும்.',
      errTitle_server: 'உள்ளூர் சேவையகம் கிடைக்கவில்லை',
      errMsg_server: 'Vaksetu start.bat மூலம் தொடங்கப்பட்டதை உறுதிப்படுத்தவும்.',
      errTitle_resolve: 'உங்கள் கோரிக்கையை தீர்க்க முடியவில்லை',
      errTitle_connect: 'இணைப்பு பிரச்சினை',
      errMsg_connect: 'உள்ளூர் Vaksetu சேவையகத்தை அடைய முடியவில்லை. அது இயங்குகிறதா என்று உறுதிப்படுத்தவும்.',
      errTitle_copy: 'நகலெடுக்க எதுவும் இல்லை',
      errMsg_copy: 'முதலில் ஒரு குடிமை பிரச்சினையை தீர்க்கவும்.',
      errTitle_copyFail: 'நகல் தோல்வியுற்றது',
      errMsg_copyFail: 'உலாவி கிளிப்போர்டு அணுகலை தடுத்தது. உரையை தேர்ந்தெடுத்து Ctrl+C அழுத்தவும்.',
      errTitle_share: 'பகிர எதுவும் இல்லை',
      errMsg_share: 'முதலில் ஒரு குடிமை பிரச்சினையை தீர்க்கவும்.',
      errTitle_shareUnavail: 'பகிர்வு கிடைக்கவில்லை',
      errMsg_shareUnavail: 'உரையை கைமுறையாக நகலெடுத்து பகிரவும்.',
      micErr_notAllowed_title: 'மைக்ரோஃபோன் அனுமதி தடுக்கப்பட்டது',
      micErr_notAllowed_msg: 'உலாவியில் மைக்ரோஃபோன் அனுமதி வழங்கவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      micErr_noDevice_title: 'மைக்ரோஃபோன் கிடைக்கவில்லை',
      micErr_noDevice_msg: 'சாதனத்தில் மைக்ரோஃபோன் இல்லை. கீழே தட்டச்சு செய்யவும்.',
      micErr_noSpeech_title: 'பேச்சு கேட்கவில்லை',
      micErr_noSpeech_msg: 'எதுவும் கேட்கவில்லை. மீண்டும் பேசவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      micErr_network_title: 'குரல் அங்கீகரிப்பு நெட்வொர்க் பிழை',
      micErr_network_msg: 'இணைய இணைப்பை சரிபார்க்கவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      micErr_lang_title: 'மொழி ஆதரிக்கப்படவில்லை',
      micErr_lang_msg: 'இந்த மொழிக்கு குரல் அங்கீகரிப்பு இல்லை. English (India) முயற்சிக்கவும்.',
      micErr_generic_title: 'குரல் உள்ளீடு நிறுத்தப்பட்டது',
      micErr_generic_msg: 'குரல் அங்கீகரிப்பு நிறுத்தப்பட்டது. மீண்டும் அழுத்தவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      micErr_noAPI_title: 'குரல் உள்ளீடு இல்லை',
      micErr_noAPI_msg: 'Chrome அல்லது Edge உலாவியைப் பயன்படுத்தவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      micErr_start_title: 'மைக்ரோஃபோன் தொடங்க முடியவில்லை',
      micErr_start_msg: 'சிறிது நேரம் காத்து மீண்டும் அழுத்தவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      hearingPrefix: 'கேட்கிறோம்:',
      resultDataNotice: 'சரிபார்க்கப்பட்டது vs. செயல்விளக்க தரவு:',
      resultAuthority: 'தொடர்புடைய அதிகாரம்:',
      copyBtn: 'திட்டத்தை நகலெடுக்கவும்',
      copiedBtn: 'நகலெடுக்கப்பட்டது!',
      shareBtn: 'பகிர்',
      sharedMsg: 'வெற்றிகரமாக பகிரப்பட்டது!',
      shareClipMsg: 'தீர்வு திட்டம் கிளிப்போர்டில் நகலெடுக்கப்பட்டது!',
      followUpTitle: 'துல்லியமான வழிகாட்டுதலுக்கு கூடுதல் விவரங்கள்',
      followUpSub: 'உங்களுக்கு தெரிந்த தகவல்களை கீழே பதிவு செய்யவும்:',
      updatePlanBtn: 'செயல் திட்டத்தை புதுப்பிக்கவும்',
      resolutionStepsTitle: 'நடைமுறை தீர்வு படிகள்',
      requiredDocsTitle: 'தேவையான ஆவணங்கள் & விவரங்கள்',
      grievanceTitle: 'புகார் & முன்னேற்றம் நடைமுறை',
      matchesTitle: 'தொடர்புடைய குடிமை தரவுத்தள பொருத்தங்கள்',
      matchesSub: 'உள்ளூர் கட்டமைக்கப்பட்ட செயல்விளக்க தரவுத்தளத்திலிருந்து பொருத்தப்பட்டது.',
      linksTitle: 'சரிபார்க்கப்பட்ட அரசு இணைப்புகள்',
      linksSub: 'அதிகாரப்பூர்வ இணையதளங்கள் — எப்போதும் அதிகாரப்பூர்வ தளத்தில் உறுதிப்படுத்தவும்.',
      noItems: 'குறிப்பிட்ட உருப்படிகள் பட்டியலிடப்படவில்லை.',
      noMatches: 'தரவுத்தளத்தில் சரியான பொருத்தம் கிடைக்கவில்லை.',
      noLinks: 'இந்த வினவலுக்கு சரிபார்க்கப்பட்ட இணைப்புகள் இல்லை.',
      eligibilityHeading: 'தகுதி (மாதிரி வழிகாட்டுதல்):',
      rejectionHeading: 'பொதுவான நிராகரிப்பு / தோல்வி காரணங்கள்:',
      localAuthHeading: 'உள்ளூர் அதிகார வழிகாட்டுதல்:',
      deptLabel: 'துறை:',
      coverageLabel: 'கவரேஜ்:',
      verifiedPortal: 'சரிபார்க்கப்பட்ட அதிகாரப்பூர்வ போர்டல்',
      refLink: 'குறிப்பு இணைப்பு',
      problemIdentified: 'பிரச்சினை அடையாளம் காணப்பட்டது',
      footerText: 'VAKSETU · இந்தியாவுக்கான குரல்-முதல் குடிமை உதவி தளம்',
      placeholder_auto: 'உதாரணம்: என் உதவித்தொகை விண்ணப்பம் நிராகரிக்கப்பட்டது. நான் ஆந்திரப்பிரதேசத்தைச் சேர்ந்த இரண்டாம் ஆண்டு மாணவன்.',
      placeholder_student_services: 'உங்கள் உதவித்தொகை, கட்டணம் அல்லது கல்வி சான்றிதழ் பிரச்சினையை இங்கே விவரிக்கவும்...',
      placeholder_government_schemes: 'உங்கள் ஓய்வூதியம், ரேஷன் அட்டை, PMAY, PM-KISAN பிரச்சினையை விவரிக்கவும்...',
      placeholder_civic_services: 'உங்கள் சான்றிதழ் அல்லது நிலுவையில் உள்ள விண்ணப்ப பிரச்சினையை விவரிக்கவும்...',
      placeholder_public_infrastructure: 'உங்கள் தண்ணீர், சாலை, தெரு விளக்கு பிரச்சினையை விவரிக்கவும்...',
      catHint_student_services: 'மாணவர் சேவைகள் தேர்ந்தெடுக்கப்பட்டது — கீழே உதவித்தொகை அல்லது கல்வி பிரச்சினையை விவரிக்கவும்.',
      catHint_government_schemes: 'அரசு திட்டங்கள் தேர்ந்தெடுக்கப்பட்டது — கீழே ஓய்வூதியம் அல்லது நலன் பிரச்சினையை விவரிக்கவும்.',
      catHint_civic_services: 'குடிமை சேவைகள் தேர்ந்தெடுக்கப்பட்டது — கீழே சான்றிதழ் அல்லது தாமதம் பிரச்சினையை விவரிக்கவும்.',
      catHint_public_infrastructure: 'உள்கட்டமைப்பு தேர்ந்தெடுக்கப்பட்டது — கீழே தண்ணீர், சாலை அல்லது குடிமை புகாரை விவரிக்கவும்.',
      ob_skip: 'தவிர்',
      ob_next: 'அடுத்து',
      ob_back: 'பின்',
      ob_start: 'தொடங்கு',
      ob_step_indicator: 'படி {n} / 5',
      ob_steps: [
        { title: 'VAKSETU க்கு வரவேற்கிறோம்', body: 'VAKSETU இந்திய குடிமக்களுக்கு — மாணவர்கள், விவசாயிகள், பெண்கள், மூத்த குடிமக்கள் — அவர்களின் உரிமைகளை புரிந்துகொள்ளவும், அரசு திட்டங்களை கண்டறியவும், குடிமை பிரச்சினைகளை தீர்க்கவும் உதவுகிறது.' },
        { title: 'குடிமை பகுதியைத் தேர்வுசெய்யுங்கள்', body: 'நான்கு வண்ண வகை அட்டைகளில் ஒன்றை தட்டுங்கள். இதை தவிர்த்து நேரடியாக பிரச்சினையை சொல்லலாம்.' },
        { title: 'பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள்', body: 'ஆரஞ்சு மைக்ரோஃபோன் பொத்தானை அழுத்தி உங்கள் மொழியில் பேசுங்கள். அல்லது உரை பெட்டியில் தட்டச்சு செய்யுங்கள்.' },
        { title: 'VAKSETU தகவல்களை கண்டறிகிறது', body: 'VAKSETU உள்ளூர் குடிமை தரவுத்தளத்தில் தேடி உங்கள் பிரச்சினைக்கு தொடர்புடைய தகவல்களை பொருத்துகிறது.' },
        { title: 'தீர்வு படிகளை பின்பற்றுங்கள்', body: 'படிப்படியான செயல் திட்டத்தை படிக்கவும். தேவைப்பட்டால் நகலெடுக்கவும் அல்லது பகிரவும்.' }
      ]
    },
    'mr-IN': {
      tagline: 'तुमचा आवाज. तुमचे हक्क. तुमचे समाधान.',
      serverReady: 'स्थानिक सर्व्हर तयार',
      serverOffline: 'सर्व्हर ऑफलाइन',
      serverChecking: 'तपासत आहे...',
      step1Title: '1. नागरी क्षेत्र निवडा (पर्यायी)',
      step1Sub: 'एखादी श्रेणी निवडा किंवा थेट आवाज किंवा मजकुराद्वारे तुमची समस्या सांगा.',
      autoCatBtn: 'सर्व श्रेण्या (स्वयंचलित)',
      catA_badge: 'अ · विद्यार्थी सेवा',
      catA_title: 'शिष्यवृत्ती आणि शिक्षण',
      catA_desc: 'शिष्यवृत्ती नकार, पात्रता, शुल्क परतावा, मार्कशीट',
      catB_badge: 'ब · सरकारी योजना',
      catB_title: 'कल्याण आणि लाभ',
      catB_desc: 'पेन्शन, रेशन कार्ड, PMAY गृहनिर्माण, PM-KISAN, महिला व बाल',
      catC_badge: 'क · नागरी सेवा',
      catC_title: 'प्रमाणपत्र आणि अपील',
      catC_desc: 'जन्म/मृत्यू, जात/उत्पन्न प्रमाणपत्र, विलंबित अर्ज',
      catD_badge: 'ड · सार्वजनिक पायाभूत सुविधा',
      catD_title: 'पाणी, रस्ते आणि नागरी समस्या',
      catD_desc: 'पाणी खंड, खड्डे, पथदीप, नाले, कचरा',
      step2Title: '2. तुमची समस्या बोला किंवा टाइप करा',
      langLabel: 'भाषा निवडा',
      micTap: 'बोलण्यासाठी मायक्रोफोन दाबा',
      micListening: 'ऐकत आहे... आता बोला (थांबवण्यासाठी पुन्हा दाबा)',
      micCaptured: 'आवाज नोंदला गेला! खाली समाधान शोधा.',
      micUnavailable: 'या ब्राउझरमध्ये आवाज इनपुट उपलब्ध नाही — खाली टाइप करा',
      inputLabel: 'तुमची समस्या (बोललेला मजकूर येथे दिसेल किंवा थेट टाइप करा)',
      demosLabel: 'उदाहरणे पाहा:',
      demo1: 'डेमो 1: शिष्यवृत्ती नकार (AP)',
      demo2: 'डेमो 2: पाणी पुरवठा समस्या',
      demo3: 'PM-KISAN हप्ता',
      demo4: 'प्रलंबित प्रमाणपत्र',
      resolveBtn: 'समाधान आणि कृती योजना शोधा',
      clearBtn: 'साफ करा',
      loadingText: 'नागरी डेटाबेसमध्ये शोध सुरू आहे...',
      errorDismiss: 'बंद करा',
      errTitle_empty: 'अद्याप काहीही नाही',
      errMsg_empty: 'कृपया मायक्रोफोन दाबा आणि बोला, किंवा वरील मजकूर बॉक्समध्ये तुमची समस्या लिहा.',
      errTitle_long: 'समस्येचे वर्णन खूप लांब आहे',
      errMsg_long: 'कृपया 2000 अक्षरांच्या आत ठेवा.',
      errTitle_server: 'स्थानिक सर्व्हरशी संपर्क होत नाही',
      errMsg_server: 'Vaksetu start.bat द्वारे सुरू केले असल्याची खात्री करा.',
      errTitle_resolve: 'तुमची विनंती सोडवता आली नाही',
      errTitle_connect: 'कनेक्शन समस्या',
      errMsg_connect: 'स्थानिक Vaksetu सर्व्हरशी संपर्क होत नाही. ते चालू असल्याची खात्री करा.',
      errTitle_copy: 'कॉपी करण्यासाठी काहीही नाही',
      errMsg_copy: 'आधी नागरी समस्या सोडवा.',
      errTitle_copyFail: 'कॉपी अयशस्वी',
      errMsg_copyFail: 'ब्राउझरने क्लिपबोर्ड अ‍ॅक्सेस ब्लॉक केला. मजकूर निवडा आणि Ctrl+C दाबा.',
      errTitle_share: 'शेअर करण्यासाठी काहीही नाही',
      errMsg_share: 'आधी नागरी समस्या सोडवा.',
      errTitle_shareUnavail: 'शेअर उपलब्ध नाही',
      errMsg_shareUnavail: 'कृपया मजकूर मॅन्युअली कॉपी करून शेअर करा.',
      micErr_notAllowed_title: 'मायक्रोफोन परवानगी अवरोधित',
      micErr_notAllowed_msg: 'ब्राउझरमध्ये मायक्रोफोन परवानगी द्या किंवा खाली टाइप करा.',
      micErr_noDevice_title: 'मायक्रोफोन सापडला नाही',
      micErr_noDevice_msg: 'या डिव्हाइसवर मायक्रोफोन सापडला नाही. खाली टाइप करा.',
      micErr_noSpeech_title: 'आवाज आढळला नाही',
      micErr_noSpeech_msg: 'काहीही ऐकू आले नाही. पुन्हा बोला किंवा खाली टाइप करा.',
      micErr_network_title: 'व्हॉइस रेकग्निशन नेटवर्क त्रुटी',
      micErr_network_msg: 'इंटरनेट कनेक्शन तपासा किंवा खाली टाइप करा.',
      micErr_lang_title: 'भाषा समर्थित नाही',
      micErr_lang_msg: 'या ब्राउझरमध्ये या भाषेसाठी व्हॉइस उपलब्ध नाही. English (India) वापरून पाहा.',
      micErr_generic_title: 'व्हॉइस इनपुट थांबले',
      micErr_generic_msg: 'व्हॉइस रेकग्निशन थांबले. पुन्हा दाबा किंवा खाली टाइप करा.',
      micErr_noAPI_title: 'व्हॉइस इनपुट उपलब्ध नाही',
      micErr_noAPI_msg: 'Chrome किंवा Edge ब्राउझर वापरा किंवा खाली टाइप करा.',
      micErr_start_title: 'मायक्रोफोन सुरू होत नाही',
      micErr_start_msg: 'थोडा वेळ थांबून पुन्हा दाबा किंवा खाली टाइप करा.',
      hearingPrefix: 'ऐकत आहे:',
      resultDataNotice: 'सत्यापित विरुद्ध प्रदर्शन डेटा:',
      resultAuthority: 'संबंधित प्राधिकरण:',
      copyBtn: 'योजना कॉपी करा',
      copiedBtn: 'कॉपी झाले!',
      shareBtn: 'शेअर करा',
      sharedMsg: 'यशस्वीरित्या शेअर केले!',
      shareClipMsg: 'निराकरण योजना क्लिपबोर्डवर कॉपी झाली — शेअर करण्यासाठी पेस्ट करा!',
      followUpTitle: 'अचूक मार्गदर्शनासाठी अतिरिक्त तपशील',
      followUpSub: 'तुम्हाला माहीत असलेली माहिती खाली द्या:',
      updatePlanBtn: 'कृती योजना अद्यतनित करा',
      resolutionStepsTitle: 'व्यावहारिक निराकरण पायर्या',
      requiredDocsTitle: 'आवश्यक कागदपत्रे आणि तपशील',
      grievanceTitle: 'तक्रार आणि एस्केलेशन प्रक्रिया',
      matchesTitle: 'संबंधित नागरी डेटाबेस जुळणी',
      matchesSub: 'स्थानिक संरचित प्रदर्शन डेटाबेसमधून जुळलेले.',
      linksTitle: 'सत्यापित अधिकृत सरकारी दुवे',
      linksSub: 'अधिकृत पोर्टल — नेहमी अधिकृत साइटवर तपासा.',
      noItems: 'कोणतेही विशिष्ट आयटम सूचीबद्ध नाहीत.',
      noMatches: 'डेटाबेसमध्ये अचूक जुळणी आढळली नाही.',
      noLinks: 'या प्रश्नासाठी सत्यापित पोर्टल दुवे उपलब्ध नाहीत.',
      eligibilityHeading: 'पात्रता (नमुना मार्गदर्शन):',
      rejectionHeading: 'सामान्य नकार / अयशस्वी कारणे:',
      localAuthHeading: 'स्थानिक प्राधिकरण मार्गदर्शन:',
      deptLabel: 'विभाग:',
      coverageLabel: 'कव्हरेज:',
      verifiedPortal: 'सत्यापित अधिकृत पोर्टल',
      refLink: 'संदर्भ दुवा',
      problemIdentified: 'समस्या ओळखली',
      footerText: 'VAKSETU · भारतासाठी व्हॉइस-फर्स्ट नागरी सहाय्य व्यासपीठ',
      placeholder_auto: 'उदाहरण: माझा शिष्यवृत्ती अर्ज नाकारला गेला. मी आंध्र प्रदेशचा दुसऱ्या वर्षाचा विद्यार्थी आहे.',
      placeholder_student_services: 'तुमची शिष्यवृत्ती, शुल्क किंवा शिक्षण प्रमाणपत्र समस्या येथे सांगा...',
      placeholder_government_schemes: 'तुमची पेन्शन, रेशन कार्ड, PMAY, PM-KISAN किंवा इतर योजना समस्या सांगा...',
      placeholder_civic_services: 'तुमची प्रमाणपत्र किंवा प्रलंबित अर्ज समस्या सांगा...',
      placeholder_public_infrastructure: 'तुमची पाणी, रस्ता, पथदीप किंवा नाले समस्या आणि क्षेत्र सांगा...',
      catHint_student_services: 'विद्यार्थी सेवा निवडल्या — खाली शिष्यवृत्ती किंवा शिक्षण समस्या सांगा.',
      catHint_government_schemes: 'सरकारी योजना निवडल्या — खाली पेन्शन, रेशन कार्ड किंवा कल्याण समस्या सांगा.',
      catHint_civic_services: 'नागरी सेवा निवडल्या — खाली प्रमाणपत्र किंवा अर्ज विलंब समस्या सांगा.',
      catHint_public_infrastructure: 'पायाभूत सुविधा निवडल्या — खाली पाणी, रस्ता किंवा नागरी तक्रार सांगा.',
      ob_skip: 'वगळा',
      ob_next: 'पुढे',
      ob_back: 'मागे',
      ob_start: 'सुरू करा',
      ob_step_indicator: 'पायरी {n} / 5',
      ob_steps: [
        { title: 'VAKSETU मध्ये आपले स्वागत', body: 'VAKSETU भारतीय नागरिकांना — विद्यार्थ्यांना, शेतकऱ्यांना, महिलांना, ज्येष्ठ नागरिकांना — त्यांचे अधिकार समजून घेण्यास, सरकारी योजना शोधण्यास आणि नागरी समस्या सोडवण्यास मदत करते.' },
        { title: 'नागरी क्षेत्र निवडा', body: 'चार रंगीन श्रेणी कार्डांपैकी एक दाबा. आपण हे वगळून थेट समस्या सांगू शकता.' },
        { title: 'बोला किंवा टाइप करा', body: 'नारंगी मायक्रोफोन बटण दाबा आणि आपल्या भाषेत बोला. किंवा मजकूर बॉक्समध्ये टाइप करा.' },
        { title: 'VAKSETU माहिती शोधते', body: 'VAKSETU स्थानिक नागरी डेटाबेसमध्ये शोध घेऊन आपल्या समस्येसाठी संबंधित माहिती जुळवते.' },
        { title: 'निराकरण पायऱ्या अनुसरा', body: 'चरण-दर-चरण कृती योजना वाचा. आवश्यक असल्यास कॉपी किंवा शेअर करा.' }
      ]
    },
    'bn-IN': {
      tagline: 'আপনার কণ্ঠ। আপনার অধিকার। আপনার সমাধান।',
      serverReady: 'স্থানীয় সার্ভার প্রস্তুত',
      serverOffline: 'সার্ভার অফলাইন',
      serverChecking: 'পরীক্ষা করা হচ্ছে...',
      step1Title: '1. নাগরিক এলাকা বেছে নিন (ঐচ্ছিক)',
      step1Sub: 'একটি বিভাগ বেছে নিন বা সরাসরি আপনার সমস্যা বলুন।',
      autoCatBtn: 'সব বিভাগ (স্বয়ংক্রিয়)',
      catA_badge: 'ক · শিক্ষার্থী সেবা',
      catA_title: 'বৃত্তি ও শিক্ষা',
      catA_desc: 'বৃত্তি প্রত্যাখ্যান, যোগ্যতা, ফি ফেরত, মার্কশিট',
      catB_badge: 'খ · সরকারি প্রকল্প',
      catB_title: 'কল্যাণ ও সুবিধা',
      catB_desc: 'পেনশন, রেশন কার্ড, PMAY আবাসন, PM-KISAN, মহিলা ও শিশু',
      catC_badge: 'গ · নাগরিক সেবা',
      catC_title: 'সার্টিফিকেট ও আপিল',
      catC_desc: 'জন্ম/মৃত্যু, জাতি/আয় সার্টিফিকেট, বিলম্বিত আবেদন',
      catD_badge: 'ঘ · পাবলিক অবকাঠামো',
      catD_title: 'পানি, রাস্তা ও নাগরিক সমস্যা',
      catD_desc: 'পানি বিচ্ছিন্নতা, গর্ত, রাস্তার আলো, ড্রেন, বর্জ্য',
      step2Title: '2. আপনার সমস্যা বলুন বা টাইপ করুন',
      langLabel: 'ভাষা বেছে নিন',
      micTap: 'কথা বলতে মাইক্রোফোন চাপুন',
      micListening: 'শুনছি... এখন বলুন (থামাতে আবার চাপুন)',
      micCaptured: 'বক্তৃতা রেকর্ড হয়েছে! নিচে সমাধান খুঁজুন।',
      micUnavailable: 'এই ব্রাউজারে ভয়েস ইনপুট নেই — নিচে টাইপ করুন',
      inputLabel: 'আপনার সমস্যা (কথ্য পাঠ্য এখানে আসবে বা সরাসরি টাইপ করুন)',
      demosLabel: 'উদাহরণ দেখুন:',
      demo1: 'ডেমো ১: বৃত্তি প্রত্যাখ্যান (AP)',
      demo2: 'ডেমো ২: পানি সরবরাহ সমস্যা',
      demo3: 'PM-KISAN কিস্তি',
      demo4: 'বিলম্বিত সার্টিফিকেট',
      resolveBtn: 'সমাধান ও কর্মপরিকল্পনা খুঁজুন',
      clearBtn: 'মুছুন',
      loadingText: 'নাগরিক ডেটাবেসে অনুসন্ধান হচ্ছে...',
      errorDismiss: 'বন্ধ করুন',
      errTitle_empty: 'এখনও কিছু নেই',
      errMsg_empty: 'মাইক্রোফোন চাপুন এবং বলুন, বা উপরের টেক্সট বক্সে সমস্যা লিখুন।',
      errTitle_long: 'বিবরণ অনেক দীর্ঘ',
      errMsg_long: '২০০০ অক্ষরের মধ্যে রাখুন।',
      errTitle_server: 'স্থানীয় সার্ভার পাওয়া যাচ্ছে না',
      errMsg_server: 'Vaksetu start.bat দিয়ে শুরু করা হয়েছে কিনা নিশ্চিত করুন।',
      errTitle_resolve: 'আপনার অনুরোধ সমাধান করা যায়নি',
      errTitle_connect: 'সংযোগ সমস্যা',
      errMsg_connect: 'স্থানীয় Vaksetu সার্ভারে পৌঁছানো যাচ্ছে না। নিশ্চিত করুন এটি চলছে।',
      errTitle_copy: 'কপি করার কিছু নেই',
      errMsg_copy: 'প্রথমে একটি নাগরিক সমস্যা সমাধান করুন।',
      errTitle_copyFail: 'কপি ব্যর্থ',
      errMsg_copyFail: 'ব্রাউজার ক্লিপবোর্ড অ্যাক্সেস ব্লক করেছে। টেক্সট নির্বাচন করে Ctrl+C চাপুন।',
      errTitle_share: 'শেয়ার করার কিছু নেই',
      errMsg_share: 'প্রথমে একটি নাগরিক সমস্যা সমাধান করুন।',
      errTitle_shareUnavail: 'শেয়ার উপলব্ধ নেই',
      errMsg_shareUnavail: 'টেক্সট ম্যানুয়ালি কপি করে শেয়ার করুন।',
      micErr_notAllowed_title: 'মাইক্রোফোন অনুমতি ব্লক',
      micErr_notAllowed_msg: 'ব্রাউজারে মাইক্রোফোন অনুমতি দিন বা নিচে টাইপ করুন।',
      micErr_noDevice_title: 'মাইক্রোফোন পাওয়া যায়নি',
      micErr_noDevice_msg: 'ডিভাইসে মাইক্রোফোন নেই। নিচে টাইপ করুন।',
      micErr_noSpeech_title: 'কোনো বক্তৃতা শোনা যায়নি',
      micErr_noSpeech_msg: 'কিছু শোনা যায়নি। আবার বলুন বা নিচে টাইপ করুন।',
      micErr_network_title: 'ভয়েস রিকগনিশন নেটওয়ার্ক ত্রুটি',
      micErr_network_msg: 'ইন্টারনেট সংযোগ পরীক্ষা করুন বা নিচে টাইপ করুন।',
      micErr_lang_title: 'ভাষা সমর্থিত নয়',
      micErr_lang_msg: 'এই ভাষায় ভয়েস রিকগনিশন নেই। English (India) চেষ্টা করুন।',
      micErr_generic_title: 'ভয়েস ইনপুট বন্ধ হয়ে গেছে',
      micErr_generic_msg: 'ভয়েস রিকগনিশন বন্ধ হয়েছে। আবার চাপুন বা নিচে টাইপ করুন।',
      micErr_noAPI_title: 'ভয়েস ইনপুট নেই',
      micErr_noAPI_msg: 'Chrome বা Edge ব্রাউজার ব্যবহার করুন বা নিচে টাইপ করুন।',
      micErr_start_title: 'মাইক্রোফোন শুরু হয়নি',
      micErr_start_msg: 'একটু অপেক্ষা করে আবার চাপুন বা নিচে টাইপ করুন।',
      hearingPrefix: 'শুনছি:',
      resultDataNotice: 'যাচাইকৃত বনাম প্রদর্শনী ডেটা:',
      resultAuthority: 'সংশ্লিষ্ট কর্তৃপক্ষ:',
      copyBtn: 'পরিকল্পনা কপি করুন',
      copiedBtn: 'কপি হয়েছে!',
      shareBtn: 'শেয়ার করুন',
      sharedMsg: 'সফলভাবে শেয়ার হয়েছে!',
      shareClipMsg: 'সমাধান পরিকল্পনা ক্লিপবোর্ডে কপি হয়েছে — শেয়ার করতে পেস্ট করুন!',
      followUpTitle: 'সঠিক নির্দেশনার জন্য অতিরিক্ত বিবরণ',
      followUpSub: 'নিচে আপনি যা জানেন তা পূরণ করুন:',
      updatePlanBtn: 'কর্মপরিকল্পনা আপডেট করুন',
      resolutionStepsTitle: 'ব্যবহারিক সমাধান পদক্ষেপ',
      requiredDocsTitle: 'প্রয়োজনীয় নথি ও বিবরণ',
      grievanceTitle: 'অভিযোগ ও এস্কালেশন পদ্ধতি',
      matchesTitle: 'প্রাসঙ্গিক নাগরিক ডেটাবেস মিল',
      matchesSub: 'স্থানীয় কাঠামোবদ্ধ প্রদর্শনী ডেটাবেস থেকে মিলিত।',
      linksTitle: 'যাচাইকৃত সরকারি লিঙ্ক',
      linksSub: 'সরকারি পোর্টাল — সর্বদা অফিসিয়াল সাইটে নিশ্চিত করুন।',
      noItems: 'কোনো নির্দিষ্ট আইটেম তালিকাভুক্ত নেই।',
      noMatches: 'ডেটাবেসে সঠিক মিল পাওয়া যায়নি।',
      noLinks: 'এই প্রশ্নের জন্য যাচাইকৃত পোর্টাল লিঙ্ক নেই।',
      eligibilityHeading: 'যোগ্যতা (নমুনা নির্দেশনা):',
      rejectionHeading: 'সাধারণ প্রত্যাখ্যান / ব্যর্থতার কারণ:',
      localAuthHeading: 'স্থানীয় কর্তৃপক্ষ নির্দেশনা:',
      deptLabel: 'বিভাগ:',
      coverageLabel: 'কভারেজ:',
      verifiedPortal: 'যাচাইকৃত সরকারি পোর্টাল',
      refLink: 'রেফারেন্স লিঙ্ক',
      problemIdentified: 'সমস্যা চিহ্নিত',
      footerText: 'VAKSETU · ভারতের জন্য ভয়েস-ফার্স্ট নাগরিক সহায়তা প্ল্যাটফর্ম',
      placeholder_auto: 'উদাহরণ: আমার বৃত্তির আবেদন প্রত্যাখ্যাত হয়েছে। আমি অন্ধ্রপ্রদেশের দ্বিতীয় বর্ষের শিক্ষার্থী।',
      placeholder_student_services: 'আপনার বৃত্তি, ফি বা শিক্ষা সার্টিফিকেট সমস্যা এখানে বলুন...',
      placeholder_government_schemes: 'আপনার পেনশন, রেশন কার্ড, PMAY, PM-KISAN সমস্যা বলুন...',
      placeholder_civic_services: 'আপনার সার্টিফিকেট বা বিলম্বিত আবেদনের সমস্যা বলুন...',
      placeholder_public_infrastructure: 'আপনার পানি, রাস্তা, আলো বা ড্রেন সমস্যা ও এলাকা বলুন...',
      catHint_student_services: 'শিক্ষার্থী সেবা নির্বাচিত — নিচে বৃত্তি বা শিক্ষা সমস্যা বলুন।',
      catHint_government_schemes: 'সরকারি প্রকল্প নির্বাচিত — নিচে পেনশন, রেশন কার্ড বা কল্যাণ সমস্যা বলুন।',
      catHint_civic_services: 'নাগরিক সেবা নির্বাচিত — নিচে সার্টিফিকেট বা আবেদন বিলম্বের সমস্যা বলুন।',
      catHint_public_infrastructure: 'অবকাঠামো নির্বাচিত — নিচে পানি, রাস্তা বা নাগরিক অভিযোগ বলুন।',
      ob_skip: 'এড়িয়ে যান',
      ob_next: 'পরবর্তী',
      ob_back: 'পিছনে',
      ob_start: 'শুরু করুন',
      ob_step_indicator: 'ধাপ {n} / 5',
      ob_steps: [
        { title: 'VAKSETU-তে স্বাগতম', body: 'VAKSETU ভারতীয় নাগরিকদের — শিক্ষার্থী, কৃষক, মহিলা, প্রবীণ — তাদের অধিকার বুঝতে, সরকারি প্রকল্প খুঁজে পেতে এবং নাগরিক সমস্যা সমাধানে সাহায্য করে।' },
        { title: 'নাগরিক এলাকা বেছে নিন', body: 'চারটি রঙিন বিভাগ কার্ডের একটিতে ট্যাপ করুন। আপনি এটি এড়িয়ে সরাসরি সমস্যা বলতে পারেন।' },
        { title: 'বলুন বা টাইপ করুন', body: 'কমলা মাইক্রোফোন বোতাম চাপুন এবং আপনার ভাষায় বলুন। বা টেক্সট বক্সে টাইপ করুন।' },
        { title: 'VAKSETU তথ্য খোঁজে', body: 'VAKSETU স্থানীয় নাগরিক ডেটাবেসে অনুসন্ধান করে আপনার সমস্যার সাথে সম্পর্কিত তথ্য মেলায়।' },
        { title: 'সমাধান পদক্ষেপ অনুসরণ করুন', body: 'ধাপে ধাপে কর্মপরিকল্পনা পড়ুন। প্রয়োজনে কপি বা শেয়ার করুন।' }
      ]
    },
    'kn-IN': {
      tagline: 'ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಹಕ್ಕುಗಳು. ನಿಮ್ಮ ಪರಿಹಾರ.',
      serverReady: 'ಸ್ಥಳೀಯ ಸರ್ವರ್ ಸಿದ್ಧ',
      serverOffline: 'ಸರ್ವರ್ ಆಫ್‌ಲೈನ್',
      serverChecking: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
      step1Title: '1. ನಾಗರಿಕ ಪ್ರದೇಶ ಆಯ್ಕೆಮಾಡಿ (ಐಚ್ಛಿಕ)',
      step1Sub: 'ಒಂದು ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನೇರವಾಗಿ ನಿಮ್ಮ ಸಮಸ್ಯೆ ಹೇಳಿ.',
      autoCatBtn: 'ಎಲ್ಲಾ ವರ್ಗಗಳು (ಸ್ವಯಂ)',
      catA_badge: 'ಅ · ವಿದ್ಯಾರ್ಥಿ ಸೇವೆಗಳು',
      catA_title: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಮತ್ತು ಶಿಕ್ಷಣ',
      catA_desc: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ ನಿರಾಕರಣೆ, ಅರ್ಹತೆ, ಶುಲ್ಕ ಮರುಪಾವತಿ, ಅಂಕಪಟ್ಟಿ',
      catB_badge: 'ಆ · ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      catB_title: 'ಕಲ್ಯಾಣ ಮತ್ತು ಪ್ರಯೋಜನಗಳು',
      catB_desc: 'ಪಿಂಚಣಿ, ರೇಷನ್ ಕಾರ್ಡ್, PMAY ವಸತಿ, PM-KISAN, ಮಹಿಳೆ ಮತ್ತು ಮಕ್ಕಳು',
      catC_badge: 'ಇ · ನಾಗರಿಕ ಸೇವೆಗಳು',
      catC_title: 'ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಮೇಲ್ಮನವಿ',
      catC_desc: 'ಜನನ/ಮರಣ, ಜಾತಿ/ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, ವಿಳಂಬಿತ ಅರ್ಜಿಗಳು',
      catD_badge: 'ಈ · ಸಾರ್ವಜನಿಕ ಮೂಲಸೌಕರ್ಯ',
      catD_title: 'ನೀರು, ರಸ್ತೆ ಮತ್ತು ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು',
      catD_desc: 'ನೀರಿನ ಕಡಿತ, ಗುಂಡಿಗಳು, ಬೀದಿ ದೀಪ, ಚರಂಡಿ, ತ್ಯಾಜ್ಯ',
      step2Title: '2. ನಿಮ್ಮ ಸಮಸ್ಯೆ ಹೇಳಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ',
      langLabel: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
      micTap: 'ಮಾತನಾಡಲು ಮೈಕ್ರೋಫೋನ್ ಒತ್ತಿ',
      micListening: 'ಕೇಳುತ್ತಿದ್ದೇವೆ... ಈಗ ಮಾತನಾಡಿ (ನಿಲ್ಲಿಸಲು ಮತ್ತೆ ಒತ್ತಿ)',
      micCaptured: 'ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಆಗಿದೆ! ಕೆಳಗೆ ಪರಿಹಾರ ಹುಡುಕಿ.',
      micUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ — ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ',
      inputLabel: 'ನಿಮ್ಮ ಸಮಸ್ಯೆ (ಮಾತನಾಡಿದ ಪಠ್ಯ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ ಅಥವಾ ನೇರವಾಗಿ ಟೈಪ್ ಮಾಡಿ)',
      demosLabel: 'ಉದಾಹರಣೆ ನೋಡಿ:',
      demo1: 'ಡೆಮೊ 1: ವಿದ್ಯಾರ್ಥಿ ವೇತನ ನಿರಾಕರಣೆ (AP)',
      demo2: 'ಡೆಮೊ 2: ನೀರಿನ ಸರಬರಾಜು ಸಮಸ್ಯೆ',
      demo3: 'PM-KISAN ಕಂತು',
      demo4: 'ಬಾಕಿ ಪ್ರಮಾಣಪತ್ರ',
      resolveBtn: 'ಪರಿಹಾರ ಮತ್ತು ಕಾರ್ಯ ಯೋಜನೆ ಹುಡುಕಿ',
      clearBtn: 'ತೆರವು',
      loadingText: 'ನಾಗರಿಕ ಡೇಟಾಬೇಸ್ ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      errorDismiss: 'ಮುಚ್ಚಿ',
      errTitle_empty: 'ಇನ್ನೂ ಏನೂ ಇಲ್ಲ',
      errMsg_empty: 'ಮೈಕ್ರೋಫೋನ್ ಒತ್ತಿ ಮಾತನಾಡಿ, ಅಥವಾ ಮೇಲಿನ ಟೆಕ್ಸ್ಟ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಸಮಸ್ಯೆ ವಿವರಿಸಿ.',
      errTitle_long: 'ವಿವರಣೆ ತುಂಬಾ ದೀರ್ಘವಾಗಿದೆ',
      errMsg_long: '2000 ಅಕ್ಷರಗಳೊಳಗೆ ಇರಿಸಿ.',
      errTitle_server: 'ಸ್ಥಳೀಯ ಸರ್ವರ್ ತಲುಪಲಾಗುತ್ತಿಲ್ಲ',
      errMsg_server: 'Vaksetu start.bat ಮೂಲಕ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿ.',
      errTitle_resolve: 'ನಿಮ್ಮ ವಿನಂತಿ ಪರಿಹರಿಸಲಾಗಲಿಲ್ಲ',
      errTitle_connect: 'ಸಂಪರ್ಕ ಸಮಸ್ಯೆ',
      errMsg_connect: 'ಸ್ಥಳೀಯ Vaksetu ಸರ್ವರ್ ತಲುಪಲಾಗಲಿಲ್ಲ. ಅದು ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿ.',
      errTitle_copy: 'ಕಾಪಿ ಮಾಡಲು ಏನೂ ಇಲ್ಲ',
      errMsg_copy: 'ಮೊದಲು ನಾಗರಿಕ ಸಮಸ್ಯೆ ಪರಿಹರಿಸಿ.',
      errTitle_copyFail: 'ಕಾಪಿ ವಿಫಲ',
      errMsg_copyFail: 'ಬ್ರೌಸರ್ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ಪ್ರವೇಶ ನಿರ್ಬಂಧಿಸಿದೆ. ಪಠ್ಯ ಆಯ್ಕೆ ಮಾಡಿ Ctrl+C ಒತ್ತಿ.',
      errTitle_share: 'ಹಂಚಲು ಏನೂ ಇಲ್ಲ',
      errMsg_share: 'ಮೊದಲು ನಾಗರಿಕ ಸಮಸ್ಯೆ ಪರಿಹರಿಸಿ.',
      errTitle_shareUnavail: 'ಹಂಚಿಕೆ ಲಭ್ಯವಿಲ್ಲ',
      errMsg_shareUnavail: 'ಪಠ್ಯ ಹಸ್ತಚಾಲಿತವಾಗಿ ಕಾಪಿ ಮಾಡಿ ಹಂಚಿ.',
      micErr_notAllowed_title: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರ್ಬಂಧಿತ',
      micErr_notAllowed_msg: 'ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      micErr_noDevice_title: 'ಮೈಕ್ರೋಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ',
      micErr_noDevice_msg: 'ಸಾಧನದಲ್ಲಿ ಮೈಕ್ರೋಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ. ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      micErr_noSpeech_title: 'ಭಾಷಣ ಕಂಡುಬಂದಿಲ್ಲ',
      micErr_noSpeech_msg: 'ಏನೂ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಮಾತನಾಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      micErr_network_title: 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನೆಟ್‌ವರ್ಕ್ ದೋಷ',
      micErr_network_msg: 'ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      micErr_lang_title: 'ಭಾಷೆ ಬೆಂಬಲಿತವಲ್ಲ',
      micErr_lang_msg: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಈ ಭಾಷೆಗೆ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಇಲ್ಲ. English (India) ಪ್ರಯತ್ನಿಸಿ.',
      micErr_generic_title: 'ಧ್ವನಿ ಇನ್‌ಪುಟ್ ನಿಂತಿತು',
      micErr_generic_msg: 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನಿಂತಿತು. ಮತ್ತೆ ಒತ್ತಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      micErr_noAPI_title: 'ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ',
      micErr_noAPI_msg: 'Chrome ಅಥವಾ Edge ಬ್ರೌಸರ್ ಬಳಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      micErr_start_title: 'ಮೈಕ್ರೋಫೋನ್ ಪ್ರಾರಂಭಿಸಲಾಗಲಿಲ್ಲ',
      micErr_start_msg: 'ಸ್ವಲ್ಪ ಕಾಯಿರಿ ಮತ್ತು ಮತ್ತೆ ಒತ್ತಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      hearingPrefix: 'ಕೇಳುತ್ತಿದ್ದೇವೆ:',
      resultDataNotice: 'ಪರಿಶೀಲಿತ vs. ಪ್ರದರ್ಶನ ಡೇಟಾ:',
      resultAuthority: 'ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರ:',
      copyBtn: 'ಯೋಜನೆ ಕಾಪಿ ಮಾಡಿ',
      copiedBtn: 'ಕಾಪಿ ಆಯಿತು!',
      shareBtn: 'ಹಂಚಿ',
      sharedMsg: 'ಯಶಸ್ವಿಯಾಗಿ ಹಂಚಿದೆ!',
      shareClipMsg: 'ಪರಿಹಾರ ಯೋಜನೆ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಕಾಪಿ ಆಗಿದೆ — ಅಂಟಿಸಿ ಹಂಚಿ!',
      followUpTitle: 'ನಿಖರ ಮಾರ್ಗದರ್ಶಕ್ಕಾಗಿ ಹೆಚ್ಚುವರಿ ವಿವರ',
      followUpSub: 'ನಿಮಗೆ ತಿಳಿದಿರುವ ಮಾಹಿತಿ ಕೆಳಗೆ ನಮೂದಿಸಿ:',
      updatePlanBtn: 'ಕಾರ್ಯ ಯೋಜನೆ ನವೀಕರಿಸಿ',
      resolutionStepsTitle: 'ಪ್ರಾಯೋಗಿಕ ಪರಿಹಾರ ಹಂತಗಳು',
      requiredDocsTitle: 'ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ವಿವರ',
      grievanceTitle: 'ದೂರು ಮತ್ತು ಎಸ್ಕಲೇಷನ್ ಕಾರ್ಯವಿಧಾನ',
      matchesTitle: 'ಸಂಬಂಧಿತ ನಾಗರಿಕ ಡೇಟಾಬೇಸ್ ಹೊಂದಾಣಿಕೆ',
      matchesSub: 'ಸ್ಥಳೀಯ ರಚನಾತ್ಮಕ ಪ್ರದರ್ಶನ ಡೇಟಾಬೇಸ್‌ನಿಂದ ಹೊಂದಿದೆ.',
      linksTitle: 'ಪರಿಶೀಲಿತ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಲಿಂಕ್‌ಗಳು',
      linksSub: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು — ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಸೈಟ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.',
      noItems: 'ನಿರ್ದಿಷ್ಟ ಐಟಂಗಳು ಪಟ್ಟಿಮಾಡಿಲ್ಲ.',
      noMatches: 'ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ನಿಖರ ಹೊಂದಾಣಿಕೆ ಕಂಡುಬಂದಿಲ್ಲ.',
      noLinks: 'ಈ ಪ್ರಶ್ನೆಗೆ ಪರಿಶೀಲಿತ ಪೋರ್ಟಲ್ ಲಿಂಕ್‌ಗಳು ಲಭ್ಯವಿಲ್ಲ.',
      eligibilityHeading: 'ಅರ್ಹತೆ (ಮಾದರಿ ಮಾರ್ಗದರ್ಶನ):',
      rejectionHeading: 'ಸಾಮಾನ್ಯ ನಿರಾಕರಣೆ / ವಿಫಲತೆ ಕಾರಣಗಳು:',
      localAuthHeading: 'ಸ್ಥಳೀಯ ಪ್ರಾಧಿಕಾರ ಮಾರ್ಗದರ್ಶನ:',
      deptLabel: 'ಇಲಾಖೆ:',
      coverageLabel: 'ವ್ಯಾಪ್ತಿ:',
      verifiedPortal: 'ಪರಿಶೀಲಿತ ಅಧಿಕೃತ ಪೋರ್ಟಲ್',
      refLink: 'ಉಲ್ಲೇಖ ಲಿಂಕ್',
      problemIdentified: 'ಸಮಸ್ಯೆ ಗುರುತಿಸಲಾಗಿದೆ',
      footerText: 'VAKSETU · ಭಾರತಕ್ಕಾಗಿ ಧ್ವನಿ-ಮೊದಲ ನಾಗರಿಕ ಸಹಾಯ ವೇದಿಕೆ',
      placeholder_auto: 'ಉದಾಹರಣೆ: ನನ್ನ ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಅರ್ಜಿ ನಿರಾಕರಿಸಲ್ಪಟ್ಟಿದೆ. ನಾನು ಆಂಧ್ರ ಪ್ರದೇಶದ ಎರಡನೇ ವರ್ಷದ ವಿದ್ಯಾರ್ಥಿ.',
      placeholder_student_services: 'ನಿಮ್ಮ ವಿದ್ಯಾರ್ಥಿ ವೇತನ, ಶುಲ್ಕ ಅಥವಾ ಶಿಕ್ಷಣ ಪ್ರಮಾಣಪತ್ರ ಸಮಸ್ಯೆ ಇಲ್ಲಿ ವಿವರಿಸಿ...',
      placeholder_government_schemes: 'ನಿಮ್ಮ ಪಿಂಚಣಿ, ರೇಷನ್ ಕಾರ್ಡ್, PMAY, PM-KISAN ಸಮಸ್ಯೆ ವಿವರಿಸಿ...',
      placeholder_civic_services: 'ನಿಮ್ಮ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ವಿಳಂಬಿತ ಅರ್ಜಿ ಸಮಸ್ಯೆ ವಿವರಿಸಿ...',
      placeholder_public_infrastructure: 'ನಿಮ್ಮ ನೀರು, ರಸ್ತೆ, ಬೀದಿ ದೀಪ ಸಮಸ್ಯೆ ವಿವರಿಸಿ...',
      catHint_student_services: 'ವಿದ್ಯಾರ್ಥಿ ಸೇವೆಗಳು ಆಯ್ಕೆಯಾಗಿವೆ — ಕೆಳಗೆ ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಅಥವಾ ಶಿಕ್ಷಣ ಸಮಸ್ಯೆ ವಿವರಿಸಿ.',
      catHint_government_schemes: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಆಯ್ಕೆಯಾಗಿವೆ — ಕೆಳಗೆ ಪಿಂಚಣಿ, ರೇಷನ್ ಅಥವಾ ಕಲ್ಯಾಣ ಸಮಸ್ಯೆ ವಿವರಿಸಿ.',
      catHint_civic_services: 'ನಾಗರಿಕ ಸೇವೆಗಳು ಆಯ್ಕೆಯಾಗಿವೆ — ಕೆಳಗೆ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ವಿಳಂಬ ಸಮಸ್ಯೆ ವಿವರಿಸಿ.',
      catHint_public_infrastructure: 'ಮೂಲಸೌಕರ್ಯ ಆಯ್ಕೆಯಾಗಿದೆ — ಕೆಳಗೆ ನೀರು, ರಸ್ತೆ ಅಥವಾ ನಾಗರಿಕ ದೂರು ವಿವರಿಸಿ.',
      ob_skip: 'ಬಿಟ್ಟುಹೋಗಿ',
      ob_next: 'ಮುಂದೆ',
      ob_back: 'ಹಿಂದೆ',
      ob_start: 'ಪ್ರಾರಂಭಿಸಿ',
      ob_step_indicator: 'ಹಂತ {n} / 5',
      ob_steps: [
        { title: 'VAKSETU ಗೆ ಸ್ವಾಗತ', body: 'VAKSETU ಭಾರತೀಯ ನಾಗರಿಕರಿಗೆ — ವಿದ್ಯಾರ್ಥಿಗಳು, ರೈತರು, ಮಹಿಳೆಯರು, ಹಿರಿಯ ನಾಗರಿಕರು — ಅವರ ಹಕ್ಕುಗಳನ್ನು ಅರ್ಥ ಮಾಡಿಕೊಳ್ಳಲು ಮತ್ತು ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.' },
        { title: 'ನಾಗರಿಕ ಪ್ರದೇಶ ಆಯ್ಕೆಮಾಡಿ', body: 'ನಾಲ್ಕು ವರ್ಣರಂಜಿತ ವರ್ಗ ಕಾರ್ಡ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ. ನೀವು ಇದನ್ನು ಬಿಟ್ಟು ನೇರವಾಗಿ ಸಮಸ್ಯೆ ಹೇಳಬಹುದು.' },
        { title: 'ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ', body: 'ಕಿತ್ತಳೆ ಮೈಕ್ರೋಫೋನ್ ಬಟನ್ ಒತ್ತಿ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ. ಅಥವಾ ಟೆಕ್ಸ್ಟ್ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.' },
        { title: 'VAKSETU ಮಾಹಿತಿ ಹುಡುಕುತ್ತದೆ', body: 'VAKSETU ಸ್ಥಳೀಯ ನಾಗರಿಕ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಹುಡುಕಿ ನಿಮ್ಮ ಸಮಸ್ಯೆಗೆ ಸಂಬಂಧಿತ ಮಾಹಿತಿ ಹೊಂದಿಸುತ್ತದೆ.' },
        { title: 'ಪರಿಹಾರ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ', body: 'ಹಂತ-ಹಂತದ ಕಾರ್ಯ ಯೋಜನೆ ಓದಿ. ಅಗತ್ಯವಿದ್ದರೆ ಕಾಪಿ ಮಾಡಿ ಅಥವಾ ಹಂಚಿ.' }
      ]
    },
    'en-US': null // falls back to en-IN
  };

  // ─────────────────────────────────────────────
  // LANGUAGE STATE
  // ─────────────────────────────────────────────
  let currentLang = localStorage.getItem('vaksetu_lang') || 'en-IN';

  function getLang() {
    // Map en-US to en-IN translations
    if (!T[currentLang]) return T['en-IN'];
    return T[currentLang];
  }

  // ─────────────────────────────────────────────
  // DOM REFERENCES
  // ─────────────────────────────────────────────
  const serverStatus = document.getElementById('serverStatus');
  const serverStatusText = document.getElementById('serverStatusText');
  const taglineEl = document.querySelector('.tagline');
  const footerEl = document.querySelector('.app-footer p');

  const errorBanner = document.getElementById('errorBanner');
  const errorTitle = document.getElementById('errorTitle');
  const errorMessage = document.getElementById('errorMessage');
  const dismissErrorBtn = document.getElementById('dismissErrorBtn');

  const categoriesTitle = document.getElementById('categoriesTitle');
  const categoriesSubEl = document.querySelector('#categoriesTitle + p') || document.querySelector('.categories-card .section-subtitle');
  const autoCategoryBtn = document.getElementById('autoCategoryBtn');
  const categoryCards = Array.from(document.querySelectorAll('.cat-card'));
  const categoryHintEl = document.getElementById('categoryHint');

  const languageSelect = document.getElementById('languageSelect');
  const inputSectionTitle = document.getElementById('inputSectionTitle');
  const langPickerLabel = document.querySelector('.lang-picker span.sr-only') || document.querySelector('.lang-picker');

  const micButton = document.getElementById('micButton');
  const micStatus = document.getElementById('micStatus');
  const interimTranscriptEl = document.getElementById('interimTranscript');

  const requestInputLabel = document.querySelector('label[for="requestInput"]');
  const requestInput = document.getElementById('requestInput');
  const charCount = document.getElementById('charCount');

  const demosLabelEl = document.querySelector('.examples-label');
  const sampleButtons = Array.from(document.querySelectorAll('.chip-btn'));

  const resolveBtn = document.getElementById('resolveBtn');
  const clearBtn = document.getElementById('clearBtn');
  const loadingBar = document.getElementById('loadingBar');
  const loadingTextEl = loadingBar ? loadingBar.querySelector('span:not(.spinner)') : null;

  const resultsSection = document.getElementById('resultsSection');
  const disclaimerBanner = document.getElementById('disclaimerBanner');
  const disclaimerStrongEl = disclaimerBanner ? disclaimerBanner.querySelector('strong') : null;
  const disclaimerText = document.getElementById('disclaimerText');
  const resolvedCategoryBadge = document.getElementById('resolvedCategoryBadge');
  const problemSummaryTitle = document.getElementById('problemSummaryTitle');
  const authoritySummary = document.getElementById('authoritySummary');
  const copyBtn = document.getElementById('copyBtn');
  const shareBtn = document.getElementById('shareBtn');
  const shareFeedback = document.getElementById('shareFeedback');

  const followUpCard = document.getElementById('followUpCard');
  const followUpTitleEl = document.querySelector('#followUpCard .sub-title');
  const followUpSubEl = document.querySelector('#followUpCard .section-subtitle');
  const followUpFields = document.getElementById('followUpFields');
  const updatePlanBtn = document.getElementById('updatePlanBtn');

  const resolutionStepsTitle2Col = document.querySelector('.two-col-grid .card:first-child .sub-title');
  const requiredDocsTitle2Col = document.querySelector('.two-col-grid .card:last-child .sub-title');
  const grievanceTitleEl = document.getElementById('grievanceList')?.closest('.card')?.querySelector('.sub-title');
  const matchesTitleEl = document.querySelector('#matchedRecordsList')?.closest('.card')?.querySelector('.sub-title');
  const matchesSubEl = document.querySelector('#matchedRecordsList')?.closest('.card')?.querySelector('.section-subtitle');
  const linksTitleEl = document.querySelector('.links-card .sub-title');
  const linksSubEl = document.querySelector('.links-card .section-subtitle');

  const resolutionStepsList = document.getElementById('resolutionStepsList');
  const requiredDocsList = document.getElementById('requiredDocsList');
  const grievanceList = document.getElementById('grievanceList');
  const matchedRecordsList = document.getElementById('matchedRecordsList');
  const officialLinksList = document.getElementById('officialLinksList');

  // ─────────────────────────────────────────────
  // APP STATE
  // ─────────────────────────────────────────────
  let selectedCategory = 'auto';
  let followUpContext = {};
  let latestCopyableSummary = '';
  let latestProblemTitle = '';
  let latestResultData = null;
  let isListening = false;
  let hadSpeechError = false;
  let capturedSpeechInSession = false;
  let recognition = null;
  let copyResetTimer = null;

  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

  // ─────────────────────────────────────────────
  // APPLY LANGUAGE TO ENTIRE UI
  // ─────────────────────────────────────────────
  function applyLang() {
    const tr = getLang();
    document.documentElement.lang = currentLang.startsWith('en') ? 'en' : currentLang.split('-')[0];

    if (taglineEl) taglineEl.textContent = tr.tagline;
    if (footerEl) footerEl.textContent = tr.footerText;
    if (categoriesTitle) categoriesTitle.textContent = tr.step1Title;
    if (categoriesSubEl) categoriesSubEl.textContent = tr.step1Sub;
    if (autoCategoryBtn) autoCategoryBtn.textContent = tr.autoCatBtn;

    // Category cards
    const catMap = {
      student_services: { badge: tr.catA_badge, title: tr.catA_title, desc: tr.catA_desc },
      government_schemes: { badge: tr.catB_badge, title: tr.catB_title, desc: tr.catB_desc },
      civic_services: { badge: tr.catC_badge, title: tr.catC_title, desc: tr.catC_desc },
      public_infrastructure: { badge: tr.catD_badge, title: tr.catD_title, desc: tr.catD_desc }
    };
    categoryCards.forEach((card) => {
      const cat = card.dataset.category;
      const vals = catMap[cat];
      if (vals) {
        const badgeEl = card.querySelector('.cat-badge');
        const titleEl = card.querySelector('strong');
        const descEl = card.querySelector('.cat-desc');
        if (badgeEl) badgeEl.textContent = vals.badge;
        if (titleEl) titleEl.textContent = vals.title;
        if (descEl) descEl.textContent = vals.desc;
      }
    });

    if (inputSectionTitle) inputSectionTitle.textContent = tr.step2Title;
    if (langPickerLabel) langPickerLabel.textContent = tr.langLabel;
    if (languageSelect) languageSelect.setAttribute('aria-label', tr.langLabel);
    if (!isListening) {
      if (micStatus) micStatus.textContent = tr.micTap;
    }
    if (requestInputLabel) requestInputLabel.textContent = tr.inputLabel;
    updatePlaceholder();
    if (demosLabelEl) demosLabelEl.textContent = tr.demosLabel;

    // Sample chips
    const chipData = [
      { idx: 0, key: 'demo1' },
      { idx: 1, key: 'demo2' },
      { idx: 2, key: 'demo3' },
      { idx: 3, key: 'demo4' }
    ];
    chipData.forEach(({ idx, key }) => {
      if (sampleButtons[idx]) sampleButtons[idx].textContent = tr[key];
    });

    if (resolveBtn) resolveBtn.textContent = tr.resolveBtn;
    if (clearBtn) clearBtn.textContent = tr.clearBtn;
    if (loadingTextEl) loadingTextEl.textContent = tr.loadingText;
    if (dismissErrorBtn) dismissErrorBtn.setAttribute('aria-label', tr.errorDismiss);

    // Results section static text
    if (copyBtn) copyBtn.textContent = copyBtn.classList.contains('copied') ? tr.copiedBtn : tr.copyBtn;
    if (shareBtn) shareBtn.textContent = tr.shareBtn;
    if (updatePlanBtn) updatePlanBtn.textContent = tr.updatePlanBtn;
    if (followUpTitleEl) followUpTitleEl.textContent = tr.followUpTitle;
    if (followUpSubEl) followUpSubEl.textContent = tr.followUpSub;
    if (disclaimerStrongEl) disclaimerStrongEl.textContent = tr.resultDataNotice;
    if (resolutionStepsTitle2Col) resolutionStepsTitle2Col.textContent = tr.resolutionStepsTitle;
    if (requiredDocsTitle2Col) requiredDocsTitle2Col.textContent = tr.requiredDocsTitle;
    if (grievanceTitleEl) grievanceTitleEl.textContent = tr.grievanceTitle;
    if (matchesTitleEl) matchesTitleEl.textContent = tr.matchesTitle;
    if (matchesSubEl) matchesSubEl.textContent = tr.matchesSub;
    if (linksTitleEl) linksTitleEl.textContent = tr.linksTitle;
    if (linksSubEl) linksSubEl.textContent = tr.linksSub;

    if (latestResultData && !resultsSection.classList.contains('hidden')) {
      renderResolution(latestResultData, true);
    }

    // Server status
    if (serverStatus.classList.contains('status-online')) {
      serverStatusText.textContent = tr.serverReady;
    } else if (serverStatus.classList.contains('status-offline')) {
      serverStatusText.textContent = tr.serverOffline;
    } else {
      serverStatusText.textContent = tr.serverChecking;
    }

    // Category hint
    updateCategoryHint();
  }

  function updatePlaceholder() {
    const tr = getLang();
    const key = `placeholder_${selectedCategory}`;
    requestInput.placeholder = tr[key] || tr.placeholder_auto;
  }

  function updateCategoryHint() {
    if (!categoryHintEl) return;
    const tr = getLang();
    if (selectedCategory === 'auto') {
      categoryHintEl.textContent = '';
      categoryHintEl.classList.add('hidden');
    } else {
      const hintKey = `catHint_${selectedCategory}`;
      categoryHintEl.textContent = tr[hintKey] || '';
      categoryHintEl.classList.remove('hidden');
    }
  }

  // ─────────────────────────────────────────────
  // ONBOARDING WALKTHROUGH
  // ─────────────────────────────────────────────
  const ONBOARD_KEY = 'vaksetu_onboarded';
  let obStep = 0;
  let obOverlay = null;

  function buildOnboarding() {
    if (obOverlay) return;

    obOverlay = document.createElement('div');
    obOverlay.id = 'obOverlay';
    obOverlay.setAttribute('role', 'dialog');
    obOverlay.setAttribute('aria-modal', 'true');
    obOverlay.setAttribute('aria-label', 'Welcome walkthrough');
    obOverlay.innerHTML = `
      <div class="ob-backdrop"></div>
      <div class="ob-modal">
        <div class="ob-header">
          <span class="ob-logo">V</span>
          <button class="ob-skip-btn" id="obSkipBtn" type="button"></button>
        </div>
        <div class="ob-step-icons">
          <div class="ob-step-icon-wrap" id="obIconWrap">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="ob-icon">
              <circle cx="24" cy="24" r="22" fill="#fff4ed" stroke="#d95d24" stroke-width="2"/>
              <text x="24" y="31" text-anchor="middle" font-size="22" fill="#d95d24" font-weight="bold" id="obIconChar">🏛</text>
            </svg>
          </div>
        </div>
        <div id="obTitle" class="ob-title"></div>
        <div id="obBody" class="ob-body"></div>
        <div class="ob-dots" id="obDots"></div>
        <div class="ob-indicator" id="obIndicator"></div>
        <div class="ob-actions">
          <button class="ob-back-btn btn btn-secondary" id="obBackBtn" type="button"></button>
          <button class="ob-next-btn btn btn-primary" id="obNextBtn" type="button"></button>
        </div>
      </div>`;
    document.body.appendChild(obOverlay);

    document.getElementById('obSkipBtn').addEventListener('click', closeOnboarding);
    document.getElementById('obBackBtn').addEventListener('click', obPrev);
    document.getElementById('obNextBtn').addEventListener('click', obNext);
    document.querySelector('.ob-backdrop').addEventListener('click', closeOnboarding);
  }

  const OB_ICONS = ['🏛', '🗂', '🎙', '🔍', '✅'];

  function renderOBStep() {
    const tr = getLang();
    const step = tr.ob_steps[obStep];
    const total = 5;

    document.getElementById('obSkipBtn').textContent = tr.ob_skip;
    document.getElementById('obTitle').textContent = step.title;
    document.getElementById('obBody').textContent = step.body;
    document.getElementById('obIndicator').textContent = tr.ob_step_indicator.replace('{n}', obStep + 1);

    const iconChar = document.getElementById('obIconChar');
    if (iconChar) iconChar.textContent = OB_ICONS[obStep];

    // Dots
    const dotsEl = document.getElementById('obDots');
    dotsEl.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.className = 'ob-dot' + (i === obStep ? ' ob-dot-active' : '');
      dotsEl.appendChild(dot);
    }

    const backBtn = document.getElementById('obBackBtn');
    const nextBtn = document.getElementById('obNextBtn');
    backBtn.textContent = tr.ob_back;
    nextBtn.textContent = obStep === total - 1 ? tr.ob_start : tr.ob_next;
    backBtn.style.visibility = obStep === 0 ? 'hidden' : 'visible';
  }

  function obNext() {
    if (obStep < 4) {
      obStep++;
      renderOBStep();
    } else {
      closeOnboarding();
    }
  }

  function obPrev() {
    if (obStep > 0) {
      obStep--;
      renderOBStep();
    }
  }

  function closeOnboarding() {
    if (obOverlay) {
      obOverlay.classList.add('ob-closing');
      setTimeout(() => {
        if (obOverlay && obOverlay.parentNode) {
          obOverlay.parentNode.removeChild(obOverlay);
        }
        obOverlay = null;
      }, 280);
    }
    localStorage.setItem(ONBOARD_KEY, '1');
  }

  function maybeShowOnboarding() {
    if (!localStorage.getItem(ONBOARD_KEY)) {
      obStep = 0;
      buildOnboarding();
      renderOBStep();
    }
  }

  // ─────────────────────────────────────────────
  // ERROR HANDLING
  // ─────────────────────────────────────────────
  function showError(title, message) {
    errorTitle.textContent = title;
    errorMessage.textContent = message;
    errorBanner.classList.remove('hidden');
  }

  function clearError() {
    errorBanner.classList.add('hidden');
    errorMessage.textContent = '';
  }

  function mapSpeechError(code) {
    const tr = getLang();
    switch (code) {
      case 'not-allowed':
      case 'service-not-allowed':
        return { title: tr.micErr_notAllowed_title, message: tr.micErr_notAllowed_msg };
      case 'audio-capture':
        return { title: tr.micErr_noDevice_title, message: tr.micErr_noDevice_msg };
      case 'no-speech':
        return { title: tr.micErr_noSpeech_title, message: tr.micErr_noSpeech_msg };
      case 'network':
        return { title: tr.micErr_network_title, message: tr.micErr_network_msg };
      case 'language-not-supported':
        return { title: tr.micErr_lang_title, message: tr.micErr_lang_msg };
      case 'aborted':
        return null;
      default:
        return { title: tr.micErr_generic_title, message: tr.micErr_generic_msg };
    }
  }

  // ─────────────────────────────────────────────
  // SERVER HEALTH
  // ─────────────────────────────────────────────
  async function checkBackendHealth() {
    const tr = getLang();
    try {
      const response = await fetch('/api/health', { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data && data.ok) {
        serverStatus.className = 'status-pill status-online';
        serverStatusText.textContent = tr.serverReady;
        return;
      }
      throw new Error('Unexpected health response');
    } catch {
      serverStatus.className = 'status-pill status-offline';
      serverStatusText.textContent = tr.serverOffline;
      showError(tr.errTitle_server, tr.errMsg_server);
    }
  }

  // ─────────────────────────────────────────────
  // CATEGORY SELECTION (functional)
  // ─────────────────────────────────────────────
  function updateCharCount() {
    const len = requestInput.value.length;
    charCount.textContent = `${len} / ${MAX_CHARS}`;
  }

  function setCategory(categoryId) {
    selectedCategory = categoryId || 'auto';
    categoryCards.forEach((card) => {
      const active = card.dataset.category === selectedCategory;
      card.classList.toggle('active', active);
      card.setAttribute('aria-checked', String(active));
    });
    autoCategoryBtn.classList.toggle('hidden', selectedCategory === 'auto');

    // Update placeholder and hint to reflect the selected category
    updatePlaceholder();
    updateCategoryHint();
  }

  // ─────────────────────────────────────────────
  // SPEECH RECOGNITION
  // ─────────────────────────────────────────────
  function setListeningState(listening) {
    const tr = getLang();
    isListening = listening;
    micButton.classList.toggle('listening', listening);
    micButton.setAttribute('aria-pressed', String(listening));
    micButton.setAttribute('aria-label', listening ? tr.micListening : tr.micTap);
    micStatus.textContent = listening ? tr.micListening : tr.micTap;

    if (!listening) {
      interimTranscriptEl.textContent = '';
      interimTranscriptEl.classList.add('hidden');
    }
  }

  function setupSpeechRecognition() {
    const tr = getLang();
    if (!SpeechRecognitionAPI) {
      micButton.disabled = true;
      micStatus.textContent = tr.micUnavailable;
      return;
    }

    recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      clearError();
      hadSpeechError = false;
      capturedSpeechInSession = false;
      setListeningState(true);
    };

    recognition.onresult = (event) => {
      const tr = getLang();
      let interim = '';
      let finalChunk = '';

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalChunk += transcript;
        } else {
          interim += transcript;
        }
      }

      if (interim.trim()) {
        interimTranscriptEl.textContent = `${tr.hearingPrefix} "${interim.trim()}"`;
        interimTranscriptEl.classList.remove('hidden');
      } else {
        interimTranscriptEl.textContent = '';
        interimTranscriptEl.classList.add('hidden');
      }

      if (finalChunk.trim()) {
        capturedSpeechInSession = true;
        const existing = requestInput.value.trim();
        const combined = existing ? `${existing} ${finalChunk.trim()}` : finalChunk.trim();
        requestInput.value = combined.slice(0, MAX_CHARS);
        updateCharCount();
      }
    };

    recognition.onerror = (event) => {
      const mapped = mapSpeechError(event.error);
      hadSpeechError = true;
      setListeningState(false);
      if (mapped) {
        showError(mapped.title, mapped.message);
        requestInput.focus();
      }
    };

    recognition.onend = () => {
      const tr = getLang();
      setListeningState(false);
      if (!hadSpeechError && capturedSpeechInSession && requestInput.value.trim()) {
        micStatus.textContent = tr.micCaptured;
      }
    };
  }

  function toggleMicrophone() {
    const tr = getLang();
    if (!recognition) {
      showError(tr.micErr_noAPI_title, tr.micErr_noAPI_msg);
      requestInput.focus();
      return;
    }

    if (isListening) {
      recognition.stop();
      return;
    }

    clearError();
    recognition.lang = currentLang;
    try {
      recognition.start();
    } catch {
      setListeningState(false);
      showError(tr.micErr_start_title, tr.micErr_start_msg);
    }
  }

  // ─────────────────────────────────────────────
  // RENDER RESULTS
  // ─────────────────────────────────────────────
  function renderList(container, items) {
    const tr = getLang();
    container.innerHTML = '';
    if (!Array.isArray(items) || items.length === 0) {
      const li = document.createElement('li');
      li.textContent = tr.noItems;
      container.appendChild(li);
      return;
    }
    items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      container.appendChild(li);
    });
  }

  function renderFollowUpQuestions(questions) {
    followUpFields.innerHTML = '';
    if (!Array.isArray(questions) || questions.length === 0) {
      followUpCard.classList.add('hidden');
      return;
    }

    questions.forEach((q) => {
      const wrap = document.createElement('div');
      wrap.className = 'followup-item';
      const label = document.createElement('label');
      label.setAttribute('for', `followup-${q.id}`);
      label.textContent = q.label;
      const input = document.createElement('input');
      input.type = 'text';
      input.id = `followup-${q.id}`;
      input.className = 'followup-input';
      input.dataset.contextKey = q.id;
      input.placeholder = q.placeholder || '';
      input.value = followUpContext[q.id] || '';
      wrap.appendChild(label);
      wrap.appendChild(input);
      followUpFields.appendChild(wrap);
    });

    followUpCard.classList.remove('hidden');
  }

  function renderMatchedRecords(records) {
    const tr = getLang();
    matchedRecordsList.innerHTML = '';
    if (!Array.isArray(records) || records.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'section-subtitle';
      empty.textContent = tr.noMatches;
      matchedRecordsList.appendChild(empty);
      return;
    }

    records.forEach((rec) => {
      const card = document.createElement('article');
      card.className = 'match-item';

      const top = document.createElement('div');
      top.className = 'match-top';
      const title = document.createElement('h4');
      title.textContent = rec.title;
      const pill = document.createElement('span');
      pill.className = 'demo-pill';
      pill.textContent = rec.dataLabel || 'Demonstration Data';
      top.appendChild(title);
      top.appendChild(pill);

      const meta = document.createElement('p');
      meta.className = 'match-meta';
      meta.textContent = `${tr.deptLabel} ${rec.department} | ${tr.coverageLabel} ${rec.state}`;

      const details = document.createElement('div');
      details.className = 'match-details';

      if (Array.isArray(rec.eligibility) && rec.eligibility.length > 0) {
        const h = document.createElement('strong');
        h.textContent = tr.eligibilityHeading;
        const ul = document.createElement('ul');
        rec.eligibility.forEach((e) => {
          const li = document.createElement('li');
          li.textContent = e;
          ul.appendChild(li);
        });
        details.appendChild(h);
        details.appendChild(ul);
      }

      if (Array.isArray(rec.commonRejectionReasons) && rec.commonRejectionReasons.length > 0) {
        const h = document.createElement('strong');
        h.textContent = tr.rejectionHeading;
        const ul = document.createElement('ul');
        rec.commonRejectionReasons.forEach((r) => {
          const li = document.createElement('li');
          li.textContent = r;
          ul.appendChild(li);
        });
        details.appendChild(h);
        details.appendChild(ul);
      }

      if (Array.isArray(rec.localAuthorityExamples) && rec.localAuthorityExamples.length > 0) {
        const h = document.createElement('strong');
        h.textContent = tr.localAuthHeading;
        const ul = document.createElement('ul');
        rec.localAuthorityExamples.forEach((ex) => {
          const li = document.createElement('li');
          li.textContent = ex;
          ul.appendChild(li);
        });
        details.appendChild(h);
        details.appendChild(ul);
      }

      card.appendChild(top);
      card.appendChild(meta);
      card.appendChild(details);
      matchedRecordsList.appendChild(card);
    });
  }

  function renderOfficialLinks(links) {
    const tr = getLang();
    officialLinksList.innerHTML = '';
    if (!Array.isArray(links) || links.length === 0) {
      const p = document.createElement('p');
      p.className = 'section-subtitle';
      p.textContent = tr.noLinks;
      officialLinksList.appendChild(p);
      return;
    }

    links.forEach((lnk) => {
      const a = document.createElement('a');
      a.className = 'portal-link';
      a.href = lnk.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const tag = document.createElement('span');
      tag.className = 'verified-tag';
      tag.textContent = lnk.verified ? tr.verifiedPortal : tr.refLink;

      const labelEl = document.createElement('span');
      labelEl.textContent = lnk.label;

      const urlText = document.createElement('span');
      urlText.className = 'portal-url';
      urlText.textContent = lnk.url;

      a.appendChild(tag);
      a.appendChild(labelEl);
      a.appendChild(urlText);
      officialLinksList.appendChild(a);
    });
  }

  function renderResolution(data, skipScroll = false) {
    const tr = getLang();
    latestResultData = data;
    if (disclaimerText) disclaimerText.textContent = data.disclaimer || '';
    const catBadgeMap = {
      student_services: tr.catA_badge,
      government_schemes: tr.catB_badge,
      civic_services: tr.catC_badge,
      public_infrastructure: tr.catD_badge
    };
    if (resolvedCategoryBadge) {
      resolvedCategoryBadge.textContent = catBadgeMap[data.problem?.categoryId] || data.problem?.categoryName || 'Civic Assistance';
    }
    latestProblemTitle = data.problem?.summary || tr.problemIdentified;
    if (problemSummaryTitle) problemSummaryTitle.textContent = latestProblemTitle;
    if (authoritySummary) authoritySummary.textContent = `${tr.resultAuthority} ${data.resolutionPlan?.authoritySummary || ''}`;

    latestCopyableSummary = data.copyableSummary || '';
    if (shareFeedback) shareFeedback.classList.add('hidden');
    resetCopyButton();

    renderFollowUpQuestions(data.followUpQuestions || []);
    renderList(resolutionStepsList, data.resolutionPlan?.steps || []);
    renderList(requiredDocsList, data.resolutionPlan?.requiredDocuments || []);
    renderList(grievanceList, data.resolutionPlan?.grievanceEscalation || []);
    renderMatchedRecords(data.matchedRecords || []);
    renderOfficialLinks(data.resolutionPlan?.officialLinks || []);

    resultsSection.classList.remove('hidden');
    if (!skipScroll) {
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // ─────────────────────────────────────────────
  // RESOLVE PROBLEM (CORE API CALL)
  // ─────────────────────────────────────────────
  async function resolveProblem(useFollowUpInputs = false) {
    const tr = getLang();
    clearError();

    if (isListening && recognition) recognition.stop();

    const text = requestInput.value.trim();
    if (!text) {
      showError(tr.errTitle_empty, tr.errMsg_empty);
      requestInput.focus();
      return;
    }

    if (text.length > MAX_CHARS) {
      showError(tr.errTitle_long, tr.errMsg_long);
      return;
    }

    if (useFollowUpInputs) {
      Array.from(followUpFields.querySelectorAll('.followup-input')).forEach((inp) => {
        const key = inp.dataset.contextKey;
        const val = inp.value.trim();
        if (key && val) followUpContext[key] = val;
      });
    } else {
      followUpContext = {};
    }

    resolveBtn.disabled = true;
    updatePlanBtn.disabled = true;
    resolveBtn.textContent = tr.loadingText.split('&')[0].trim() || tr.resolveBtn;
    loadingBar.classList.remove('hidden');

    try {
      const response = await fetch('/api/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          category: selectedCategory,
          context: followUpContext,
          language: currentLang
        })
      });

      let data = null;
      try { data = await response.json(); } catch { throw new Error('Server returned an unreadable response.'); }

      if (!response.ok || !data || !data.ok) {
        showError(tr.errTitle_resolve, (data && data.error) ? data.error : `Server error (${response.status}).`);
        return;
      }

      renderResolution(data);
    } catch (err) {
      showError(tr.errTitle_connect,
        err && err.message && err.message !== 'Failed to fetch'
          ? err.message
          : tr.errMsg_connect
      );
    } finally {
      resolveBtn.disabled = false;
      updatePlanBtn.disabled = false;
      resolveBtn.textContent = getLang().resolveBtn;
      loadingBar.classList.add('hidden');
    }
  }

  // ─────────────────────────────────────────────
  // COPY / SHARE
  // ─────────────────────────────────────────────
  function resetCopyButton() {
    if (copyResetTimer) { clearTimeout(copyResetTimer); copyResetTimer = null; }
    if (copyBtn) { copyBtn.textContent = getLang().copyBtn; copyBtn.classList.remove('copied'); }
  }

  async function writeClipboardText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch {}
    }
    try {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.cssText = 'position:fixed;opacity:0;';
      document.body.appendChild(temp);
      temp.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(temp);
      return ok;
    } catch { return false; }
  }

  async function copyPlan() {
    const tr = getLang();
    if (!latestCopyableSummary) { showError(tr.errTitle_copy, tr.errMsg_copy); return; }
    const copied = await writeClipboardText(latestCopyableSummary);
    if (copied) {
      clearError();
      copyBtn.textContent = tr.copiedBtn;
      copyBtn.classList.add('copied');
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(resetCopyButton, 2500);
    } else {
      showError(tr.errTitle_copyFail, tr.errMsg_copyFail);
    }
  }

  async function sharePlan() {
    const tr = getLang();
    if (!latestCopyableSummary) { showError(tr.errTitle_share, tr.errMsg_share); return; }

    if (navigator.share) {
      try {
        await navigator.share({ title: `VAKSETU: ${latestProblemTitle}`, text: latestCopyableSummary });
        shareFeedback.textContent = tr.sharedMsg;
        shareFeedback.classList.remove('hidden');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const copied = await writeClipboardText(latestCopyableSummary);
    if (copied) {
      shareFeedback.textContent = tr.shareClipMsg;
      shareFeedback.classList.remove('hidden');
    } else {
      showError(tr.errTitle_shareUnavail, tr.errMsg_shareUnavail);
    }
  }

  // ─────────────────────────────────────────────
  // CLEAR
  // ─────────────────────────────────────────────
  function clearAll() {
    if (isListening && recognition) recognition.stop();
    clearError();
    setCategory('auto');
    followUpContext = {};
    latestCopyableSummary = '';
    latestResultData = null;
    requestInput.value = '';
    updateCharCount();
    resultsSection.classList.add('hidden');
    followUpCard.classList.add('hidden');
    if (shareFeedback) shareFeedback.classList.add('hidden');
    resetCopyButton();
    requestInput.focus();
  }

  // ─────────────────────────────────────────────
  // EVENT LISTENERS
  // ─────────────────────────────────────────────
  dismissErrorBtn.addEventListener('click', clearError);
  micButton.addEventListener('click', toggleMicrophone);
  requestInput.addEventListener('input', updateCharCount);
  resolveBtn.addEventListener('click', () => resolveProblem(false));
  updatePlanBtn.addEventListener('click', () => resolveProblem(true));
  clearBtn.addEventListener('click', clearAll);
  copyBtn.addEventListener('click', copyPlan);
  shareBtn.addEventListener('click', sharePlan);

  autoCategoryBtn.addEventListener('click', () => setCategory('auto'));

  categoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      if (selectedCategory === cat) {
        setCategory('auto');
      } else {
        setCategory(cat);
      }
    });
  });

  sampleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      clearError();
      if (btn.dataset.category) setCategory(btn.dataset.category);
      requestInput.value = btn.dataset.sample || '';
      updateCharCount();
      requestInput.focus();
    });
  });

  requestInput.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      resolveProblem(false);
    }
  });

  languageSelect.addEventListener('change', () => {
    currentLang = languageSelect.value;
    localStorage.setItem('vaksetu_lang', currentLang);
    // Update recognition language immediately if active
    if (recognition && !isListening) {
      recognition.lang = currentLang;
    }
    applyLang();
    // If onboarding is open, re-render it in new language
    if (obOverlay) renderOBStep();
  });

  // ─────────────────────────────────────────────
  // INIT
  // ─────────────────────────────────────────────
  // Restore previously saved language
  languageSelect.value = currentLang;

  updateCharCount();
  setupSpeechRecognition();
  applyLang();         // Apply language on startup before health check
  checkBackendHealth();
  maybeShowOnboarding();
})();
