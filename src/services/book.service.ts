import type {
  Book,
  BookSearchResponse,
  CreateBookDto,
  FiltersBookDto,
  FormattedBookData,
  UpdateBookDto,
} from "@app/types/book.types";
import type { DeleteResponseDto, IPaginationResponse } from "@app/types/shared";
import api from "@app/api/api";

export interface BookStatsData {
  byCategory: { category: string; count: number }[];
  byMonth: { month: string; count: number }[];
}

interface IBookService {
  getBooks: (filters?: FiltersBookDto) => Promise<IPaginationResponse<Book>>;
  getBookById: (id: string) => Promise<Book>;
  createBook: (createBookDto: CreateBookDto) => Promise<Book>;
  updateBook: (id: string, updateBookDto: UpdateBookDto) => Promise<Book>;
  deleteBook: (id: string) => Promise<DeleteResponseDto>;
  searchGoogleBooks: (
    query: string,
    maxResults?: number
  ) => Promise<BookSearchResponse[]>;
  getGoogleBookDetails: (id: string) => Promise<FormattedBookData>;
  getBookStats: () => Promise<BookStatsData>;
}

export const bookService: IBookService = {
  getBooks: async (
    filters?: FiltersBookDto
  ): Promise<IPaginationResponse<Book>> => {
    const response = await api.get("/books", {
      params: filters,
    });
    return response.data;
  },

  getBookById: async (id: string): Promise<Book> => {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },

  createBook: async (createBookDto: CreateBookDto): Promise<Book> => {
    const response = await api.post("/books", createBookDto);
    return response.data;
  },

  updateBook: async (
    id: string,
    updateBookDto: UpdateBookDto
  ): Promise<Book> => {
    const response = await api.patch(`/books/${id}`, updateBookDto);
    return response.data;
  },

  deleteBook: async (id: string): Promise<DeleteResponseDto> => {
    const response = await api.delete(`/books/${id}`);
    return response.data;
  },

  searchGoogleBooks: async (
    query: string,
    maxResults: number = 10
  ): Promise<BookSearchResponse[]> => {
    const response = await api.get("/books/google/search", {
      params: { q: query, maxResults },
    });
    return response.data;
  },

  getGoogleBookDetails: async (id: string): Promise<FormattedBookData> => {
    const response = await api.get(`/books/google/details/${id}`);
    return response.data;
  },

  getBookStats: async (): Promise<BookStatsData> => {
    const response = await api.get<BookStatsData>("/books/stats");
    return response.data;
  },
};
