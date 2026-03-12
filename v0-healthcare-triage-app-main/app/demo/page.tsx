'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, Home } from 'lucide-react';
import { triagePatient } from '@/lib/triage-rules';

export default function DemoPage() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [temperature, setTemperature] = useState('37');
  const [duration, setDuration] = useState('1');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const symptoms = [
    'Chest Pain',
    'Shortness of Breath',
    'Unconsciousness',
    'Severe Bleeding',
    'Difficulty Breathing',
    'High Fever',
    'Persistent Vomiting',
    'Severe Headache',
    'Fever',
    'Cough',
    'Headache',
    'Stomach Pain',
    'Mild Cold',
    'Runny Nose',
    'Fatigue',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!age || !gender || selectedSymptoms.length === 0) {
        setError('Please fill all fields and select at least one symptom');
        setLoading(false);
        return;
      }

      // Use the rule engine directly (no database)
      const triageResult = triagePatient({
        age: parseInt(age),
        gender,
        symptoms: selectedSymptoms,
        temperature: parseFloat(temperature),
        duration: parseInt(duration),
      });

      setResult({
        triageCategory: triageResult.category,
        recommendation: triageResult.recommendation,
        reasoning: [triageResult.reasoning],
        confidence: triageResult.confidence,
        patientId: `DEMO-${Date.now()}`,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error processing triage');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Emergency':
        return 'bg-red-50 border-red-200 text-red-900';
      case 'Urgent':
        return 'bg-orange-50 border-orange-200 text-orange-900';
      case 'Consult Doctor':
        return 'bg-blue-50 border-blue-200 text-blue-900';
      case 'Self Care':
        return 'bg-green-50 border-green-200 text-green-900';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-900';
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
              <Heart className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Healthcare Triage</h1>
          </Link>
          <Link href="/">
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Home size={20} />
              <span className="hidden sm:inline">Home</span>
            </button>
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Demo Triage Assessment</h2>
          <p className="text-gray-600">This demo uses the rule engine directly without database calls</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 shadow-sm p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Age */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Age (years)</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter age"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Temperature */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Temperature (°C)</label>
              <input
                type="number"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Duration (days)</label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
            </div>
          </div>

          {/* Symptoms */}
          <div className="mt-6">
            <label className="block text-sm font-semibold text-gray-900 mb-4">Symptoms</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {symptoms.map((symptom) => (
                <label key={symptom} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedSymptoms.includes(symptom)}
                    onChange={() => toggleSymptom(symptom)}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600"
                    disabled={loading}
                  />
                  <span className="text-sm text-gray-700">{symptom}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Processing...' : 'Get Triage Assessment'}
          </button>
        </form>

        {/* Results */}
        {result && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
            <div className={`border-l-4 rounded-lg p-6 mb-6 ${getCategoryColor(result.triageCategory)}`}>
              <h3 className="text-3xl font-bold mb-2">{result.triageCategory}</h3>
              <p className="font-semibold mb-4">{result.recommendation}</p>
              <div className="bg-white/50 rounded p-4">
                <p className="text-sm">{result.reasoning[0]}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Confidence Score</p>
                <p className="text-2xl font-bold text-blue-600">{(result.confidence * 100).toFixed(0)}%</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Patient ID</p>
                <p className="font-mono text-sm text-gray-900">{result.patientId}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
