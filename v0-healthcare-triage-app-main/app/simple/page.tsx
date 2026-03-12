'use client';

import { useState } from 'react';

export default function SimplePage() {
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    symptoms: [] as string[],
    temperature: '37',
  });
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const symptoms = [
    'Chest Pain',
    'Shortness of Breath',
    'Fever',
    'Cough',
    'Headache',
    'Stomach Pain',
    'Nausea',
    'Fatigue',
  ];

  const handleSymptomChange = (symptom: string) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to get triage assessment');
        return;
      }

      setResult(data);
    } catch (err) {
      setError('Error connecting to triage service');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          Healthcare Symptom Triage
        </h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Age
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              placeholder="Enter your age"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Gender
            </label>
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Temperature (°C)
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.temperature}
              onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-4">
              Symptoms
            </label>
            <div className="space-y-2">
              {symptoms.map((symptom) => (
                <label key={symptom} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                  <input
                    type="checkbox"
                    checked={formData.symptoms.includes(symptom)}
                    onChange={() => handleSymptomChange(symptom)}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-gray-700">{symptom}</span>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Processing...' : 'Get Triage Assessment'}
          </button>
        </form>

        {result && (
          <div className="mt-8 bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Triage Result</h2>

            <div className={`p-6 rounded-lg mb-6 ${
              result.triageCategory === 'Emergency'
                ? 'bg-red-50 border-l-4 border-red-500'
                : result.triageCategory === 'Urgent'
                  ? 'bg-orange-50 border-l-4 border-orange-500'
                  : result.triageCategory === 'Consult Doctor'
                    ? 'bg-blue-50 border-l-4 border-blue-500'
                    : 'bg-green-50 border-l-4 border-green-500'
            }`}>
              <p className="text-sm text-gray-600 mb-2">Triage Category</p>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                {result.triageCategory}
              </h3>
              <p className="text-gray-700 mb-4">{result.recommendation}</p>
              <p className="text-sm text-gray-600">
                Confidence: {Math.round(result.confidence * 100)}%
              </p>
            </div>

            {Array.isArray(result.reasoning) && result.reasoning.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Clinical Reasoning:</h4>
                <ul className="list-disc list-inside space-y-2">
                  {result.reasoning.map((reason: string, i: number) => (
                    <li key={i} className="text-gray-700">
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
