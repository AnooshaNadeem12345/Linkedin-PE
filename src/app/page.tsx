import Card from '@/components/Card';

export default function Home() {
  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#0a192f] dark:text-white mb-4">
        Welcome to LinkedIn Profile Enhancer
      </h1>
      <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg mb-6">
        Optimize your LinkedIn profile with AI-powered suggestions.
      </p>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold text-[#0a192f] dark:text-white mb-3">
          Features
        </h2>
        <ul className="space-y-2 text-gray-600 dark:text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-[#f0b429] font-bold">•</span>
            <span><strong>Headline Generator:</strong> Create ATS-optimized headlines that attract recruiters</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#f0b429] font-bold">•</span>
            <span><strong>About Section Writer:</strong> Craft compelling summaries that tell your story</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#f0b429] font-bold">•</span>
            <span><strong>Skills Optimizer:</strong> Identify the most relevant skills for your target role</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#f0b429] font-bold">•</span>
            <span><strong>Profile Scorer:</strong> Get comprehensive analysis with actionable tips</span>
          </li>
        </ul>
      </Card>

      <Card borderAccent>
        <p className="text-gray-700 dark:text-gray-300">
          Use the sidebar to navigate through different sections and start optimizing your profile today!
        </p>
      </Card>
    </div>
  );
}
