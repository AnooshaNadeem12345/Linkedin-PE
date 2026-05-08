'use client';

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import Card from '@/components/Card';
import CopyButton from '@/components/CopyButton';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function AboutPage() {
  const [formData, setFormData] = useState({
    currentRole: '',
    yearsExperience: '',
    achievements: '',
    targetIndustry: '',
  });
  const [aboutText, setAboutText] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastSubmittedData, setLastSubmittedData] = useState(formData);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await generateAbout(formData);
  };

  const generateAbout = async (data: typeof formData) => {
    setLoading(true);
    setAboutText('');
    setLastSubmittedData(data);

    try {
      const response = await fetch('/api/about', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to generate about section');
      }

      const result = await response.json();
      setAboutText(result.aboutText);
      toast.success('About section generated successfully!');
    } catch (error) {
      toast.error('Failed to generate about section. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    generateAbout(lastSubmittedData);
  };

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto">
      <Toaster position="top-right" />

      <h1 className="text-2xl sm:text-3xl font-bold text-[#0a192f] dark:text-white mb-2">
        About Section Writer
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Generate a compelling LinkedIn summary that showcases your expertise
      </p>

      <Card className="mb-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="currentRole" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Role
            </label>
            <input
              type="text"
              id="currentRole"
              value={formData.currentRole}
              onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., Senior Product Manager"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="yearsExperience" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Years of Experience
            </label>
            <input
              type="number"
              id="yearsExperience"
              value={formData.yearsExperience}
              onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., 5"
              min="0"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="achievements" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Top 3 Achievements
            </label>
            <textarea
              id="achievements"
              value={formData.achievements}
              onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="List your top 3 professional achievements, one per line"
              rows={5}
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="targetIndustry" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target Industry
            </label>
            <input
              type="text"
              id="targetIndustry"
              value={formData.targetIndustry}
              onChange={(e) => setFormData({ ...formData, targetIndustry: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., SaaS, FinTech, Healthcare"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0a192f] dark:bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-[#112240] dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Generating About Section...' : 'Generate About Section'}
          </button>
        </form>
      </Card>

      {loading && <LoadingSpinner />}

      {aboutText && !loading && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0a192f] dark:text-white">
              Your LinkedIn Summary
            </h2>
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={handleRegenerate}
                className="flex-1 sm:flex-none px-4 py-2 bg-gray-600 dark:bg-gray-700 text-white rounded-lg font-medium hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
              >
                Regenerate
              </button>
              <CopyButton text={aboutText} className="flex-1 sm:flex-none" />
            </div>
          </div>

          <Card borderAccent>
            <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
              {aboutText}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">Character count:</span>
                <span className={`text-sm font-semibold ${
                  aboutText.length > 2000 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
                }`}>
                  {aboutText.length} / 2000
                </span>
              </div>
              {aboutText.length > 2000 && (
                <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                  ⚠️ Warning: Exceeds LinkedIn's 2000 character limit
                </p>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
