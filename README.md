# LinkedIn Profile Enhancer

An AI-powered Next.js application that helps you optimize your LinkedIn profile with intelligent suggestions for headlines, about sections, skills, and comprehensive profile scoring.

![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)
![Anthropic Claude](https://img.shields.io/badge/Claude-Sonnet%204-orange)

## Features

### 🎯 Headline Generator
- Generate 5 ATS-optimized LinkedIn headline variations
- Tailored to your job title, skills, and target role
- Copy-to-clipboard functionality
- Character count tracking

### 📝 About Section Writer
- Create compelling 3-paragraph LinkedIn summaries
- Written in first person with keyword optimization
- Includes clear call-to-action (CTA)
- Live character counter (2000 character limit)
- Regenerate and copy functionality

### 💡 Skills Optimizer
- Discover top 20 relevant skills for your target role
- Organized into Technical, Soft Skills, and Tools categories
- Interactive tag selection with visual feedback
- Copy selected skills as comma-separated list

### 📊 Profile Strength Scorer
- Comprehensive profile analysis (0-100 score)
- Section-by-section breakdown (headline, about, experience, skills, keywords)
- Animated progress bars
- Expandable accordion with 3 actionable tips per section

### 🎨 Additional Features
- Dark/Light mode toggle
- Fully responsive design (mobile, tablet, desktop)
- Toast notifications for user feedback
- Reusable component architecture
- Loading states and skeleton loaders

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **AI:** Anthropic Claude Sonnet 4 (via @anthropic-ai/sdk)
- **UI Components:** Custom components with react-hot-toast
- **Theme:** next-themes for dark mode support

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Anthropic API key ([Get one here](https://console.anthropic.com/))

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd linkedin-pe
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Create a `.env.local` file in the root directory:
   ```bash
   touch .env.local
   ```

   Add your Anthropic API key:
   ```env
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   ```

   **Important:** Replace `your_anthropic_api_key_here` with your actual API key from [Anthropic Console](https://console.anthropic.com/).

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Getting Your Anthropic API Key

1. Go to [https://console.anthropic.com/](https://console.anthropic.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and add it to your `.env.local` file

**Note:** Keep your API key secure and never commit it to version control. The `.env.local` file is already included in `.gitignore`.

## Project Structure

```
linkedin-pe/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── headline/route.ts    # Headline generation API
│   │   │   ├── about/route.ts       # About section API
│   │   │   ├── skills/route.ts      # Skills optimization API
│   │   │   └── score/route.ts       # Profile scoring API
│   │   ├── headline/page.tsx        # Headline generator page
│   │   ├── about/page.tsx           # About section writer page
│   │   ├── skills/page.tsx          # Skills optimizer page
│   │   ├── score/page.tsx           # Profile scorer page
│   │   ├── experience/page.tsx      # Experience page (placeholder)
│   │   ├── layout.tsx               # Root layout with sidebar
│   │   ├── page.tsx                 # Home page
│   │   └── globals.css              # Global styles
│   └── components/
│       ├── Sidebar.tsx              # Navigation sidebar with theme toggle
│       ├── Card.tsx                 # Reusable card component
│       ├── CopyButton.tsx           # Copy-to-clipboard button
│       ├── LoadingSpinner.tsx       # Loading spinner component
│       └── ThemeProvider.tsx        # Theme provider wrapper
├── .env.local                       # Environment variables (create this)
├── package.json
└── README.md
```

## Usage

### Headline Generator
1. Navigate to the **Headline** section
2. Enter your current job title, top skills, and target role
3. Click "Generate Headlines"
4. Review the 5 generated variations
5. Click "Copy" on your favorite headline

### About Section Writer
1. Navigate to the **About** section
2. Fill in your current role, years of experience, top achievements, and target industry
3. Click "Generate About Section"
4. Review the generated summary and character count
5. Use "Regenerate" for a new version or "Copy" to use it

### Skills Optimizer
1. Navigate to the **Skills** section
2. Enter your job title and target role
3. Click "Generate Skills"
4. Click on skills to select/deselect them (gold = selected, navy outline = unselected)
5. Click "Copy Selected Skills" to copy as comma-separated list

### Profile Scorer
1. Navigate to the **Score** section
2. Paste your complete LinkedIn profile text
3. Click "Analyze Profile"
4. Review your overall score and section breakdowns
5. Expand each section to view actionable tips

## Customization

### Color Scheme
The app uses a navy and gold color scheme:
- Primary Navy: `#0a192f`
- Accent Gold: `#f0b429`

To customize, update the colors in:
- `src/components/Sidebar.tsx`
- Individual page components
- `tailwind.config.ts` (if needed)

### AI Model
The app uses Claude Sonnet 4 (`claude-sonnet-4-20250514`). To change the model, update the `model` parameter in the API routes:
```typescript
const message = await anthropic.messages.create({
  model: 'claude-sonnet-4-20250514', // Change this
  // ...
});
```

## Build for Production

```bash
npm run build
npm start
```

## Troubleshooting

### API Key Issues
- Ensure your `.env.local` file is in the root directory
- Verify the API key is correct and active
- Restart the dev server after adding the API key

### JSON Parsing Errors
- The app includes robust error handling for AI responses
- Check the console for detailed error messages
- Ensure your Anthropic API key has sufficient credits

### Dark Mode Not Working
- Clear your browser cache
- Check that `next-themes` is properly installed
- Verify ThemeProvider is wrapping the app in `layout.tsx`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Anthropic Claude](https://www.anthropic.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## Support

For issues or questions, please open an issue on GitHub or contact the maintainers.

---

**Made with ❤️ for LinkedIn professionals looking to stand out**

