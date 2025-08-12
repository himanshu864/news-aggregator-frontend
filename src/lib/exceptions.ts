export class ApiError extends Error {
  status: number | undefined

  constructor(message: string, status?: number) {
    super(message) // Pass message to the base Error class
    this.name = 'ApiError' // Custom error name
    this.status = status // Store the HTTP status code
    Object.setPrototypeOf(this, ApiError.prototype)
  }
}
