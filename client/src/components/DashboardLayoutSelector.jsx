import { useState } from "react";
import { ChevronDown, Layout, BarChart3, Sparkles, Target, Calendar, Users, Zap, Grid, MessageSquare, Split, Smartphone, Crown } from "lucide-react";

const DashboardLayoutSelector = ({ currentLayout, onLayoutChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const layouts = [
    { id: 'professional', name: 'Professional Unified', icon: Crown, description: 'All-in-one premium dashboard', featured: true },
    { id: 'minimal', name: 'Minimal SaaS', icon: Layout, description: 'Clean metrics + CTA' },
    { id: 'analytics', name: 'Data Analytics', icon: BarChart3, description: 'Charts + insights' },
    { id: 'creator', name: 'Creator Focus', icon: Sparkles, description: 'Content ideas + streak' },
    { id: 'agency', name: 'Agency', icon: Users, description: 'Multi-client view' },
    { id: 'ai-first', name: 'AI First', icon: Zap, description: 'Central AI input' },
    { id: 'gamified', name: 'Gamified', icon: Target, description: 'XP + progress bars' },
    { id: 'kanban', name: 'Kanban', icon: Grid, description: 'Content pipeline' },
    { id: 'feed', name: 'Feed Style', icon: MessageSquare, description: 'Social feed layout' },
    { id: 'split', name: 'Split Screen', icon: Split, description: 'Analytics + generator' },
    { id: 'mobile', name: 'Mobile First', icon: Smartphone, description: 'Compact layout' }
  ];

  const currentLayoutData = layouts.find(l => l.id === currentLayout);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition"
      >
        <currentLayoutData.icon className="w-4 h-4" />
        <span className="font-medium">{currentLayoutData.name}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Dashboard Layouts</h3>
            <p className="text-sm text-gray-600 mt-1">Choose your preferred dashboard view</p>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {layouts.map(layout => (
              <button
                key={layout.id}
                onClick={() => {
                  onLayoutChange(layout.id);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 flex items-start gap-3 hover:bg-gray-50 transition ${
                  currentLayout === layout.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                } ${layout.featured ? 'bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200' : ''}`}
              >
                <layout.icon className={`w-5 h-5 mt-0.5 ${
                  currentLayout === layout.id ? 'text-blue-600' : layout.featured ? 'text-purple-600' : 'text-gray-400'
                }`} />
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <div className={`font-medium text-gray-900 ${layout.featured ? 'text-purple-900' : ''}`}>
                      {layout.name}
                    </div>
                    {layout.featured && (
                      <span className="px-2 py-1 bg-purple-600 text-white text-xs rounded-full font-medium">
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">{layout.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayoutSelector;
