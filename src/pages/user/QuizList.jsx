import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuizStore } from '../../store/quizStore';
import { 
  SearchIcon, 
  FilterIcon,
  ClockIcon,
  PlayIcon,
  CheckCircleIcon,
  CalendarIcon
} from '../../components/Icons';
import Skeleton from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';

/**
 * Quiz List Page - Modern 3D Design
 */
export default function QuizList() {
  const { 
    quizzes, 
    categories, 
    isLoading, 
    pagination,
    filters,
    fetchQuizzes, 
    fetchCategories,
    setFilters 
  } = useQuizStore();
  
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchQuizzes();
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchQuizzes();
  }, [filters]);

  const handleSearch = (e) => {
    setFilters({ search: e.target.value });
  };

  const handleFilterChange = (key, value) => {
    setFilters({ [key]: value });
  };

  const getStatusBadge = (quiz) => {
    const status = quiz.status;
    const badges = {
      live: { class: 'badge-success', text: 'Live' },
      upcoming: { class: 'badge-warning', text: 'Upcoming' },
      ended: { class: 'badge-neutral', text: 'Ended' },
      disabled: { class: 'badge-error', text: 'Disabled' },
    };
    return badges[status] || badges.live;
  };

  const getDifficultyBadge = (difficulty) => {
    const badges = {
      easy: { class: 'badge-success', text: 'Easy' },
      medium: { class: 'badge-warning', text: 'Medium' },
      hard: { class: 'badge-error', text: 'Hard' },
    };
    return badges[difficulty] || badges.medium;
  };

  return (
    <div className="max-w-6xl mx-auto animate-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quizzes</h1>
          <p className="text-base text-gray-500">Browse and take quizzes</p>
        </div>
        
        {/* Search */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-72">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search quizzes..."
              value={filters.search}
              onChange={handleSearch}
              className="input pl-11 text-base"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 rounded-xl border transition-all ${showFilters 
              ? 'bg-indigo-50 border-indigo-200 text-indigo-600' 
              : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'}`}
          >
            <FilterIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="card-3d mb-6 animate-slide-down">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="input text-base"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Difficulty</label>
              <select
                value={filters.difficulty}
                onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                className="input text-base"
              >
                <option value="">All Levels</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="input text-base"
              >
                <option value="">All Status</option>
                <option value="live">Live</option>
                <option value="upcoming">Upcoming</option>
                <option value="ended">Ended</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                onClick={() => setFilters({ category: '', difficulty: '', status: '', search: '' })}
                className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                Clear filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Grid */}
      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card-3d">
              <Skeleton className="h-6 w-3/4 mb-3" />
              <Skeleton className="h-4 w-full mb-4" />
              <div className="flex gap-2 mb-4">
                <Skeleton className="h-7 w-16 rounded-full" />
                <Skeleton className="h-7 w-16 rounded-full" />
              </div>
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
          ))}
        </div>
      ) : quizzes.length === 0 ? (
        <EmptyState
          title="No quizzes found"
          description="Try adjusting your filters or check back later"
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quizzes.map((quiz) => (
            <QuizCard key={quiz._id} quiz={quiz} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {[...Array(pagination.pages)].map((_, i) => (
            <button
              key={i}
              onClick={() => fetchQuizzes(i + 1)}
              className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all ${
                pagination.page === i + 1
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              {i + 1}}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Quiz Card Component with 3D effect
function QuizCard({ quiz }) {
  const statusBadge = getStatusBadge(quiz);
  const diffBadge = getDifficultyBadge(quiz.difficulty);
  
  const canStart = quiz.status === 'live' && quiz.canAttempt;
  const isCompleted = quiz.bestScore !== null;
  
  function getStatusBadge(quiz) {
    const status = quiz.status;
    const badges = {
      live: { class: 'badge-success', text: 'Live' },
      upcoming: { class: 'badge-warning', text: 'Upcoming' },
      ended: { class: 'badge-neutral', text: 'Ended' },
    };
    return badges[status] || badges.live;
  }
  
  function getDifficultyBadge(difficulty) {
    const badges = {
      easy: { class: 'badge-success', text: 'Easy' },
      medium: { class: 'badge-warning', text: 'Medium' },
      hard: { class: 'badge-error', text: 'Hard' },
    };
    return badges[difficulty] || badges.medium;
  }

  return (
    <div className="card-3d group">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-base font-semibold text-gray-800 group-hover:text-gray-900 line-clamp-2">
          {quiz.title}
        </h3>
        {isCompleted && (
          <CheckCircleIcon className="w-5 h-5 text-emerald-500 flex-shrink-0 ml-2" />
        )}
      </div>
      
      <p className="text-sm text-gray-500 line-clamp-2 mb-4">
        {quiz.description || 'No description available'}
      </p>
      
      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={statusBadge.class}>{statusBadge.text}</span>
        <span className={diffBadge.class}>{diffBadge.text}</span>
        <span className="badge-neutral">{quiz.category}</span>
      </div>
      
      {/* Info */}
      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <span className="flex items-center gap-1.5">
          <ClockIcon className="w-4 h-4" />
          {quiz.duration}m
        </span>
        <span>{quiz.questionsCount} Q</span>
        {quiz.bestScore !== null && (
          <span className="text-emerald-600 font-medium">Best: {quiz.bestScore}%</span>
        )}
      </div>
      
      {/* Action */}
      <Link
        to={canStart ? `/quizzes/${quiz._id}` : '#'}
        className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all ${
          canStart 
            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30' 
            : quiz.inProgress 
              ? 'bg-amber-100 text-amber-700'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
        onClick={(e) => !canStart && !quiz.inProgress && e.preventDefault()}
      >
        {quiz.inProgress ? (
          <>
            <PlayIcon className="w-4 h-4" />
            Continue
          </>
        ) : canStart ? (
          <>
            <PlayIcon className="w-4 h-4" />
            Start Quiz
          </>
        ) : quiz.status === 'upcoming' ? (
          <>
            <CalendarIcon className="w-4 h-4" />
            Coming Soon
          </>
        ) : !quiz.canAttempt ? (
          'Max Attempts Reached'
        ) : (
          'Not Available'
        )}
      </Link>
    </div>
  );
}
