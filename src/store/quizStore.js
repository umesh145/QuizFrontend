import { create } from 'zustand';
import api from '../services/api';

export const useQuizStore = create((set, get) => ({
  // Quiz list state
  quizzes: [],
  categories: [],
  isLoading: false,
  pagination: null,
  filters: {
    category: '',
    difficulty: '',
    status: '',
    search: '',
  },

  // Current quiz attempt state
  currentAttempt: null,
  currentQuiz: null,
  questions: [],
  currentQuestionIndex: 0,
  answers: {},
  remainingSeconds: 0,
  isSubmitting: false,

  // Fetch quizzes
  fetchQuizzes: async (page = 1) => {
    set({ isLoading: true });
    try {
      const { filters } = get();
      const params = new URLSearchParams({
        page,
        limit: 12,
        ...Object.fromEntries(
          Object.entries(filters).filter(([_, v]) => v)
        ),
      });
      
      const response = await api.get(`/quizzes?${params}`);
      set({
        quizzes: response.data.data.quizzes,
        pagination: response.data.data.pagination,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Fetch categories
  fetchCategories: async () => {
    try {
      const response = await api.get('/quizzes/categories');
      set({ categories: response.data.data.categories });
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  },

  // Set filters
  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
  },

  // Get quiz details
  getQuizDetails: async (id) => {
    const response = await api.get(`/quizzes/${id}`);
    return response.data.data;
  },

  // Start quiz attempt
  startQuiz: async (quizId) => {
    set({ isLoading: true });
    try {
      const response = await api.post(`/attempts/start/${quizId}`);
      const { attempt, quiz, questions, remainingSeconds, isResume } = response.data.data;
      
      // Restore saved answers if resuming
      const savedAnswers = {};
      if (isResume && attempt.answers) {
        attempt.answers.forEach((a) => {
          savedAnswers[a.question] = a.selectedOptions;
        });
      }
      
      set({
        currentAttempt: attempt,
        currentQuiz: quiz,
        questions,
        remainingSeconds,
        answers: savedAnswers,
        currentQuestionIndex: isResume ? attempt.currentQuestionIndex : 0,
        isLoading: false,
      });
      
      return { attempt, isResume };
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Save answer
  saveAnswer: async (questionId, selectedOptions) => {
    const { currentAttempt, answers } = get();
    
    // Update local state immediately
    set({
      answers: { ...answers, [questionId]: selectedOptions },
    });
    
    // Save to server (auto-save)
    try {
      await api.post(`/attempts/${currentAttempt._id}/answer`, {
        questionId,
        selectedOptions,
      });
    } catch (error) {
      console.error('Failed to save answer:', error);
    }
  },

  // Navigate questions
  setCurrentQuestionIndex: (index) => {
    set({ currentQuestionIndex: index });
  },

  nextQuestion: () => {
    const { currentQuestionIndex, questions } = get();
    if (currentQuestionIndex < questions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 });
    }
  },

  prevQuestion: () => {
    const { currentQuestionIndex } = get();
    if (currentQuestionIndex > 0) {
      set({ currentQuestionIndex: currentQuestionIndex - 1 });
    }
  },

  // Update remaining time
  updateRemainingTime: (seconds) => {
    set({ remainingSeconds: seconds });
  },

  // Submit quiz
  submitQuiz: async (autoSubmitted = false) => {
    const { currentAttempt } = get();
    set({ isSubmitting: true });
    
    try {
      const response = await api.post(`/attempts/${currentAttempt._id}/submit`, {
        autoSubmitted,
      });
      
      // Clear quiz state
      set({
        currentAttempt: null,
        currentQuiz: null,
        questions: [],
        answers: {},
        currentQuestionIndex: 0,
        remainingSeconds: 0,
        isSubmitting: false,
      });
      
      return response.data.data;
    } catch (error) {
      set({ isSubmitting: false });
      throw error;
    }
  },

  // Record tab switch
  recordTabSwitch: async () => {
    const { currentAttempt } = get();
    if (currentAttempt) {
      try {
        await api.post(`/attempts/${currentAttempt._id}/tab-switch`);
      } catch (error) {
        console.error('Failed to record tab switch:', error);
      }
    }
  },

  // Get attempt result
  getAttemptResult: async (attemptId) => {
    const response = await api.get(`/attempts/${attemptId}`);
    return response.data.data;
  },

  // Clear quiz state
  clearQuizState: () => {
    set({
      currentAttempt: null,
      currentQuiz: null,
      questions: [],
      answers: {},
      currentQuestionIndex: 0,
      remainingSeconds: 0,
      isSubmitting: false,
    });
  },
}));
