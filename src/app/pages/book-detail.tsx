import { useParams, Link } from "react-router";
import { getBookById } from "../lib/data";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const bookCovers = [
  "https://images.unsplash.com/photo-1675285410608-ddd6bb430b19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYm9vayUyMGNvdmVyfGVufDF8fHx8MTc3MzQ1ODUwM3ww&ixlib=rb-4.1.0&q=80&w=600",
  "https://images.unsplash.com/photo-1580121441575-41bcb5c6b47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHNjaWVuY2UlMjBwcm9ncmFtbWluZyUyMGJvb2tzfGVufDF8fHx8MTc3MzUyNDM3M3ww&ixlib=rb-4.1.0&q=80&w=600",
  "https://images.unsplash.com/photo-1711185895262-f14ad4d4eeac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVwJTIwbGVhcm5pbmclMjBuZXVyYWwlMjBuZXR3b3JrcyUyMGJvb2t8ZW58MXx8fHwxNzczNTI0MzcyfDA&ixlib=rb-4.1.0&q=80&w=600",
  "https://images.unsplash.com/photo-1770307939909-f27b8e4ae9c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZWR1Y2F0aW9uJTIwbGlicmFyeXxlbnwxfHx8fDE3NzM1MjQzNzN8MA&ixlib=rb-4.1.0&q=80&w=600",
];

export function BookDetail() {
  const { id } = useParams<{ id: string }>();
  const book = id ? getBookById(id) : undefined;

  if (!book) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-[#555555]">Livro não encontrado</p>
      </div>
    );
  }

  // Assign cover based on book id
  const bookIndex = parseInt(id || "1") - 1;
  const coverUrl = bookCovers[bookIndex % bookCovers.length];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/books" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Voltar aos livros
          </Link>
        </Button>

        <Card className="overflow-hidden border-[#D8D8D8]">
          <div className="grid md:grid-cols-[300px_1fr] gap-8 p-6 md:p-8">
            {/* Book Cover */}
            <div className="mx-auto md:mx-0">
              <div className="aspect-[3/4] w-full max-w-[300px] bg-[#F4F4F4] rounded-lg overflow-hidden shadow-lg">
                <ImageWithFallback
                  src={coverUrl}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Book Details */}
            <div className="flex flex-col">
              <div className="mb-6">
                <h1 className="text-3xl md:text-4xl mb-3 text-[#032D60]">{book.title}</h1>
                <p className="text-xl text-[#555555] mb-4">{book.author}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div>
                    <span className="text-[#BBBBBB]">ISBN:</span>
                    <span className="ml-2 text-[#181818]">{book.isbn}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl mb-3 text-[#032D60]">Sinopse</h2>
                <p className="text-[#555555] leading-relaxed">{book.synopsis}</p>
              </div>

              <div className="mt-auto pt-6 border-t border-[#D8D8D8]">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    className="bg-[#0176D3] hover:bg-[#0B5CAB] flex items-center gap-2"
                    onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(book.title + " " + book.author)}`, "_blank")}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Buscar Online
                  </Button>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2"
                    onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(book.isbn)}`, "_blank")}
                  >
                    Buscar por ISBN
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
