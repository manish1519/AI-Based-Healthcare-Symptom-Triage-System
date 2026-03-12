'use client';

import { AlertCircle, CheckCircle, Phone, Clock, Zap, Info } from 'lucide-react';

interface TriageResultProps {
  result: {
    patientId: string;
    triageCategory: string;
    recommendation: string;
    reasoning: string[];
    confidence: number;
  };
}

const CATEGORY_CONFIG = {
  Emergency: {
    color: 'red',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-900',
    accentColor: 'bg-red-100',
    icon: Zap,
    action: 'Call 911 or Emergency Services',
    actionColor: 'bg-red-600 hover:bg-red-700',
  },
  Urgent: {
    color: 'orange',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-900',
    accentColor: 'bg-orange-100',
    icon: AlertCircle,
    action: 'Seek Urgent Care Today',
    actionColor: 'bg-orange-600 hover:bg-orange-700',
  },
  'Consult Doctor': {
    color: 'blue',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-900',
    accentColor: 'bg-blue-100',
    icon: Info,
    action: 'Schedule Doctor Appointment',
    actionColor: 'bg-blue-600 hover:bg-blue-700',
  },
  'Self Care': {
    color: 'green',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-900',
    accentColor: 'bg-green-100',
    icon: CheckCircle,
    action: 'Monitor and Rest at Home',
    actionColor: 'bg-green-600 hover:bg-green-700',
  },
};

export function TriageResult({ result }: TriageResultProps) {
  const config = CATEGORY_CONFIG[result.triageCategory as keyof typeof CATEGORY_CONFIG] || CATEGORY_CONFIG['Self Care'];
  const IconComponent = config.icon;

  const getBgClass = () => {
    switch (result.triageCategory) {
      case 'Emergency': return 'bg-red-50 border-l-red-500';
      case 'Urgent': return 'bg-orange-50 border-l-orange-500';
      case 'Consult Doctor': return 'bg-blue-50 border-l-blue-500';
      case 'Self Care': return 'bg-green-50 border-l-green-500';
      default: return 'bg-green-50 border-l-green-500';
    }
  };

  const getTextClass = () => {
    switch (result.triageCategory) {
      case 'Emergency': return 'text-red-900';
      case 'Urgent': return 'text-orange-900';
      case 'Consult Doctor': return 'text-blue-900';
      case 'Self Care': return 'text-green-900';
      default: return 'text-green-900';
    }
  };

  const getIconBgClass = () => {
    switch (result.triageCategory) {
      case 'Emergency': return 'bg-red-100 text-red-600';
      case 'Urgent': return 'bg-orange-100 text-orange-600';
      case 'Consult Doctor': return 'bg-blue-100 text-blue-600';
      case 'Self Care': return 'bg-green-100 text-green-600';
      default: return 'bg-green-100 text-green-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Result Card */}
      <div className={`${getBgClass()} border-l-4 rounded-lg p-6`}>
        <div className="flex items-start gap-4">
          <div className={`${getIconBgClass()} p-3 rounded-lg flex-shrink-0`}>
            <IconComponent size={28} />
          </div>
          <div className="flex-1">
            <h2 className={`${getTextClass()} text-2xl font-bold mb-2`}>{result.triageCategory}</h2>
            <p className="text-gray-700 font-semibold mb-4">{config.action}</p>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-gray-700 font-semibold mb-2">Recommendation:</p>
              <p className="text-gray-600 leading-relaxed">{result.recommendation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Confidence Score */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-semibold text-gray-700">Assessment Confidence</p>
          <p className="text-2xl font-bold text-blue-600">{(result.confidence * 100).toFixed(0)}%</p>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${result.confidence * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Patient ID */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <p className="text-sm text-gray-600 mb-1">Patient ID</p>
        <p className="font-mono text-sm text-gray-900 bg-gray-50 rounded p-2">{result.patientId}</p>
      </div>

      {/* Clinical Reasoning */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Info size={20} className="text-blue-600" />
          Clinical Reasoning
        </h3>
        <div className="space-y-2">
          {result.reasoning && result.reasoning.length > 0 ? (
            result.reasoning.map((reason, index) => (
              <div key={index} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">
                  {index + 1}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{reason}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-600 text-sm">No additional reasoning available</p>
          )}
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
          <Clock size={20} />
          Recommended Next Steps
        </h3>
        <ul className="space-y-2 text-blue-900">
          {result.triageCategory === 'Emergency' && (
            <>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span>Call emergency services (911) immediately</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span>Do not wait for appointment</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span>Proceed to nearest emergency room</span>
              </li>
            </>
          )}
          {result.triageCategory === 'Urgent' && (
            <>
              <li className="flex gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Seek urgent care or emergency room visit today</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Contact your doctor immediately</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-600 font-bold">•</span>
                <span>Do not delay - evaluate within 24 hours</span>
              </li>
            </>
          )}
          {result.triageCategory === 'Consult Doctor' && (
            <>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Schedule appointment with primary care doctor</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Seek evaluation within 3-7 days</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Use over-the-counter medications as recommended</span>
              </li>
            </>
          )}
          {result.triageCategory === 'Self Care' && (
            <>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Rest and allow your body to recover</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Stay hydrated and maintain proper nutrition</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Monitor symptoms - contact doctor if they worsen</span>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
        <p className="font-semibold mb-1">Disclaimer</p>
        <p>
          This assessment is for demonstration purposes only and should not replace professional medical advice. Always consult with
          a qualified healthcare professional for proper diagnosis and treatment.
        </p>
      </div>
    </div>
  );
}
