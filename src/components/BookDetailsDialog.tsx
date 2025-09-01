import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, User, BookOpen } from "lucide-react";

interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
}

interface BookDetails {
  title: string;
  description?: string | { value: string };
  subjects?: string[];
  covers?: number[];
  authors?: Array<{ name: string }>;
  first_publish_date?: string;
}

interface BookDetailsDialogProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

const BookDetailsDialog = ({ book, isOpen, onClose }: BookDetailsDialogProps) => {
  const [details, setDetails] = useState<BookDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (book && isOpen) {
      fetchBookDetails(book.key);
    }
  }, [book, isOpen]);

  const fetchBookDetails = async (bookKey: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const workKey = bookKey.replace('/works/', '');
      const response = await fetch(`https://openlibrary.org/works/${workKey}.json`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch book details');
      }

      const data: BookDetails = await response.json();
      setDetails(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load book details');
    } finally {
      setIsLoading(false);
    }
  };

  const getCoverUrl = (book: Book, size: 'S' | 'M' | 'L' = 'L') => {
    if (book.cover_i) {
      return `https://covers.openlibrary.org/b/id/${book.cover_i}-${size}.jpg`;
    }
    return null;
  };

  const getDescription = (description: string | { value: string } | undefined) => {
    if (!description) return null;
    if (typeof description === 'string') return description;
    return description.value;
  };

  const openLibraryUrl = book ? `https://openlibrary.org${book.key}` : '';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {book?.title || 'Book Details'}
          </DialogTitle>
        </DialogHeader>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-3 text-muted-foreground">Loading details...</span>
          </div>
        )}

        {error && (
          <div className="text-center py-8">
            <p className="text-destructive mb-4">{error}</p>
            <Button variant="outline" onClick={() => book && fetchBookDetails(book.key)}>
              Try Again
            </Button>
          </div>
        )}

        {book && !isLoading && !error && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Cover Image */}
              <div className="flex-shrink-0">
                {getCoverUrl(book) ? (
                  <img
                    src={getCoverUrl(book)}
                    alt={`Cover of ${book.title}`}
                    className="w-48 h-72 object-cover rounded-lg shadow-md mx-auto md:mx-0"
                  />
                ) : (
                  <div className="w-48 h-72 bg-muted rounded-lg flex items-center justify-center mx-auto md:mx-0">
                    <BookOpen size={48} className="text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Book Info */}
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{book.title}</h3>
                  
                  {book.author_name && (
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <User size={16} />
                      <span>{book.author_name.join(', ')}</span>
                    </div>
                  )}

                  {book.first_publish_year && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar size={16} />
                      <span>First published: {book.first_publish_year}</span>
                    </div>
                  )}
                </div>

                {details?.subjects && details.subjects.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Subjects</h4>
                    <div className="flex flex-wrap gap-2">
                      {details.subjects.slice(0, 10).map((subject, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <Button asChild className="w-full md:w-auto">
                    <a
                      href={openLibraryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <ExternalLink size={16} />
                      View on Open Library
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Description */}
            {details && getDescription(details.description) && (
              <div>
                <h4 className="font-medium mb-3">Description</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {getDescription(details.description)}
                </p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BookDetailsDialog;