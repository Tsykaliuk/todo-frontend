import { Button } from "@components/ui";

interface PaginationProps {
  skip: number;
  take: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  isLoading: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  skip,
  take,
  total,
  onNext,
  onPrev,
  isLoading,
}) => {
  if (total === 0) return null;

  const pageStart = skip + 1;
  const pageEnd = Math.min(skip + take, total);

  return (
    <div className="flex justify-between items-center mt-6">
      <div>
        <p className="text-sm text-gray-700">
          Showing <span className="font-medium">{pageStart}</span> to{" "}
          <span className="font-medium">{pageEnd}</span> of{" "}
          <span className="font-medium">{total}</span> results
        </p>
      </div>
      <div className="flex gap-2">
        <Button
          onClick={onPrev}
          disabled={skip === 0 || isLoading}
          variant="secondary"
          className="w-auto px-3 py-1 text-sm border border-gray-300"
        >
          Previous
        </Button>
        <Button
          onClick={onNext}
          disabled={pageEnd >= total || isLoading}
          variant="secondary"
          className="w-auto px-3 py-1 text-sm border border-gray-300"
        >
          Next
        </Button>
      </div>
    </div>
  );
};
