import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import BookGrid from "@/components/BookGrid";
import { useBookSearch } from "@/hooks/useBookSearch";
import heroImage from "@/assets/hero-books.jpg";

const Index = () => {
  const { books, isLoading, error, hasSearched, searchBooks, clearSearch } = useBookSearch();

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="relative py-8 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-book-spine/5 to-accent/5"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 animate-fade-in">
              Book Finder
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
              Discover your next great read from millions of books worldwide
            </p>
          </div>

          {/* Hero Image */}
          {!hasSearched && (
            <div className="mb-8 animate-fade-in">
              <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-elegant">
                <img 
                  src={heroImage} 
                  alt="Stack of classic books with warm lighting" 
                  className="w-full h-48 md:h-64 lg:h-80 object-cover"
                />
              </div>
            </div>
          )}

          {/* Search Bar */}
          <div className="animate-slide-up">
            <SearchBar onSearch={searchBooks} onClear={clearSearch} isLoading={isLoading} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          <BookGrid 
            books={books}
            isLoading={isLoading}
            error={error}
            hasSearched={hasSearched}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/30 py-8 px-4 bg-card/50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground text-sm">
            Powered by Open Library API • Discover knowledge, one book at a time
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
