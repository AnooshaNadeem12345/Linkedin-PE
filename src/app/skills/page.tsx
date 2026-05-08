'use client';

import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';

interface SkillsResult {
  technical: string[];
  soft: string[];
  tools: string[];
}

export default function SkillsPage() {
  const [formData, setFormData] = useState({
    jobTitle: '',
    targetRole: '',
  });
  const [skills, setSkills] = useState<SkillsResult | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSkills(null);
    setSelectedSkills(new Set());

    try {
      const response = await fetch('/api/skills', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to generate skills');
      }

      const data = await response.json();
      setSkills(data);
      toast.success('Skills generated successfully!');
    } catch (error) {
      toast.error('Failed to generate skills. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSkill = (skill: string) => {
    const newSelected = new Set(selectedSkills);
    if (newSelected.has(skill)) {
      newSelected.delete(skill);
    } else {
      newSelected.add(skill);
    }
    setSelectedSkills(newSelected);
  };

  const copySelectedSkills = async () => {
    if (selectedSkills.size === 0) {
      toast.error('Please select at least one skill');
      return;
    }

    const skillsList = Array.from(selectedSkills).join(', ');
    try {
      await navigator.clipboard.writeText(skillsList);
      toast.success(`Copied ${selectedSkills.size} skills to clipboard!`);
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  const renderSkillChip = (skill: string) => {
    const isSelected = selectedSkills.has(skill);
    return (
      <button
        key={skill}
        onClick={() => toggleSkill(skill)}
        className={`
          px-4 py-2 rounded-full font-medium transition-all
          ${
            isSelected
              ? 'bg-[#f0b429] text-[#0a192f] shadow-md'
              : 'bg-white dark:bg-gray-700 text-[#0a192f] dark:text-white border-2 border-[#0a192f] dark:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-600'
          }
        `}
      >
        {skill}
      </button>
    );
  };

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto">
      <Toaster position="top-right" />

      <h1 className="text-2xl sm:text-3xl font-bold text-[#0a192f] dark:text-white mb-2">
        Skills Optimizer
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Discover the most relevant skills for your target role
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
              placeholder="e.g., Software Engineer"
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
              placeholder="e.g., Senior Full Stack Developer"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0a192f] dark:bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-[#112240] dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Generating Skills...' : 'Generate Skills'}
          </button>
        </form>
      </Card>

      {loading && <LoadingSpinner />}

      {skills && !loading && (
        <div className="space-y-6">
          {/* Copy Button */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Click skills to select them ({selectedSkills.size} selected)
            </p>
            <button
              onClick={copySelectedSkills}
              disabled={selectedSkills.size === 0}
              className="w-full sm:w-auto px-6 py-2 bg-[#f0b429] text-[#0a192f] rounded-lg font-semibold hover:bg-[#d9a024] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Copy Selected Skills
            </button>
          </div>

          {/* Technical Skills */}
          <Card borderAccent>
            <h2 className="text-xl font-bold text-[#0a192f] dark:text-white mb-4">
              Technical Skills
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.technical.map((skill) => renderSkillChip(skill))}
            </div>
          </Card>

          {/* Soft Skills */}
          <Card borderAccent>
            <h2 className="text-xl font-bold text-[#0a192f] dark:text-white mb-4">
              Soft Skills
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.soft.map((skill) => renderSkillChip(skill))}
            </div>
          </Card>

          {/* Tools & Technologies */}
          <Card borderAccent>
            <h2 className="text-xl font-bold text-[#0a192f] dark:text-white mb-4">
              Tools & Technologies
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.tools.map((skill) => renderSkillChip(skill))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
