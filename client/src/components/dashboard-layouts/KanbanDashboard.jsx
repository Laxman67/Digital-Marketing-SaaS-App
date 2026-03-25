import { useState } from "react";
import { Calendar, Plus, ChevronRight, Clock, CheckCircle, AlertCircle, Edit3, Trash2, GripVertical } from "lucide-react";

const KanbanDashboard = () => {
  const [kanbanColumns, setKanbanColumns] = useState([
    { 
      title: "Ideas", 
      items: [
        { id: 1, title: "AI trends post", description: "Latest AI tools and trends", priority: "high", tags: ["AI", "Tech"] },
        { id: 2, title: "Tutorial video", description: "How to use our new feature", priority: "medium", tags: ["Tutorial"] },
        { id: 3, title: "Case study", description: "Customer success story", priority: "low", tags: ["Case Study"] }
      ]
    },
    { 
      title: "Drafts", 
      items: [
        { id: 4, title: "Q&A session", description: "Answer common questions", priority: "high", tags: ["Q&A"] },
        { id: 5, title: "Product review", description: "In-depth product analysis", priority: "medium", tags: ["Review"] }
      ]
    },
    { 
      title: "Scheduled", 
      items: [
        { id: 6, title: "Monday motivation", description: "Weekly motivational post", priority: "high", tags: ["Motivation"], scheduledFor: "2024-03-25 09:00" },
        { id: 7, title: "Wednesday tips", description: "Productivity tips", priority: "medium", tags: ["Tips"], scheduledFor: "2024-03-27 14:00" }
      ]
    },
    { 
      title: "Published", 
      items: [
        { id: 8, title: "Weekend recap", description: "Weekly summary post", priority: "low", tags: ["Recap"], publishedOn: "2024-03-24", engagement: "1.2K" },
        { id: 9, title: "Tool showcase", description: "Featured tool presentation", priority: "medium", tags: ["Tools"], publishedOn: "2024-03-23", engagement: "3.5K" }
      ]
    }
  ]);

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityBorder = (priority) => {
    switch(priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const handleDragStart = (e, columnId, itemId) => {
    e.dataTransfer.setData('columnId', columnId);
    e.dataTransfer.setData('itemId', itemId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetColumnId) => {
    e.preventDefault();
    const sourceColumnId = e.dataTransfer.getData('columnId');
    const itemId = parseInt(e.dataTransfer.getData('itemId'));
    
    if (sourceColumnId === targetColumnId) return;
    
    setKanbanColumns(prev => {
      const newColumns = [...prev];
      const sourceColumn = newColumns.find(col => col.title === sourceColumnId);
      const targetColumn = newColumns.find(col => col.title === targetColumnId);
      const item = sourceColumn.items.find(item => item.id === itemId);
      
      sourceColumn.items = sourceColumn.items.filter(item => item.id !== itemId);
      targetColumn.items.push(item);
      
      return newColumns;
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Pipeline</h1>
          <p className="text-gray-600">Manage your content workflow from idea to publication</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Calendar View
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Content
          </button>
        </div>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {kanbanColumns.map((column, index) => (
          <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{column.title}</h3>
              <span className="text-sm text-gray-600">{column.items.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  column.title === "Ideas" ? "bg-blue-500" :
                  column.title === "Drafts" ? "bg-yellow-500" :
                  column.title === "Scheduled" ? "bg-purple-500" :
                  "bg-green-500"
                }`}
                style={{ width: `${(column.items.length / 9) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {kanbanColumns.map((column, columnIndex) => (
          <div
            key={columnIndex}
            className="bg-gray-50 rounded-xl p-4"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.title)}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <GripVertical className="w-4 h-4 text-gray-400" />
                {column.title}
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{column.items.length}</span>
                <button className="p-1 hover:bg-gray-200 rounded transition">
                  <Plus className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="space-y-3 min-h-[400px]">
              {column.items.map((item) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, column.title, item.id)}
                  className={`bg-white p-4 rounded-lg border-l-4 ${getPriorityBorder(item.priority)} cursor-move hover:shadow-md transition`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900 text-sm">{item.title}</h4>
                    <div className="flex items-center gap-1">
                      <button className="p-1 hover:bg-gray-100 rounded transition">
                        <Edit3 className="w-3 h-3 text-gray-400" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded transition">
                        <Trash2 className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-600 mb-3">{item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {item.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${getPriorityColor(item.priority)}`}>
                      {item.priority}
                    </span>
                  </div>

                  {item.scheduledFor && (
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-1 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      {item.scheduledFor}
                    </div>
                  )}

                  {item.publishedOn && (
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-gray-600">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        {item.publishedOn}
                      </div>
                      <span className="text-green-600 font-medium">{item.engagement}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
            <div className="flex items-center gap-2 mb-2">
              <Plus className="w-4 h-4 text-blue-500" />
              <span className="font-medium">Add Idea</span>
            </div>
            <p className="text-sm text-gray-600">Create new content idea</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-yellow-500" />
              <span className="font-medium">Review Drafts</span>
            </div>
            <p className="text-sm text-gray-600">Review and edit drafts</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-purple-500" />
              <span className="font-medium">Schedule Posts</span>
            </div>
            <p className="text-sm text-gray-600">Schedule content for publishing</p>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="font-medium">View Analytics</span>
            </div>
            <p className="text-sm text-gray-600">Analyze published content</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default KanbanDashboard;
