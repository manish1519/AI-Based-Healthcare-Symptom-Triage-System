'use client';

import { useState } from 'react';
import { TriageForm } from '@/components/triage-form';
import { TriageResult } from '@/components/triage-result';
import Link from 'next/link';

interface TriageResponse {
  patientId: string;
  triageCategory: string;
  recommendation: string;
  reasoning: string[];
  confidence: number;
}

export default function TriagePage() {
  const [result, setResult] = useState<TriageResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFormSubmit = async (data: any) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/triage-simple', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name || 'Anonymous User',
          age: parseInt(data.age),
          gender: data.gender,
          email: data.email || null,
          phone: data.phone || null,
          symptoms: data.symptoms,
          temperature: parseFloat(data.temperature),
          duration: data.duration ? parseInt(data.duration) : 0,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to process triage');
        setResult(null);
        return;
      }

      const responseData = await response.json();
      setResult(responseData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-900">
            Healthcare Triage
          </Link>
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            Back to Home
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Patient Assessment</h2>
            <p className="text-gray-600 mb-8">Enter patient information and symptoms</p>
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <TriageForm onSubmit={handleFormSubmit} loading={loading} />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Triage Result</h2>
            <p className="text-gray-600 mb-8">{result ? 'Assessment completed' : 'Results appear here'}</p>
            <div className="bg-white rounded-lg border border-gray-200 p-8 min-h-96">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
                  <p className="text-red-800 font-semibold">Error</p>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center h-96">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                  <p className="text-gray-600">Analyzing symptoms...</p>
                </div>
              )}

              {result && !loading && <TriageResult result={result} />}

              {!result && !loading && !error && (
                <div className="flex items-center justify-center h-96 text-gray-400">
                  <p>Submit the form to see results</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
