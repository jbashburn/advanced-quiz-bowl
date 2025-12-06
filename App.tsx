import React, { useState } from 'react';
import { ViewState, Question, Course } from './types';
import { INITIAL_QUESTIONS, COURSES } from './constants';
import { Card, Button, Input, Select } from './components/UIComponents';
import { StudentQuiz } from './views/StudentQuiz';
import { AdminDashboard } from './views/AdminDashboard';
import { GraduationCap, ShieldCheck, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  
  // Admin Login State
  const [adminPass, setAdminPass] = useState('');
  
  // -- Handlers --

  const handleAdminLogin = () => {
    if (adminPass === 'admin') {
      setView(ViewState.ADMIN_DASHBOARD);
      setAdminPass('');
    } else {
      alert("Incorrect password (hint: admin)");
    }
  };

  const handleStartQuiz = () => {
    if (selectedCourse) {
      setView(ViewState.STUDENT_QUIZ);
    }
  };

  const addQuestion = (q: Question) => {
    setQuestions(prev => [...prev, q]);
  };

  const deleteQuestion = (id: string) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  // -- Render Logic --

  const renderHome = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-indigo-50 to-blue-50">
      <div className="text-center mb-12">
        <div className="inline-block p-4 rounded-full bg-white shadow-xl mb-6">
          <GraduationCap size={64} className="text-indigo-600" />
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Advanced Quiz Bowl</h1>
        <p className="text-lg text-gray-600 max-w-md mx-auto">
          Test your knowledge across multiple disciplines or manage the curriculum with AI assistance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <button 
          onClick={() => setView(ViewState.STUDENT_SELECT)}
          className="group relative bg-white p-8 rounded-2xl shadow-lg border border-transparent hover:border-indigo-100 hover:shadow-xl transition-all duration-300 text-left"
        >
          <div className="absolute top-6 right-6 bg-indigo-100 p-2 rounded-lg group-hover:bg-indigo-600 transition-colors">
            <BookOpen className="text-indigo-600 group-hover:text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Student Portal</h2>
          <p className="text-gray-500">Select a course and take a quiz to test your mastery.</p>
        </button>

        <button 
          onClick={() => setView(ViewState.ADMIN_LOGIN)}
          className="group relative bg-white p-8 rounded-2xl shadow-lg border border-transparent hover:border-indigo-100 hover:shadow-xl transition-all duration-300 text-left"
        >
          <div className="absolute top-6 right-6 bg-purple-100 p-2 rounded-lg group-hover:bg-purple-600 transition-colors">
            <ShieldCheck className="text-purple-600 group-hover:text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Access</h2>
          <p className="text-gray-500">Manage questions, view analytics, and use AI tools.</p>
        </button>
      </div>
    </div>
  );

  const renderAdminLogin = () => (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Administrator Login</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <Input 
              type="password" 
              value={adminPass} 
              onChange={(e) => setAdminPass(e.target.value)} 
              placeholder="Enter password..."
            />
          </div>
          <Button onClick={handleAdminLogin} className="w-full">Login</Button>
          <Button variant="ghost" onClick={() => setView(ViewState.HOME)} className="w-full">Cancel</Button>
        </div>
      </Card>
    </div>
  );

  const renderStudentSelect = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <h2 className="text-2xl font-bold mb-2 text-center">Select Your Course</h2>
        <p className="text-gray-500 text-center mb-8">Choose a subject to begin the quiz.</p>
        
        <div className="space-y-4">
          <Select 
            value={selectedCourse?.id || ''} 
            onChange={(e) => {
              const course = COURSES.find(c => c.id === e.target.value);
              setSelectedCourse(course || null);
            }}
          >
            <option value="" disabled>-- Select a Course --</option>
            {COURSES.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </Select>
          
          <Button 
            onClick={handleStartQuiz} 
            disabled={!selectedCourse} 
            className="w-full"
          >
            Start Quiz
          </Button>
          <Button variant="ghost" onClick={() => setView(ViewState.HOME)} className="w-full">Back to Menu</Button>
        </div>
      </Card>
    </div>
  );

  return (
    <>
      {view === ViewState.HOME && renderHome()}
      {view === ViewState.ADMIN_LOGIN && renderAdminLogin()}
      {view === ViewState.ADMIN_DASHBOARD && (
        <AdminDashboard 
          questions={questions} 
          onAddQuestion={addQuestion} 
          onDeleteQuestion={deleteQuestion}
          onLogout={() => setView(ViewState.HOME)}
        />
      )}
      {view === ViewState.STUDENT_SELECT && renderStudentSelect()}
      {view === ViewState.STUDENT_QUIZ && selectedCourse && (
        <StudentQuiz 
          course={selectedCourse} 
          questions={questions.filter(q => q.courseId === selectedCourse.id)}
          onExit={() => {
            setSelectedCourse(null);
            setView(ViewState.HOME);
          }}
        />
      )}
    </>
  );
};

export default App;
