import { useEffect, useState } from "react";
import { Link } from "react-router";
import { authService, User } from "../lib/auth";
import { BookOpen, Trophy, TrendingUp, Award } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function Home() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      {user ? (
        <div className="mb-12">
          <Card className="p-6 md:p-8 bg-gradient-to-br from-[#0176D3] to-[#0D9DDA] text-white border-0">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Avatar */}
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span>{user.name.charAt(0).toUpperCase()}</span>
                )}
              </div>

              {/* User Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-2xl md:text-3xl mb-2">
                  {getGreeting()}, {user.name}!
                </h1>
                <p className="text-white/90 mb-4">
                  Continue sua jornada de aprendizado em Inteligência Artificial
                </p>
                <div className="flex items-center justify-center md:justify-start gap-6">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5" />
                    <span className="text-lg font-semibold">{user.points} pontos</span>
                  </div>
                  {user.quizStats.totalQuestions > 0 && (
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      <span>
                        {Math.round((user.quizStats.correctAnswers / user.quizStats.totalQuestions) * 100)}% de acertos
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>
      ) : (
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-5xl mb-4 text-[#032D60]">
            Bem-vindo ao StudAI
          </h1>
          <p className="text-lg text-[#555555] mb-6 max-w-2xl mx-auto">
            Sua plataforma completa para estudos de Inteligência Artificial. 
            Pratique com quizzes, explore livros recomendados e acompanhe seu progresso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-[#0176D3] hover:bg-[#0B5CAB]">
              <Link to="/signup">Criar Conta</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/login">Já tenho conta</Link>
            </Button>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-[#D8D8D8]">
          <Link to="/quizzes" className="block">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#0176D3]/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-[#0176D3]" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl mb-2 text-[#032D60]">Fazer Quizzes</h3>
                <p className="text-[#555555]">
                  Teste seus conhecimentos com questões de provas anteriores organizadas por assunto
                </p>
              </div>
            </div>
          </Link>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-[#D8D8D8]">
          <Link to="/books" className="block">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#32AE88]/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-[#32AE88]" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl mb-2 text-[#032D60]">Livros Recomendados</h3>
                <p className="text-[#555555]">
                  Explore nossa curadoria de livros essenciais para seus estudos de IA
                </p>
              </div>
            </div>
          </Link>
        </Card>
      </div>

      {/* Stats Section (only for logged users) */}
      {user && user.quizStats.totalQuestions > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl mb-6 text-[#032D60]">Suas Estatísticas</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-6 border-[#D8D8D8]">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-5 h-5 text-[#0176D3]" />
                <h4 className="text-sm text-[#555555]">Total de Questões</h4>
              </div>
              <p className="text-3xl text-[#032D60]">{user.quizStats.totalQuestions}</p>
            </Card>

            <Card className="p-6 border-[#D8D8D8]">
              <div className="flex items-center gap-3 mb-2">
                <Trophy className="w-5 h-5 text-[#32AE88]" />
                <h4 className="text-sm text-[#555555]">Acertos</h4>
              </div>
              <p className="text-3xl text-[#032D60]">{user.quizStats.correctAnswers}</p>
            </Card>

            <Card className="p-6 border-[#D8D8D8]">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-[#0D9DDA]" />
                <h4 className="text-sm text-[#555555]">Taxa de Acerto</h4>
              </div>
              <p className="text-3xl text-[#032D60]">
                {Math.round((user.quizStats.correctAnswers / user.quizStats.totalQuestions) * 100)}%
              </p>
            </Card>

            <Card className="p-6 border-[#D8D8D8]">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-5 h-5 text-[#3860BE]" />
                <h4 className="text-sm text-[#555555]">Pontos Totais</h4>
              </div>
              <p className="text-3xl text-[#032D60]">{user.points}</p>
            </Card>
          </div>
        </div>
      )}

      {/* Current Study */}
      {user?.currentStudy && (
        <Card className="p-6 bg-[#F9FFFA] border-[#32AE88]/20">
          <h3 className="text-lg mb-2 text-[#032D60]">Estudando atualmente</h3>
          <p className="text-[#555555]">{user.currentStudy}</p>
        </Card>
      )}
    </div>
  );
}
