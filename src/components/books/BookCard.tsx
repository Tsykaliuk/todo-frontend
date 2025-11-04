import type { Book } from "@app/types/book.types";

interface BookCardProps {
  book: Book;
  isEditing: boolean;
  editDescription: string;
  onEditDescriptionChange: (description: string) => void;
  onEditClick: (book: Book) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onDeleteClick: (bookId: string) => void;
  isSaving: boolean;
  isDeleting: boolean;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  isEditing,
  editDescription,
  onEditDescriptionChange,
  onEditClick,
  onSaveEdit,
  onCancelEdit,
  onDeleteClick,
  isSaving,
  isDeleting,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      <div className="flex flex-col h-full">
        {book.thumbnailUrl && (
          <div className="bg-gray-100 flex items-center justify-center p-4">
            <img
              src={book.thumbnailUrl}
              alt={book.title}
              className="h-48 w-auto object-contain rounded shadow-sm"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        )}

        <div className="p-6 flex-1 flex flex-col">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
              {book.title}
            </h3>
            {book.authors && book.authors.length > 0 && (
              <p className="text-sm text-gray-600">
                by {book.authors.join(", ")}
              </p>
            )}
          </div>

          {(book.publisher || book.language || book.isbn) && (
            <div className="text-xs text-gray-500 mb-3 space-y-1">
              {book.publisher && (
                <div>
                  <span className="font-semibold">Publisher:</span>{" "}
                  {book.publisher}
                </div>
              )}
              {book.language && (
                <div>
                  <span className="font-semibold">Language:</span>{" "}
                  {book.language.toUpperCase()}
                </div>
              )}
              {book.isbn && (
                <div className="text-gray-400">
                  <span className="font-semibold">ISBN:</span> {book.isbn}
                </div>
              )}
            </div>
          )}

          {book.categories && book.categories.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {book.categories.slice(0, 3).map((category, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full"
                >
                  {category}
                </span>
              ))}
            </div>
          )}

          <div className="bg-gray-50 rounded-md p-3 mb-3 flex-1">
            <p className="text-xs text-gray-500 font-semibold mb-2">
              📝 {isEditing ? "Edit Your Review/Notes:" : "Your Review/Notes:"}
            </p>

            {isEditing ? (
              <>
                <textarea
                  value={editDescription}
                  onChange={(e) => onEditDescriptionChange(e.target.value)}
                  className="w-full p-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows={6}
                  placeholder="Add your thoughts about this book..."
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={onSaveEdit}
                    disabled={isSaving}
                    className="px-3 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700 disabled:opacity-50"
                  >
                    {isSaving ? "Saving..." : "Save"}
                  </button>
                  <button
                    onClick={onCancelEdit}
                    disabled={isSaving}
                    className="px-3 py-1 bg-gray-300 text-gray-700 text-xs rounded hover:bg-gray-400 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <div>
                {book.description ? (
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">
                    {book.description}
                  </p>
                ) : (
                  <p className="text-sm text-gray-400 italic">
                    No review yet. Click Edit to add your thoughts!
                  </p>
                )}
              </div>
            )}
          </div>

          {!isEditing && (
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => onEditClick(book)}
                className="flex-1 px-3 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition-colors"
              >
                ✏️ Edit Review
              </button>
              <button
                onClick={() => onDeleteClick(book.id)}
                disabled={isDeleting}
                className="px-3 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                🗑️
              </button>
            </div>
          )}

          <div className="flex items-center text-xs text-gray-500 border-t pt-3 mt-auto">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Added on{" "}
            {new Date(book.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
