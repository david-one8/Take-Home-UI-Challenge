import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User } from "lucide-react";

interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
}

interface BookCardProps {
  book: Book;
  index: number;
  onClick?: () => void;
}

const BookCard = ({ book, index, onClick }: BookCardProps) => {
  const coverUrl = book.cover_i 
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null;

  const getAuthor = () => {
    if (book.author_name && book.author_name.length > 0) {
      return book.author_name[0];
    }
    return "Unknown Author";
  };

  return (
    <Card 
      className="group h-full bg-gradient-card shadow-card-elegant hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-border/50 animate-book-appear cursor-pointer"
      style={{ animationDelay: `${index * 100}ms` }}
      onClick={onClick}
    >
      <CardContent className="p-0">
        <div className="aspect-[3/4] relative overflow-hidden rounded-t-lg bg-gradient-to-br from-book-page to-muted">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={book.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  const placeholder = document.createElement('div');
                  placeholder.className = 'w-full h-full flex items-center justify-center bg-gradient-to-br from-book-spine to-warm-brown text-primary-foreground p-4';
                  placeholder.innerHTML = `
                    <div class="text-center">
                      <div class="text-2xl mb-2">📚</div>
                      <div class="text-sm font-medium leading-tight">${book.title}</div>
                    </div>
                  `;
                  parent.appendChild(placeholder);
                }
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-book-spine to-warm-brown text-primary-foreground p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">📚</div>
                <div className="text-sm font-medium leading-tight">{book.title}</div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-accent transition-colors duration-200">
            {book.title}
          </h3>
          
          <div className="flex items-center gap-1 text-muted-foreground mb-2">
            <User className="w-3 h-3" />
            <span className="text-sm truncate">{getAuthor()}</span>
          </div>
          
          {book.first_publish_year && (
            <div className="flex items-center gap-1 mb-3">
              <Calendar className="w-3 h-3 text-muted-foreground" />
              <Badge variant="secondary" className="text-xs">
                {book.first_publish_year}
              </Badge>
            </div>
          )}
          
          <div className="pt-2 border-t border-border/30">
            <p className="text-xs text-muted-foreground">
              Click to view more details
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BookCard;