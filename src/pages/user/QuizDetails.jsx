import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuizStore } from '../../store/quizStore';
import toast from 'react-hot-toast';
import Skeleton from '../../components/Skeleton';

/**
 * Quiz Details Page
 * Shows quiz info and rules before starting
 */
export default function QuizDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getQuizDetails } = useQuizStore();
  
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const fetchDetails = async () => {
    try {
      const result = await getQuizDetails(id);
      setData(result);
    } catch (error) {
      toast.error('Failed to load quiz details');
      navigate('/quizzes');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartQuiz = () => {
    setShowConfirm(true);
  };

  const confirmStart = () => {
    navigate(`/quiz/${id}`);
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto">
        <Skeleton className="h-6 w-48 mb-2" />
        <Skeleton className="h-4 w-full mb-6" />
        <div className="card">
          <Skeleton className="h-5 w-32 mb-4" />
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { quiz, userAttempts, canAttempt } = data;
  const completedAttempts = userAttempts.filter(a => a.status === 'completed').length;
  const inProgressAttempt = userAttempts.find(a => a.status === 'in-progress');
  const hasReachedMaxAttempts = completedAttempts >= quiz.maxAttempts;
  const bestScore = userAttempts.length > 0 
    ? Math.max(...userAttempts.filter(a => a.status === 'completed').map(a => a.percentage), 0)
    : null;

  return (
    <div className="max-w-2xl mx-auto animate-in">
      {/* Back button */}
      <Link
        to="/quizzes"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 mb-4 transition-colors"
      >
        <i className="fas fa-arrow-left"></i>
        Back to Quizzes
      </Link>

      {/* Header */}
      <div className="mb-6 bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <i className="fas fa-book-open text-indigo-600"></i>
              {quiz.title}
            </h1>
            <p className="text-sm text-gray-500 mt-1">{quiz.description}</p>
          </div>
          {bestScore !== null && (
            <div className="flex items-center gap-2 bg-green-100 px-3 py-1.5 rounded-lg border border-green-200">
              <i className="fas fa-trophy text-green-600"></i>
              <span className="text-sm font-medium text-green-700">
                Best: {bestScore}%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Quiz Info Card */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-4">
        <h2 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
          <i className="fas fa-info-circle text-indigo-500"></i>
          Quiz Information
        </h2>
        
        <div className="grid grid-cols-2 gap-4">
          <InfoItem icon="fa-clock" label="Duration" value={`${quiz.duration} minutes`} />
          <InfoItem icon="fa-question-circle" label="Questions" value={quiz.questionsCount} />
          <InfoItem icon="fa-star" label="Total Marks" value={quiz.totalMarks} />
          <InfoItem icon="fa-percentage" label="Passing Score" value={`${quiz.passingScore}%`} />
          <InfoItem 
            icon="fa-redo"
            label="Attempts" 
            value={`${completedAttempts} / ${quiz.maxAttempts}`} 
          />
          <InfoItem 
            icon="fa-signal"
            label="Difficulty" 
            value={quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
          />
        </div>
      </div>

      {/* Rules Card */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-4">
        <h2 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
          <i className="fas fa-list-check text-indigo-500"></i>
          Rules & Instructions
        </h2>
        
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <i className="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0"></i>
            <span>You have <strong className="text-gray-800">{quiz.duration} minutes</strong> to complete the quiz.</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0"></i>
            <span>The quiz will auto-submit when time expires.</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0"></i>
            <span>You can navigate between questions freely.</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check-circle text-green-500 mt-0.5 flex-shrink-0"></i>
            <span>Your answers are auto-saved as you progress.</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-exclamation-triangle text-amber-500 mt-0.5 flex-shrink-0"></i>
            <span>Switching tabs may be recorded for review.</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-exclamation-triangle text-amber-500 mt-0.5 flex-shrink-0"></i>
            <span>You need <strong className="text-gray-800">{quiz.passingScore}%</strong> to pass.</span>
          </li>
        </ul>
        
        {quiz.instructions && (
          <div className="mt-4 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
            <p className="text-xs text-indigo-800">
              <i className="fas fa-lightbulb mr-1"></i>
              {quiz.instructions}
            </p>
          </div>
        )}
      </div>

      {/* Previous Attempts */}
      {userAttempts.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-4">
          <h2 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <i className="fas fa-history text-indigo-500"></i>
            Your Attempts
          </h2>
          <div className="space-y-2">
            {userAttempts.filter(a => a.status === 'completed').map((attempt, i) => (
              <Link
                key={attempt._id}
                to={`/result/${attempt._id}`}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-100"
              >
                <span className="text-sm text-gray-700">
                  <i className="fas fa-clipboard-list mr-2 text-gray-400"></i>
                  Attempt #{i + 1}
                </span>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-medium ${
                    attempt.percentage >= quiz.passingScore 
                      ? 'text-green-600' 
                      : 'text-red-600'
                  }`}>
                    {attempt.percentage}%
                  </span>
                  <span className="text-xs text-gray-500">
                    <i className="fas fa-calendar mr-1"></i>
                    {new Date(attempt.startTime).toLocaleDateString()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Action Button */}
      {hasReachedMaxAttempts ? (
        <div className="p-4 bg-gray-100 rounded-xl text-center border border-gray-200">
          <i className="fas fa-ban text-3xl text-gray-400 mb-2"></i>
          <p className="text-sm text-gray-600">
            <i className="fas fa-exclamation-circle mr-2 text-gray-500"></i>
            You've reached the maximum number of attempts ({quiz.maxAttempts}) for this quiz.
          </p>
          {bestScore !== null && (
            <p className="text-xs text-gray-500 mt-2">
              Your best score: <span className="font-semibold text-indigo-600">{bestScore}%</span>
            </p>
          )}
        </div>
      ) : inProgressAttempt ? (
        <button
          onClick={handleStartQuiz}
          className="w-full py-3 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all text-lg font-medium"
        >
          <i className="fas fa-play-circle"></i>
          Continue Quiz
        </button>
      ) : canAttempt ? (
        <button
          onClick={handleStartQuiz}
          className="w-full py-3 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all text-lg font-medium"
        >
          <i className="fas fa-play"></i>
          Start Quiz
        </button>
      ) : (
        <div className="p-4 bg-gray-100 rounded-xl text-center border border-gray-200">
          <p className="text-sm text-gray-600">
            <i className="fas fa-exclamation-circle mr-2 text-gray-500"></i>
            You cannot attempt this quiz at this time.
          </p>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 border border-gray-100 animate-slide-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <i className="fas fa-play text-indigo-600 text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Ready to start?
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Once you start, the timer will begin and cannot be paused. 
              Make sure you're ready to complete the quiz.
            </p>
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-3 bg-amber-50 p-3 rounded-lg border border-amber-200">
                <i className="fas fa-clock text-amber-600"></i>
                <span className="text-sm text-amber-800">
                  Time limit: {quiz.duration} minutes
                </span>
              </div>
              <div className="flex items-center gap-3 bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                <i className="fas fa-expand text-indigo-600"></i>
                <span className="text-sm text-indigo-800">
                  Quiz will open in fullscreen mode
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmStart}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <i className="fas fa-expand mr-1"></i>
                Start Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
        <i className={`fas ${icon} text-indigo-600 text-sm`}></i>
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm text-gray-800 font-medium">{value}</p>
      </div>
    </div>
  );
}
