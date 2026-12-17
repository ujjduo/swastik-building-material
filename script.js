(() => {
  "use strict";

  const WHATSAPP_NUMBER = "919415353504";

  const i18n = {
    en: {
      topAddress: "Nuwavan Chauraha, Tikri Rd, Dafi, Varanasi (UP 221011)",
      topWholesale: "Wholesale & Retail Supplier",
      shopName: "Swastik Building Material",
      shopTagline: "Cement • Saria • Gitti • Balu",
      navAbout: "Our Shop",
      navProducts: "Products",
      navGallery: "Shop Photos",
      navVisit: "Visit & Map",
      btnWhatsapp: "WhatsApp Us",
      btnCallNow: "Call 91707 59507",
      heroBadgeDealer: "Authorised Tata Tiscon & Cement Dealer",
      heroRating: "4.0 ★ (32 Google Reviews)",
      heroTitle: "Strong Foundations Start at Swastik Building Material",
      heroLead:
        "Your trusted wholesale and retail building material hub at Nuwavan Chauraha, Tikri Road, Dafi, Varanasi. Genuine Tata Tiscon 550 SD saria, Superlinks rings, leading cement brands, clean gitti, and river balu — delivered straight to your site.",
      heroBtnCatalog: "Explore Product Catalog",
      heroBtnEnquire: "Enquire on WhatsApp",
      heroBtnDirections: "Get Directions",
      vcLocationLabel: "Location",
      vcLocationValue: "Nuwavan Chauraha, Dafi, Varanasi",
      vcSupplyLabel: "Supply Mode",
      vcSupplyValue: "Wholesale & Retail + Site Delivery",
      vcPhoneLabel: "Call & WhatsApp",
      heroPhotoBadge: "Real Shopfront • Dec 2025",
      heroPhotoCaption:
        "Main showroom & loading point on Tikri Road with Tata Tiscon 550 SD delivery trolley.",
      miniCardSaria: "Dedicated Saria Godown",
      miniCardFleet: "Own Fleet Dispatch",
      brandsTitle: "Authentic Stock Available:",
      aboutEyebrow: "About Our Shop",
      aboutTitle: "Built on Honest Weight, Genuine Brands & Timely Delivery",
      aboutDesc:
        "Whether you are constructing a family home in Dafi, BHU-Lanka, or Tikri, or managing a multi-floor contractor project, Swastik Building Material keeps every essential structural material ready under one roof.",
      aboutOfficeTag: "Customer Desk & Authorised Certificates",
      aboutYardTag: "Mechanical Loader & Clean Sand Yard",
      pillar1Title: "Authorised Brand Assurance",
      pillar1Desc:
        "Certified retailer and stockist for Tata Tiscon 550 SD, ACC Cement, MP Birla Cement (Samrat, Rakshak, Ultimate), UltraTech, Prism Champion Plus, and Saluja Gold TMT.",
      pillar2Title: "Covered Dry Storage & Ready Stock",
      pillar2Desc:
        "Dedicated covered bays keep cement bags moisture-free and TMT saria organized by diameter alongside ready-made Tata Tiscon Superlinks (stirrup rings).",
      pillar3Title: "Own Tractor-Trolley & Mini-Truck Fleet",
      pillar3Desc:
        "From a few cement bags for repairs to full trolley loads of balu, gitti, and saria for roof casting (chhat), our own vehicles and loader ensure fast site dispatch.",
      pillar4Title: "Transparent Guidance, Zero Guesswork",
      pillar4Desc:
        "Walk into our Nuwavan Chauraha counter to inspect bar gauges, cement grades, and aggregate samples in person before placing your order on site.",
      catalogEyebrow: "Interactive Product Catalog",
      catalogTitle: "Explore Our Construction Materials",
      catalogDesc:
        "Browse product grades, sizes, and construction applications. No prices or online checkout — tap any product to check specifications or send a direct inquiry.",
      searchLabel: "Search products or brands",
      searchPlaceholder: "Search Tata Tiscon, 12mm, ACC, Gitti, Balu...",
      catAll: "All Materials",
      catSaria: "TMT Saria & Rings",
      catCement: "Cement",
      catGitti: "Gitti (Aggregates)",
      catBalu: "Balu (Sand)",
      spotlightTag: "Featured Tata Construction Line",
      spotlightTitle: "TATA TISCON 550 SD & Superlinks Interactive Spec Guide",
      spotlightDesc:
        "Select a bar diameter below to view its standard structural role, section weight, and bundle length — then enquire directly with our counter.",
      diaRings: "Superlinks (Rings)",
      specUseLabel: "Primary Application",
      specWeightLabel: "Standard Unit Weight",
      specFeatureLabel: "Key Strength",
      btnEnquireItem: "Enquire on WhatsApp",
      btnQuickEnquiry: "Send Requirement Note",
      catalogEmpty: 'No matching material found. Clear your search or select "All Materials".',
      galEyebrow: "Google Maps Shop Photos",
      galTitle: "Inside Our Nuwavan Chauraha Showroom & Yards",
      galDesc:
        "Real photographs uploaded to our Google Maps listing — showing our sales counter, covered cement bays, Tata Tiscon saria godowns, sand yard, and delivery vehicles.",
      galAll: "All Photos (9)",
      galShop: "Showroom & Counter",
      galSaria: "Saria Godown",
      galYard: "Cement & Balu Yard",
      galFleet: "Delivery Fleet",
      visitEyebrow: "Visit Our Shop",
      visitTitle: "Nuwavan Chauraha, Tikri Road, Dafi, Varanasi",
      visitDesc:
        "Conveniently situated at Nuwavan Chauraha (Dafi) for quick loading and dispatch across Varanasi, BHU, Lanka, Bypass, and nearby villages.",
      contactAddressLabel: "Address",
      contactAddressVal: "Nuwavan Chauraha, Tikri Rd, Dafi, Varanasi, Uttar Pradesh 221011",
      contactPhoneLabel: "Phone & WhatsApp",
      contactPhoneSub: "Call or WhatsApp for stock availability & site delivery",
      contactHoursLabel: "Shop Timings",
      dayMon: "Monday",
      dayTue: "Tuesday",
      dayWed: "Wednesday",
      dayThu: "Thursday",
      dayFriSun: "Friday – Sunday",
      btnOpenMaps: "Open in Google Maps",
      btnCopyCard: "Copy Shop Visiting Card",
      copiedFeedback: "Visiting card details copied!",
      mapCaption: "Swastik Building Material • Nuwavan Chauraha, Tikri Rd, Dafi, Varanasi",
      mapPinSub: "4.0 ★ • Open Live Pin in Google Maps ↗",
      mapFullLink: "View Reviews & Photos on Google →",
      footerTag:
        "Swastik Building Material — Wholesale & Retail Supplier of Cement, Saria, Gitti & Balu (Dafi, Varanasi)",
      stickyCall: "Call Shop",
      stickyWhatsapp: "WhatsApp",
      stickyMap: "Directions",
      modalEyebrow: "Direct Shop Inquiry",
      modalTitle: "Send Your Material Requirement",
      modalSub:
        "No online cart or payment — share what you need and send directly on WhatsApp to our Nuwavan Chauraha counter.",
      modalProductLabel: "Selected Product",
      modalQtyLabel: "Approximate Quantity / Requirement",
      modalQtyPlaceholder: "e.g., 50 bags cement / 10 bundles 12mm saria",
      modalSiteLabel: "Delivery Site / Area",
      modalSitePlaceholder: "e.g., Dafi / Lanka / Tikri / Ramnagar",
      modalSubmit: "Open Inquiry in WhatsApp",
    },
    hi: {
      topAddress: "नुआंव चौराहा, टिकरी रोड, डफी, वाराणसी (उ.प्र. 221011)",
      topWholesale: "थोक एवं फुटकर विक्रेता",
      shopName: "स्वास्तिक बिल्डिंग मैटेरियल",
      shopTagline: "सीमेंट • सरिया • गिट्टी • बालू",
      navAbout: "हमारी दुकान",
      navProducts: "उत्पाद सूची",
      navGallery: "दुकान की तस्वीरें",
      navVisit: "पता व मैप",
      btnWhatsapp: "व्हाट्सऐप करें",
      btnCallNow: "कॉल करें 91707 59507",
      heroBadgeDealer: "अधिकृत टाटा टिस्कॉन एवं सीमेंट विक्रेता",
      heroRating: "4.0 ★ (32 गूगल रिव्यू)",
      heroTitle: "मज़बूत निर्माण की शुरुआत — स्वास्तिक बिल्डिंग मैटेरियल",
      heroLead:
        "नुआंव चौराहा, टिकरी रोड, डफी, वाराणसी में सीमेंट, सरिया, गिट्टी और बालू का भरोसेमंद थोक व फुटकर केंद्र। असली टाटा टिस्कॉन 550 SD सरिया, सुपरलिंक्स रिंग, प्रमुख सीमेंट ब्रांड और साफ गिट्टी-बालू सीधे आपकी साइट तक।",
      heroBtnCatalog: "उत्पाद सूची देखें",
      heroBtnEnquire: "व्हाट्सऐप पर पूछें",
      heroBtnDirections: "रास्ता देखें (मैप)",
      vcLocationLabel: "स्थान",
      vcLocationValue: "नुआंव चौराहा, डफी, वाराणसी",
      vcSupplyLabel: "आपूर्ति सेवा",
      vcSupplyValue: "थोक व फुटकर + साइट डिलीवरी",
      vcPhoneLabel: "कॉल व व्हाट्सऐप",
      heroPhotoBadge: "असली दुकान • दिसंबर 2025",
      heroPhotoCaption:
        "टिकरी रोड स्थित मुख्य शोरूम व टाटा टिस्कॉन 550 SD ट्रैक्टर-ट्रॉली लोडिंग पॉइंट।",
      miniCardSaria: "अलग सरिया गोदाम",
      miniCardFleet: "स्वयं के वाहन से डिलीवरी",
      brandsTitle: "हमारे पास उपलब्ध प्रमुख ब्रांड:",
      aboutEyebrow: "हमारी दुकान के बारे में",
      aboutTitle: "सही तौल, असली ब्रांड और समय पर डिलीवरी का भरोसा",
      aboutDesc:
        "चाहे आप डफी, बीएचयू-लंका या टिकरी में अपना घर बनवा रहे हों या ठेकेदारी प्रोजेक्ट चला रहे हों — स्वास्तिक बिल्डिंग मैटेरियल में हर ज़रूरी निर्माण सामग्री एक ही छत के नीचे तैयार मिलती है।",
      aboutOfficeTag: "ग्राहक काउंटर व अधिकृत प्रमाणपत्र",
      aboutYardTag: "मैकेनिकल लोडर व साफ बालू यार्ड",
      pillar1Title: "अधिकृत ब्रांड की गारंटी",
      pillar1Desc:
        "टाटा टिस्कॉन 550 SD, ACC सीमेंट, MP बिड़ला सीमेंट (सम्राट, रक्षक, अल्टीमेट), अल्ट्राटेक, प्रिज़्म चैंपियन प्लस और सलूजा गोल्ड TMT के प्रमाणित विक्रेता।",
      pillar2Title: "सूखा गोदाम व तैयार स्टॉक",
      pillar2Desc:
        "बंद शेड में नमी-मुक्त सीमेंट स्टॉक तथा हर मोटाई का सरिया व तैयार टाटा टिस्कॉन सुपरलिंक्स (रिंग) हमेशा उपलब्ध रहते हैं।",
      pillar3Title: "स्वयं का ट्रैक्टर-ट्रॉली व मिनी-ट्रक बेड़ा",
      pillar3Desc:
        "मरम्मत के लिए कुछ बोरी सीमेंट हो या छत ढलाई के लिए पूरी ट्रॉली बालू, गिट्टी और सरिया — हमारे अपने वाहन और लोडर तेज़ डिलीवरी सुनिश्चित करते हैं।",
      pillar4Title: "पूरी पारदर्शिता और सही सलाह",
      pillar4Desc:
        "ऑर्डर देने से पहले नुआंव चौराहा काउंटर पर आकर स्वयं सरिया का गेज, सीमेंट ब्रांड और गिट्टी-बालू का सैंपल जांच सकते हैं।",
      catalogEyebrow: "इंटरैक्टिव उत्पाद सूची",
      catalogTitle: "हमारी निर्माण सामग्री देखें",
      catalogDesc:
        "सभी उत्पादों के ग्रेड, साइज़ और उपयोग की जानकारी देखें। यहाँ कोई मूल्य या ऑनलाइन कार्ट नहीं है — जानकारी के लिए उत्पाद चुनें और सीधे संपर्क करें।",
      searchLabel: "उत्पाद या ब्रांड खोजें",
      searchPlaceholder: "खोजें: टाटा टिस्कॉन, 12mm, ACC, गिट्टी, बालू...",
      catAll: "सभी सामग्री",
      catSaria: "TMT सरिया व रिंग",
      catCement: "सीमेंट",
      catGitti: "गिट्टी (एग्रीगेट)",
      catBalu: "बालू (रेत)",
      spotlightTag: "प्रमुख टाटा निर्माण श्रृंखला",
      spotlightTitle: "TATA TISCON 550 SD व सुपरलिंक्स स्पेसिफिकेशन गाइड",
      spotlightDesc:
        "सरिया की मोटाई (mm) चुनकर उसका उपयोग, प्रति मीटर वजन और बंडल विवरण देखें — और सीधे काउंटर पर पूछें।",
      diaRings: "सुपरलिंक्स (रिंग)",
      specUseLabel: "मुख्य उपयोग",
      specWeightLabel: "मानक वजन",
      specFeatureLabel: "प्रमुख विशेषता",
      btnEnquireItem: "व्हाट्सऐप पर पूछें",
      btnQuickEnquiry: "आवश्यकता लिखकर भेजें",
      catalogEmpty: 'कोई मिलता-जुलता उत्पाद नहीं मिला। खोज साफ़ करें या "सभी सामग्री" चुनें।',
      galEyebrow: "गूगल मैप्स से असली तस्वीरें",
      galTitle: "नुआंव चौराहा शोरूम व गोदाम की झलक",
      galDesc:
        "गूगल मैप्स पर अपलोड की गई हमारी असली तस्वीरें — ग्राहक काउंटर, सीमेंट गोदाम, टाटा टिस्कॉन सरिया स्टॉक, बालू यार्ड और डिलीवरी गाड़ियाँ।",
      galAll: "सभी तस्वीरें (9)",
      galShop: "शोरूम व काउंटर",
      galSaria: "सरिया गोदाम",
      galYard: "सीमेंट व बालू यार्ड",
      galFleet: "डिलीवरी वाहन",
      visitEyebrow: "हमारी दुकान पर पधारें",
      visitTitle: "नुआंव चौराहा, टिकरी रोड, डफी, वाराणसी",
      visitDesc:
        "वाराणसी, बीएचयू, लंका, बाईपास और आसपास के क्षेत्रों में तेज़ लोडिंग व सप्लाई के लिए नुआंव चौराहा पर स्थित।",
      contactAddressLabel: "पूरा पता",
      contactAddressVal: "नुआंव चौराहा, टिकरी रोड, डफी, वाराणसी, उत्तर प्रदेश 221011",
      contactPhoneLabel: "फोन व व्हाट्सऐप",
      contactPhoneSub: "स्टॉक की जानकारी और साइट डिलीवरी के लिए कॉल या व्हाट्सऐप करें",
      contactHoursLabel: "दुकान खुलने का समय",
      dayMon: "सोमवार",
      dayTue: "मंगलवार",
      dayWed: "बुधवार",
      dayThu: "गुरुवार",
      dayFriSun: "शुक्रवार – रविवार",
      btnOpenMaps: "गूगल मैप्स में खोलें",
      btnCopyCard: "विज़िटिंग कार्ड कॉपी करें",
      copiedFeedback: "विज़िटिंग कार्ड कॉपी हो गया!",
      mapCaption: "स्वास्तिक बिल्डिंग मैटेरियल • नुआंव चौराहा, टिकरी रोड, डफी, वाराणसी",
      mapPinSub: "4.0 ★ • गूगल मैप्स में लाइव लोकेशन खोलें ↗",
      mapFullLink: "गूगल पर रिव्यू और फोटो देखें →",
      footerTag:
        "स्वास्तिक बिल्डिंग मैटेरियल — सीमेंट, सरिया, गिट्टी, बालू के थोक एवं फुटकर विक्रेता (डफी, वाराणसी)",
      stickyCall: "कॉल करें",
      stickyWhatsapp: "व्हाट्सऐप",
      stickyMap: "रास्ता",
      modalEyebrow: "सीधी दुकान पूछताछ",
      modalTitle: "अपनी सामग्री की सूची भेजें",
      modalSub:
        "कोई ऑनलाइन कार्ट या पेमेंट नहीं — अपनी ज़रूरत लिखें और सीधे हमारे नुआंव चौराहा काउंटर के व्हाट्सऐप पर भेजें।",
      modalProductLabel: "चुना गया उत्पाद",
      modalQtyLabel: "अनुमानित मात्रा / आवश्यकता",
      modalQtyPlaceholder: "जैसे: 50 बोरी सीमेंट / 10 बंडल 12mm सरिया",
      modalSiteLabel: "डिलीवरी स्थान / क्षेत्र",
      modalSitePlaceholder: "जैसे: डफी / लंका / टिकरी / रामनगर",
      modalSubmit: "व्हाट्सऐप पर भेजें",
    },
  };

  const tisconSpecs = {
    "8mm": {
      name: { en: "8 mm TMT Saria", hi: "8 mm TMT सरिया" },
      grade: "Fe 550D",
      use: {
        en: "Roof slab distribution bars, light stirrups (rings) & chhajja reinforcement",
        hi: "छत ढलाई की वितरण छड़, हल्के रिंग (चूड़ी) और छज्जा निर्माण",
      },
      weight: {
        en: "0.395 kg / meter (~4.74 kg per 12m rod)",
        hi: "0.395 किग्रा / मीटर (~4.74 किग्रा प्रति 12 मीटर छड़)",
      },
      feature: {
        en: "Easy bending without micro-cracks; ideal for residential slabs",
        hi: "बिना दरार के आसान मोड़; घरेलू छत ढलाई के लिए उत्तम",
      },
    },
    "10mm": {
      name: { en: "10 mm TMT Saria", hi: "10 mm TMT सरिया" },
      grade: "Fe 550D",
      use: {
        en: "Main roof slab mesh, lintels, staircases & light tie-beams",
        hi: "छत का मुख्य जाल, लिंटेल, सीढ़ी और हल्के टाई-बीम",
      },
      weight: {
        en: "0.617 kg / meter (~7.40 kg per 12m rod)",
        hi: "0.617 किग्रा / मीटर (~7.40 किग्रा प्रति 12 मीटर छड़)",
      },
      feature: {
        en: "High tensile-to-ductility balance with uniform Tata rib pattern",
        hi: "मज़बूत पकड़ और बेहतर लचक — छत की जाली के लिए सबसे लोकप्रिय",
      },
    },
    "12mm": {
      name: { en: "12 mm TMT Saria", hi: "12 mm TMT सरिया" },
      grade: "Fe 550D",
      use: {
        en: "Beams, columns, heavy lintels & main slab reinforcement",
        hi: "बीम, कॉलम, मुख्य लिंटेल और मज़बूत छत निर्माण",
      },
      weight: {
        en: "0.888 kg / meter (~10.66 kg per 12m rod)",
        hi: "0.888 किग्रा / मीटर (~10.66 किग्रा प्रति 12 मीटर छड़)",
      },
      feature: {
        en: "High ductility, earthquake resistance & superior concrete rib grip",
        hi: "भूकंप-रोधी लचक और कंक्रीट के साथ बेहतरीन पकड़",
      },
    },
    "16mm": {
      name: { en: "16 mm TMT Saria", hi: "16 mm TMT सरिया" },
      grade: "Fe 550D",
      use: {
        en: "Primary columns, plinth beams, multi-storey frames & footings",
        hi: "मुख्य कॉलम, प्लिंथ बीम, बहुमंजिला पिलर और नींव (फुटिंग)",
      },
      weight: {
        en: "1.580 kg / meter (~18.96 kg per 12m rod)",
        hi: "1.580 किग्रा / मीटर (~18.96 किग्रा प्रति 12 मीटर छड़)",
      },
      feature: {
        en: "Heavy load-bearing core with reliable weldability & bendability",
        hi: "भारी लोड सहने की क्षमता व विश्वसनीय वेल्डिंग गुण",
      },
    },
    "20mm": {
      name: { en: "20 mm TMT Saria", hi: "20 mm TMT सरिया" },
      grade: "Fe 550D",
      use: {
        en: "Deep foundation footings, heavy RCC columns & commercial beams",
        hi: "गहरी नींव, भारी RCC कॉलम और कमर्शियल बीम",
      },
      weight: {
        en: "2.469 kg / meter (~29.63 kg per 12m rod)",
        hi: "2.469 किग्रा / मीटर (~29.63 किग्रा प्रति 12 मीटर छड़)",
      },
      feature: {
        en: "Engineered for multi-floor structural frames and high shear loads",
        hi: "बहुमंजिला इमारतों और भारी ढांचों के लिए विशेष उपयुक्त",
      },
    },
    "25mm": {
      name: { en: "25 mm TMT Saria", hi: "25 mm TMT सरिया" },
      grade: "Fe 550D",
      use: {
        en: "Heavy commercial pillars, raft foundations & major structural spans",
        hi: "बड़े कमर्शियल पिलर, राफ्ट फाउंडेशन और भारी निर्माण कार्य",
      },
      weight: {
        en: "3.858 kg / meter (~46.30 kg per 12m rod)",
        hi: "3.858 किग्रा / मीटर (~46.30 किग्रा प्रति 12 मीटर छड़)",
      },
      feature: {
        en: "Maximum section strength with Tata Steel 550 SD chemical purity",
        hi: "टाटा स्टील 550 SD की शुद्धता के साथ अधिकतम संरचनात्मक मज़बूती",
      },
    },
    superlinks: {
      name: { en: "Tata Tiscon Superlinks (Stirrup Rings)", hi: "टाटा टिस्कॉन सुपरलिंक्स (तैयार रिंग)" },
      grade: "Pre-Bent Rings",
      use: {
        en: "Ready-to-tie column and beam stirrups (e.g. 7x7, 7x11, 8x12 inches)",
        hi: "कॉलम और बीम बांधने के लिए तैयार रिंग (चूड़ी — विभिन्न साइज़ में)",
      },
      weight: {
        en: "Factory-precision bends — saves site labour & steel wastage",
        hi: "मशीन से सटीक मुड़े हुए — मजदूरी व सरिया बर्बादी की बचत",
      },
      feature: {
        en: "Uniform 135° seismic hooks for stronger column-beam confinement",
        hi: "भूकंप सुरक्षा के लिए 135° सटीक हुक और एकसमान आकार",
      },
    },
  };

  const products = [
    {
      id: "tata-tiscon-saria",
      category: "saria",
      brand: "TATA STEEL • Authorised Dealer",
      image: "assets/photos/godown-exterior.jpg",
      catLabel: { en: "TMT Saria", hi: "TMT सरिया" },
      title: { en: "Tata Tiscon 550 SD TMT Bars", hi: "टाटा टिस्कॉन 550 SD TMT सरिया" },
      desc: {
        en: "India's trusted Fe 550D super-ductile rebar engineered for superior earthquake resistance, bendability, and concrete bonding.",
        hi: "बेहतर लचक, भूकंप सुरक्षा और कंक्रीट के साथ मज़बूत पकड़ के लिए भारत का सबसे भरोसेमंद Fe 550D सरिया।",
      },
      specs: {
        en: ["8mm to 25mm", "Fe 550D Grade", "12m Standard Bars"],
        hi: ["8mm से 25mm", "Fe 550D ग्रेड", "12 मीटर छड़"],
      },
    },
    {
      id: "tata-tiscon-superlinks",
      category: "saria",
      brand: "TATA TISCON",
      image: "assets/photos/rings-cement-bay.jpg",
      catLabel: { en: "Stirrup Rings", hi: "तैयार रिंग" },
      title: { en: "Tata Tiscon Superlinks (Rings)", hi: "टाटा टिस्कॉन सुपरलिंक्स (रिंग / चूड़ी)" },
      desc: {
        en: "Machine-made precision stirrup rings stocked in multiple column & beam dimensions — ready for direct site tying with zero cutting waste.",
        hi: "कॉलम व बीम के लिए मशीन से बने सटीक रिंग — बिना वेस्टेज और कम समय में तुरंत बांधने के लिए तैयार।",
      },
      specs: {
        en: ["Pre-Bent Stirrups", "Multiple Sizes", "Seismic 135° Hooks"],
        hi: ["मशीन निर्मित रिंग", "विभिन्न साइज", "सटीक मोड़"],
      },
    },
    {
      id: "saluja-gold-tmt",
      category: "saria",
      brand: "SALUJA GOLD",
      image: "assets/photos/saria-godown.jpg",
      catLabel: { en: "TMT Saria", hi: "TMT सरिया" },
      title: { en: "Saluja Gold TMT Bars SG600", hi: "सलूजा गोल्ड TMT सरिया SG600" },
      desc: {
        en: "Double-grip rib TMT bars stocked across residential and commercial diameters inside our covered saria godown.",
        hi: "डबल-ग्रिप रिब डिज़ाइन वाला मज़बूत SG600 TMT सरिया, हमारे ढके हुए गोदाम में विभिन्न मोटाई में उपलब्ध।",
      },
      specs: {
        en: ["SG600 Grade", "Double Grip Ribs", "Covered Godown Stock"],
        hi: ["SG600 ग्रेड", "डबल ग्रिप", "सुरक्षित गोदाम स्टॉक"],
      },
    },
    {
      id: "acc-cement",
      category: "cement",
      brand: "ADANI ACC • Authorised Retailer",
      image: "assets/photos/acc-cement.jpg",
      catLabel: { en: "Cement", hi: "सीमेंट" },
      title: { en: "ACC Suraksha Power & Silver Range", hi: "ACC सुरक्षा पावर व सिल्वर रेंज सीमेंट" },
      desc: {
        en: "Fresh covered-bay stock from an authorised ACC retailer — suited for durable slabs, columns, brickwork, and plastering.",
        hi: "अधिकृत ACC विक्रेता से ताज़ा व सूखा स्टॉक — छत ढलाई, कॉलम, चुनाई और प्लास्टर के लिए उपयुक्त।",
      },
      specs: {
        en: ["50 kg Fresh Bags", "Moisture-Free Bay", "Authorised Stock"],
        hi: ["50 किग्रा ताज़ा बैग", "सूखा गोदाम", "अधिकृत स्टॉक"],
      },
    },
    {
      id: "ultratech-cement",
      category: "cement",
      brand: "ULTRATECH CEMENT",
      image: "assets/photos/ultratech-cement.jpg",
      catLabel: { en: "Cement", hi: "सीमेंट" },
      title: { en: "UltraTech Cement", hi: "अल्ट्राटेक सीमेंट" },
      desc: {
        en: "High-strength cement stocked neatly in dry storage bays for consistent setting time and smooth finishing in structural and plaster work.",
        hi: "मज़बूत निर्माण और साफ फिनिशिंग के लिए सूखे गोदाम में सुरक्षित रखा गया अल्ट्राटेक सीमेंट।",
      },
      specs: {
        en: ["50 kg Bags", "High Early Strength", "Retail & Wholesale"],
        hi: ["50 किग्रा बैग", "उच्च मज़बूती", "थोक व फुटकर"],
      },
    },
    {
      id: "mp-birla-prism",
      category: "cement",
      brand: "MP BIRLA & PRISM",
      image: "assets/photos/mp-birla-cement.jpg",
      catLabel: { en: "Cement", hi: "सीमेंट" },
      title: { en: "MP Birla (Samrat, Rakshak, Ultimate) & Prism Champion Plus", hi: "MP बिड़ला (सम्राट, रक्षक, अल्टीमेट) व प्रिज़्म चैंपियन प्लस" },
      desc: {
        en: "Authorised MP Birla stockist offering damp-resistant Rakshak, Samrat, and Ultimate alongside Prism Champion Plus.",
        hi: "अधिकृत MP बिड़ला स्टॉकिस्ट — सीलन-रोधी रक्षक, सम्राट, अल्टीमेट और प्रिज़्म चैंपियन प्लस सीमेंट उपलब्ध।",
      },
      specs: {
        en: ["Damp-Shield Options", "Authorised Stockist", "All Construction Stages"],
        hi: ["सीलन-रोधी विकल्प", "अधिकृत स्टॉकिस्ट", "हर निर्माण चरण हेतु"],
      },
    },
    {
      id: "gitti-10-20mm",
      category: "gitti",
      brand: "CRUSHED AGGREGATES",
      image: "assets/photos/shopfront.jpg",
      catLabel: { en: "Gitti", hi: "गिट्टी" },
      title: { en: "10mm (Jeera) & 20mm Concrete Gitti", hi: "10mm (जीरा) व 20mm कंक्रीट गिट्टी" },
      desc: {
        en: "Hard, angular machine-crushed stone aggregates ideal for RCC roof slabs, beams, pillars, and interlocking paver base work.",
        hi: "RCC छत ढलाई, बीम, कॉलम और मजबूत कंक्रीट मिक्स के लिए कठोर व साफ मशीन-क्रश्ड गिट्टी।",
      },
      specs: {
        en: ["10mm Chips", "20mm RCC Standard", "Trolley / Dumper Supply"],
        hi: ["10mm चिप्स", "20mm ढलाई मानक", "ट्रॉली / डंपर सप्लाई"],
      },
    },
    {
      id: "gitti-40mm",
      category: "gitti",
      brand: "HEAVY AGGREGATE",
      image: "assets/photos/delivery-truck.jpg",
      catLabel: { en: "Gitti", hi: "गिट्टी" },
      title: { en: "40mm Foundation & Soling Gitti", hi: "40mm नींव व सोलिंग गिट्टी" },
      desc: {
        en: "Coarse heavy-grade stone aggregate suited for deep foundations, plinth filling, and driveway sub-base compaction.",
        hi: "गहरी नींव, प्लिंथ भराई और मज़बूत बेस बनाने के लिए 40mm मोटी गिट्टी।",
      },
      specs: {
        en: ["40mm Heavy Grade", "Foundation & Sub-base", "Bulk Trolley Load"],
        hi: ["40mm भारी ग्रेड", "नींव व बेस कार्य", "थोक ट्रॉली लोड"],
      },
    },
    {
      id: "balu-sand",
      category: "balu",
      brand: "CLEAN SAND YARD",
      image: "assets/photos/balu-yard.jpg",
      catLabel: { en: "Balu (Sand)", hi: "बालू (रेत)" },
      title: { en: "Coarse Lal/River Balu & Fine Plaster Sand", hi: "मोटा लाल/नदी बालू व महीन प्लास्टर बालू" },
      desc: {
        en: "Clean, well-graded concreting sand for RCC & masonry, plus fine river sand for smooth interior and exterior plastering — loaded fast by our tractor loader.",
        hi: "ढलाई व चुनाई के लिए साफ मोटा बालू और चिकने प्लास्टर के लिए महीन बालू — हमारे ट्रैक्टर लोडर से तेज़ लोडिंग के साथ।",
      },
      specs: {
        en: ["Concreting Grade", "Plaster Grade", "Mechanical Loader Dispatch"],
        hi: ["ढलाई ग्रेड", "प्लास्टर ग्रेड", "ट्रैक्टर लोडर से लोडिंग"],
      },
    },
  ];

  const galleryItems = [
    {
      src: "assets/photos/shopfront.jpg",
      group: "shop",
      title: { en: "Main Shopfront on Tikri Road", hi: "टिकरी रोड पर मुख्य शोरूम" },
      meta: { en: "Showroom & Tata Tiscon Trolley • Dec 2025", hi: "मुख्य दुकान व टाटा टिस्कॉन ट्रॉली • दिसं 2025" },
    },
    {
      src: "assets/photos/sales-office.jpg",
      group: "shop",
      title: { en: "Customer Counter & Brand Certificates", hi: "ग्राहक काउंटर व अधिकृत प्रमाणपत्र" },
      meta: { en: "ACC, MP Birla & Tata Tiscon Desk • Dec 2025", hi: "ACC, MP बिड़ला व टाटा टिस्कॉन काउंटर • दिसं 2025" },
    },
    {
      src: "assets/photos/godown-exterior.jpg",
      group: "saria",
      title: { en: "Saria Godown Entrance (Nuwavan Chauraha)", hi: "सरिया गोदाम प्रवेश द्वार (नुआंव चौराहा)" },
      meta: { en: "Tata Tiscon & Saluja Gold Stock • Dec 2025", hi: "टाटा टिस्कॉन व सलूजा गोल्ड स्टॉक • दिसं 2025" },
    },
    {
      src: "assets/photos/saria-godown.jpg",
      group: "saria",
      title: { en: "Covered TMT Bar Stacks", hi: "ढके हुए गोदाम में TMT सरिया स्टॉक" },
      meta: { en: "Tata Tiscon 550 SD & Saluja Gold • Dec 2025", hi: "टाटा टिस्कॉन 550 SD व सलूजा गोल्ड • दिसं 2025" },
    },
    {
      src: "assets/photos/rings-cement-bay.jpg",
      group: "saria",
      title: { en: "Pre-Bent Stirrup Rings & Cement Bay", hi: "तैयार सरिया रिंग व सीमेंट सेक्शन" },
      meta: { en: "Tata Tiscon Superlinks & Cement • Dec 2025", hi: "टाटा टिस्कॉन सुपरलिंक्स व सीमेंट • दिसं 2025" },
    },
    {
      src: "assets/photos/cement-bay.jpg",
      group: "yard",
      title: { en: "Dry Covered Cement Storage Bay", hi: "सूखा व सुरक्षित सीमेंट गोदाम" },
      meta: { en: "ACC Suraksha Power & UltraTech • Dec 2025", hi: "ACC सुरक्षा पावर व अल्ट्राटेक • दिसं 2025" },
    },
    {
      src: "assets/photos/balu-yard.jpg",
      group: "yard",
      title: { en: "Balu (Sand) Yard & Loader", hi: "बालू यार्ड व ट्रैक्टर लोडर" },
      meta: { en: "Gujarat-Loader Tractor Dispatch • Dec 2025", hi: "गुजरात-लोडर ट्रैक्टर से लोडिंग • दिसं 2025" },
    },
    {
      src: "assets/photos/delivery-truck.jpg",
      group: "fleet",
      title: { en: "Shop Mini-Truck for Fast Site Delivery", hi: "तेज़ साइट डिलीवरी के लिए दुकान का मिनी-ट्रक" },
      meta: { en: "Tata Tiscon Branded Fleet • Dec 2025", hi: "टाटा टिस्कॉन ब्रांडेड डिलीवरी वाहन • दिसं 2025" },
    },
    {
      src: "assets/photos/saria-stock-night.jpg",
      group: "saria",
      title: { en: "Long-Span TMT Saria Inventory", hi: "लंबी छड़ों का सरिया स्टॉक" },
      meta: { en: "Shed Storage • Jan 2025", hi: "गोदाम स्टॉक • जन 2025" },
    },
  ];

  // App State
  let currentLang = "en";
  let currentCategory = "all";
  let searchQuery = "";
  let currentDia = "12mm";
  let currentGalleryFilter = "all";
  let lightboxIndex = 0;
  let visibleGallery = [...galleryItems];

  // DOM References
  const langToggle = document.getElementById("langToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const productGrid = document.getElementById("productGrid");
  const catalogEmpty = document.getElementById("catalogEmpty");
  const catalogSearch = document.getElementById("catalogSearch");
  const galleryGrid = document.getElementById("galleryGrid");

  const specNameEl = document.getElementById("specName");
  const specGradeEl = document.getElementById("specGrade");
  const specUseEl = document.getElementById("specUse");
  const specWeightEl = document.getElementById("specWeight");
  const specFeatureEl = document.getElementById("specFeature");
  const specWhatsappBtn = document.getElementById("specWhatsappBtn");
  const specQuickFormBtn = document.getElementById("specQuickFormBtn");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  const inquiryModal = document.getElementById("inquiryModal");
  const inquiryBackdrop = document.getElementById("inquiryBackdrop");
  const inquiryClose = document.getElementById("inquiryClose");
  const inquiryForm = document.getElementById("inquiryForm");
  const inqProduct = document.getElementById("inqProduct");
  const inqQty = document.getElementById("inqQty");
  const inqLocation = document.getElementById("inqLocation");

  const copyCardBtn = document.getElementById("copyCardBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  function buildWhatsappUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function applyTranslations() {
    const dict = i18n[currentLang];
    document.documentElement.setAttribute("lang", currentLang);
    document.documentElement.setAttribute("data-lang", currentLang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll(".lang-toggle__pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-lang-choice") === currentLang);
    });

    renderTisconSpec();
    renderProducts();
    renderGallery();
  }

  function renderTisconSpec() {
    const spec = tisconSpecs[currentDia] || tisconSpecs["12mm"];
    const name = spec.name[currentLang];
    specNameEl.textContent = name;
    specGradeEl.textContent = spec.grade;
    specUseEl.textContent = spec.use[currentLang];
    specWeightEl.textContent = spec.weight[currentLang];
    specFeatureEl.textContent = spec.feature[currentLang];

    const waMsg =
      currentLang === "hi"
        ? `नमस्ते स्वास्तिक बिल्डिंग मैटेरियल, मुझे ${name} (${spec.grade}) के बारे में जानकारी चाहिए।`
        : `Namaste Swastik Building Material, I would like to enquire about ${name} (${spec.grade}).`;

    specWhatsappBtn.href = buildWhatsappUrl(waMsg);
    specQuickFormBtn.setAttribute("data-product", name);
  }

  function renderProducts() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = products.filter((item) => {
      const matchesCat = currentCategory === "all" || item.category === currentCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        item.brand,
        item.title.en,
        item.title.hi,
        item.desc.en,
        item.desc.hi,
        ...item.specs.en,
        ...item.specs.hi,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    productGrid.innerHTML = "";
    catalogEmpty.hidden = filtered.length > 0;

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "product-card";

      const title = item.title[currentLang];
      const desc = item.desc[currentLang];
      const catLabel = item.catLabel[currentLang];
      const specsHtml = item.specs[currentLang]
        .map((s) => `<span class="spec-chip">${s}</span>`)
        .join("");

      const waMsg =
        currentLang === "hi"
          ? `नमस्ते स्वास्तिक बिल्डिंग मैटेरियल, मुझे "${title}" के बारे में जानकारी चाहिए।`
          : `Namaste Swastik Building Material, I want to enquire about "${title}".`;

      const enquireText = i18n[currentLang].btnEnquireItem;
      const noteText = i18n[currentLang].btnQuickEnquiry;

      card.innerHTML = `
        <div class="product-card__img">
          <img src="${item.image}" alt="${title}" />
          <span class="product-card__cat">${catLabel}</span>
        </div>
        <div class="product-card__body">
          <span class="product-card__brand">${item.brand}</span>
          <h3 class="product-card__title">${title}</h3>
          <p class="product-card__desc">${desc}</p>
          <div class="product-card__specs">${specsHtml}</div>
          <div class="product-card__footer">
            <a
              href="${buildWhatsappUrl(waMsg)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary btn--sm"
            >${enquireText}</a>
            <button
              type="button"
              class="btn btn--outline btn--sm open-inquiry-modal"
              data-product="${title.replace(/"/g, "&quot;")}"
            >${noteText}</button>
          </div>
        </div>
      `;

      productGrid.appendChild(card);
    });
  }

  function renderGallery() {
    visibleGallery = galleryItems.filter(
      (g) => currentGalleryFilter === "all" || g.group === currentGalleryFilter
    );

    galleryGrid.innerHTML = "";

    visibleGallery.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item";
      btn.setAttribute("data-idx", String(idx));
      btn.innerHTML = `
        <img src="${item.src}" alt="${item.title[currentLang]}" />
        <div class="gallery-item__cap">
          <strong>${item.title[currentLang]}</strong>
          <span>${item.meta[currentLang]}</span>
        </div>
      `;
      btn.addEventListener("click", () => openLightbox(idx));
      galleryGrid.appendChild(btn);
    });
  }

  function openLightbox(idx) {
    lightboxIndex = idx;
    updateLightboxView();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightboxView() {
    const item = visibleGallery[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title[currentLang];
    lightboxCaption.textContent = `${item.title[currentLang]} — ${item.meta[currentLang]}`;
  }

  function openInquiryModal(productName) {
    inqProduct.value = productName || "";
    inquiryModal.hidden = false;
    document.body.style.overflow = "hidden";
    inqQty.focus();
  }

  function closeInquiryModal() {
    inquiryModal.hidden = true;
    document.body.style.overflow = "";
  }

  // Event Listeners
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "hi" : "en";
    applyTranslations();
  });

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll(".filter-chip[data-category]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip[data-category]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentCategory = chip.getAttribute("data-category");
      renderProducts();
    });
  });

  catalogSearch.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.querySelectorAll(".dia-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".dia-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      currentDia = pill.getAttribute("data-dia");
      renderTisconSpec();
    });
  });

  document.querySelectorAll(".filter-chip[data-gallery]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip[data-gallery]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentGalleryFilter = chip.getAttribute("data-gallery");
      renderGallery();
    });
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".open-inquiry-modal");
    if (btn) {
      openInquiryModal(btn.getAttribute("data-product"));
    }
  });

  inquiryClose.addEventListener("click", closeInquiryModal);
  inquiryBackdrop.addEventListener("click", closeInquiryModal);

  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const prod = inqProduct.value.trim();
    const qty = inqQty.value.trim();
    const loc = inqLocation.value.trim();

    const msg =
      currentLang === "hi"
        ? `नमस्ते स्वास्तिक बिल्डिंग मैटेरियल,\nउत्पाद: ${prod}${qty ? `\nमात्रा: ${qty}` : ""}${loc ? `\nस्थान: ${loc}` : ""}\nकृपया उपलब्धता की जानकारी दें।`
        : `Namaste Swastik Building Material,\nProduct: ${prod}${qty ? `\nQuantity: ${qty}` : ""}${loc ? `\nSite Area: ${loc}` : ""}\nPlease share availability & delivery details.`;

    window.open(buildWhatsappUrl(msg), "_blank", "noopener,noreferrer");
    closeInquiryModal();
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + visibleGallery.length) % visibleGallery.length;
    updateLightboxView();
  });
  lightboxNext.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % visibleGallery.length;
    updateLightboxView();
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") lightboxPrev.click();
      if (e.key === "ArrowRight") lightboxNext.click();
    } else if (!inquiryModal.hidden && e.key === "Escape") {
      closeInquiryModal();
    }
  });

  copyCardBtn.addEventListener("click", async () => {
    const cardText = [
      "Swastik Building Material (स्वास्तिक बिल्डिंग मैटेरियल)",
      "Cement • Tata Tiscon 550 SD Saria • Superlinks • Gitti • Balu",
      "Address: Nuwavan Chauraha, Tikri Rd, Dafi, Varanasi, UP 221011",
      "Phone & WhatsApp: +91 91707 59507",
      "Google Maps: https://maps.app.goo.gl/CHbz4ug7n6tT5KRq9",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(cardText);
      copyFeedback.textContent = i18n[currentLang].copiedFeedback;
      setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3000);
    } catch {
      copyFeedback.textContent = "+91 91707 59507";
    }
  });

  // Initial render
  applyTranslations();
})();
