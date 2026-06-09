import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    // Nav
    home: 'Home',
    predict: 'Predict',
    dashboard: 'Dashboard',
    about: 'About',
    // Home
    heroTitle: 'AI Smart Farming System',
    heroSubtitle: 'Increase your crop yield using the power of AI, real-time weather data, and soil analysis',
    startPrediction: 'Start Prediction',
    learnMore: 'Learn More',
    feature1Title: 'AI-Powered Prediction',
    feature1Desc: 'Random Forest ML model trained on extensive agricultural data',
    feature2Title: 'Real-Time Weather',
    feature2Desc: 'Live weather integration for accurate, location-based predictions',
    feature3Title: 'Smart Recommendations',
    feature3Desc: 'Personalized irrigation, fertilizer & pest control advice',
    feature4Title: 'Tamil Support',
    feature4Desc: 'Full Tamil language support for local farmers',
    // Form
    formTitle: 'Predict Your Crop Yield',
    formSubtitle: 'Enter your field details to get an AI-powered yield prediction',
    cropType: 'Crop Type',
    selectCrop: 'Select crop...',
    location: 'Location (City)',
    locationPlaceholder: 'e.g. Chennai, Coimbatore',
    soilData: 'Soil Data',
    pH: 'Soil pH',
    nitrogen: 'Nitrogen (N) kg/ha',
    phosphorus: 'Phosphorus (P) kg/ha',
    potassium: 'Potassium (K) kg/ha',
    predictYield: 'Predict Yield',
    predicting: 'Predicting...',
    // Results
    resultTitle: 'Prediction Results',
    predictedYield: 'Predicted Yield',
    recommendations: 'Recommendations',
    irrigation: 'Irrigation',
    fertilizer: 'Fertilizer',
    pestControl: 'Pest Control',
    weatherData: 'Weather Data',
    temperature: 'Temperature',
    humidity: 'Humidity',
    rainfall: 'Rainfall',
    predictAgain: 'New Prediction',
    // Dashboard
    dashboardTitle: 'Prediction Dashboard',
    totalPredictions: 'Total Predictions',
    avgYield: 'Avg Yield',
    topCrop: 'Top Crop',
    noPredictions: 'No predictions yet. Start by predicting your crop yield!',
    yieldHistory: 'Yield History',
    cropDistribution: 'Crop Distribution',
    recentPredictions: 'Recent Predictions',
    // About
    aboutTitle: 'About AI Smart Farming',
    aboutDesc: 'A cutting-edge platform combining machine learning, real-time weather data, and agricultural science to help farmers maximize their yields.',
    techStack: 'Technology Stack',
    howItWorks: 'How It Works',
    step1: 'Enter soil data and location',
    step2: 'AI fetches real-time weather',
    step3: 'ML model predicts yield',
    step4: 'Get smart recommendations',
    // General
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    back: 'Back',
    viewDashboard: 'View Dashboard',
  },
  ta: {
    // Nav
    home: 'முகப்பு',
    predict: 'முன்னறிவிப்பு',
    dashboard: 'டாஷ்போர்டு',
    about: 'பற்றி',
    // Home
    heroTitle: 'AI சிறந்த விவசாய அமைப்பு',
    heroSubtitle: 'AI, நிகழ்நேர வானிலை மற்றும் மண் பகுப்பாய்வின் மூலம் உங்கள் பயிர் விளைச்சலை அதிகரியுங்கள்',
    startPrediction: 'முன்னறிவிப்பை தொடங்கு',
    learnMore: 'மேலும் அறிக',
    feature1Title: 'AI-சக்தி வாய்ந்த முன்னறிவிப்பு',
    feature1Desc: 'விரிவான வேளாண் தரவில் பயிற்சி பெற்ற Random Forest ML மாதிரி',
    feature2Title: 'நிகழ்நேர வானிலை',
    feature2Desc: 'துல்லியமான, இடம் சார்ந்த முன்னறிவிப்புகளுக்கு நேரடி வானிலை ஒருங்கிணைப்பு',
    feature3Title: 'சிறந்த பரிந்துரைகள்',
    feature3Desc: 'தனிப்பயனாக்கப்பட்ட நீர்ப்பாசனம், உரம் & பூச்சி கட்டுப்பாடு ஆலோசனை',
    feature4Title: 'தமிழ் ஆதரவு',
    feature4Desc: 'உள்ளூர் விவசாயிகளுக்கு முழு தமிழ் மொழி ஆதரவு',
    // Form
    formTitle: 'உங்கள் பயிர் விளைச்சலை முன்னறிவிக்கவும்',
    formSubtitle: 'AI-சக்தி வாய்ந்த விளைச்சல் முன்னறிவிப்பு பெற உங்கள் வயல் விவரங்களை உள்ளிடவும்',
    cropType: 'பயிர் வகை',
    selectCrop: 'பயிரை தேர்ந்தெடுக்கவும்...',
    location: 'இருப்பிடம் (நகரம்)',
    locationPlaceholder: 'எ.கா. சென்னை, கோயம்புத்தூர்',
    soilData: 'மண் தரவு',
    pH: 'மண் pH',
    nitrogen: 'நைட்ரஜன் (N) கிகி/ஹெக்.',
    phosphorus: 'பாஸ்பரஸ் (P) கிகி/ஹெக்.',
    potassium: 'பொட்டாசியம் (K) கிகி/ஹெக்.',
    predictYield: 'விளைச்சலை முன்னறிவிக்கவும்',
    predicting: 'முன்னறிவிக்கிறது...',
    // Results
    resultTitle: 'முன்னறிவிப்பு முடிவுகள்',
    predictedYield: 'முன்னறிவிக்கப்பட்ட விளைச்சல்',
    recommendations: 'பரிந்துரைகள்',
    irrigation: 'நீர்ப்பாசனம்',
    fertilizer: 'உரம்',
    pestControl: 'பூச்சி கட்டுப்பாடு',
    weatherData: 'வானிலை தரவு',
    temperature: 'வெப்பநிலை',
    humidity: 'ஈரப்பதம்',
    rainfall: 'மழை',
    predictAgain: 'புதிய முன்னறிவிப்பு',
    // Dashboard
    dashboardTitle: 'முன்னறிவிப்பு டாஷ்போர்டு',
    totalPredictions: 'மொத்த முன்னறிவிப்புகள்',
    avgYield: 'சராசரி விளைச்சல்',
    topCrop: 'சிறந்த பயிர்',
    noPredictions: 'இன்னும் முன்னறிவிப்புகள் இல்லை. உங்கள் பயிர் விளைச்சலை முன்னறிவிப்பதன் மூலம் தொடங்குங்கள்!',
    yieldHistory: 'விளைச்சல் வரலாறு',
    cropDistribution: 'பயிர் விநியோகம்',
    recentPredictions: 'சமீபத்திய முன்னறிவிப்புகள்',
    // About
    aboutTitle: 'AI சிறந்த விவசாயம் பற்றி',
    aboutDesc: 'விவசாயிகளுக்கு அவர்களின் விளைச்சலை அதிகப்படுத்த உதவ இயந்திர கற்றல், நிகழ்நேர வானிலை தரவு மற்றும் வேளாண் அறிவியலை இணைக்கும் ஒரு அத்தியாவசிய தளம்.',
    techStack: 'தொழில்நுட்ப அடுக்கு',
    howItWorks: 'இது எவ்வாறு செயல்படுகிறது',
    step1: 'மண் தரவு மற்றும் இருப்பிடத்தை உள்ளிடவும்',
    step2: 'AI நிகழ்நேர வானிலையை பெறுகிறது',
    step3: 'ML மாதிரி விளைச்சலை முன்னறிவிக்கிறது',
    step4: 'சிறந்த பரிந்துரைகளை பெறுங்கள்',
    // General
    loading: 'ஏற்றுகிறது...',
    error: 'பிழை',
    success: 'வெற்றி',
    back: 'பின்செல்',
    viewDashboard: 'டாஷ்போர்டை பாருங்கள்',
  }
};

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = (key) => translations[lang][key] || key;
  const toggle = () => setLang(l => l === 'en' ? 'ta' : 'en');
  return (
    <LangContext.Provider value={{ lang, t, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
