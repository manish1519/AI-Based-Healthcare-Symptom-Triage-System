'use client';

import { useState, useEffect } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';

const AVAILABLE_SYMPTOMS = [
  // Emergency symptoms
  { id: 'chest-pain', label: 'Chest Pain', category: 'emergency' },
  { id: 'unconsciousness', label: 'Unconsciousness', category: 'emergency' },
  { id: 'severe-bleeding', label: 'Severe Bleeding', category: 'emergency' },
  { id: 'difficulty-breathing', label: 'Difficulty Breathing', category: 'emergency' },
  { id: 'shortness-breath', label: 'Shortness of Breath', category: 'emergency' },

  // Urgent symptoms
  { id: 'high-fever', label: 'High Fever', category: 'urgent' },
  { id: 'persistent-vomiting', label: 'Persistent Vomiting', category: 'urgent' },
  { id: 'moderate-breathing', label: 'Moderate Breathing Difficulty', category: 'urgent' },
  { id: 'severe-headache', label: 'Severe Headache', category: 'urgent' },
  { id: 'severe-dizziness', label: 'Severe Dizziness', category: 'urgent' },
  { id: 'fainting', label: 'Fainting', category: 'urgent' },

  // Consult Doctor symptoms
  { id: 'fever', label: 'Fever', category: 'consult' },
  { id: 'cough', label: 'Cough', category: 'consult' },
  { id: 'headache', label: 'Headache', category: 'consult' },
  { id: 'stomach-pain', label: 'Stomach Pain', category: 'consult' },
  { id: 'nausea', label: 'Nausea', category: 'consult' },
  { id: 'sore-throat', label: 'Sore Throat', category: 'consult' },
  { id: 'skin-rash', label: 'Skin Rash', category: 'consult' },
  { id: 'ear-pain', label: 'Ear Pain', category: 'consult' },

  // Self Care symptoms
  { id: 'mild-cold', label: 'Mild Cold', category: 'selfcare' },
  { id: 'runny-nose', label: 'Runny Nose', category: 'selfcare' },
  { id: 'mild-headache', label: 'Mild Headache', category: 'selfcare' },
  { id: 'fatigue', label: 'Fatigue', category: 'selfcare' },
  { id: 'sneezing', label: 'Sneezing', category: 'selfcare' },
  { id: 'congestion', label: 'Congestion', category: 'selfcare' },
  { id: 'minor-cough', label: 'Minor Cough', category: 'selfcare' },
];

interface TriageFormProps {
  onSubmit: (data: {
    name: string;
    age: string;
    gender: string;
    email: string;
    phone: string;
    symptoms: string[];
    temperature: string;
    duration: string;
  }) => Promise<void>;
  loading: boolean;
}

const categoryLabels = {
  emergency: 'Emergency (Life-Threatening)',
  urgent: 'Urgent (Serious)',
  consult: 'Consult Doctor (Moderate)',
  selfcare: 'Self Care (Minor)',
};

export function TriageForm({ onSubmit, loading }: TriageFormProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [temperature, setTemperature] = useState('');
  const [duration, setDuration] = useState('');
  const [formError, setFormError] = useState('');

  // Set default values after hydration to avoid mismatch
  useEffect(() => {
    setTemperature('37');
    setDuration('1');
  }, []);

  const handleSymptomToggle = (label: string) => {
    setSelectedSymptoms((prev) => {
      if (prev.includes(label)) {
        return prev.filter((s) => s !== label);
      } else {
        return [...prev, label];
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Validation
    if (!name || !age || !gender || selectedSymptoms.length === 0 || !temperature) {
      setFormError('Please fill in all required fields and select at least one symptom');
      return;
    }

    if (parseInt(age) < 0 || parseInt(age) > 150) {
      setFormError('Please enter a valid age');
      return;
    }

    const tempValue = parseFloat(temperature);
    if (tempValue < 35 || tempValue > 42) {
      setFormError('Please enter a valid temperature (35-42°C)');
      return;
    }

    await onSubmit({
      name,
      age,
      gender,
      email,
      phone,
      symptoms: selectedSymptoms,
      temperature,
      duration,
    });
  };

  const groupedSymptoms = AVAILABLE_SYMPTOMS.reduce(
    (acc, symptom) => {
      if (!acc[symptom.category]) {
        acc[symptom.category] = [];
      }
      acc[symptom.category].push(symptom);
      return acc;
    },
    {} as Record<string, typeof AVAILABLE_SYMPTOMS>,
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
          <p className="text-red-800 text-sm">{formError}</p>
        </div>
      )}

      {/* Patient Information */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter patient name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            disabled={loading}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Email (optional)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Phone (optional)</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="555-0123"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={loading}
            />
          </div>
        </div>
      </div>

      {/* Age Input */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">Age (years)</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter age"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          disabled={loading}
          suppressHydrationWarning={true}
        />
      </div>

      {/* Gender Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">Gender</label>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          disabled={loading}
          suppressHydrationWarning={true}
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
          placeholder="Enter temperature"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          disabled={loading}
          suppressHydrationWarning={true}
        />
      </div>

      {/* Duration */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">Duration (days)</label>
        <input
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="How many days"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          disabled={loading}
          suppressHydrationWarning={true}
        />
      </div>

      {/* Symptoms Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-4">Symptoms</label>
        <div className="space-y-6">
          {Object.entries(groupedSymptoms).map(([category, symptoms]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-gray-700 mb-3 pb-2 border-b border-gray-200">
                {categoryLabels[category as keyof typeof categoryLabels]}
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {symptoms.map((symptom) => (
                  <label key={symptom.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedSymptoms.includes(symptom.label)}
                      onChange={() => handleSymptomToggle(symptom.label)}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      disabled={loading}
                    />
                    <span className="text-sm text-gray-700">{symptom.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        {selectedSymptoms.length > 0 && (
          <p className="text-sm text-gray-600 mt-4 pt-4 border-t border-gray-200">
            Selected: {selectedSymptoms.join(', ')}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            <span>Analyzing...</span>
          </>
        ) : (
          <span>Get Triage Assessment</span>
        )}
      </button>
    </form>
  );
}
