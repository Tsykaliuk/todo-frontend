import { BookCard } from "@app/components/books/BookCard";
import { ReadingStats } from "@app/components/books/ReadingStats";
import { bookService } from "@app/services/book.service";
import type { Book } from "@app/types/book.types";
import { LoadingSpinner, Modal, Pagination } from "@components/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";

export const ReadBooks: React.FC = () => {
  const queryClient = useQueryClient();
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [editDescription, setEditDescription] = useState("");
  const [skip, setSkip] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<string | null>(null);

  const take = 9;

  const {
    data: booksPaginationData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["books", skip, take],
    queryFn: () => bookService.getBooks({ take, skip }),
    staleTime: 30 * 1000,
    refetchOnWindowFocus: false,
  });

  const updateBookMutation = useMutation({
    mutationFn: ({ id, description }: { id: string; description: string }) =>
      bookService.updateBook(id, { description }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      setEditingBook(null);
      setEditDescription("");
    },
    onError: (error) => {
      console.error("Failed to update book:", error);
      alert("Failed to update book. Please try again.");
    },
  });

  const deleteBookMutation = useMutation({
    mutationFn: (id: string) => bookService.deleteBook(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      setShowDeleteModal(false);
      setBookToDelete(null);
    },
    onError: (error) => {
      console.error("Failed to delete book:", error);
      alert("Failed to delete book. Please try again.");
    },
  });

  const handleEditClick = (book: Book) => {
    setEditingBook(book);
    setEditDescription(book.description || "");
  };

  const handleSaveEdit = () => {
    if (editingBook) {
      updateBookMutation.mutate({
        id: editingBook.id,
        description: editDescription,
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
    setEditDescription("");
  };

  const handleDeleteClick = (bookId: string) => {
    setBookToDelete(bookId);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (bookToDelete) {
      deleteBookMutation.mutate(bookToDelete);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setBookToDelete(null);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center py-12">
            <div className="text-red-500 mb-4">Error loading books</div>
            <button
              onClick={() =>
                queryClient.invalidateQueries({ queryKey: ["books"] })
              }
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const books = booksPaginationData?.data || [];
  const totalBooks = booksPaginationData?.total || 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📚 My Books</h1>
          <p className="text-gray-600">All books in your library</p>
        </div>

        <ReadingStats />

        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg shadow-lg p-6 mb-8 text-white">
          <div className="text-lg">Books in Library</div>
          <div className="text-4xl font-bold mb-2">
            {isLoading ? (
              <div className="flex justify-center">
                <LoadingSpinner size="lg" />
              </div>
            ) : (
              totalBooks
            )}
          </div>
          <p className="text-sm opacity-90 mt-2">
            Keep building your collection! 📖
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : books.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              No books yet
            </h2>
            <p className="text-gray-600 mb-4">
              Add books by creating book tasks
            </p>
            <a
              href="/tasks"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Go to Tasks
            </a>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isEditing={editingBook?.id === book.id}
                  editDescription={editDescription}
                  onEditDescriptionChange={setEditDescription}
                  onEditClick={handleEditClick}
                  onSaveEdit={handleSaveEdit}
                  onCancelEdit={handleCancelEdit}
                  onDeleteClick={handleDeleteClick}
                  isSaving={updateBookMutation.isPending}
                  isDeleting={deleteBookMutation.isPending}
                />
              ))}
            </div>

            <Pagination
              skip={skip}
              take={take}
              total={totalBooks}
              onNext={() => setSkip((prev) => prev + take)}
              onPrev={() => setSkip((prev) => Math.max(0, prev - take))}
              isLoading={isLoading}
            />
          </>
        )}

        <Modal
          isOpen={showDeleteModal}
          onClose={handleCancelDelete}
          onConfirm={handleConfirmDelete}
          title="Delete Book"
        >
          <p>Are you sure you want to delete this book?</p>
          <p className="text-sm text-gray-500 mt-2">
            This action cannot be undone.
          </p>
        </Modal>

        <div className="mt-8 text-center">
          <a
            href="/tasks"
            className="inline-flex items-center text-blue-600 hover:text-blue-800"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Tasks
          </a>
        </div>
      </div>
    </div>
  );
};
