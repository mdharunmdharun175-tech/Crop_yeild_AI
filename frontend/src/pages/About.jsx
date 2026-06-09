import React from 'react';
import { useLang } from '../context/LangContext';
import { Brain, Database, Cloud, Code2, Leaf, CheckCircle } from 'lucide-react';

const TechBadge = ({ name, color }) => (
  <span className={`px-3 py-1.5 ${color} rounded-lg text-sm font-semibold`}>{name}</span>
);

const StepCard = ({ num, text }) => (
  <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-leaf-100 shadow-sm">
    <div className="w-9 h-9 bg-leaf-500 text-white rounded-xl flex items-center justify-center font-bold flex-shrink-0">{num}</div>
    <p className="text-gray-700 font-medium mt-1">{text}</p>
  </div>
);

export default function About() {
  const { t } = useLang();

  const techStack = [
    { icon: <Code2 size={22} className="text-blue-600" />, name: 'Frontend', items: ['React.js', 'Tailwind CSS', 'Chart.js', 'React Router'], color: 'bg-blue-50 border-blue-200' },
    { icon: <Brain size={22} className="text-purple-600" />, name: 'AI / ML', items: ['Scikit-learn', 'Random Forest', 'Pandas', 'NumPy'], color: 'bg-purple-50 border-purple-200' },
    { icon: <Cloud size={22} className="text-sky-600" />, name: 'Backend & APIs', items: ['FastAPI', 'Python', 'OpenWeatherMap API', 'RESTful API'], color: 'bg-sky-50 border-sky-200' },
    { icon: <Database size={22} className="text-green-600" />, name: 'Database', items: ['MongoDB', 'In-Memory Fallback', 'Motor (Async)', 'JSON Storage'], color: 'bg-green-50 border-green-200' },
  ];

  const steps = [t('step1'), t('step2'), t('step3'), t('step4')];

  const features = [
    'Random Forest ML trained on 50+ data points',
    'Real-time weather via OpenWeatherMap',
    'Smart soil-based fertilizer advice',
    'Irrigation & pest control guidance',
    'English + Tamil language toggle',
    'Interactive charts with Chart.js',
    'MongoDB storage with in-memory fallback',
    'RESTful FastAPI backend with auto docs',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-leaf-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-leaf-100 rounded-2xl mb-4">
            <Leaf size={32} className="text-leaf-600" />
          </div>
          <h1 className="text-4xl font-bold text-leaf-900 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('aboutTitle')}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">{t('aboutDesc')}</p>
        </div>

        {/* Mission */}
        <div className="bg-gradient-to-r from-leaf-500 to-leaf-700 rounded-3xl p-8 text-white mb-10 shadow-xl">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>Our Mission 🌱</h2>
          <p className="text-leaf-100 leading-relaxed">
            We believe every farmer deserves access to cutting-edge agricultural intelligence. By combining machine learning,
            real-time environmental data, and localized insights, we help farmers across India make smarter decisions —
            increasing yield, reducing waste, and ensuring food security for future generations.
          </p>
        </div>

        {/* How it works */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-5 flex items-center gap-2">
            ⚙️ {t('howItWorks')}
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {steps.map((s, i) => <StepCard key={i} num={i + 1} text={s} />)}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">🔧 {t('techStack')}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {techStack.map((tech, i) => (
              <div key={i} className={`bg-white border ${tech.color.split(' ')[1]} rounded-2xl p-5 shadow-sm`}>
                <div className="flex items-center gap-2 mb-3">
                  {tech.icon}
                  <h3 className="font-bold text-gray-800">{tech.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map(item => (
                    <TechBadge key={item} name={item} color={tech.color} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">✨ Key Features</h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle size={17} className="text-leaf-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* API Documentation */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">📡 API Documentation</h2>
          <div className="bg-gray-900 rounded-2xl p-6 text-green-400 font-mono text-sm overflow-x-auto shadow-xl">
            <p className="text-gray-400 mb-3"># Main Endpoints</p>
            <p><span className="text-blue-400">POST</span> /predict        <span className="text-gray-500">— Run AI yield prediction</span></p>
            <p><span className="text-green-400">GET</span>  /predictions    <span className="text-gray-500">— Fetch past predictions</span></p>
            <p><span className="text-green-400">GET</span>  /stats          <span className="text-gray-500">— Aggregate statistics</span></p>
            <p><span className="text-green-400">GET</span>  /crops          <span className="text-gray-500">— Supported crop list</span></p>
            <p><span className="text-green-400">GET</span>  /health         <span className="text-gray-500">— API health check</span></p>
            <p><span className="text-green-400">GET</span>  /docs           <span className="text-gray-500">— Auto Swagger UI</span></p>
            <br />
            <p className="text-gray-400"># Example Request</p>
            <p>curl -X POST http://localhost:8000/predict \</p>
            <p>  -H "Content-Type: application/json" \</p>
            <p>  -d {'\'{"crop_type":"Rice","location":"Chennai",'}</p>
            <p>      {'"pH":6.5,"nitrogen":80,"phosphorus":40,"potassium":30}\''}</p>
          </div>
        </div>

        {/* Team */}
        <div className="bg-leaf-50 border border-leaf-200 rounded-2xl p-6 text-center">
          <h2 className="text-xl font-bold text-leaf-900 mb-2">👩‍💻 Built with ❤️ for Farmers</h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-xl mx-auto">
            This project was built as part of a hackathon initiative to empower Indian farmers with AI tools.
            Special support for Tamil Nadu farmers with full Tamil language integration.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
            {['#AIFarming', '#SmartAgriculture', '#TamilNadu', '#HackathonProject', '#OpenSource'].map(tag => (
              <span key={tag} className="bg-leaf-100 text-leaf-700 px-3 py-1 rounded-full font-medium">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
