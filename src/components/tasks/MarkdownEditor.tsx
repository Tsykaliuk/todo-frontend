import { useState, useEffect } from "react";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  placeholder = "Write your task description in Markdown...",
}) => {
  const [showPreview, setShowPreview] = useState(false);

  const renderMarkdown = (text: string): string => {
    if (!text) return "";

    let html = text;

    html = html.replace(
      /^### (.*$)/gim,
      "<h3 class='text-lg font-semibold mt-4 mb-2'>$1</h3>"
    );
    html = html.replace(
      /^## (.*$)/gim,
      "<h2 class='text-xl font-bold mt-4 mb-2'>$1</h2>"
    );
    html = html.replace(
      /^# (.*$)/gim,
      "<h1 class='text-2xl font-bold mt-4 mb-2'>$1</h1>"
    );

    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

    html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");

    html = html.replace(/^- (.*$)/gim, "<li class='ml-4'>$1</li>");
    html = html.replace(
      /(<li.*<\/li>)/s,
      "<ul class='list-disc list-inside my-2'>$1</ul>"
    );

    html = html.replace(/\n/g, "<br />");

    return html;
  };

  useEffect(() => {
    if (value) {
      localStorage.setItem("taskDescription", value);
    }
  }, [value]);

  useEffect(() => {
    const saved = localStorage.getItem("taskDescription");
    if (saved && !value) {
      onChange(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <label className="block text-sm font-medium text-gray-700">
          Description (Markdown)
        </label>
        <button
          type="button"
          onClick={() => setShowPreview(!showPreview)}
          className="text-xs text-blue-600 hover:text-blue-800"
        >
          {showPreview ? "Edit" : "Preview"}
        </button>
      </div>

      {showPreview ? (
        <div
          className="w-full px-3 py-2 border border-gray-300 rounded-md min-h-[150px] prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(value) }}
        />
      ) : (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={8}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
        />
      )}

      <div className="mt-2 text-xs text-gray-500">
        <span className="font-semibold">Markdown tips:</span>
        **bold**, *italic*, - list item
      </div>
    </div>
  );
};
