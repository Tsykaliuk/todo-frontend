export interface IPaginationResponse<T> {
  data: T[];
  total: number;
  take: number;
  skip: number;
  nextLink?: string;
}

export interface DeleteResponseDto {
  message: string;
  success: boolean;
}

export interface FiltersDto {
  take?: number;
  skip?: number;
}

export interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
  message?: string;
}
