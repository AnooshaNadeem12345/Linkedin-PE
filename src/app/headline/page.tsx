'use client';

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import Card from '@/components/Card';
import CopyButton from '@/components/CopyButton';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function HeadlinePage() {
  const [formData, setFormData] = useState({
    jobTitle: '',
    skills: '',
    targetRole: '',
  });
  const [headlines, setHeadlines] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setHeadlines([]);

    try {
      const response = await fetch('/api/headline', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to generate headlines');
      }

      const data = await response.json();
      setHeadlines(data.headlines);
      toast.success('Headlines generated successfully!');
    } catch (error) {
      toast.error('Failed to generate headlines. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto">
      <Toaster position="top-right" />

      <h1 className="text-2xl sm:text-3xl font-bold text-[#0a192f] dark:text-white mb-2">
        Headline Generator
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Generate ATS-optimized LinkedIn headlines that attract recruiters
      </p>

      <Card className="mb-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Job Title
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
            <label htmlFor="skills" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Top Skills (comma separated)
            </label>
            <input
              type="text"
              id="skills"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#f0b429] focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., React, TypeScript, Node.js, AWS"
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
              placeholder="e.g., Tech Lead, Engineering Manager"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0a192f] dark:bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-[#112240] dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Generating Headlines...' : 'Generate Headlines'}
          </button>
        </form>
      </Card>

      {loading && <LoadingSpinner />}

      {headlines.length > 0 && !loading && (
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0a192f] dark:text-white mb-4">
            Your Generated Headlines
          </h2>
          {headlines.map((headline, index) => (
            <Card key={index} borderAccent>
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="flex-1">
                  <p className="text-gray-800 dark:text-gray-200">{headline}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {headline.length} characters
                  </p>
                </div>
                <CopyButton text={headline} className="w-full sm:w-auto" />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
