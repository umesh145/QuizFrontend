import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuizStore } from '../../store/quizStore';
import Skeleton from '../../components/Skeleton';

/**
 * Quiz Result Page
 * Shows detailed results after quiz completion
 */
export default function QuizResult() {
  const { attemptId } = useParams();
  const { getAttemptResult } = useQuizStore();
  
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchResult();
  }, [attemptId]);

  const fetchResult = async () => {
    try {
      const result = await getAttemptResult(attemptId);
      setData(result);
    } catch (error) {
      console.error('Failed to fetch result:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins > 0) {
      return `${mins}m ${secs}s`;
    }
    return `${secs}s`;
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto">
        <Skeleton className="h-32 w-full rounded-lg mb-6" />
        <Skeleton className="h-6 w-48 mb-4" />
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-24 w-full rounded-lg mb-3" />
        ))}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fas fa-search text-2xl text-gray-400"></i>
        </div>
        <p className="text-gray-600 mb-4">Result not found</p>
        <Link to="/quizzes" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
          <i className="fas fa-arrow-left"></i>
          Back to Quizzes
        </Link>
      </div>
    );
  }

  const { attempt, questions } = data;
  const quiz = attempt.quiz;

  // Calculate stats
  const correctCount = attempt.answers.filter(a => a.isCorrect).length;
  const wrongCount = attempt.answers.filter(a => !a.isCorrect && a.selectedOptions.length > 0).length;
  const skippedCount = questions.length - attempt.answers.length;

  return (
    <div className="max-w-2xl mx-auto animate-in">
      {/* Result Card */}
      <div className={`bg-white rounded-xl shadow-lg mb-6 border-2 p-6 ${
        attempt.isPassed ? 'border-green-200' : 'border-red-200'
      }`}>
        <div className="text-center py-4">
          {/* Icon */}
          <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
            attempt.isPassed ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {attempt.isPassed ? (
              <i className="fas fa-trophy text-4xl text-green-600"></i>
            ) : (
              <i className="fas fa-times-circle text-4xl text-red-600"></i>
            )}
          </div>
          
          {/* Status */}
          <h1 className={`text-xl font-semibold mb-1 ${
            attempt.isPassed ? 'text-green-600' : 'text-red-600'
          }`}>
            {attempt.isPassed ? 'Congratulations!' : 'Better luck next time!'}
          </h1>
          <p className="text-sm text-gray-500 mb-4">
            {attempt.isPassed 
              ? 'You have passed the quiz' 
              : `You needed ${quiz.passingScore}% to pass`
            }
          </p>
          
          {/* Score */}
          <div className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {attempt.percentage}%
          </div>
          <p className="text-sm text-gray-500">
            {attempt.score} / {attempt.totalMarks} marks
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-gray-200">
          <StatItem 
            label="Correct" 
            value={correctCount} 
            color="success"
            icon="fa-check-circle"
          />
          <StatItem 
            label="Wrong" 
            value={wrongCount} 
            color="error"
            icon="fa-times-circle"
          />
          <StatItem 
            label="Skipped" 
            value={skippedCount} 
            color="warning"
            icon="fa-minus-circle"
          />
          <StatItem 
            label="Time" 
            value={formatTime(attempt.timeTaken)} 
            color="primary"
            icon="fa-clock"
          />
        </div>
      </div>

      {/* Quiz Info */}
      <div className="flex items-center justify-between mb-4 bg-white rounded-xl shadow-md p-4 border border-gray-100">
        <div>
          <h2 className="text-base font-medium text-gray-800 flex items-center gap-2">
            <i className="fas fa-book-open text-indigo-600"></i>
            {quiz.title}
          </h2>
          <p className="text-xs text-gray-500">{quiz.category}</p>
        </div>
        <Link
          to={`/leaderboard/${quiz._id}`}
          className="px-3 py-1.5 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-xs flex items-center gap-2"
        >
          <i className="fas fa-trophy"></i>
          View Leaderboard
        </Link>
      </div>

      {/* Questions Review */}
      {questions.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <i className="fas fa-list-check text-indigo-600"></i>
            Question Review
          </h3>
          
          {questions.map((question, index) => {
            const answer = attempt.answers.find(
              a => a.question.toString() === question._id.toString()
            );
            const isCorrect = answer?.isCorrect;
            const selectedOptions = answer?.selectedOptions || [];
            
            return (
              <div 
                key={question._id} 
                className={`bg-white rounded-xl shadow-md p-4 border-l-4 ${
                  isCorrect 
                    ? 'border-l-green-500' 
                    : selectedOptions.length === 0 
                      ? 'border-l-amber-500'
                      : 'border-l-red-500'
                }`}
              >
                {/* Question Header */}
                <div className="flex items-start gap-3 mb-3">
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full text-xs font-medium flex items-center justify-center ${
                    isCorrect 
                      ? 'bg-green-100 text-green-700' 
                      : selectedOptions.length === 0
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-red-100 text-red-700'
                  }`}>
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{question.questionText}</p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <i className="fas fa-star text-amber-500"></i>
                      {question.marks} mark{question.marks > 1 ? 's' : ''}
                    </p>
                  </div>
                  {isCorrect ? (
                    <i className="fas fa-check-circle text-xl text-green-600"></i>
                  ) : (
                    <i className="fas fa-times-circle text-xl text-red-600"></i>
                  )}
                </div>
                
                {/* Options */}
                <div className="space-y-2 ml-10">
                  {question.options.map((option) => {
                    const isSelected = selectedOptions.some(
                      id => id.toString() === option._id.toString()
                    );
                    const isCorrectOption = option.isCorrect;
                    
                    let optionClass = 'bg-gray-50 text-gray-600 border border-gray-200';
                    if (isCorrectOption) {
                      optionClass = 'bg-green-50 text-green-700 border border-green-200';
                    } else if (isSelected) {
                      optionClass = 'bg-red-50 text-red-700 border border-red-200';
                    }
                    
                    return (
                      <div
                        key={option._id}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${optionClass}`}
                      >
                        {isCorrectOption && (
                          <i className="fas fa-check-circle flex-shrink-0"></i>
                        )}
                        {isSelected && !isCorrectOption && (
                          <i className="fas fa-times-circle flex-shrink-0"></i>
                        )}
                        <span>{option.text}</span>
                        {isSelected && (
                          <span className="ml-auto text-[10px] bg-white px-2 py-0.5 rounded-full border">Your answer</span>
                        )}
                      </div>
                    );
                  })}
                </div>
                
                {/* Explanation */}
                {question.explanation && (
                  <div className="mt-3 ml-10 p-3 bg-indigo-50 rounded-lg text-xs text-indigo-800 border border-indigo-100">
                    <span className="font-medium"><i className="fas fa-lightbulb mr-1"></i>Explanation: </span>
                    {question.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 mt-6">
        <Link to="/quizzes" className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
          <i className="fas fa-arrow-left"></i>
          Back to Quizzes
        </Link>
        <Link to={`/quizzes/${quiz._id}`} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-md hover:shadow-lg transition-all">
          <i className="fas fa-redo"></i>
          Try Again
        </Link>
      </div>
    </div>
  );
}

function StatItem({ label, value, color, icon }) {
  const colors = {
    success: 'text-green-600 bg-green-50',
    error: 'text-red-600 bg-red-50',
    warning: 'text-amber-600 bg-amber-50',
    primary: 'text-indigo-600 bg-indigo-50',
  };
  
  return (
    <div className={`text-center p-2 rounded-lg ${colors[color].split(' ')[1]}`}>
      <i className={`fas ${icon} ${colors[color].split(' ')[0]} mb-1`}></i>
      <p className={`text-lg font-semibold ${colors[color].split(' ')[0]}`}>{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}
