import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';

/**
 * Leaderboard Page
 * Shows global and quiz-specific leaderboards
 */
export default function Leaderboard() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('global');
  const [globalLeaders, setGlobalLeaders] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [quizLeaders, setQuizLeaders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);

  useEffect(() => {
    fetchGlobalLeaderboard();
    fetchQuizzes();
  }, []);

  useEffect(() => {
    if (selectedQuiz) {
      fetchQuizLeaderboard(selectedQuiz);
    }
  }, [selectedQuiz]);

  const fetchGlobalLeaderboard = async () => {
    try {
      const response = await api.get('/leaderboard/global');
      setGlobalLeaders(response.data.data);
    } catch (error) {
      console.error('Failed to fetch global leaderboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchQuizzes = async () => {
    try {
      const response = await api.get('/quizzes?limit=100');
      setQuizzes(response.data.data.quizzes);
    } catch (error) {
      console.error('Failed to fetch quizzes:', error);
    }
  };

  const fetchQuizLeaderboard = async (quizId) => {
    setIsLoadingQuiz(true);
    try {
      const response = await api.get(`/leaderboard/quiz/${quizId}`);
      setQuizLeaders(response.data.data);
    } catch (error) {
      console.error('Failed to fetch quiz leaderboard:', error);
    } finally {
      setIsLoadingQuiz(false);
    }
  };

  const getMedalColor = (rank) => {
    switch (rank) {
      case 1: return 'text-yellow-500';
      case 2: return 'text-gray-400';
      case 3: return 'text-amber-600';
      default: return 'text-gray-500';
    }
  };

  const getMedalBg = (rank) => {
    switch (rank) {
      case 1: return 'bg-yellow-100 border-yellow-300';
      case 2: return 'bg-gray-100 border-gray-300';
      case 3: return 'bg-amber-100 border-amber-300';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto">
        <Skeleton className="h-10 w-48 mb-6" />
        <div className="space-y-3">
          {[...Array(10)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto animate-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg">
          <i className="fas fa-trophy text-white text-xl"></i>
        </div>
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Leaderboard</h1>
          <p className="text-sm text-gray-500">Top performers on the platform</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('global')}
          className={`flex items-center gap-2 px-4 py-2 text-sm rounded-md transition-colors ${
            activeTab === 'global'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <i className="fas fa-globe"></i>
          Global
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex items-center gap-2 px-4 py-2 text-sm rounded-md transition-colors ${
            activeTab === 'quiz'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <i className="fas fa-book-open"></i>
          By Quiz
        </button>
      </div>

      {/* Global Leaderboard */}
      {activeTab === 'global' && (
        <div>
          {globalLeaders.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-trophy text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">No rankings yet</h3>
              <p className="text-sm text-gray-500">Complete quizzes to appear on the leaderboard</p>
            </div>
          ) : (
            <>
              {/* Top 3 */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[1, 0, 2].map((index) => {
                  const leader = globalLeaders[index];
                  if (!leader) return <div key={index} />;
                  
                  const rank = index === 1 ? 1 : index === 0 ? 2 : 3;
                  const isCurrentUser = leader._id === user?.id;
                  
                  return (
                    <div
                      key={leader._id}
                      className={`bg-white rounded-xl shadow-md p-4 text-center border border-gray-100 ${
                        rank === 1 ? 'transform -translate-y-2' : ''
                      } ${isCurrentUser ? 'ring-2 ring-indigo-500' : ''}`}
                    >
                      <div className={`w-14 h-14 rounded-full mx-auto mb-2 ${getMedalBg(rank)} border-2 flex items-center justify-center`}>
                        <i className={`fas fa-trophy text-xl ${getMedalColor(rank)}`}></i>
                      </div>
                      <p className="font-medium text-gray-800 truncate">
                        {leader.firstName} {leader.lastName}
                      </p>
                      <p className="text-xs text-gray-500 mb-2">
                        <i className="fas fa-clipboard-list mr-1"></i>
                        {leader.quizzesTaken} quizzes
                      </p>
                      <p className={`text-lg font-bold ${getMedalColor(rank)}`}>
                        {leader.averageScore.toFixed(1)}%
                      </p>
                      <p className="text-xs text-gray-500">avg score</p>
                    </div>
                  );
                })}
              </div>

              {/* Rest of rankings */}
              <div className="space-y-2">
                {globalLeaders.slice(3).map((leader, index) => {
                  const rank = index + 4;
                  const isCurrentUser = leader._id === user?.id;
                  
                  return (
                    <div
                      key={leader._id}
                      className={`bg-white rounded-xl shadow-md p-4 flex items-center gap-4 border border-gray-100 ${
                        isCurrentUser ? 'ring-2 ring-indigo-500' : ''
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {rank}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center">
                        <span className="text-sm font-medium text-indigo-600">
                          {leader.firstName[0]}{leader.lastName[0]}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">
                          {leader.firstName} {leader.lastName}
                          {isCurrentUser && (
                            <span className="text-indigo-600 ml-2">(You)</span>
                          )}
                        </p>
                        <p className="text-xs text-gray-500">
                          <i className="fas fa-clipboard-list mr-1"></i>
                          {leader.quizzesTaken} quizzes taken
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-800">
                          {leader.averageScore.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-500">avg score</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* Quiz Leaderboard */}
      {activeTab === 'quiz' && (
        <div>
          {/* Quiz Selector */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
              <i className="fas fa-book-open text-indigo-500"></i>
              Select Quiz
            </label>
            <div className="relative">
              <select
                value={selectedQuiz || ''}
                onChange={(e) => setSelectedQuiz(e.target.value)}
                className="w-full appearance-none pr-10 pl-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 text-sm bg-white"
              >
                <option value="">Choose a quiz</option>
                {quizzes.map((quiz) => (
                  <option key={quiz._id} value={quiz._id}>
                    {quiz.title}
                  </option>
                ))}
              </select>
              <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs"></i>
            </div>
          </div>

          {!selectedQuiz ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-hand-pointer text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Select a quiz</h3>
              <p className="text-sm text-gray-500">Choose a quiz to view its leaderboard</p>
            </div>
          ) : isLoadingQuiz ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          ) : quizLeaders.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-trophy text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">No attempts yet</h3>
              <p className="text-sm text-gray-500 mb-4">Be the first to complete this quiz!</p>
              <Link to={`/quizzes/${selectedQuiz}`} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
                <i className="fas fa-play"></i>
                Take Quiz
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {quizLeaders.map((leader, index) => {
                const rank = index + 1;
                const isCurrentUser = leader.user._id === user?.id;
                
                return (
                  <div
                    key={leader._id}
                    className={`bg-white rounded-xl shadow-md p-4 flex items-center gap-4 border border-gray-100 ${
                      isCurrentUser ? 'ring-2 ring-indigo-500' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full ${getMedalBg(rank)} border flex items-center justify-center`}>
                      {rank <= 3 ? (
                        <i className={`fas fa-trophy ${getMedalColor(rank)}`}></i>
                      ) : (
                        <span className="text-sm font-medium text-gray-600">{rank}</span>
                      )}
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center">
                      <span className="text-sm font-medium text-indigo-600">
                        {leader.user.firstName[0]}{leader.user.lastName[0]}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {leader.user.firstName} {leader.user.lastName}
                        {isCurrentUser && (
                          <span className="text-indigo-600 ml-2">(You)</span>
                        )}
                      </p>
                      <p className="text-xs text-gray-500">
                        <i className="fas fa-calendar mr-1"></i>
                        Completed {new Date(leader.completedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-semibold ${getMedalColor(rank)}`}>
                        {leader.score.percentage.toFixed(1)}%
                      </p>
                      <p className="text-xs text-gray-500">
                        <i className="fas fa-clock mr-1"></i>
                        {Math.floor(leader.timeTaken / 60)}m {leader.timeTaken % 60}s
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
