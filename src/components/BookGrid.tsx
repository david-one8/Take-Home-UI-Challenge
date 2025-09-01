import { useState } from "react";
import BookCard from "./BookCard";
import BookDetailsDialog from "./BookDetailsDialog";

interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
}

interface BookGridProps {
  books: Book[];
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
}

const BookGrid = ({ books, isLoading, error, hasSearched }: BookGridProps) => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedBook(null);
  };
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-[3/4] bg-muted rounded-t-lg"></div>
            <div className="p-4 bg-card rounded-b-lg">
              <div className="h-4 bg-muted rounded mb-2"></div>
              <div className="h-3 bg-muted/70 rounded mb-2 w-3/4"></div>
              <div className="h-3 bg-muted/50 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="text-6xl mb-4">📚</div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Oops! Something went wrong</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          {error}
        </p>
      </div>
    );
  }

  if (hasSearched && books.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No books found</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Try searching with a different title or check your spelling. We searched through millions of books but couldn't find what you're looking for.
        </p>
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="text-8xl mb-6">📖</div>
        <h2 className="text-2xl font-bold text-foreground mb-3">Discover Your Next Great Read</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Search through millions of books from the Open Library. Find classics, bestsellers, 
          and hidden gems by typing the title in the search bar above.
        </p>
        <div className="mt-8 flex justify-center gap-4 text-sm text-muted-foreground">
          <span>✨ Instant search</span>
          <span>📚 Millions of books</span>
          <span>🔍 Easy discovery</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {books.map((book, index) => (
          <BookCard 
            key={book.key} 
            book={book} 
            index={index} 
            onClick={() => handleBookClick(book)}
          />
        ))}
      </div>
      
      <BookDetailsDialog
        book={selectedBook}
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
      />
    </>
  );
};

export default BookGrid;