import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import toast from 'react-hot-toast';
import {
  ArrowLeftIcon,
  PlusIcon,
  TrashIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '../../components/Icons';
import Skeleton from '../../components/Skeleton';

/**
 * Quiz Editor Page
 * Create and edit quizzes with questions
 */
export default function QuizEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [errors, setErrors] = useState({});

  // Quiz details
  const [quiz, setQuiz] = useState({
    title: '',
    description: '',
    category: 'General Knowledge',
    difficulty: 'medium',
    isPublished: false,
    settings: {
      duration: 30,
      shuffleQuestions: false,
      shuffleOptions: false,
      showResults: true,
      passingScore: 60,
      maxAttempts: 0,
      startDate: '',
      endDate: '',
    },
  });

  // Questions
  const [questions, setQuestions] = useState([]);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const categories = [
    'General Knowledge',
    'Programming',
    'Mathematics',
    'Science',
    'History',
    'Geography',
    'Literature',
    'Technology',
    'Business',
    'Other',
  ];

  useEffect(() => {
    if (isEditing) {
      fetchQuiz();
    }
  }, [id]);

  const fetchQuiz = async () => {
    try {
      const [quizRes, questionsRes] = await Promise.all([
        api.get(`/admin/quizzes/${id}`),
        api.get(`/questions/quiz/${id}`),
      ]);
      
      const quizData = quizRes.data.data.quiz || quizRes.data.data;
      // Map backend flat structure to frontend nested settings
      setQuiz({
        title: quizData.title || '',
        description: quizData.description || '',
        category: quizData.category || 'General Knowledge',
        difficulty: quizData.difficulty || 'medium',
        isPublished: quizData.isEnabled || false,
        settings: {
          duration: quizData.duration || 30,
          shuffleQuestions: quizData.shuffleQuestions || false,
          shuffleOptions: quizData.shuffleOptions || false,
          showResults: quizData.showResultsImmediately !== false,
          passingScore: quizData.passingScore || 60,
          maxAttempts: quizData.maxAttempts || 1,
          startDate: quizData.startTime ? quizData.startTime.split('T')[0] : '',
          endDate: quizData.endTime ? quizData.endTime.split('T')[0] : '',
        },
      });
      // Ensure questions have proper default values for marks
      const questionsData = (questionsRes.data.data || []).map(q => ({
        ...q,
        marks: q.marks || 1,
        questionText: q.questionText || '',
        questionType: q.questionType || 'single',
        options: q.options || [{ text: '', isCorrect: false }, { text: '', isCorrect: false }],
      }));
      setQuestions(questionsData);
    } catch (error) {
      console.error('Failed to fetch quiz:', error);
      toast.error('Failed to load quiz');
      navigate('/admin/quizzes');
    } finally {
      setIsLoading(false);
    }
  };

  const validateQuiz = () => {
    const newErrors = {};
    if (!quiz.title.trim()) newErrors.title = 'Title is required';
    if (!quiz.description.trim()) newErrors.description = 'Description is required';
    if (quiz.settings.duration < 1) newErrors.duration = 'Duration must be at least 1 minute';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveQuiz = async () => {
    if (!validateQuiz()) {
      toast.error('Please fix the errors');
      return;
    }

    setIsSaving(true);
    try {
      // Transform nested settings to flat structure for backend
      const quizData = {
        title: quiz.title,
        description: quiz.description,
        category: quiz.category,
        difficulty: quiz.difficulty,
        isEnabled: quiz.isPublished,
        duration: quiz.settings.duration,
        maxAttempts: quiz.settings.maxAttempts || 1,
        passingScore: quiz.settings.passingScore,
        shuffleQuestions: quiz.settings.shuffleQuestions,
        shuffleOptions: quiz.settings.shuffleOptions,
        showResultsImmediately: quiz.settings.showResults,
        startTime: quiz.settings.startDate || null,
        endTime: quiz.settings.endDate || null,
      };

      if (isEditing) {
        await api.put(`/quizzes/${id}`, quizData);
        toast.success('Quiz updated successfully');
      } else {
        const response = await api.post('/quizzes', quizData);
        toast.success('Quiz created successfully');
        navigate(`/admin/quizzes/${response.data.data._id}/edit`);
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save quiz';
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  const addQuestion = () => {
    const newQuestion = {
      _id: `new-${Date.now()}`,
      questionText: '',
      questionType: 'single',
      options: [
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
      ],
      marks: 1,
      explanation: '',
      isNew: true,
    };
    setQuestions([...questions, newQuestion]);
    setExpandedQuestion(newQuestion._id);
  };

  const updateQuestion = (questionId, updates) => {
    setQuestions(questions.map((q) =>
      q._id === questionId ? { ...q, ...updates, isDirty: true } : q
    ));
  };

  const updateOption = (questionId, optionIndex, updates) => {
    setQuestions(questions.map((q) => {
      if (q._id !== questionId) return q;
      const newOptions = [...q.options];
      newOptions[optionIndex] = { ...newOptions[optionIndex], ...updates };
      
      // For single choice, ensure only one option is correct
      if (updates.isCorrect && q.questionType === 'single') {
        newOptions.forEach((opt, i) => {
          if (i !== optionIndex) opt.isCorrect = false;
        });
      }
      
      return { ...q, options: newOptions, isDirty: true };
    }));
  };

  const addOption = (questionId) => {
    setQuestions(questions.map((q) => {
      if (q._id !== questionId) return q;
      return {
        ...q,
        options: [...q.options, { text: '', isCorrect: false }],
        isDirty: true,
      };
    }));
  };

  const removeOption = (questionId, optionIndex) => {
    setQuestions(questions.map((q) => {
      if (q._id !== questionId) return q;
      if (q.options.length <= 2) return q; // Keep at least 2 options
      return {
        ...q,
        options: q.options.filter((_, i) => i !== optionIndex),
        isDirty: true,
      };
    }));
  };

  const saveQuestion = async (question) => {
    // Validate
    if (!question.questionText?.trim()) {
      toast.error('Question text is required');
      return;
    }
    
    const validOptions = question.options.filter((o) => o.text.trim());
    if (validOptions.length < 2) {
      toast.error('At least 2 options are required');
      return;
    }
    
    if (!question.options.some((o) => o.isCorrect)) {
      toast.error('At least one correct answer is required');
      return;
    }

    try {
      const questionData = {
        quiz: id,
        questionText: question.questionText,
        questionType: question.questionType,
        options: question.options.filter((o) => o.text.trim()),
        marks: question.marks || 1,
        explanation: question.explanation || '',
      };

      if (question.isNew) {
        const response = await api.post('/questions', questionData);
        // Response comes with correct field names from backend
        const savedQuestion = response.data.data.question || response.data.data;
        setQuestions(questions.map((q) =>
          q._id === question._id ? { ...savedQuestion, isDirty: false } : q
        ));
        toast.success('Question added');
      } else {
        await api.put(`/questions/${question._id}`, questionData);
        setQuestions(questions.map((q) =>
          q._id === question._id ? { ...q, isDirty: false, isNew: false } : q
        ));
        toast.success('Question updated');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save question';
      toast.error(message);
    }
  };

  const deleteQuestion = async (questionId) => {
    const question = questions.find((q) => q._id === questionId);
    
    if (question.isNew) {
      setQuestions(questions.filter((q) => q._id !== questionId));
      return;
    }

    try {
      await api.delete(`/questions/${questionId}`);
      setQuestions(questions.filter((q) => q._id !== questionId));
      toast.success('Question deleted');
    } catch (error) {
      toast.error('Failed to delete question');
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <Skeleton className="h-8 w-64 mb-6" />
        <Skeleton className="h-96 w-full rounded-lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/quizzes')}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <i className="fas fa-arrow-left text-sm"></i>
          </button>
          <div>
            <h1 className="text-lg font-semibold text-gray-800">
              {isEditing ? 'Edit Quiz' : 'Create Quiz'}
            </h1>
            <p className="text-xs text-gray-500">
              {isEditing ? quiz.title : 'Create a new quiz'}
            </p>
          </div>
        </div>
        <button
          onClick={handleSaveQuiz}
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50"
        >
          <i className="fas fa-save"></i>
          {isSaving ? 'Saving...' : isEditing ? 'Update Quiz' : 'Create Quiz'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('details')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md transition-all ${
            activeTab === 'details'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <i className="fas fa-info-circle"></i>
          Details
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md transition-all ${
            activeTab === 'settings'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <i className="fas fa-cog"></i>
          Settings
        </button>
        {isEditing && (
          <button
            onClick={() => setActiveTab('questions')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md transition-all ${
              activeTab === 'questions'
                ? 'bg-white text-gray-800 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <i className="fas fa-question-circle"></i>
            Questions ({questions.length})
          </button>
        )}
      </div>

      {/* Details Tab */}
      {activeTab === 'details' && (
        <div className="card-3d bg-white rounded-xl p-5">
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                <i className="fas fa-heading text-indigo-500"></i>
                Quiz Title *
              </label>
              <input
                type="text"
                value={quiz.title}
                onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
                className={`w-full px-3 py-2 text-xs bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700 ${errors.title ? 'border-red-400' : 'border-gray-200'}`}
                placeholder="Enter quiz title"
              />
              {errors.title && (
                <p className="text-xs text-red-500 mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.title}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                <i className="fas fa-align-left text-indigo-500"></i>
                Description *
              </label>
              <textarea
                value={quiz.description}
                onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
                rows={3}
                className={`w-full px-3 py-2 text-xs bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700 resize-none ${errors.description ? 'border-red-400' : 'border-gray-200'}`}
                placeholder="Describe what this quiz is about"
              />
              {errors.description && (
                <p className="text-xs text-red-500 mt-1"><i className="fas fa-exclamation-circle mr-1"></i>{errors.description}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                  <i className="fas fa-folder text-purple-500"></i>
                  Category
                </label>
                <div className="relative">
                  <select
                    value={quiz.category}
                    onChange={(e) => setQuiz({ ...quiz, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700 appearance-none pr-10"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                  <i className="fas fa-signal text-amber-500"></i>
                  Difficulty
                </label>
                <div className="relative">
                  <select
                    value={quiz.difficulty}
                    onChange={(e) => setQuiz({ ...quiz, difficulty: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700 appearance-none pr-10"
                  >
                    <option value="easy">🟢 Easy</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="hard">🔴 Hard</option>
                  </select>
                  <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quiz.isPublished}
                  onChange={(e) => setQuiz({ ...quiz, isPublished: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0"
                />
                <span className="text-xs text-gray-600"><i className="fas fa-globe mr-1 text-green-500"></i>Publish quiz</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="card-3d bg-white rounded-xl p-5">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                  <i className="fas fa-clock text-blue-500"></i>
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  value={quiz.settings.duration}
                  onChange={(e) => setQuiz({
                    ...quiz,
                    settings: { ...quiz.settings, duration: parseInt(e.target.value) || 0 },
                  })}
                  className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700"
                  min={1}
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                  <i className="fas fa-percentage text-green-500"></i>
                  Passing Score (%)
                </label>
                <input
                  type="number"
                  value={quiz.settings.passingScore}
                  onChange={(e) => setQuiz({
                    ...quiz,
                    settings: { ...quiz.settings, passingScore: parseInt(e.target.value) || 0 },
                  })}
                  className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700"
                  min={0}
                  max={100}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                  <i className="fas fa-redo text-orange-500"></i>
                  Max Attempts (0 = unlimited)
                </label>
                <input
                  type="number"
                  value={quiz.settings.maxAttempts}
                  onChange={(e) => setQuiz({
                    ...quiz,
                    settings: { ...quiz.settings, maxAttempts: parseInt(e.target.value) || 0 },
                  })}
                  className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700"
                  min={0}
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                  <i className="fas fa-calendar-alt text-teal-500"></i>
                  Start Date (optional)
                </label>
                <input
                  type="date"
                  value={quiz.settings.startDate}
                  onChange={(e) => setQuiz({
                    ...quiz,
                    settings: { ...quiz.settings, startDate: e.target.value },
                  })}
                  className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                  <i className="fas fa-calendar-check text-red-500"></i>
                  End Date (optional)
                </label>
                <input
                  type="date"
                  value={quiz.settings.endDate}
                  onChange={(e) => setQuiz({
                    ...quiz,
                    settings: { ...quiz.settings, endDate: e.target.value },
                  })}
                  className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700"
                />
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quiz.settings.shuffleQuestions}
                  onChange={(e) => setQuiz({
                    ...quiz,
                    settings: { ...quiz.settings, shuffleQuestions: e.target.checked },
                  })}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0"
                />
                <span className="text-xs text-gray-600"><i className="fas fa-random mr-1 text-indigo-400"></i>Shuffle questions</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quiz.settings.shuffleOptions}
                  onChange={(e) => setQuiz({
                    ...quiz,
                    settings: { ...quiz.settings, shuffleOptions: e.target.checked },
                  })}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0"
                />
                <span className="text-xs text-gray-600"><i className="fas fa-sort mr-1 text-purple-400"></i>Shuffle answer options</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quiz.settings.showResults}
                  onChange={(e) => setQuiz({
                    ...quiz,
                    settings: { ...quiz.settings, showResults: e.target.checked },
                  })}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0"
                />
                <span className="text-xs text-gray-600"><i className="fas fa-eye mr-1 text-green-400"></i>Show correct answers after completion</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Questions Tab */}
      {activeTab === 'questions' && (
        <div className="space-y-4">
          {!isEditing ? (
            <div className="card-3d bg-white rounded-xl text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                <i className="fas fa-save text-3xl text-amber-500"></i>
              </div>
              <p className="text-gray-700 mb-2 text-sm font-medium">Save Quiz First</p>
              <p className="text-gray-500 mb-4 text-xs">Please save the quiz details before adding questions</p>
              <button 
                onClick={() => setActiveTab('details')} 
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <i className="fas fa-arrow-left"></i>
                Go to Details
              </button>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center">
                <p className="text-xs text-gray-500">
                  <i className="fas fa-list-ol mr-1"></i>
                  {questions.length} question{questions.length !== 1 ? 's' : ''}
                </p>
                <button onClick={addQuestion} className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-lg transition-all">
                  <i className="fas fa-plus"></i>
                  Add Question
                </button>
              </div>

              {questions.length === 0 ? (
                <div className="card-3d bg-white rounded-xl text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <i className="fas fa-question-circle text-3xl text-gray-400"></i>
                  </div>
                  <p className="text-gray-500 mb-4 text-sm">No questions yet</p>
                  <button onClick={addQuestion} className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-lg transition-all">
                    <i className="fas fa-plus"></i>
                    Add Your First Question
                  </button>
                </div>
          ) : (
            <div className="space-y-3">
              {questions.map((question, index) => (
                <div key={question._id} className="card-3d bg-white rounded-xl p-0 overflow-hidden">
                  {/* Question Header */}
                  <div
                    className="flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => setExpandedQuestion(
                      expandedQuestion === question._id ? null : question._id
                    )}
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-sm">
                      <span className="text-xs font-bold text-white">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-700 truncate">
                        {question.questionText || 'New Question'}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-gray-400">
                          <i className={`fas ${(question.questionType || 'single') === 'single' ? 'fa-dot-circle' : 'fa-check-square'} mr-1`}></i>
                          {(question.questionType || 'single') === 'single' ? 'Single Choice' : 'Multiple Choice'}
                        </span>
                        <span className="text-[10px] text-gray-300">•</span>
                        <span className="text-[10px] text-gray-400">
                          <i className="fas fa-star mr-1 text-amber-400"></i>
                          {question.marks || 1} pt{(question.marks || 1) !== 1 ? 's' : ''}
                        </span>
                        {question.isDirty && (
                          <>
                            <span className="text-[10px] text-gray-300">•</span>
                            <span className="text-[10px] text-amber-500"><i className="fas fa-exclamation-triangle mr-1"></i>Unsaved</span>
                          </>
                        )}
                      </div>
                    </div>
                    <i className={`fas ${expandedQuestion === question._id ? 'fa-chevron-up' : 'fa-chevron-down'} text-gray-400 text-xs`}></i>
                  </div>

                  {/* Question Editor */}
                  {expandedQuestion === question._id && (
                    <div className="p-4 pt-0 border-t border-gray-100 space-y-4">
                      <div>
                        <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                          <i className="fas fa-question text-indigo-500"></i>
                          Question Text *
                        </label>
                        <textarea
                          value={question.questionText || ''}
                          onChange={(e) => updateQuestion(question._id, { questionText: e.target.value })}
                          rows={2}
                          className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700 resize-none"
                          placeholder="Enter your question here..."
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                            <i className="fas fa-list-ul text-purple-500"></i>
                            Question Type
                          </label>
                          <div className="relative">
                            <select
                              value={question.questionType || 'single'}
                              onChange={(e) => updateQuestion(question._id, { questionType: e.target.value })}
                              className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700 appearance-none pr-10"
                            >
                              <option value="single">◯ Single Choice</option>
                              <option value="multiple">☑ Multiple Choice</option>
                            </select>
                            <i className="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none"></i>
                          </div>
                        </div>
                        <div>
                          <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                            <i className="fas fa-star text-amber-500"></i>
                            Marks
                          </label>
                          <input
                            type="number"
                            value={question.marks || 1}
                            onChange={(e) => updateQuestion(question._id, { marks: Math.max(1, parseInt(e.target.value) || 1) })}
                            className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700"
                            min={1}
                            max={100}
                          />
                        </div>
                      </div>

                      {/* Options */}
                      <div>
                        <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                          <i className="fas fa-check-circle text-green-500"></i>
                          Answer Options
                        </label>
                        <div className="space-y-2">
                          {question.options.map((option, optIndex) => (
                            <div key={optIndex} className="flex items-center gap-2">
                              <button
                                onClick={() => updateOption(question._id, optIndex, { isCorrect: !option.isCorrect })}
                                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                                  option.isCorrect
                                    ? 'bg-green-100 text-green-600 border border-green-200'
                                    : 'bg-gray-100 text-gray-400 hover:text-gray-600 border border-gray-200'
                                }`}
                              >
                                <i className="fas fa-check text-xs"></i>
                              </button>
                              <input
                                type="text"
                                value={option.text}
                                onChange={(e) => updateOption(question._id, optIndex, { text: e.target.value })}
                                className="flex-1 px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700"
                                placeholder={`Option ${optIndex + 1}`}
                              />
                              {question.options.length > 2 && (
                                <button
                                  onClick={() => removeOption(question._id, optIndex)}
                                  className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                                >
                                  <i className="fas fa-trash text-xs"></i>
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={() => addOption(question._id)}
                          className="text-xs text-indigo-500 hover:text-indigo-600 mt-2 font-medium"
                        >
                          <i className="fas fa-plus mr-1"></i>Add Option
                        </button>
                      </div>

                      {/* Explanation */}
                      <div>
                        <label className="flex items-center gap-2 text-xs font-medium text-gray-600 mb-1.5">
                          <i className="fas fa-lightbulb text-yellow-500"></i>
                          Explanation (optional)
                        </label>
                        <textarea
                          value={question.explanation || ''}
                          onChange={(e) => updateQuestion(question._id, { explanation: e.target.value })}
                          rows={2}
                          className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 text-gray-700 resize-none"
                          placeholder="Explain why this is the correct answer"
                        />
                      </div>

                      {/* Actions */}
                      <div className="flex justify-between pt-2">
                        <button
                          onClick={() => deleteQuestion(question._id)}
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 rounded-lg text-xs font-medium text-red-600 hover:bg-red-100 transition-all"
                        >
                          <i className="fas fa-trash"></i>
                          Delete Question
                        </button>
                        <button
                          onClick={() => saveQuestion(question)}
                          className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
                        >
                          <i className="fas fa-save"></i>
                          Save Question
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
