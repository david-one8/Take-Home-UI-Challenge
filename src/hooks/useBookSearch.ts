import { useState, useCallback } from "react";
import { toast } from "@/hooks/use-toast";

interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  isbn?: string[];
}

interface SearchResponse {
  docs: Book[];
  numFound: number;
  start: number;
}

export const useBookSearch = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const searchBooks = useCallback(async (query: string) => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=50`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: SearchResponse = await response.json();

      if (data.docs && data.docs.length > 0) {
        // Filter books to only include those with meaningful data
        const filteredBooks = data.docs.filter(book => 
          book.title && 
          book.title.trim() !== "" &&
          book.key
        );

        setBooks(filteredBooks);
        
        if (filteredBooks.length > 0) {
          toast({
            title: "Search completed!",
            description: `Found ${filteredBooks.length} books matching "${query}"`,
          });
        }
      } else {
        setBooks([]);
        toast({
          title: "No results",
          description: `No books found for "${query}". Try a different search term.`,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Search error:", error);
      const errorMessage = error instanceof Error 
        ? error.message 
        : "An unexpected error occurred while searching for books.";
      
      setError(errorMessage);
      setBooks([]);
      
      toast({
        title: "Search failed",
        description: "Unable to search for books. Please check your internet connection and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearSearch = useCallback(() => {
    setBooks([]);
    setError(null);
    setHasSearched(false);
  }, []);

  return {
    books,
    isLoading,
    error,
    hasSearched,
    searchBooks,
    clearSearch,
  };
};