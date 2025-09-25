export interface Question {
  id: string
  question_text: string
  option_1: string
  option_2: string
  option_3: string
  option_4: string
  correct_option: number
  created_at: string
}

export interface GameSession {
  id: string
  player_name: string
  score: number
  total_questions: number
  completed_at: string
}

export interface UserAnswer {
  id: string
  session_id: string
  question_id: string
  selected_option: number
  is_correct: boolean
  answered_at: string
}

export interface QuizState {
  currentQuestionIndex: number
  questions: Question[]
  answers: number[]
  score: number
  playerName: string
  sessionId: string | null
  isComplete: boolean
}
