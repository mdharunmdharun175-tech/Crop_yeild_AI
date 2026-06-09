import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { Brain, CloudSun, Lightbulb, Languages, ArrowRight, TrendingUp, Leaf, Droplets } from 'lucide-react';

export default function Home() {
  const { t } = useLang();

  const features = [
    { icon: <Brain size={28} className="text-leaf-500" />, title: t('feature1Title'), desc: t('feature1Desc'), bg: 'bg-leaf-50', border: 'border-leaf-200' },
    { icon: <CloudSun size={28} className="text-sky-500" />, title: t('feature2Title'), desc: t('feature2Desc'), bg: 'bg-sky-50', border: 'border-sky-200' },
    { icon: <Lightbulb size={28} className="text-yellow-500" />, title: t('feature3Title'), desc: t('feature3Desc'), bg: 'bg-yellow-50', border: 'border-yellow-200' },
    { icon: <Languages size={28} className="text-purple-500" />, title: t('feature4Title'), desc: t('feature4Desc'), bg: 'bg-purple-50', border: 'border-purple-200' },
  ];

  const stats = [
    { label: 'Crops Supported', value: '10+', icon: <Leaf size={20} className="text-leaf-500" /> },
    { label: 'Accuracy Rate', value: '94%', icon: <TrendingUp size={20} className="text-blue-500" /> },
    { label: 'Predictions Made', value: '1000+', icon: <Brain size={20} className="text-purple-500" /> },
    { label: 'Water Saved', value: '30%', icon: <Droplets size={20} className="text-sky-500" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-leaf-50 via-white to-earth-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-leaf-200 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-earth-200 rounded-full opacity-15 blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 pt-20 pb-24 text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-leaf-100 text-leaf-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-leaf-500 rounded-full animate-pulse" />
            Powered by Machine Learning
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-bold text-leaf-900 mb-6 animate-slide-up leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('heroTitle')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('heroSubtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/predict"
              className="inline-flex items-center gap-2 bg-leaf-500 hover:bg-leaf-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 animate-pulse-green">
              {t('startPrediction')}
              <ArrowRight size={20} />
            </Link>
            <Link to="/about"
              className="inline-flex items-center gap-2 bg-white hover:bg-leaf-50 text-leaf-700 border border-leaf-200 px-8 py-4 rounded-2xl text-lg font-semibold transition-all">
              {t('learnMore')}
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="max-w-5xl mx-auto px-4 pb-16">
          <div className="bg-white rounded-3xl shadow-2xl border border-leaf-100 overflow-hidden">
            <div className="bg-gradient-to-r from-leaf-500 to-leaf-600 p-8 text-white text-center">
              <div className="text-6xl mb-3">🌾</div>
              <h2 className="text-2xl font-bold mb-1">Smart Crop Analysis Dashboard</h2>
              <p className="text-leaf-100 text-sm">Enter your soil data → Get AI predictions instantly</p>
            </div>
            <div className="grid grid-cols-3 divide-x divide-leaf-100 text-center p-0">
              {['Soil pH', 'Weather Data', 'AI Prediction'].map((item, i) => (
                <div key={i} className="py-6 px-4">
                  <div className="text-3xl mb-2">{['🌱', '🌦️', '📊'][i]}</div>
                  <div className="font-semibold text-gray-700 text-sm">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-leaf-600 py-12">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center text-white">
              <div className="flex justify-center mb-2">{s.icon}</div>
              <div className="text-3xl font-bold">{s.value}</div>
              <div className="text-leaf-200 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-leaf-900 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
          Why AI Smart Farming?
        </h2>
        <p className="text-center text-gray-500 mb-12">Everything you need to grow smarter</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className={`${f.bg} border ${f.border} rounded-2xl p-6 hover:shadow-md transition-all animate-slide-up`}
              style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="mb-4">{f.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="bg-gradient-to-r from-leaf-500 to-leaf-700 rounded-3xl p-10 text-center text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Grow Smarter? 🌾
          </h2>
          <p className="text-leaf-100 mb-6">Join thousands of farmers using AI to maximize yield</p>
          <Link to="/predict"
            className="inline-flex items-center gap-2 bg-white text-leaf-700 hover:bg-leaf-50 px-8 py-3 rounded-xl font-bold transition-all shadow">
            {t('startPrediction')} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
