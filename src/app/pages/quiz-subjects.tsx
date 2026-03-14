import { Link } from "react-router";
import { subjects } from "../lib/data";
import { Card } from "../components/ui/card";
import { ChevronRight, Search, BrainCircuit, Network, Lightbulb, Target } from "lucide-react";

// Map icon names to components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  BrainCircuit,
  Network,
  Lightbulb,
  Target,
};

export function QuizSubjects() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl mb-2 text-[#032D60]">Quizzes e Provas</h1>
        <p className="text-[#555555] mb-8">
          Selecione um assunto para acessar questões de provas anteriores
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {subjects.map((subject) => {
            const IconComponent = iconMap[subject.iconName];
            return (
              <Link key={subject.id} to={`/quizzes/${subject.id}`}>
                <Card className="p-6 hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer border-[#D8D8D8]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-[#3860BE]">
                        {IconComponent && <IconComponent className="w-10 h-10" />}
                      </div>
                      <div>
                        <h3 className="text-lg text-[#032D60]">{subject.name}</h3>
                      </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-[#555555]" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}