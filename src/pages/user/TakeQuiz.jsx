import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuizStore } from '../../store/quizStore';
import toast from 'react-hot-toast';

/**
 * Take Quiz Page
 * Full-screen quiz taking experience with timer
 */
export default function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const {
    currentAttempt,
    currentQuiz,
    questions,
    currentQuestionIndex,
    answers,
    remainingSeconds,
    isSubmitting,
    startQuiz,
    saveAnswer,
    setCurrentQuestionIndex,
    nextQuestion,
    prevQuestion,
    updateRemainingTime,
    submitQuiz,
    recordTabSwitch,
    clearQuizState
  } = useQuizStore();
  
  const [isLoading, setIsLoading] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [tabSwitchWarning, setTabSwitchWarning] = useState(false);

  // Fullscreen functions
  const enterFullscreen = useCallback(() => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen().catch(err => console.log('Fullscreen error:', err));
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }, []);

  // Track fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Start quiz on mount
  useEffect(() => {
    initQuiz();
    
    // Enter fullscreen when quiz loads
    const timer = setTimeout(() => {
      enterFullscreen();
    }, 500);
    
    return () => {
      clearTimeout(timer);
      // Exit fullscreen on unmount
      exitFullscreen();
    };
  }, [id]);

  // Timer effect
  useEffect(() => {
    if (!currentAttempt || remainingSeconds <= 0) return;
    
    const timer = setInterval(() => {
      if (remainingSeconds <= 1) {
        handleTimeUp();
      } else {
        updateRemainingTime(remainingSeconds - 1);
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [remainingSeconds, currentAttempt]);

  // Tab visibility detection
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && currentAttempt) {
        recordTabSwitch();
        setTabSwitchWarning(true);
        setTimeout(() => setTabSwitchWarning(false), 3000);
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [currentAttempt]);

  // Prevent accidental navigation
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (currentAttempt) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [currentAttempt]);

  const initQuiz = async () => {
    try {
      const { isResume } = await startQuiz(id);
      if (isResume) {
        toast.success('Resuming your quiz...');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to start quiz';
      toast.error(message);
      navigate('/quizzes');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTimeUp = async () => {
    toast.error('Time is up! Submitting your quiz...');
    await handleSubmit(true);
  };

  const handleOptionSelect = (questionId, optionId, isMultiple) => {
    const currentAnswers = answers[questionId] || [];
    
    let newSelection;
    if (isMultiple) {
      if (currentAnswers.includes(optionId)) {
        newSelection = currentAnswers.filter(id => id !== optionId);
      } else {
        newSelection = [...currentAnswers, optionId];
      }
    } else {
      newSelection = [optionId];
    }
    
    saveAnswer(questionId, newSelection);
  };

  const handleSubmit = async (autoSubmitted = false) => {
    try {
      const result = await submitQuiz(autoSubmitted);
      toast.success('Quiz submitted successfully!');
      navigate(`/result/${result.attempt._id}`);
    } catch (error) {
      toast.error('Failed to submit quiz');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-gray-600">Loading quiz...</span>
        </div>
      </div>
    );
  }

  if (!currentQuiz || !questions.length) {
    return null;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestion._id] || [];
  const answeredCount = Object.keys(answers).length;
  const isLowTime = remainingSeconds < 60;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-50 to-indigo-50 flex flex-col">
      {/* Tab Switch Warning */}
      {tabSwitchWarning && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
          <div className="bg-amber-100 border border-amber-300 text-amber-800 px-4 py-2 rounded-lg flex items-center gap-2 text-sm shadow-lg">
            <i className="fas fa-exclamation-triangle"></i>
            Tab switch detected!
          </div>
        </div>
      )}

      {/* Fullscreen Exit Warning */}
      {!isFullscreen && currentAttempt && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50">
          <div className="bg-red-100 border border-red-300 text-red-800 px-4 py-2 rounded-lg flex items-center gap-3 text-sm shadow-lg">
            <i className="fas fa-compress-alt"></i>
            <span>Fullscreen mode recommended</span>
            <button 
              onClick={enterFullscreen}
              className="px-3 py-1 bg-red-600 text-white rounded text-xs font-medium hover:bg-red-700 transition-colors"
            >
              <i className="fas fa-expand mr-1"></i>
              Enable
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white shadow-sm">
        <div>
          <h1 className="text-sm font-medium text-gray-800 truncate max-w-xs flex items-center gap-2">
            <i className="fas fa-book-open text-indigo-600"></i>
            {currentQuiz.title}
          </h1>
          <p className="text-xs text-gray-500">
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Fullscreen Toggle */}
          <button
            onClick={isFullscreen ? exitFullscreen : enterFullscreen}
            className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            <i className={`fas ${isFullscreen ? 'fa-compress' : 'fa-expand'}`}></i>
          </button>
          
          {/* Timer */}
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
            isLowTime ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-gray-100 text-gray-700'
          }`}>
            <i className="fas fa-clock"></i>
            <span className="font-mono text-sm font-medium">
              {formatTime(remainingSeconds)}
            </span>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="h-1.5 bg-gray-200">
        <div 
          className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300"
          style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-4 lg:p-6">
        <div className="max-w-2xl mx-auto">
          {/* Question */}
          <div className="mb-6 bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-start gap-3 mb-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium flex items-center justify-center shadow-md">
                {currentQuestionIndex + 1}
              </span>
              <div>
                <p className="text-base text-gray-800 leading-relaxed font-medium">
                  {currentQuestion.questionText}
                </p>
                <p className="text-xs text-gray-500 mt-2 flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <i className={`fas ${currentQuestion.questionType === 'multiple' ? 'fa-check-double' : 'fa-dot-circle'} text-indigo-500`}></i>
                    {currentQuestion.questionType === 'multiple' 
                      ? 'Select all that apply' 
                      : 'Select one answer'
                    }
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="fas fa-star text-amber-500"></i>
                    {currentQuestion.marks} mark{currentQuestion.marks > 1 ? 's' : ''}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = currentAnswer.includes(option._id);
              const optionLetter = String.fromCharCode(65 + index); // A, B, C, D
              
              return (
                <button
                  key={option._id}
                  onClick={() => handleOptionSelect(
                    currentQuestion._id, 
                    option._id, 
                    currentQuestion.questionType === 'multiple'
                  )}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all shadow-sm hover:shadow-md ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 bg-white hover:border-indigo-200 hover:bg-gray-50'
                  }`}
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors shadow-sm ${
                    isSelected
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {isSelected ? <i className="fas fa-check"></i> : optionLetter}
                  </span>
                  <span className={`text-sm ${isSelected ? 'text-gray-800 font-medium' : 'text-gray-700'}`}>
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="border-t border-gray-200 bg-white px-4 py-3 shadow-lg">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          {/* Question Navigator */}
          <div className="flex items-center gap-1 overflow-x-auto py-1 max-w-[200px] lg:max-w-none">
            {questions.map((q, i) => {
              const isAnswered = answers[q._id]?.length > 0;
              const isCurrent = i === currentQuestionIndex;
              
              return (
                <button
                  key={q._id}
                  onClick={() => setCurrentQuestionIndex(i)}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-all flex-shrink-0 shadow-sm ${
                    isCurrent
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                      : isAnswered
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevQuestion}
              disabled={currentQuestionIndex === 0}
              className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            
            {currentQuestionIndex === questions.length - 1 ? (
              <button
                onClick={() => setShowSubmitModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <i className="fas fa-paper-plane"></i>
                Submit ({answeredCount}/{questions.length})
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 border border-gray-100 animate-slide-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <i className="fas fa-paper-plane text-indigo-600 text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Submit Quiz?
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              You have answered <strong className="text-gray-800">{answeredCount}</strong> out of{' '}
              <strong className="text-gray-800">{questions.length}</strong> questions.
            </p>
            
            {answeredCount < questions.length && (
              <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 p-3 rounded-lg mb-4 text-sm text-amber-700">
                <i className="fas fa-exclamation-triangle flex-shrink-0"></i>
                <span>{questions.length - answeredCount} questions unanswered!</span>
              </div>
            )}
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                disabled={isSubmitting}
              >
                <i className="fas fa-arrow-left mr-2"></i>
                Continue Quiz
              </button>
              <button
                onClick={() => handleSubmit(false)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all"
                disabled={isSubmitting}
              >
                <i className="fas fa-check mr-2"></i>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
