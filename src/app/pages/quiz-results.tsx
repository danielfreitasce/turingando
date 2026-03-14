import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { getQuizById } from "../lib/data";
import { authService } from "../lib/auth";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle, XCircle, Trophy, ArrowLeft, Home, Info } from "lucide-react";
import confetti from "canvas-confetti";

export function QuizResults() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const quiz = id ? getQuizById(id) : undefined;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [resultsCalculated, setResultsCalculated] = useState(false);

  useEffect(() => {
    if (!id) return;

    const storedAnswers = sessionStorage.getItem(`quiz-${id}-answers`);
    if (storedAnswers) {
      setAnswers(JSON.parse(storedAnswers));
    } else {
      // If no answers stored, redirect back to quiz
      navigate(`/quiz/${id}`);
    }
  }, [id, navigate]);

  useEffect(() => {
    if (!quiz || resultsCalculated) return;

    // Calculate results
    let correctCount = 0;
    quiz.questions.forEach((question) => {
      if (answers[question.id] === question.correctAnswer) {
        correctCount++;
      }
    });

    const pointsEarned = correctCount * 10;
    const percentage = (correctCount / quiz.questions.length) * 100;

    // Save results to user profile if logged in
    if (authService.isAuthenticated()) {
      authService.addQuizResult(quiz.subject, quiz.questions.length, correctCount, pointsEarned);
    }

    // Show confetti for good performance
    if (percentage >= 70) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    setResultsCalculated(true);
  }, [quiz, answers, resultsCalculated]);

  if (!quiz) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-[#555555]">Quiz não encontrado</p>
      </div>
    );
  }

  const correctCount = quiz.questions.reduce((count, question) => {
    return count + (answers[question.id] === question.correctAnswer ? 1 : 0);
  }, 0);

  const totalQuestions = quiz.questions.length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const pointsEarned = correctCount * 10;

  const getPerformanceMessage = () => {
    if (percentage >= 90) return "Excelente! 🎉";
    if (percentage >= 70) return "Muito bom! 👏";
    if (percentage >= 50) return "Bom trabalho!";
    return "Continue estudando!";
  };

  const getPerformanceColor = () => {
    if (percentage >= 70) return "text-[#32AE88]";
    if (percentage >= 50) return "text-[#0D9DDA]";
    return "text-[#555555]";
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Results Summary */}
        <Card className="p-8 mb-8 text-center border-[#D8D8D8]">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#0176D3] to-[#0D9DDA] flex items-center justify-center">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl mb-2 text-[#032D60]">
              {getPerformanceMessage()}
            </h1>
            <p className="text-[#555555]">{quiz.title}</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-6">
            <div>
              <p className="text-4xl mb-2 text-[#032D60]">{correctCount}/{totalQuestions}</p>
              <p className="text-sm text-[#555555]">Acertos</p>
            </div>
            <div>
              <p className={`text-4xl mb-2 ${getPerformanceColor()}`}>{percentage}%</p>
              <p className="text-sm text-[#555555]">Aproveitamento</p>
            </div>
            <div>
              <p className="text-4xl mb-2 text-[#32AE88]">+{pointsEarned}</p>
              <p className="text-sm text-[#555555]">Pontos</p>
            </div>
          </div>

          {!authService.isAuthenticated() && (
            <div className="p-5 bg-gradient-to-r from-[#FFF4E6] to-[#FFF9F0] border-2 border-[#FFB84D] rounded-lg">
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0">
                  <Info className="w-6 h-6 text-[#FF8800]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#032D60] mb-1">
                    Seus pontos não foram salvos
                  </h3>
                  <p className="text-sm text-[#555555] mb-3">
                    Você ganhou {pointsEarned} pontos neste quiz, mas eles não foram salvos porque você não está logado. 
                    Faça login ou crie uma conta para salvar seus pontos e acompanhar seu progresso!
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild size="sm" className="bg-[#3860BE] hover:bg-[#032D60]">
                      <Link to="/login">Fazer Login</Link>
                    </Button>
                    <Button asChild size="sm" variant="outline" className="border-[#3860BE] text-[#3860BE] hover:bg-[#3860BE]/10">
                      <Link to="/signup">Criar Conta</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Question Review */}
        <h2 className="text-2xl mb-4 text-[#032D60]">Revisão das Questões</h2>
        <div className="space-y-6 mb-8">
          {quiz.questions.map((question, index) => {
            const userAnswer = answers[question.id];
            const isCorrect = userAnswer === question.correctAnswer;
            const optionLetters = ["a", "b", "c", "d", "e"];

            return (
              <Card key={question.id} className="p-6 border-[#D8D8D8]">
                <div className="flex items-start gap-3 mb-4">
                  {isCorrect ? (
                    <CheckCircle className="w-6 h-6 text-[#32AE88] flex-shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-6 h-6 text-[#d4183d] flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <h3 className="text-lg mb-3 text-[#032D60]">
                      <span className="font-semibold">Questão {index + 1}:</span> {question.question}
                    </h3>

                    <div className="space-y-2">
                      {question.options.map((option, optionIndex) => {
                        const isUserAnswer = userAnswer === optionIndex;
                        const isCorrectAnswer = question.correctAnswer === optionIndex;

                        let bgColor = "bg-white";
                        let borderColor = "border-[#D8D8D8]";
                        let textColor = "text-[#181818]";

                        if (isCorrectAnswer) {
                          bgColor = "bg-[#32AE88]/10";
                          borderColor = "border-[#32AE88]";
                          textColor = "text-[#032D60]";
                        } else if (isUserAnswer && !isCorrect) {
                          bgColor = "bg-[#d4183d]/10";
                          borderColor = "border-[#d4183d]";
                          textColor = "text-[#032D60]";
                        }

                        return (
                          <div
                            key={optionIndex}
                            className={`p-3 rounded-lg border-2 ${bgColor} ${borderColor}`}
                          >
                            <p className={textColor}>
                              <span className="font-medium">{optionLetters[optionIndex]})</span> {option}
                              {isCorrectAnswer && (
                                <span className="ml-2 text-sm text-[#32AE88]">✓ Correta</span>
                              )}
                              {isUserAnswer && !isCorrect && (
                                <span className="ml-2 text-sm text-[#d4183d]">✗ Sua resposta</span>
                              )}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild variant="outline" className="flex items-center gap-2">
            <Link to={`/quizzes/${quiz.subject}`}>
              <ArrowLeft className="w-4 h-4" />
              Outras Provas
            </Link>
          </Button>
          <Button asChild className="bg-[#0176D3] hover:bg-[#0B5CAB] flex items-center gap-2">
            <Link to="/">
              <Home className="w-4 h-4" />
              Voltar ao Início
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}