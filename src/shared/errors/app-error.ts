export class AppError extends Error {
  code: string
  status: number

  constructor(message: string, code: string, status = 400) {
    super(message)
    this.code = code
    this.status = status
  }
}

export class FolderAlreadyExistsError extends AppError {
  constructor() {
    super('Folder is already being watched.', 'FOLDER_EXISTS', 409)
  }
}

export class FolderAlreadyIncludedError extends AppError {
  constructor(parentFolderName: string) {
    super(
      `This folder is already included in "${parentFolderName}".`,
      'FOLDER_ALREADY_INCLUDED',
      409
    )
  }
}
