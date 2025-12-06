import React, { useState, useEffect } from 'react';
import { Question, Course } from '../types';
import { Card, Button } from '../components/UIComponents';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface StudentQuizProps {
  course: Course;
  questions: Question[];
  onExit: () => void;
}

export const StudentQuiz: React.FC<StudentQuizProps> = ({ course, questions, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // If no questions exist
  if (questions.length === 0) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center">
        <Card>
          <div className="mb-4 text-yellow-500 flex justify-center">
            <XCircle size={48} />
          </div>
          <h2 className="text-xl font-bold mb-2">No Questions Available</h2>
          <p className="text-gray-600 mb-6">The instructor hasn't added any questions for {course.name} yet.</p>
          <Button onClick={onExit} variant="secondary">Return to Menu</Button>
        </Card>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleOptionSelect = (key: string) => {
    if (!isSubmitted) {
      setSelectedOption(key);
    }
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    setIsSubmitted(true);
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-md mx-auto mt-20">
        <Card className="text-center">
          <div className="mb-6 flex justify-center">
            {percentage >= 70 ? (
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <CheckCircle2 size={40} />
              </div>
            ) : (
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <RotateCcw size={40} />
              </div>
            )}
          </div>
          
          <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
          <p className="text-gray-500 mb-6">{course.name}</p>
          
          <div className="text-5xl font-black text-indigo-600 mb-2">{score}/{questions.length}</div>
          <p className="text-lg font-medium text-gray-700 mb-8">{percentage}% Score</p>
          
          <div className="space-y-3">
            <Button onClick={onExit} variant="primary" className="w-full">
              Return to Menu
            </Button>
            <Button onClick={() => {
              setCurrentIndex(0);
              setScore(0);
              setSelectedOption(null);
              setIsSubmitted(false);
              setIsFinished(false);
            }} variant="secondary" className="w-full">
              Retake Quiz
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-lg font-bold text-gray-900">{course.name}</h1>
          <span className="text-sm text-gray-500">Question {currentIndex + 1} of {questions.length}</span>
        </div>
        <Button variant="ghost" onClick={onExit} className="text-sm">Exit</Button>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-indigo-600 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <Card>
        <h3 className="text-xl font-medium text-gray-900 mb-6 leading-relaxed">
          {currentQuestion.text}
        </h3>

        <div className="space-y-3">
          {Object.entries(currentQuestion.options).map(([key, value]) => {
            let stateClasses = "border-gray-200 hover:bg-gray-50";
            
            if (selectedOption === key) {
              stateClasses = "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600";
            }

            if (isSubmitted) {
              if (key === currentQuestion.correctAnswer) {
                stateClasses = "border-green-500 bg-green-50 ring-1 ring-green-500 text-green-700";
              } else if (key === selectedOption && key !== currentQuestion.correctAnswer) {
                stateClasses = "border-red-500 bg-red-50 ring-1 ring-red-500 text-red-700";
              } else {
                stateClasses = "border-gray-200 opacity-50";
              }
            }

            return (
              <button
                key={key}
                disabled={isSubmitted}
                onClick={() => handleOptionSelect(key)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${stateClasses} flex items-center justify-between group`}
              >
                <span className="flex items-center">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 ${
                    isSubmitted && key === currentQuestion.correctAnswer ? 'bg-green-200 text-green-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {key}
                  </span>
                  {value}
                </span>
                {isSubmitted && key === currentQuestion.correctAnswer && <CheckCircle2 className="text-green-600 w-5 h-5" />}
                {isSubmitted && key === selectedOption && key !== currentQuestion.correctAnswer && <XCircle className="text-red-600 w-5 h-5" />}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          {!isSubmitted ? (
            <Button 
              onClick={handleSubmit} 
              disabled={!selectedOption}
              className="w-full sm:w-auto"
            >
              Submit Answer
            </Button>
          ) : (
            <Button onClick={handleNext} className="w-full sm:w-auto">
              {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'} <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};
