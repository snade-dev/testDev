"use server"

import { personalizedLearningPath } from "@/ai/flows/personalized-learning-path"
import type { PersonalizedLearningPathOutput } from "@/ai/flows/personalized-learning-path"

type LearningPathResult = {
  data: PersonalizedLearningPathOutput | null
  error: string | null
}

export async function getPersonalizedLearningPath(): Promise<LearningPathResult> {
  // In a real application, you would fetch this data based on the logged-in user.
  const mockInput = {
    studentId: "student123",
    quizScores: {
      "math-quiz-1": 75,
      "history-quiz-1": 88,
      "science-quiz-1": 62
    },
    learningHistory: ["math-lesson-1", "history-video-2"],
  }

  try {
    const result = await personalizedLearningPath(mockInput)
    return { data: result, error: null }
  } catch (error) {
    console.error("Error getting personalized learning path:", error)
    // In a production app, you might want to log this error to a monitoring service.
    return {
      data: null,
      error: "Une erreur s'est produite lors de la génération de votre parcours d'apprentissage. Veuillez réessayer plus tard.",
    }
  }
}
