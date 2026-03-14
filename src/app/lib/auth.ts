// Mock authentication service using localStorage

export interface User {
  id: string;
  name: string;
  username: string;
  points: number;
  currentStudy?: string;
  showMetrics: boolean;
  showName: boolean;
  showUsername: boolean;
  quizStats: {
    totalQuestions: number;
    correctAnswers: number;
    bySubject: Record<string, { total: number; correct: number }>;
  };
}

const USERS_KEY = "studai_users";
const CURRENT_USER_KEY = "studai_current_user";

// Initialize with a demo user
const initializeUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  if (!users) {
    const demoUser: User = {
      id: "demo-user",
      name: "Estudante Demo",
      username: "estudante_demo",
      points: 150,
      currentStudy: "Algoritmos de Busca",
      showMetrics: true,
      showName: true,
      showUsername: true,
      quizStats: {
        totalQuestions: 25,
        correctAnswers: 18,
        bySubject: {
          "busca": { total: 10, correct: 7 },
          "aprendizado": { total: 15, correct: 11 },
        },
      },
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([demoUser]));
  }
};

initializeUsers();

export const authService = {
  getCurrentUser(): User | null {
    const userId = localStorage.getItem(CURRENT_USER_KEY);
    if (!userId) return null;

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return users.find((u: User) => u.id === userId) || null;
  },

  login(username: string, password: string): User | null {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const user = users.find((u: User) => u.username === username);
    
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, user.id);
      return user;
    }
    return null;
  },

  signup(name: string, username: string, password: string): User | null {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    
    // Check if username already exists
    const existingUser = users.find((u: User) => u.username === username);
    if (existingUser) {
      return null; // Username already taken
    }
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      username,
      points: 0,
      showMetrics: false,
      showName: true,
      showUsername: false,
      quizStats: {
        totalQuestions: 0,
        correctAnswers: 0,
        bySubject: {},
      },
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(CURRENT_USER_KEY, newUser.id);
    
    return newUser;
  },

  logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  updateUser(updates: Partial<User>) {
    const userId = localStorage.getItem(CURRENT_USER_KEY);
    if (!userId) return null;

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const userIndex = users.findIndex((u: User) => u.id === userId);
    
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      return users[userIndex];
    }
    return null;
  },

  addQuizResult(subject: string, totalQuestions: number, correctAnswers: number, points: number) {
    const user = this.getCurrentUser();
    if (!user) return;

    const updatedStats = { ...user.quizStats };
    updatedStats.totalQuestions += totalQuestions;
    updatedStats.correctAnswers += correctAnswers;
    
    if (!updatedStats.bySubject[subject]) {
      updatedStats.bySubject[subject] = { total: 0, correct: 0 };
    }
    updatedStats.bySubject[subject].total += totalQuestions;
    updatedStats.bySubject[subject].correct += correctAnswers;

    this.updateUser({
      quizStats: updatedStats,
      points: user.points + points,
    });
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(CURRENT_USER_KEY);
  },
};