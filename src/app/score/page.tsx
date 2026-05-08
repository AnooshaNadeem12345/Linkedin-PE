'use client';

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';

interface SectionScores {
  headline: number;
  about: number;
  experience: number;
  skills: number;
  keywords: number;
}

interface Tips {
  headline: string[];
  about: string[];
  experience: string[];
  skills: string[];
  keywords: string[];
}

interface ScoreResult {
  overall_score: number;
  section_scores: SectionScores;
  tips: Tips;
}

export default function ScorePage() {
  const [profileText, setProfileText] = useState('');
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ profileText }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze profile');
      }

      const data = await response.json();
      setResult(data);
      toast.success('Profile analyzed successfully!');
    } catch (error) {
      toast.error('Failed to analyze profile. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const getScoreColor = (score: number, max: number) => {
    const percentage = (score / max) * 100;
    if (percentage >= 80) return 'bg-green-500 dark:bg-green-600';
    if (percentage >= 60) return 'bg-yellow-500 dark:bg-yellow-600';
    return 'bg-red-500 dark:bg-red-600';
  };

  const getSectionLabel = (key: string) => {
    const labels: Record<string, string> = {
      headline: 'Headline',
      about: 'About Section',
      experience: 'Experience',
      skills: 'Skills',
      keywords: 'Keywords & SEO',
    };
    return labels[key] || key;
  };

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto">
      <Toaster position="top-right" />

      <h1 className="text-2xl sm:text-3xl font-bold text-[#0a192f] dark:text-white mb-2">
        Profile Strength Scorer
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Get a comprehensive analysis of your LinkedIn profile with actionable tips
      </p>

      <Card className="mb-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="profileText" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Paste Your LinkedIn Profile
            </label>
            <textarea
              id="profileText"
              value={profileText}
              onChange={(e) => setProfileText(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent font-mono text-sm dark:bg-gray-700 dark:text-white"
              placeholder="Paste your complete LinkedIn profile text here (headline, about, experience, skills, etc.)"
              rows={12}
              required
            />
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              {profileText.length} characters
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || !profileText.trim()}
            className="w-full bg-[#0a192f] dark:bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-[#112240] dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Analyzing Profile...' : 'Analyze Profile'}
          </button>
        </form>
      </Card>

      {loading && <LoadingSpinner />}

      {result && !loading && (
        <div className="space-y-6">
          {/* Overall Score */}
          <Card className="text-center" borderAccent>
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Overall Profile Score
            </h2>
            <div className="text-5xl sm:text-6xl font-bold text-[#0a192f] dark:text-white mb-4">
              {result.overall_score}
              <span className="text-2xl sm:text-3xl text-gray-500 dark:text-gray-400">/100</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
              <div
                className={`h-full ${getScoreColor(result.overall_score, 100)} transition-all duration-1000 ease-out`}
                style={{ width: `${result.overall_score}%` }}
              ></div>
            </div>
          </Card>

          {/* Section Scores */}
          <Card>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0a192f] dark:text-white mb-6">
              Section Breakdown
            </h2>
            <div className="space-y-6">
              {Object.entries(result.section_scores).map(([key, score]) => (
                <div key={key}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-700 dark:text-gray-300">
                      {getSectionLabel(key)}
                    </span>
                    <span className="text-sm font-bold text-gray-600 dark:text-gray-400">
                      {score}/20
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${getScoreColor(score, 20)} transition-all duration-1000 ease-out`}
                      style={{ width: `${(score / 20) * 100}%` }}
                    ></div>
                  </div>

                  {/* Accordion for tips */}
                  <div className="mt-3">
                    <button
                      onClick={() => toggleSection(key)}
                      className="flex items-center justify-between w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        View Tips ({result.tips[key as keyof Tips]?.length || 0})
                      </span>
                      <svg
                        className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform ${
                          expandedSections.has(key) ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {expandedSections.has(key) && (
                      <div className="mt-2 px-4 py-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-100 dark:border-blue-800">
                        <ul className="space-y-2">
                          {result.tips[key as keyof Tips]?.map((tip, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                              <span className="text-[#f0b429] font-bold mt-0.5">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
