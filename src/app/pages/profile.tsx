import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { authService, User } from "../lib/auth";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Settings, Edit, Trophy, TrendingUp, Target } from "lucide-react";

export function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate("/login");
      return;
    }
    setUser(currentUser);
  }, [navigate]);

  if (!user) {
    return null;
  }

  const totalQuestions = user.quizStats.totalQuestions;
  const correctAnswers = user.quizStats.correctAnswers;
  const successRate = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl text-[#032D60]">Perfil Público</h1>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to="/profile/edit" className="flex items-center gap-2">
                <Edit className="w-4 h-4" />
                <span className="hidden sm:inline">Editar Perfil</span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/profile/account" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Conta</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Profile Header */}
        <Card className="p-6 md:p-8 mb-6 border-[#D8D8D8]">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#0176D3] to-[#0D9DDA] flex items-center justify-center text-white text-4xl md:text-5xl flex-shrink-0">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                <span>{user.name.charAt(0).toUpperCase()}</span>
              )}
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              {user.showName && (
                <h2 className="text-2xl md:text-3xl mb-2 text-[#032D60]">{user.name}</h2>
              )}
              {user.showUsername && (
                <p className="text-[#555555] mb-4">@{user.username}</p>
              )}
              {user.currentStudy && (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F9FFFA] border border-[#32AE88]/20 rounded-lg">
                  <Target className="w-4 h-4 text-[#32AE88]" />
                  <span className="text-sm text-[#555555]">Estudando: {user.currentStudy}</span>
                </div>
              )}
            </div>

            {/* Points Badge */}
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#32AE88] to-[#0D9DDA] flex items-center justify-center mb-2">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <p className="text-2xl text-[#032D60]">{user.points}</p>
              <p className="text-sm text-[#555555]">pontos</p>
            </div>
          </div>
        </Card>

        {/* Metrics Section */}
        {user.showMetrics && totalQuestions > 0 && (
          <div className="mb-6">
            <h3 className="text-xl mb-4 text-[#032D60]">Métricas de Desempenho</h3>
            
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <Card className="p-6 border-[#D8D8D8]">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-[#0176D3]" />
                  <h4 className="text-sm text-[#555555]">Taxa de Acerto</h4>
                </div>
                <p className="text-3xl text-[#032D60]">{successRate}%</p>
              </Card>

              <Card className="p-6 border-[#D8D8D8]">
                <div className="flex items-center gap-3 mb-2">
                  <Trophy className="w-5 h-5 text-[#32AE88]" />
                  <h4 className="text-sm text-[#555555]">Acertos</h4>
                </div>
                <p className="text-3xl text-[#032D60]">{correctAnswers}/{totalQuestions}</p>
              </Card>

              <Card className="p-6 border-[#D8D8D8]">
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-5 h-5 text-[#0D9DDA]" />
                  <h4 className="text-sm text-[#555555]">Questões</h4>
                </div>
                <p className="text-3xl text-[#032D60]">{totalQuestions}</p>
              </Card>
            </div>

            {/* Performance by Subject */}
            {Object.keys(user.quizStats.bySubject).length > 0 && (
              <Card className="p-6 border-[#D8D8D8]">
                <h4 className="text-lg mb-4 text-[#032D60]">Desempenho por Assunto</h4>
                <div className="space-y-4">
                  {Object.entries(user.quizStats.bySubject).map(([subject, stats]) => {
                    const subjectRate = Math.round((stats.correct / stats.total) * 100);
                    return (
                      <div key={subject}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm capitalize text-[#181818]">{subject}</span>
                          <span className="text-sm text-[#555555]">
                            {stats.correct}/{stats.total} ({subjectRate}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-[#F4F4F4] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#0176D3] to-[#32AE88] transition-all"
                            style={{ width: `${subjectRate}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            )}
          </div>
        )}

        {!user.showMetrics && totalQuestions > 0 && (
          <Card className="p-6 text-center border-[#D8D8D8]">
            <p className="text-[#555555]">
              As métricas estão ocultas. Vá em{" "}
              <Link to="/profile/edit" className="text-[#0176D3] hover:underline">
                Editar Perfil
              </Link>{" "}
              para exibi-las.
            </p>
          </Card>
        )}

        {totalQuestions === 0 && (
          <Card className="p-8 text-center border-[#D8D8D8]">
            <p className="text-[#555555] mb-4">
              Você ainda não respondeu nenhum quiz. Comece agora para construir seu perfil!
            </p>
            <Button asChild className="bg-[#0176D3] hover:bg-[#0B5CAB]">
              <Link to="/quizzes">Fazer Quizzes</Link>
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
