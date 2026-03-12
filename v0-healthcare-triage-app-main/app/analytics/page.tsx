'use client'

import { useState, useEffect } from 'react'
import DateFilter from '@/components/date-filter'
import Link from 'next/link'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'
import { Heart, Home, RefreshCw, AlertCircle, TrendingUp, Users, Clock, Activity } from 'lucide-react'

interface AnalyticsData {
  summary: {
    totalCases: number
    totalPatients: number
    emergencyPercentage: number
    avgProcessingTime: number
  }
  distribution: {
    emergency: number
    urgent: number
    consultDoctor: number
    selfCare: number
  }
  topSymptoms: Array<{ symptom: string; count: number }>
  recentCases: Array<{
    id: string
    patientName: string
    age: number
    gender: string
    symptoms: string[]
    triageCategory: string
    severity: string
    durationDays: number
    createdAt: string
  }>
  visitsByDate: Array<{ date: string; count: number }>
  timestamp: string
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  const fetchAnalytics = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/analytics');
      if (!response.ok) {
        throw new Error('Failed to fetch analytics');
      }
      const analyticsData = await response.json();
      setData(analyticsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const triageCategoryColors = {
    Emergency: '#ef4444',
    Urgent: '#f97316',
    'Consult Doctor': '#3b82f6',
    'Self Care': '#22c55e',
  };

  const distributionData = data
    ? [
        { name: 'Emergency', value: data.distribution.emergency },
        { name: 'Urgent', value: data.distribution.urgent },
        { name: 'Consult Doctor', value: data.distribution.consultDoctor },
        { name: 'Self Care', value: data.distribution.selfCare },
      ]
    : [];

  if (error || (!data && !loading)) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <header className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Heart className="text-white" size={24} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Healthcare Triage Analytics</h1>
            </Link>
            <Link href="/">
              <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Home size={20} />
                <span className="hidden sm:inline">Home</span>
              </button>
            </Link>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <AlertCircle className="text-red-600 mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Unable to Load Analytics</h2>
          <p className="text-gray-600 mb-6">{error || 'No analytics data available. Please submit some triage assessments first.'}</p>
          <Link href="/triage">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Start Triage Assessment
            </button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
              <Heart className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Healthcare Triage Analytics</h1>
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={fetchAnalytics}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <RefreshCw size={20} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link href="/">
              <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Home size={20} />
                <span className="hidden sm:inline">Home</span>
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Date Filter */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <DateFilter onFilterChange={setDateFilter} currentFilter={dateFilter} />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-8 flex items-start gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-red-800 font-semibold">Error Loading Analytics</p>
              <p className="text-red-700 text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Loading analytics...</p>
          </div>
        )}

        {data && !loading && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Activity className="text-blue-600" size={24} />
                  </div>
                  <TrendingUp className="text-green-500" size={20} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{data.summary.totalCases}</h3>
                <p className="text-gray-600 text-sm">Total Triage Cases</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Users className="text-green-600" size={24} />
                  </div>
                  <TrendingUp className="text-green-500" size={20} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{data.summary.totalPatients}</h3>
                <p className="text-gray-600 text-sm">Total Patients</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertCircle className="text-red-600" size={24} />
                  </div>
                  <div className={`text-sm font-medium ${data.summary.emergencyPercentage > 10 ? 'text-red-500' : 'text-green-500'}`}>
                    {data.summary.emergencyPercentage > 10 ? 'High' : 'Normal'}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{data.summary.emergencyPercentage}%</h3>
                <p className="text-gray-600 text-sm">Emergency Cases</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Clock className="text-purple-600" size={24} />
                  </div>
                  <div className={`text-sm font-medium ${data.summary.avgProcessingTime > 100 ? 'text-orange-500' : 'text-green-500'}`}>
                    {data.summary.avgProcessingTime > 100 ? 'Slow' : 'Fast'}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{data.summary.avgProcessingTime}ms</h3>
                <p className="text-gray-600 text-sm">Avg Processing Time</p>
              </div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Triage Distribution Pie Chart */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Triage Category Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={Object.values(triageCategoryColors)[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Top Symptoms Bar Chart */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Common Symptoms</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.topSymptoms.slice(0, 6)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="symptom" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Visits Over Time */}
            {data.visitsByDate && data.visitsByDate.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Visits Over Time (Last 30 Days)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.visitsByDate}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Recent Cases */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Cases</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Age</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Gender</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Symptoms</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Duration</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recentCases.map((caseItem) => (
                      <tr key={caseItem.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-900 font-medium">{caseItem.patientName}</td>
                        <td className="py-3 px-4 text-gray-600">{caseItem.age}</td>
                        <td className="py-3 px-4 text-gray-600 capitalize">{caseItem.gender}</td>
                        <td className="py-3 px-4 text-gray-600 text-xs">
                          {caseItem.symptoms.slice(0, 2).join(', ')}
                          {caseItem.symptoms.length > 2 && ` +${caseItem.symptoms.length - 2}`}
                        </td>
                        <td className="py-3 px-4 text-gray-600">{caseItem.durationDays} days</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              caseItem.triageCategory === 'Emergency'
                                ? 'bg-red-100 text-red-800'
                                : caseItem.triageCategory === 'Urgent'
                                  ? 'bg-orange-100 text-orange-800'
                                  : caseItem.triageCategory === 'Consult Doctor'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-green-100 text-green-800'
                            }`}
                          >
                            {caseItem.triageCategory}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600 text-xs">
                          {new Date(caseItem.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
