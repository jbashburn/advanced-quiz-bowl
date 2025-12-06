export interface Question {
  id: string;
  courseId: string;
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
}

export interface Course {
  id: string;
  name: string;
}

export enum ViewState {
  HOME = 'HOME',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  STUDENT_SELECT = 'STUDENT_SELECT',
  STUDENT_QUIZ = 'STUDENT_QUIZ',
}
