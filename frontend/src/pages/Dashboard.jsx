import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { getPredictions, getStats } from '../utils/api';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  ArcElement, LineElement, PointElement, Tooltip, Legend, Filler
} from 'chart.js';
import { TrendingUp, Sprout, Activity, RefreshCw, ArrowRight } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, PointElement, Tooltip, Legend, Filler);

const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
    <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

export default function Dashboard() {
  const { t } = useLang();
  const [predictions, setPredictions] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [predsRes, statsRes] = await Promise.all([getPredictions(30), getStats()]);
      setPredictions(predsRes.predictions || []);
      setStats(statsRes);
    } catch (e) {
      setError('Cannot connect to backend. Make sure the API is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const COLORS = ['#2d8f3a', '#4aad55', '#7ec986', '#b5e0ba', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

  const barData = {
    labels: predictions.slice(-12).map(p => p.crop_type),
    datasets: [{
      label: 'Predicted Yield',
      data: predictions.slice(-12).map(p => p.predicted_yield),
      backgroundColor: predictions.slice(-12).map((_, i) => COLORS[i % COLORS.length] + 'cc'),
      borderColor: predictions.slice(-12).map((_, i) => COLORS[i % COLORS.length]),
      borderWidth: 2,
      borderRadius: 8,
    }]
  };

  const lineData = {
    labels: predictions.slice(-15).map((p, i) => `#${i + 1}`),
    datasets: [{
      label: 'Yield Over Time',
      data: predictions.slice(-15).map(p => p.predicted_yield),
      fill: true,
      backgroundColor: 'rgba(45,143,58,0.1)',
      borderColor: '#2d8f3a',
      borderWidth: 2.5,
      pointBackgroundColor: '#2d8f3a',
      pointRadius: 5,
      tension: 0.4,
    }]
  };

  const cropCounts = stats?.crops || {};
  const donutData = {
    labels: Object.keys(cropCounts),
    datasets: [{
      data: Object.values(cropCounts),
      backgroundColor: COLORS.slice(0, Object.keys(cropCounts).length),
      borderWidth: 2,
      borderColor: '#fff',
    }]
  };

  const chartOpts = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, grid: { color: '#f3f4f6' } }, x: { grid: { display: false } } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-leaf-50 to-white py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-leaf-900" style={{ fontFamily: 'Playfair Display, serif' }}>
              {t('dashboardTitle')}
            </h1>
            <p className="text-gray-500 mt-1">Track and analyze your crop predictions</p>
          </div>
          <button onClick={fetchData} disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-leaf-200 rounded-xl text-leaf-700 hover:bg-leaf-50 transition-all text-sm font-medium shadow-sm">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-red-700 text-sm flex items-center justify-between">
            <span>⚠️ {error}</span>
            <Link to="/predict" className="flex items-center gap-1 font-semibold hover:underline">
              Make First Prediction <ArrowRight size={14} />
            </Link>
          </div>
        )}

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-leaf-200 border-t-leaf-500 rounded-full animate-spin mb-4" />
            <p className="text-gray-500">{t('loading')}</p>
          </div>
        ) : (
          <>
            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <StatCard icon={<Activity size={22} className="text-white" />} label={t('totalPredictions')} value={stats?.total ?? 0} color="bg-leaf-500" />
              <StatCard icon={<TrendingUp size={22} className="text-white" />} label={t('avgYield')} value={stats?.avg_yield ? `${stats.avg_yield}` : '—'} color="bg-blue-500" />
              <StatCard icon={<Sprout size={22} className="text-white" />} label={t('topCrop')} value={stats?.top_crop ?? '—'} color="bg-amber-500" />
            </div>

            {predictions.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
                <div className="text-6xl mb-4">🌱</div>
                <h2 className="text-xl font-bold text-gray-700 mb-2">{t('noPredictions')}</h2>
                <Link to="/predict"
                  className="inline-flex items-center gap-2 mt-4 bg-leaf-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-leaf-600 transition">
                  Start Predicting <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <>
                {/* Charts Row */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-bold text-gray-800 mb-4">📊 {t('yieldHistory')}</h3>
                    <Line data={lineData} options={{ ...chartOpts, plugins: { legend: { display: false } } }} />
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-bold text-gray-800 mb-4">🌾 Yield by Crop Type</h3>
                    <Bar data={barData} options={chartOpts} />
                  </div>
                </div>

                {/* Donut + Table */}
                <div className="grid md:grid-cols-3 gap-6">
                  {Object.keys(cropCounts).length > 0 && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                      <h3 className="font-bold text-gray-800 mb-4">🥧 {t('cropDistribution')}</h3>
                      <Doughnut data={donutData} options={{ plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } } }} />
                    </div>
                  )}

                  <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6 ${Object.keys(cropCounts).length > 0 ? 'md:col-span-2' : 'md:col-span-3'}`}>
                    <h3 className="font-bold text-gray-800 mb-4">🕐 {t('recentPredictions')}</h3>
                    <div className="space-y-2 max-h-72 overflow-y-auto">
                      {predictions.slice(0, 10).map((p, i) => (
                        <div key={i} className="flex items-center justify-between py-3 px-4 rounded-xl bg-gray-50 hover:bg-leaf-50 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-leaf-100 rounded-lg flex items-center justify-center text-sm font-bold text-leaf-700">
                              {p.crop_type?.[0] || '?'}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800 text-sm">{p.crop_type}</p>
                              <p className="text-xs text-gray-400">{p.location} · {p.timestamp ? new Date(p.timestamp).toLocaleDateString() : 'Today'}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-leaf-700">{p.predicted_yield}</p>
                            <p className="text-xs text-gray-400">tons/acre</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
