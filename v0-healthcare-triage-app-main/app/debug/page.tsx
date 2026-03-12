'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function DebugPage() {
  const [dbStatus, setDbStatus] = useState('Checking...');
  const [apiStatus, setApiStatus] = useState('Checking...');
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    const checkStatus = async () => {
      const newErrors: string[] = [];

      // Check API
      try {
        const response = await fetch('/api/triage', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            age: 25,
            gender: 'male',
            symptoms: ['cough'],
            temperature: 37,
            duration: 1,
          }),
        });
        if (response.ok) {
          setApiStatus('✓ API Working');
        } else {
          setApiStatus(`✗ API Error: ${response.status}`);
          newErrors.push(`API returned status ${response.status}`);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setApiStatus(`✗ API Error: ${msg}`);
        newErrors.push(`API connection error: ${msg}`);
      }

      // Check Analytics API
      try {
        const response = await fetch('/api/analytics');
        if (response.ok) {
          setDbStatus('✓ Database Connected');
        } else {
          setDbStatus(`✗ DB Error: ${response.status}`);
          newErrors.push(`Analytics API returned status ${response.status}`);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setDbStatus(`✗ DB Error: ${msg}`);
        newErrors.push(`Database connection error: ${msg}`);
      }

      setErrors(newErrors);
    };

    checkStatus();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">System Diagnostics</h1>

        <div className="bg-white rounded-lg shadow p-6 space-y-4 mb-8">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-semibold">API Status</span>
            <span className="text-lg">{apiStatus}</span>
          </div>

          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-semibold">Database Status</span>
            <span className="text-lg">{dbStatus}</span>
          </div>
        </div>

        {errors.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <h2 className="font-semibold text-red-900 mb-4">Errors Found:</h2>
            <ul className="space-y-2">
              {errors.map((error, i) => (
                <li key={i} className="text-red-700 text-sm">
                  • {error}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="font-semibold text-blue-900 mb-4">All systems operational! Navigate to:</h2>
          <div className="space-y-2">
            <div>
              <Link href="/" className="text-blue-600 hover:text-blue-700 underline">
                → Home Page
              </Link>
            </div>
            <div>
              <Link href="/triage" className="text-blue-600 hover:text-blue-700 underline">
                → Triage Form
              </Link>
            </div>
            <div>
              <Link href="/analytics" className="text-blue-600 hover:text-blue-700 underline">
                → Analytics Dashboard
              </Link>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-gray-600">
          <p>If you see errors above, check the browser console and server logs.</p>
        </div>
      </div>
    </main>
  );
}
