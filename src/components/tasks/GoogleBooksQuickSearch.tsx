import { bookService } from "@app/services/book.service";
import type { BookSearchResponse } from "@app/types/book.types";
import { useEffect, useState } from "react";

interface GoogleBooksQuickSearchProps {
  onBookSelect: (book: {
    id: string;
    title: string;
    authors?: string[];
  }) => void;
}

export const GoogleBooksQuickSearch: React.FC<GoogleBooksQuickSearchProps> = ({
  onBookSelect,
}) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<BookSearchResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await bookService.searchGoogleBooks(query, 10);
        setSuggestions(results);
      } catch (err) {
        console.error("Search error:", err);
        setError("Failed to search books");
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = async (googleBooksId: string) => {
    try {
      setError(null);

      const bookDetails = await bookService.getGoogleBookDetails(googleBooksId);

      const createdBook = await bookService.createBook({
        googleBooksId: bookDetails.googleBooksId,
        title: bookDetails.title,
        authors: bookDetails.authors || [],
        categories: bookDetails.categories || [],
        isbn: bookDetails.isbn13 || bookDetails.isbn10 || "",
        description: bookDetails.description || "",
        language: bookDetails.language || "",
        publisher: bookDetails.publisher || "",
        thumbnailUrl: bookDetails.thumbnail || "",
      });

      onBookSelect({
        id: createdBook.id,
        title: bookDetails.title,
        authors: bookDetails.authors,
      });

      setQuery("");
      setSuggestions([]);
    } catch (err) {
      console.error("Error adding book:", err);
      setError("Failed to add book");
    }
  };

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-4">
      <h4 className="text-sm font-semibold text-blue-900 mb-2">
        📚 Find a Book
      </h4>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search (min. 3 characters)..."
        className="w-full px-3 py-2 border border-blue-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {loading && (
        <div className="mt-2 text-xs text-blue-600">Searching...</div>
      )}

      {error && <div className="mt-2 text-xs text-red-600">{error}</div>}

      {suggestions.length > 0 && (
        <div className="mt-3 border border-blue-200 rounded-md max-h-60 overflow-y-auto bg-white">
          {suggestions.map((book) => (
            <div
              key={book.id}
              onClick={() => handleSelect(book.id)}
              className="flex p-2 border-b border-gray-100 last:border-b-0 hover:bg-blue-50 cursor-pointer transition-colors"
            >
              {book.thumbnail && (
                <img
                  src={book.thumbnail}
                  alt={book.title}
                  className="w-10 h-14 object-cover mr-2 rounded flex-shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-blue-900 truncate">
                  {book.title}
                </div>
                {book.subtitle && (
                  <div className="text-xs text-gray-600 truncate italic">
                    {book.subtitle}
                  </div>
                )}
                {book.authors && book.authors.length > 0 && (
                  <div className="text-xs text-gray-600 truncate">
                    {book.authors.join(", ")}
                  </div>
                )}
                {book.publishedDate && (
                  <div className="text-xs text-gray-500">
                    {book.publishedDate}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
