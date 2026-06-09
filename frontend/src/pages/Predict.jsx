import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { predictYield } from '../utils/api';
import { Sprout, MapPin, FlaskConical, Loader2, AlertCircle } from 'lucide-react';

const CROPS = ['Rice', 'Wheat', 'Maize', 'Tomato', 'Sugarcane', 'Cotton', 'Soybean', 'Groundnut', 'Banana', 'Onion'];
const CROP_EMOJIS = { Rice: '🌾', Wheat: '🌿', Maize: '🌽', Tomato: '🍅', Sugarcane: '🪨', Cotton: '☁️', Soybean: '🫘', Groundnut: '🥜', Banana: '🍌', Onion: '🧅' };

const InputField = ({ label, value, onChange, type = 'number', min, max, step, placeholder, required }) => (
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      min={min} max={max} step={step}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-leaf-400 focus:border-transparent transition-all bg-white shadow-sm hover:border-leaf-300"
    />
  </div>
);

export default function Predict() {
  const { t } = useLang();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    crop_type: '',
    location: '',
    pH: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        crop_type: form.crop_type,
        location: form.location,
        pH: parseFloat(form.pH),
        nitrogen: parseFloat(form.nitrogen),
        phosphorus: parseFloat(form.phosphorus),
        potassium: parseFloat(form.potassium),
      };
      const result = await predictYield(payload);
      navigate('/result', { state: { result, input: form } });
    } catch (err) {
      const msg = err.response?.data?.detail || err.message || 'Prediction failed. Is the backend running?';
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-leaf-50 to-white py-10 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-leaf-100 rounded-2xl mb-4">
            <Sprout size={32} className="text-leaf-600" />
          </div>
          <h1 className="text-3xl font-bold text-leaf-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t('formTitle')}
          </h1>
          <p className="text-gray-500">{t('formSubtitle')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">

          {/* Crop Type */}
          <div className="bg-white rounded-2xl border border-leaf-100 shadow-sm p-6">
            <h2 className="flex items-center gap-2 font-bold text-gray-800 mb-4 text-lg">
              <Sprout size={18} className="text-leaf-500" /> {t('cropType')}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {CROPS.map(crop => (
                <button type="button" key={crop}
                  onClick={() => set('crop_type')(crop)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 text-sm font-medium transition-all
                    ${form.crop_type === crop
                      ? 'border-leaf-500 bg-leaf-50 text-leaf-700 shadow-sm'
                      : 'border-gray-200 hover:border-leaf-300 text-gray-600 hover:bg-leaf-50'}`}>
                  <span className="text-2xl">{CROP_EMOJIS[crop]}</span>
                  <span>{crop}</span>
                </button>
              ))}
            </div>
            {!form.crop_type && <p className="text-xs text-gray-400 mt-2">Please select a crop type</p>}
          </div>

          {/* Location */}
          <div className="bg-white rounded-2xl border border-leaf-100 shadow-sm p-6">
            <h2 className="flex items-center gap-2 font-bold text-gray-800 mb-4 text-lg">
              <MapPin size={18} className="text-sky-500" /> {t('location')}
            </h2>
            <InputField
              label={t('location')}
              value={form.location}
              onChange={set('location')}
              type="text"
              placeholder={t('locationPlaceholder')}
              required
            />
            <p className="text-xs text-gray-400 mt-2">🌦️ Real-time weather data will be fetched for this city</p>
          </div>

          {/* Soil Data */}
          <div className="bg-white rounded-2xl border border-leaf-100 shadow-sm p-6">
            <h2 className="flex items-center gap-2 font-bold text-gray-800 mb-4 text-lg">
              <FlaskConical size={18} className="text-earth-500" /> {t('soilData')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField label={t('pH')} value={form.pH} onChange={set('pH')} min="0" max="14" step="0.1" placeholder="e.g. 6.5" required />
              <InputField label={t('nitrogen')} value={form.nitrogen} onChange={set('nitrogen')} min="0" step="1" placeholder="e.g. 80" required />
              <InputField label={t('phosphorus')} value={form.phosphorus} onChange={set('phosphorus')} min="0" step="1" placeholder="e.g. 40" required />
              <InputField label={t('potassium')} value={form.potassium} onChange={set('potassium')} min="0" step="1" placeholder="e.g. 30" required />
            </div>

            {/* Soil Guide */}
            <div className="mt-4 p-3 bg-earth-50 rounded-xl border border-earth-200">
              <p className="text-xs font-semibold text-earth-700 mb-1">🌱 Ideal Soil Ranges:</p>
              <div className="grid grid-cols-2 gap-1 text-xs text-earth-600">
                <span>pH: 5.5 – 7.5</span>
                <span>Nitrogen: 40 – 120 kg/ha</span>
                <span>Phosphorus: 25 – 65 kg/ha</span>
                <span>Potassium: 20 – 80 kg/ha</span>
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
              <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">Prediction Failed</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Submit */}
          <button type="submit" disabled={loading || !form.crop_type}
            className={`w-full py-4 px-8 rounded-2xl text-lg font-bold text-white shadow-lg transition-all
              ${loading || !form.crop_type
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-leaf-500 hover:bg-leaf-600 hover:shadow-xl transform hover:-translate-y-0.5'}`}>
            {loading
              ? <span className="flex items-center justify-center gap-2"><Loader2 size={20} className="animate-spin" />{t('predicting')}</span>
              : <span className="flex items-center justify-center gap-2">🌾 {t('predictYield')}</span>
            }
          </button>
        </form>
      </div>
    </div>
  );
}
