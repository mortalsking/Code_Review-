# CodePulse AI - Intelligent Code Manager 🚀

CodePulse AI is a premium, real-time code review and developer growth platform. Powered by the **Groq API (Llama 3.3 70B)**, it provides deep, context-aware analysis for multiple programming languages including JavaScript, Python, and C++.

![Project Preview](https://raw.githubusercontent.com/mortalsking/Code_Review-/main/public/preview.png) *(Note: Add your own screenshot here)*

## ✨ Key Features

- **Multi-Language Support**: Intelligent reviews for JS, Python, and C++ with language-specific anti-pattern detection.
- **Path to Mastery**: A dynamic dashboard that assesses your **Code Health**, **Modern Standards**, and **Best Practices** in real-time.
- **Live AI Engine**: Integrates with the ultra-fast Groq API for near-instant professional feedback.
- **Premium UI**: Sleek dark-mode interface with glassmorphism, neon accents, and smooth Framer Motion animations.
- **One-Click Analysis**: Simple "Run AI Review" workflow with a clean, distraction-free editor.

## 🛠️ Technology Stack

- **Frontend**: React 18 + Vite
- **Styling**: Vanilla CSS (Custom Design System)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **AI Integration**: Groq Cloud (Llama-3.3-70b-versatile)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Groq Cloud API Key ([Get one here](https://console.groq.com/))

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/mortalsking/Code_Review-.git
   cd Code_Review-
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add your Groq API key:
   ```env
   VITE_GROQ_API_KEY=your_groq_api_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to `http://localhost:5173` to start reviewing code!

## 📖 How to Use

1. **Paste your code**: Enter any JavaScript, Python, or C++ snippet into the editor.
2. **Clear if needed**: Use the "Clear Editor" link to reset the workspace.
3. **Run AI Review**: Click the "Run AI Review" button to trigger the analysis.
4. **Explore Insights**: Review the "AI Insights" panel for issues, suggestions, and praises.
5. **Track Progress**: Watch your "Path to Mastery" scores update dynamically based on the quality of your code.

## 🛡️ Security Note

The `.env` file is included in `.gitignore` to prevent your API key from being exposed on GitHub. **Never commit your API key to a public repository.**

## 📄 License

This project is licensed under the MIT License.
