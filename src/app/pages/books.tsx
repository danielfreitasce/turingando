import { useState } from "react";
import { Link } from "react-router";
import { getBooksPaginated } from "../lib/data";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { ChevronLeft, ChevronRight, BookOpen, Send } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";

const bookCovers = [
  "https://images.unsplash.com/photo-1675285410608-ddd6bb430b19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYm9vayUyMGNvdmVyfGVufDF8fHx8MTc3MzQ1ODUwM3ww&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1580121441575-41bcb5c6b47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHNjaWVuY2UlMjBwcm9ncmFtbWluZyUyMGJvb2tzfGVufDF8fHx8MTc3MzUyNDM3M3ww&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1711185895262-f14ad4d4eeac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVwJTIwbGVhcm5pbmclMjBuZXVyYWwlMjBuZXR3b3JrcyUyMGJvb2t8ZW58MXx8fHwxNzczNTI0MzcyfDA&ixlib=rb-4.1.0&q=80&w=400",
  "https://images.unsplash.com/photo-1770307939909-f27b8e4ae9c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZWR1Y2F0aW9uJTIwbGlicmFyeXxlbnwxfHx8fDE3NzM1MjQzNzN8MA&ixlib=rb-4.1.0&q=80&w=400",
];

export function Books() {
  const [currentPage, setCurrentPage] = useState(1);
  const [bookTitle, setBookTitle] = useState("");
  const [bookAuthor, setBookAuthor] = useState("");
  const [bookIsbn, setBookIsbn] = useState("");
  const [bookReason, setBookReason] = useState("");

  const { books, totalPages } = getBooksPaginated(currentPage, 6);

  // Assign cover images cyclically
  const booksWithCovers = books.map((book, index) => ({
    ...book,
    coverUrl: bookCovers[index % bookCovers.length],
  }));

  const handleSubmitRecommendation = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement ALTCHA captcha
    console.log("Book recommendation submitted:", {
      title: bookTitle,
      author: bookAuthor,
      isbn: bookIsbn,
      reason: bookReason,
    });
    
    toast.success("Obrigado pela indicação! Vamos analisá-la em breve.");
    
    // Reset form
    setBookTitle("");
    setBookAuthor("");
    setBookIsbn("");
    setBookReason("");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl mb-2 text-[#032D60]">Livros Recomendados</h1>
        <p className="text-[#555555] mb-8">
          Curadoria de livros essenciais para seus estudos em Inteligência Artificial
        </p>

        {/* Books Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {booksWithCovers.map((book) => (
            <Link key={book.id} to={`/books/${book.id}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer border-[#D8D8D8] h-full">
                <div className="aspect-[3/4] bg-[#F4F4F4] overflow-hidden">
                  <ImageWithFallback
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1 text-[#032D60] line-clamp-2">{book.title}</h3>
                  <p className="text-sm text-[#555555] mb-2">{book.author}</p>
                  <p className="text-xs text-[#BBBBBB]">ISBN: {book.isbn}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mb-12">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className={currentPage === page ? "bg-[#0176D3] hover:bg-[#0B5CAB]" : ""}
                >
                  {page}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Book Recommendation Form */}
        <Card className="p-6 border-[#D8D8D8]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#32AE88]/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#32AE88]" />
            </div>
            <div>
              <h2 className="text-2xl text-[#032D60]">Indicar Livro</h2>
              <p className="text-sm text-[#555555]">Conhece algum livro que deveria estar aqui?</p>
            </div>
          </div>

          <form onSubmit={handleSubmitRecommendation} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="book-title">Título do Livro *</Label>
                <Input
                  id="book-title"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="Ex: Deep Learning"
                  required
                  className="bg-white border-[#D8D8D8]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="book-author">Autor(es) *</Label>
                <Input
                  id="book-author"
                  value={bookAuthor}
                  onChange={(e) => setBookAuthor(e.target.value)}
                  placeholder="Ex: Ian Goodfellow"
                  required
                  className="bg-white border-[#D8D8D8]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="book-isbn">ISBN (opcional)</Label>
              <Input
                id="book-isbn"
                value={bookIsbn}
                onChange={(e) => setBookIsbn(e.target.value)}
                placeholder="Ex: 978-0262035613"
                className="bg-white border-[#D8D8D8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="book-reason">Por que recomenda este livro? *</Label>
              <Textarea
                id="book-reason"
                value={bookReason}
                onChange={(e) => setBookReason(e.target.value)}
                placeholder="Conte-nos por que este livro é importante para estudos de IA..."
                required
                rows={4}
                className="bg-white border-[#D8D8D8]"
              />
            </div>

            {/* TODO: Add ALTCHA captcha here */}
            <div className="p-4 bg-[#F9FFFA] border border-[#0D9DDA]/20 rounded-lg">
              <p className="text-sm text-[#555555]">
                🔒 TODO: Implementar captcha ALTCHA
              </p>
            </div>

            <Button
              type="submit"
              className="w-full sm:w-auto bg-[#32AE88] hover:bg-[#32AE88]/90 flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Enviar Indicação
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
