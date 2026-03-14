import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home } from "lucide-react";

export function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl mb-4 text-[#0176D3]">404</h1>
          <h2 className="text-2xl md:text-3xl mb-4 text-[#032D60]">Página Não Encontrada</h2>
          <p className="text-[#555555] mb-8">
            A página que você está procurando não existe ou foi movida.
          </p>
        </div>

        <Button asChild className="bg-[#0176D3] hover:bg-[#0B5CAB] flex items-center gap-2 mx-auto">
          <Link to="/">
            <Home className="w-4 h-4" />
            Voltar ao Início
          </Link>
        </Button>
      </div>
    </div>
  );
}
