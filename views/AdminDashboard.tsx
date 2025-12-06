import React, { useState } from 'react';
import { Course, Question } from '../types';
import { COURSES } from '../constants';
import { Card, Button, Input, Select } from '../components/UIComponents';
import { generateQuestionWithAI } from '../services/geminiService';
import { Plus, Trash2, Wand2, ArrowLeft, Save } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AdminDashboardProps {
  questions: Question[];
  onAddQuestion: (q: Question) => void;
  onDeleteQuestion: (id: string) => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  questions, 
  onAddQuestion, 
  onDeleteQuestion, 
  onLogout 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'manage'>('overview');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  
  // Form State
  const [isGenerating, setIsGenerating] = useState(false);
  const [newQText, setNewQText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correct, setCorrect] = useState<'A'|'B'|'C'|'D'>('A');

  // Computed Stats
  const statsData = COURSES.map(c => ({
    name: c.id,
    count: questions.filter(q => q.courseId === c.id).length
  }));

  const filteredQuestions = questions.filter(q => q.courseId === selectedCourseId);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newQuestion: Question = {
      id: Date.now().toString(),
      courseId: selectedCourseId,
      text: newQText,
      options: { A: optA, B: optB, C: optC, D: optD },
      correctAnswer: correct
    };
    onAddQuestion(newQuestion);
    resetForm();
  };

  const resetForm = () => {
    setNewQText('');
    setOptA(''); setOptB(''); setOptC(''); setOptD('');
    setCorrect('A');
  };

  const handleAIGenerate = async () => {
    setIsGenerating(true);
    try {
      const courseName = COURSES.find(c => c.id === selectedCourseId)?.name || "";
      const aiData = await generateQuestionWithAI(courseName, filteredQuestions.length);
      
      const newQuestion: Question = {
        id: Date.now().toString(),
        courseId: selectedCourseId,
        ...aiData
      };
      
      onAddQuestion(newQuestion);
    } catch (err) {
      alert("Failed to generate question. Check console or API Key.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Admin Header */}
      <header className="bg-indigo-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
            <span className="bg-indigo-800 text-xs px-2 py-1 rounded">v2.0</span>
          </div>
          <Button variant="secondary" onClick={onLogout} className="text-sm bg-indigo-800 border-indigo-700 text-white hover:bg-indigo-700">
            Logout
          </Button>
        </div>
      </header>

      <div className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 flex flex-col md:flex-row gap-6">
        
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'overview' ? 'bg-white text-indigo-600 shadow' : 'text-gray-600 hover:bg-white hover:text-gray-900'}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('manage')}
            className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'manage' ? 'bg-white text-indigo-600 shadow' : 'text-gray-600 hover:bg-white hover:text-gray-900'}`}
          >
            Manage Questions
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {statsData.map((stat, idx) => (
                  <Card key={stat.name} className="flex flex-col items-center justify-center py-8">
                    <div className="text-3xl font-bold text-gray-900">{stat.count}</div>
                    <div className="text-sm text-gray-500 mt-1">{stat.name}</div>
                  </Card>
                ))}
              </div>
              <Card>
                <h3 className="text-lg font-bold text-gray-800 mb-6">Question Distribution</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={statsData}>
                      <XAxis dataKey="name" tick={{fontSize: 12}} interval={0} />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                        {statsData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill="#4f46e5" />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'manage' && (
            <div className="space-y-6">
              {/* Controls */}
              <Card className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="w-full sm:w-1/2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Course</label>
                  <Select value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)}>
                    {COURSES.map(c => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
                  </Select>
                </div>
                <div className="flex gap-2 self-end">
                  <Button onClick={handleAIGenerate} isLoading={isGenerating} className="bg-gradient-to-r from-purple-600 to-indigo-600 border-none">
                    <Wand2 className="w-4 h-4 mr-2" />
                    AI Generate
                  </Button>
                </div>
              </Card>

              {/* Add New Form */}
              <Card>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <Plus className="w-5 h-5 mr-2" /> Add Question Manually
                </h3>
                <form onSubmit={handleManualSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">Question Text</label>
                    <Input required value={newQText} onChange={e => setNewQText(e.target.value)} placeholder="e.g., What is the capital of France?" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['A', 'B', 'C', 'D'].map(opt => (
                      <div key={opt}>
                        <label className="text-xs font-semibold text-gray-500">Option {opt}</label>
                        <Input 
                          required 
                          value={opt === 'A' ? optA : opt === 'B' ? optB : opt === 'C' ? optC : optD}
                          onChange={e => {
                            if(opt==='A') setOptA(e.target.value);
                            if(opt==='B') setOptB(e.target.value);
                            if(opt==='C') setOptC(e.target.value);
                            if(opt==='D') setOptD(e.target.value);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">Correct Answer</label>
                    <Select value={correct} onChange={e => setCorrect(e.target.value as any)}>
                      <option value="A">Option A</option>
                      <option value="B">Option B</option>
                      <option value="C">Option C</option>
                      <option value="D">Option D</option>
                    </Select>
                  </div>
                  <div className="flex justify-end">
                    <Button type="submit">
                      <Save className="w-4 h-4 mr-2" /> Save Question
                    </Button>
                  </div>
                </form>
              </Card>

              {/* List */}
              <div className="space-y-4">
                 <h3 className="text-lg font-bold text-gray-800">Existing Questions ({filteredQuestions.length})</h3>
                 {filteredQuestions.length === 0 && <p className="text-gray-500 italic">No questions found for this course.</p>}
                 {filteredQuestions.map(q => (
                   <div key={q.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex justify-between items-start group hover:border-indigo-300 transition-colors">
                     <div>
                       <p className="font-medium text-gray-900 mb-2">{q.text}</p>
                       <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-gray-600">
                         <span className={q.correctAnswer === 'A' ? 'text-green-600 font-semibold' : ''}>A: {q.options.A}</span>
                         <span className={q.correctAnswer === 'B' ? 'text-green-600 font-semibold' : ''}>B: {q.options.B}</span>
                         <span className={q.correctAnswer === 'C' ? 'text-green-600 font-semibold' : ''}>C: {q.options.C}</span>
                         <span className={q.correctAnswer === 'D' ? 'text-green-600 font-semibold' : ''}>D: {q.options.D}</span>
                       </div>
                     </div>
                     <button 
                      onClick={() => onDeleteQuestion(q.id)}
                      className="text-gray-400 hover:text-red-600 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                       <Trash2 className="w-5 h-5" />
                     </button>
                   </div>
                 ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
