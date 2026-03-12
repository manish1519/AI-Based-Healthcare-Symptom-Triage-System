'use client';

import Link from 'next/link';
import { Heart, AlertCircle, CheckCircle, BarChart3, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
              <Heart className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Healthcare Triage</h1>
          </div>
          <p className="text-sm text-gray-600">Clinical Decision Support System</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
              Intelligent Symptom Triage System
            </h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              This healthcare decision support system uses rule-based clinical logic to classify
              patient symptoms into appropriate triage categories. Designed for demonstration
              purposes to show real-world symptom classification accuracy.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Submit your symptoms and receive immediate triage recommendations along with detailed
              reasoning based on clinical guidelines.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/triage" className="inline-block">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg rounded-lg font-semibold transition-colors w-full sm:w-auto">
                  Start Triage Assessment
                </button>
              </Link>
              <Link href="/analytics" className="inline-block">
                <button className="border-2 border-blue-200 text-blue-700 hover:bg-blue-50 px-8 py-3 text-lg rounded-lg font-semibold transition-colors w-full sm:w-auto">
                  View Analytics
                </button>
              </Link>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-4">
            <div className="p-6 border border-blue-100 rounded-lg bg-white hover:border-blue-300 transition-colors hover:shadow-md">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Rule-Based Engine</h3>
                  <p className="text-sm text-gray-600">
                    Applies clinical rules to classify symptoms into Emergency, Urgent, Consult
                    Doctor, or Self Care categories.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border border-green-100 rounded-lg bg-white hover:border-green-300 transition-colors hover:shadow-md">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Detailed Reasoning</h3>
                  <p className="text-sm text-gray-600">
                    Receive explanations for each triage classification with clinical justification
                    and recommendations.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border border-orange-100 rounded-lg bg-white hover:border-orange-300 transition-colors hover:shadow-md">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Analytics Dashboard</h3>
                  <p className="text-sm text-gray-600">
                    Track system performance with accuracy metrics, distribution analysis, and
                    recent case review.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Triage Categories */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Triage Categories</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {/* Emergency */}
          <div className="p-6 border-l-4 border-l-red-500 bg-red-50 rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="text-red-600" size={20} />
            </div>
            <h3 className="text-lg font-bold text-red-900 mb-2">Emergency</h3>
            <p className="text-sm text-red-700 mb-4">
              Immediate life-threatening conditions requiring 911 or emergency room visit.
            </p>
            <ul className="text-xs text-red-600 space-y-1">
              <li>• Chest pain</li>
              <li>• Severe bleeding</li>
              <li>• Difficulty breathing</li>
              <li>• Unconsciousness</li>
            </ul>
          </div>

          {/* Urgent */}
          <div className="p-6 border-l-4 border-l-orange-500 bg-orange-50 rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <AlertCircle className="text-orange-600" size={20} />
            </div>
            <h3 className="text-lg font-bold text-orange-900 mb-2">Urgent</h3>
            <p className="text-sm text-orange-700 mb-4">
              Serious symptoms requiring medical evaluation within 24 hours.
            </p>
            <ul className="text-xs text-orange-600 space-y-1">
              <li>• High fever (&gt;39°C)</li>
              <li>• Persistent vomiting</li>
              <li>• Severe headache</li>
              <li>• Severe dizziness</li>
            </ul>
          </div>

          {/* Consult Doctor */}
          <div className="p-6 border-l-4 border-l-blue-500 bg-blue-50 rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="text-blue-600" size={20} />
            </div>
            <h3 className="text-lg font-bold text-blue-900 mb-2">Consult Doctor</h3>
            <p className="text-sm text-blue-700 mb-4">
              Moderate symptoms requiring professional medical consultation within a few days.
            </p>
            <ul className="text-xs text-blue-600 space-y-1">
              <li>• Fever + cough</li>
              <li>• Persistent headache</li>
              <li>• Stomach pain</li>
              <li>• Sore throat</li>
            </ul>
          </div>

          {/* Self Care */}
          <div className="p-6 border-l-4 border-l-green-500 bg-green-50 rounded-lg hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="text-green-600" size={20} />
            </div>
            <h3 className="text-lg font-bold text-green-900 mb-2">Self Care</h3>
            <p className="text-sm text-green-700 mb-4">
              Minor symptoms manageable with home remedies and rest.
            </p>
            <ul className="text-xs text-green-600 space-y-1">
              <li>• Mild cold</li>
              <li>• Runny nose</li>
              <li>• Mild headache</li>
              <li>• Minor fatigue</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 bg-white rounded-lg mx-4 my-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full text-2xl font-bold mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Enter Symptoms</h3>
            <p className="text-gray-600">
              Provide your age, gender, temperature, and select symptoms from our comprehensive list.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full text-2xl font-bold mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Rule Engine Analysis</h3>
            <p className="text-gray-600">
              Our clinical rule engine analyzes your symptoms against medical guidelines instantly.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full text-2xl font-bold mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Get Recommendation</h3>
            <p className="text-gray-600">
              Receive your triage classification with detailed reasoning and next steps.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center text-gray-600">
          <p className="mb-2">
            Healthcare Symptom Triage System - Clinical Decision Support Demo
          </p>
          <p className="text-sm">
            This system is for demonstration purposes only and should not replace professional medical advice.
          </p>
        </div>
      </footer>
    </main>
  );
}
