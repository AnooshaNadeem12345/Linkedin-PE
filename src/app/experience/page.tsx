'use client';

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function ExperiencePage() {
  const [formData, setFormData] = useState({
    jobTitle: '',
    companyName: '',
    duration: '',
    currentDescription: '',
    targetRole: '',
  });
  const [bullets, setBullets] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [showBefore, setShowBefore] = useState(false);
  const [lastSubmittedData, setLastSubmittedData] = useState(formData);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await generateExperience(formData);
  };

  const generateExperience = async (data: typeof formData) => {
    setLoading(true);
    setBullets([]);
    setLastSubmittedData(data);
    setShowBefore(false);

    try {
      const response = await fetch('/api/experience', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to optimize experience');
      }

      const result = await response.json();
      setBullets(result.bullets);
      toast.success('Experience optimized successfully!');
    } catch (error) {
      toast.error('Failed to optimize experience. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    generateExperience(lastSubmittedData);
  };

  const copyBullet = async (bullet: string) => {
    try {
      await navigator.clipboard.writeText(bullet);
      toast.success('Bullet copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  const copyAllBullets = async () => {
    const formattedBullets = bullets.map(bullet => `• ${bullet}`).join('\n');
    try {
      await navigator.clipboard.writeText(formattedBullets);
      toast.success('All bullets copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto">
      <Toaster position="top-right" />

      <h1 className="text-2xl sm:text-3xl font-bold text-[#0a192f] dark:text-white mb-2">
        Experience Optimizer
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Transform your work experience into impact-driven, recruiter-ready descriptions
      </p>

      <Card className="mb-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Job Title
            </label>
            <input
              type="text"
              id="jobTitle"
              value={formData.jobTitle}
              onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., Senior Software Engineer"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Company Name
            </label>
            <input
              type="text"
              id="companyName"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., Tech Corp"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="duration" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Duration
            </label>
            <input
              type="text"
              id="duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., 2021 - 2023"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="currentDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Description
            </label>
            <textarea
              id="currentDescription"
              value={formData.currentDescription}
              onChange={(e) => setFormData({ ...formData, currentDescription: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Paste your existing bullet points or description here..."
              rows={6}
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="targetRole" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target Role
            </label>
            <input
              type="text"
              id="targetRole"
              value={formData.targetRole}
              onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., Engineering Manager, Tech Lead"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0a192f] dark:bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-[#112240] dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Optimizing Experience...' : 'Optimize Experience'}
          </button>
        </form>
      </Card>

      {loading && <LoadingSpinner />}

      {bullets.length > 0 && !loading && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0a192f] dark:text-white">
              {showBefore ? 'Original Description' : 'Optimized Experience'}
            </h2>
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={() => setShowBefore(!showBefore)}
                className="flex-1 sm:flex-none px-4 py-2 bg-gray-600 dark:bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
              >
                {showBefore ? 'Show After' : 'Show Before'}
              </button>
              {!showBefore && (
                <button
                  onClick={handleRegenerate}
                  className="flex-1 sm:flex-none px-4 py-2 bg-gray-600 dark:bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
                >
                  Regenerate
                </button>
              )}
            </div>
          </div>

          {showBefore ? (
            <Card borderAccent>
              <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
                {lastSubmittedData.currentDescription}
              </div>
            </Card>
          ) : (
            <>
              <div className="space-y-3">
                {bullets.map((bullet, index) => (
                  <Card key={index} className="group">
                    <div className="flex items-start gap-3">
                      <span className="text-[#f0b429] font-bold mt-1 flex-shrink-0">•</span>
                      <p className="flex-1 text-gray-800 dark:text-gray-200">{bullet}</p>
                      <button
                        onClick={() => copyBullet(bullet)}
                        className="flex-shrink-0 p-2 text-gray-400 hover:text-[#f0b429] transition-colors opacity-0 group-hover:opacity-100"
                        title="Copy bullet"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </button>
                    </div>
                  </Card>
                ))}
              </div>

              <button
                onClick={copyAllBullets}
                className="w-full px-6 py-3 bg-[#f0b429] text-[#0a192f] rounded-lg font-semibold hover:bg-[#d9a024] transition-colors"
              >
                Copy All Bullets
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
