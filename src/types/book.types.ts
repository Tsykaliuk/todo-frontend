import type { FiltersDto } from "@app/types/shared";

export interface Book {
  id: string;
  googleBooksId: string;
  title: string;
  authors: string[] | null;
  categories: string[] | null;
  isbn: string | null;
  description: string | null;
  language: string | null;
  publisher: string | null;
  thumbnailUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookDto {
  googleBooksId: string;
  title: string;
  authors?: string[];
  categories?: string[];
  isbn?: string;
  description?: string;
  language?: string;
  publisher?: string;
  thumbnailUrl?: string;
}

export interface UpdateBookDto {
  title?: string;
  authors?: string[];
  categories?: string[];
  isbn?: string;
  description?: string;
  language?: string;
  publisher?: string;
  thumbnailUrl?: string;
}

export interface FiltersBookDto extends FiltersDto {
  search?: string;
  language?: string;
  category?: string;
}

export interface BookSearchResponse {
  id: string;
  title: string;
  subtitle?: string;
  authors?: string[];
  isbn10?: string;
  isbn13?: string;
  thumbnail?: string;
  publishedDate?: string;
  publisher?: string;
}

export interface FormattedBookData {
  googleBooksId: string;
  title: string;
  subtitle?: string;
  authors?: string[];
  publisher?: string;
  publishedDate?: string;
  description?: string;
  isbn10?: string;
  isbn13?: string;
  pageCount?: number;
  thumbnail?: string;
  language?: string;
  categories?: string[];
}
