import { AppError } from '@shared/errors/app-error'
import { ApiError } from '@shared/types/dto/result.types'

export function toApiError(error: unknown): ApiError {
  if (error instanceof AppError) {
    return {
      message: error.message,
      code: error.code,
      status: error.status
    }
  }

  return {
    message: 'Unexpected error occurred',
    code: 'UNKNOWN_ERROR',
    status: 500
  }
}
