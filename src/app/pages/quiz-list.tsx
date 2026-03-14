import { useParams, Link } from "react-router";
import { getQuizzesBySubject, subjects } from "../lib/data";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { FileText, Calendar, ArrowLeft } from "lucide-react";

export function QuizList() {
  const { subject } = useParams<{ subject: string }>();
  const quizzes = subject ? getQuizzesBySubject(subject) : [];
  const subjectInfo = subjects.find((s) => s.id === subject);

  if (!subjectInfo) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-[#555555]">Assunto não encontrado</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/quizzes" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Voltar aos assuntos
          </Link>
        </Button>

        <div className="flex items-center gap-4 mb-8">
          <div className="text-5xl">{subjectInfo.icon}</div>
          <div>
            <h1 className="text-3xl md:text-4xl text-[#032D60]">{subjectInfo.name}</h1>
            <p className="text-[#555555]">{quizzes.length} provas disponíveis</p>
          </div>
        </div>

        {quizzes.length === 0 ? (
          <Card className="p-8 text-center border-[#D8D8D8]">
            <p className="text-[#555555]">Nenhuma prova disponível para este assunto ainda.</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {quizzes.map((quiz) => (
              <Card key={quiz.id} className="p-6 hover:shadow-lg transition-shadow border-[#D8D8D8]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl mb-2 text-[#032D60]">{quiz.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-[#555555]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{quiz.year}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        <span>{quiz.questions.length} questões</span>
                      </div>
                    </div>
                  </div>
                  <Button asChild className="bg-[#0176D3] hover:bg-[#0B5CAB]">
                    <Link to={`/quiz/${quiz.id}`}>Iniciar Quiz</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
