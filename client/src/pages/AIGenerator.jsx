import { 
  Sparkles, MessageSquare, Command, Mic, Layers, Zap, 
  ChevronRight, Send, Copy, RefreshCw, Download, Share2,

  TrendingUp, Clock, Target, Users, Hash, Eye,
  Plus, X, Check, AlertCircle, Info, Settings
} from "lucide-react";
import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

const AIGenerator = () => {
  const [activeInput, setActiveInput] = useState('prompt');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('instagram');
  const [selectedTone, setSelectedTone] = useState('professional');
  const [selectedNiche, setSelectedNiche] = useState('tech');
  const [commandInput, setCommandInput] = useState('');
  const [promptInput, setPromptInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);

  // Mock data
  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: Download, color: 'pink' },
    { id: 'twitter', name: 'Twitter', icon: Download, color: 'blue' },
    { id: 'linkedin', name: 'LinkedIn', icon: Download, color: 'blue' },
    { id: 'youtube', name: 'YouTube', icon: Download, color: 'red' },
    { id: 'facebook', name: 'Facebook', icon: Download, color: 'blue' }
  ];

  const tones = [
    { id: 'professional', label: 'Professional', description: 'Formal and business-like' },
    { id: 'casual', label: 'Casual', description: 'Relaxed and friendly' },
    { id: 'humorous', label: 'Humorous', description: 'Funny and entertaining' },
    { id: 'inspirational', label: 'Inspirational', description: 'Motivating and uplifting' },
    { id: 'educational', label: 'Educational', description: 'Informative and teaching' },
    { id: 'promotional', label: 'Promotional', description: 'Sales and marketing focused' }
  ];

  const niches = [
    { id: 'tech', label: 'Technology', icon: '💻' },
    { id: 'fitness', label: 'Fitness', icon: '💪' },
    { id: 'business', label: 'Business', icon: '💼' },
    { id: 'lifestyle', label: 'Lifestyle', icon: '🌟' },
    { id: 'food', label: 'Food', icon: '🍕' },
    { id: 'travel', label: 'Travel', icon: '✈️' },
    { id: 'fashion', label: 'Fashion', icon: '👗' },
    { id: 'education', label: 'Education', icon: '📚' }
  ];

  const templates = [
    { 
      id: 'fitness', 
      title: 'Fitness Motivation', 
      description: 'Workout tips and healthy lifestyle',
      icon: '💪',
      prompts: ['Morning routine', 'Workout motivation', 'Healthy recipes']
    },
    { 
      id: 'business', 
      title: 'Business Growth', 
      description: 'Entrepreneurship and success tips',
      icon: '💼',
      prompts: ['Leadership advice', 'Business strategy', 'Success stories']
    },
    { 
      id: 'ai', 
      title: 'AI & Technology', 
      description: 'Latest tech trends and AI tools',
      icon: '🤖',
      prompts: ['AI tools review', 'Tech trends', 'Future predictions']
    },
    { 
      id: 'lifestyle', 
      title: 'Lifestyle', 
      description: 'Daily life and personal growth',
      icon: '🌟',
      prompts: ['Self-care tips', 'Life hacks', 'Personal growth']
    }
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate API call
    setTimeout(() => {
      const mockContent = `🚀 **${selectedPlatform.toUpperCase()} POST** 🚀

📝 **Hook:** Want to 10x your productivity in 2024?

💡 **Main Content:**
I've tested 50+ AI tools and these 5 changed everything:

1. ✨ **ToolName** - Saves 10 hours/week
2. 🎯 **ToolName** - 3x output quality  
3. ⚡ **ToolName** - Automates repetitive tasks
4. 📊 **ToolName** - Better data insights
5. 🚀 **ToolName** - Future-proof your workflow

🔥 **Call to Action:**
Which AI tool are you most excited about? Comment below! 👇

#AI #Productivity #TechTools #Innovation #FutureOfWork

---
*Generated with AI • ${new Date().toLocaleDateString()}*`;
      
      setGeneratedContent(mockContent);
      setIsGenerating(false);
    }, 2000);
  };

  const handleCommandGenerate = () => {
    const command = commandInput.toLowerCase();
    if (command.includes('instagram')) {
      setSelectedPlatform('instagram');
    } else if (command.includes('twitter')) {
      setSelectedPlatform('twitter');
    } else if (command.includes('linkedin')) {
      setSelectedPlatform('linkedin');
    }
    handleGenerate();
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Simulate voice recording
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setPromptInput("Create a post about productivity tips and time management strategies for busy professionals...");
      }, 3000);
    }
  };

  const renderInputMethod = () => {
    switch (activeInput) {
      case 'form':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Platform</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {platforms.map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`p-3 rounded-lg border-2 transition ${
                      selectedPlatform === platform.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <platform.icon className={`w-6 h-6 mx-auto mb-1 text-${platform.color}-500`} />
                    <p className="text-xs font-medium">{platform.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Niche</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {niches.map((niche) => (
                  <button
                    key={niche.id}
                    onClick={() => setSelectedNiche(niche.id)}
                    className={`p-3 rounded-lg border-2 transition ${
                      selectedNiche === niche.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{niche.icon}</div>
                    <p className="text-xs font-medium">{niche.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Tone</label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {tones.map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => setSelectedTone(tone.id)}
                    className={`p-3 rounded-lg border-2 text-left transition ${
                      selectedTone === tone.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p className="font-medium text-sm">{tone.label}</p>
                    <p className="text-xs text-gray-600 mt-1">{tone.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Details</label>
              <textarea
                placeholder="Add any specific requirements, keywords, or topics..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
              />
            </div>
          </div>
        );

      case 'prompt':
        return (
          <div className="space-y-4">
            <div className="relative">
              <textarea
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Describe what you want to create... Be as specific as possible for best results.

Example: Create an Instagram post about morning productivity routines for entrepreneurs, include 5 actionable tips and use an inspirational tone."
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={6}
              />
              <button
                onClick={() => setPromptInput('')}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Info className="w-4 h-4" />
              <span>Pro tip: Include your target audience, desired tone, and key topics</span>
            </div>
          </div>
        );

      case 'command':
        return (
          <div className="space-y-4">
            <div className="relative">
              <div className="absolute left-3 top-3 flex items-center pointer-events-none">
                <Command className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCommandGenerate()}
                placeholder="/generate instagram post about productivity"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium mb-2">Quick Commands:</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <div>/generate instagram post about [topic]</div>
                <div>/create twitter thread on [subject]</div>
                <div>/make linkedin article about [topic]</div>
                <div>/youtube script for [video idea]</div>
              </div>
            </div>
          </div>
        );

      case 'templates':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 cursor-pointer transition"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">{template.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{template.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                      <div className="mt-3 space-y-1">
                        {template.prompts.map((prompt, index) => (
                          <button
                            key={index}
                            onClick={() => setPromptInput(`Create a ${template.title.toLowerCase()} post about ${prompt.toLowerCase()}`)}
                            className="block w-full text-left text-sm bg-gray-50 hover:bg-gray-100 px-2 py-1 rounded"
                          >
                            • {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'voice':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <Mic className="w-16 h-16 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold mb-2">Voice Input</h3>
              <p className="text-gray-600 mb-6">Speak naturally and AI will convert your words into engaging content</p>
              
              <button
                onClick={toggleRecording}
                className={`px-8 py-3 rounded-lg font-medium transition ${
                  isRecording 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {isRecording ? (
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                    Stop Recording
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Mic className="w-5 h-5" />
                    Start Recording
                  </div>
                )}
              </button>
              
              {promptInput && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Transcribed Text:</h4>
                  <p className="text-sm text-gray-700">{promptInput}</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'wizard':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Content Creation Wizard</h3>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= wizardStep 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 3 && <div className="w-8 h-1 bg-gray-200 mx-1"></div>}
                  </div>
                ))}
              </div>
            </div>

            {wizardStep === 1 && (
              <div>
                <h4 className="font-medium mb-4">Step 1: Choose Your Niche</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {niches.map((niche) => (
                    <button
                      key={niche.id}
                      onClick={() => setSelectedNiche(niche.id)}
                      className={`p-4 rounded-lg border-2 transition ${
                        selectedNiche === niche.id 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-2xl mb-2">{niche.icon}</div>
                      <p className="font-medium text-sm">{niche.label}</p>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setWizardStep(2)}
                  className="mt-6 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                  Next Step
                </button>
              </div>
            )}

            {wizardStep === 2 && (
              <div>
                <h4 className="font-medium mb-4">Step 2: Select Platform & Tone</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      {platforms.map((platform) => (
                        <button
                          key={platform.id}
                          onClick={() => setSelectedPlatform(platform.id)}
                          className={`p-3 rounded-lg border-2 transition ${
                            selectedPlatform === platform.id 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <platform.icon className={`w-6 h-6 mx-auto mb-1 text-${platform.color}-500`} />
                          <p className="text-xs font-medium">{platform.name}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {tones.map((tone) => (
                        <button
                          key={tone.id}
                          onClick={() => setSelectedTone(tone.id)}
                          className={`p-3 rounded-lg border-2 text-left transition ${
                            selectedTone === tone.id 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <p className="font-medium text-sm">{tone.label}</p>
                          <p className="text-xs text-gray-600">{tone.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setWizardStep(1)}
                    className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setWizardStep(3)}
                    className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {wizardStep === 3 && (
              <div>
                <h4 className="font-medium mb-4">Step 3: Add Your Details</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Main Topic</label>
                    <input
                      type="text"
                      placeholder="What's your post about?"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Key Points (Optional)</label>
                    <textarea
                      placeholder="List 3-5 key points you want to include..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Call to Action</label>
                    <input
                      type="text"
                      placeholder="What do you want people to do?"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setWizardStep(2)}
                    className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Previous
                  </button>
                  <button
                    onClick={handleGenerate}
                    className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                  >
                    Generate Content
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-blue-500" />
              AI Content Generator
            </h1>
            <p className="text-gray-600 mt-2">Create engaging social media content with AI</p>
          </div>

          {/* Input Method Selector */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setActiveInput('form')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeInput === 'form' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Layers className="w-4 h-4 inline mr-2" />
                Form-based
              </button>
              <button
                onClick={() => setActiveInput('prompt')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeInput === 'prompt' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <MessageSquare className="w-4 h-4 inline mr-2" />
                ChatGPT Style
              </button>
              <button
                onClick={() => setActiveInput('command')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeInput === 'command' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Command className="w-4 h-4 inline mr-2" />
                Command Bar
              </button>
              <button
                onClick={() => setActiveInput('templates')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeInput === 'templates' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Zap className="w-4 h-4 inline mr-2" />
                Templates
              </button>
              <button
                onClick={() => setActiveInput('voice')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeInput === 'voice' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Mic className="w-4 h-4 inline mr-2" />
                Voice Input
              </button>
              <button
                onClick={() => setActiveInput('wizard')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeInput === 'wizard' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Layers className="w-4 h-4 inline mr-2" />
                Multi-step Wizard
              </button>
            </div>

            {/* Input Method Content */}
            <div className="min-h-[200px]">
              {renderInputMethod()}
            </div>

            {/* Generate Button */}
            {activeInput !== 'wizard' && (
              <div className="mt-6 flex justify-center">
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Content
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Generated Content */}
          {generatedContent && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500" />
                  Generated Content
                </h3>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                    <Copy className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                    <Download className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={handleGenerate}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                  {generatedContent}
                </pre>
              </div>

              <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>Est. 2.5K reach</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>85% engagement score</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>Best time: 2-4 PM</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AIGenerator;
