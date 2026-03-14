import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getQuizById } from "../lib/data";
import { authService } from "../lib/auth";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { ArrowLeft, Send, Info } from "lucide-react";

export function QuizTake() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const quiz = id ? getQuizById(id) : undefined;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const isAuthenticated = authService.isAuthenticated();

  if (!quiz) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-[#555555]">Quiz não encontrado</p>
      </div>
    );
  }

  const handleAnswerChange = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmit = () => {
    // TODO: Implement ALTCHA captcha before allowing submission
    // Store answers in sessionStorage for results page
    sessionStorage.setItem(`quiz-${id}-answers`, JSON.stringify(answers));
    navigate(`/quiz/${id}/results`);
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = quiz.questions.length;
  const allAnswered = answeredCount === totalQuestions;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link to={`/quizzes/${quiz.subject}`} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>
        </Button>

        <Card className="p-6 mb-6 bg-gradient-to-r from-[#0176D3] to-[#0D9DDA] text-white border-0">
          <h1 className="text-2xl md:text-3xl mb-2">{quiz.title}</h1>
          <p className="text-white/90">
            {answeredCount} de {totalQuestions} questões respondidas
          </p>
        </Card>

        {!isAuthenticated && (
          <Card className="p-5 mb-6 bg-gradient-to-r from-[#FFF4E6] to-[#FFF9F0] border-2 border-[#FFB84D]">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Info className="w-6 h-6 text-[#FF8800]" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-[#032D60] mb-1">
                  Faça login para salvar seus pontos
                </h3>
                <p className="text-sm text-[#555555] mb-3">
                  Você pode responder o quiz, mas seus acertos e pontos não serão salvos. 
                  Faça login ou crie uma conta para acompanhar seu progresso!
                </p>
                <div className="flex gap-3">
                  <Button asChild size="sm" className="bg-[#3860BE] hover:bg-[#032D60]">
                    <Link to="/login">Fazer Login</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="border-[#3860BE] text-[#3860BE] hover:bg-[#3860BE]/10">
                    <Link to="/signup">Criar Conta</Link>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        <div className="space-y-6">
          {quiz.questions.map((question, index) => (
            <Card key={question.id} className="p-6 border-[#D8D8D8]">
              <h3 className="text-lg mb-4 text-[#032D60]">
                <span className="font-semibold">Questão {index + 1}:</span> {question.question}
              </h3>

              <div className="space-y-3">
                {question.options.map((option, optionIndex) => {
                  const isSelected = answers[question.id] === optionIndex;
                  const optionLetter = String.fromCharCode(97 + optionIndex); // a, b, c, d, e

                  return (
                    <div
                      key={optionIndex}
                      onClick={() => handleAnswerChange(question.id, optionIndex)}
                      className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        isSelected
                          ? "border-[#0176D3] bg-[#0176D3]/5"
                          : "border-[#D8D8D8] hover:border-[#BBBBBB]"
                      }`}
                    >
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => handleAnswerChange(question.id, optionIndex)}
                        className="mt-0.5"
                      />
                      <label className="flex-1 cursor-pointer text-[#181818]">
                        <span className="font-medium">{optionLetter})</span> {option}
                      </label>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-6 mt-8 border-[#D8D8D8] sticky bottom-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-sm text-[#555555]">
                {allAnswered
                  ? "Todas as questões respondidas!"
                  : `Faltam ${totalQuestions - answeredCount} questões`}
              </p>
            </div>
            <Button
              onClick={handleSubmit}
              disabled={!allAnswered}
              className="bg-[#32AE88] hover:bg-[#32AE88]/90 flex items-center gap-2 w-full sm:w-auto"
            >
              <Send className="w-4 h-4" />
              Enviar Respostas
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}