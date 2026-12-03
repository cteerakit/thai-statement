/** pdfjs PasswordResponses: NEED_PASSWORD = 1, INCORRECT_PASSWORD = 2 */
export function getPasswordErrorCode(err: unknown): 1 | 2 | null {
  if (
    err &&
    typeof err === "object" &&
    "name" in err &&
    err.name === "PasswordException" &&
    "code" in err &&
    (err.code === 1 || err.code === 2)
  ) {
    return err.code;
  }
  return null;
}
