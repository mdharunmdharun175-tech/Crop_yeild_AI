import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { Droplets, FlaskConical, Bug, Thermometer, Wind, CloudRain, TrendingUp, ArrowLeft, LayoutDashboard } from 'lucide-react';

const RecCard = ({ icon, title, content, color, bg, border }) => (
  <div className={`${bg} border ${border} rounded-2xl p-6 shadow-sm hover:shadow-md transition-all animate-slide-up`}>
    <div className="flex items-center gap-3 mb-3">
      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}>
        {icon}
      </div>
      <h3 className="font-bold text-gray-800 text-lg">{title}</h3>
    </div>
    <p className="text-gray-600 text-sm leading-relaxed">{content}</p>
  </div>
);

const WeatherCard = ({ icon, label, value, unit }) => (
  <div className="text-center">
    <div className="flex justify-center mb-1">{icon}</div>
    <div className="text-2xl font-bold text-gray-800">{value}<span className="text-sm font-normal text-gray-500">{unit}</span></div>
    <div className="text-xs text-gray-500">{label}</div>
  </div>
);

export default function Result() {
  const { t } = useLang();
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-4">🌾</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-3">No Prediction Found</h2>
        <p className="text-gray-500 mb-6">Please submit the form to see results.</p>
        <button onClick={() => navigate('/predict')}
          className="bg-leaf-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-leaf-600 transition">
          Go to Prediction Form
        </button>
      </div>
    );
  }

  const { result, input } = state;
  const { predicted_yield, unit, recommendations, weather, crop_type, location } = result;

  // Yield quality label
  let yieldLabel = 'Average';
  let yieldColor = 'text-yellow-600';
  let yieldBg = 'bg-yellow-50';
  if (predicted_yield > 5 || (crop_type === 'Sugarcane' && predicted_yield > 70)) {
    yieldLabel = 'Excellent'; yieldColor = 'text-leaf-600'; yieldBg = 'bg-leaf-50';
  } else if (predicted_yield < 2) {
    yieldLabel = 'Below Average'; yieldColor = 'text-red-600'; yieldBg = 'bg-red-50';
  }

  const recCards = [
    { icon: <Droplets size={20} className="text-white" />, title: t('irrigation'), content: recommendations.irrigation, color: 'bg-sky-500', bg: 'bg-sky-50', border: 'border-sky-200' },
    { icon: <FlaskConical size={20} className="text-white" />, title: t('fertilizer'), content: recommendations.fertilizer, color: 'bg-earth-500', bg: 'bg-earth-50', border: 'border-earth-200' },
    { icon: <Bug size={20} className="text-white" />, title: t('pestControl'), content: recommendations.pest_control, color: 'bg-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-leaf-50 to-white py-10 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Back button */}
        <button onClick={() => navigate('/predict')}
          className="flex items-center gap-2 text-leaf-600 hover:text-leaf-800 font-medium mb-6 transition-colors">
          <ArrowLeft size={18} /> {t('back')}
        </button>

        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-leaf-900 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('resultTitle')}
          </h1>
          <p className="text-gray-500 text-sm">
            {crop_type} · {location} {weather.simulated ? '(weather simulated)' : ''}
          </p>
        </div>

        {/* Yield Card */}
        <div className="bg-gradient-to-r from-leaf-500 to-leaf-700 rounded-3xl p-8 text-center text-white shadow-xl mb-6 animate-slide-up">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingUp size={20} className="text-leaf-200" />
            <span className="text-leaf-200 text-sm font-medium">{t('predictedYield')}</span>
          </div>
          <div className="text-6xl font-bold mb-2">{predicted_yield}</div>
          <div className="text-leaf-200 text-lg">{unit}</div>
          <div className={`inline-block mt-4 px-4 py-1.5 ${yieldBg} ${yieldColor} rounded-full text-sm font-bold`}>
            {yieldLabel} Yield
          </div>
        </div>

        {/* Weather Data */}
        <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 mb-6 animate-slide-up">
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-xl">🌦️</span> {t('weatherData')} — {weather.city}{weather.country ? `, ${weather.country}` : ''}
          </h2>
          <div className="grid grid-cols-3 gap-4 divide-x divide-gray-100">
            <WeatherCard icon={<Thermometer size={20} className="text-red-400" />} label={t('temperature')} value={weather.temperature?.toFixed(1)} unit="°C" />
            <WeatherCard icon={<Wind size={20} className="text-blue-400" />} label={t('humidity')} value={weather.humidity?.toFixed(0)} unit="%" />
            <WeatherCard icon={<CloudRain size={20} className="text-sky-400" />} label={t('rainfall')} value={weather.rainfall?.toFixed(0)} unit=" mm" />
          </div>
          {weather.description && <p className="text-xs text-center text-gray-400 mt-3 capitalize">Conditions: {weather.description}</p>}
        </div>

        {/* Recommendations */}
        <div className="mb-8">
          <h2 className="font-bold text-gray-800 text-xl mb-4">💡 {t('recommendations')}</h2>
          <div className="grid gap-4">
            {recCards.map((c, i) => (
              <RecCard key={i} {...c} />
            ))}
          </div>
        </div>

        {/* Soil Summary */}
        <div className="bg-earth-50 border border-earth-200 rounded-2xl p-5 mb-8">
          <h3 className="font-bold text-earth-800 mb-3">🌱 Your Soil Data Summary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[['pH', input.pH], ['Nitrogen', `${input.nitrogen} kg/ha`], ['Phosphorus', `${input.phosphorus} kg/ha`], ['Potassium', `${input.potassium} kg/ha`]].map(([k, v]) => (
              <div key={k} className="bg-white rounded-xl p-3 text-center border border-earth-100">
                <div className="text-xs text-gray-500 mb-1">{k}</div>
                <div className="font-bold text-gray-800">{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={() => navigate('/predict')}
            className="flex-1 py-3 px-6 bg-leaf-500 hover:bg-leaf-600 text-white rounded-xl font-semibold transition-all shadow hover:shadow-lg">
            🌾 {t('predictAgain')}
          </button>
          <Link to="/dashboard"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-white hover:bg-leaf-50 border border-leaf-200 text-leaf-700 rounded-xl font-semibold transition-all">
            <LayoutDashboard size={18} /> {t('viewDashboard')}
          </Link>
        </div>
      </div>
    </div>
  );
}
