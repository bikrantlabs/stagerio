export type Result<T> = { ok: true; data: T } | { ok: false; error: ApiError }

export type ApiError = {
  message: string
  code: string
  status: number
}
