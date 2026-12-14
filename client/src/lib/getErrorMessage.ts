export function getErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    const err = error as {
      data?: unknown;
      message?: string;
    };

    if (typeof err.data === "object" && err.data !== null) {
      const data = err.data as {
        message?: string;
        error?: string;
        detail?: string;
      };

      return (
        data.message ||
        data.detail ||
        data.error ||
        "Registration failed. Please try again."
      );
    }

    if (typeof err.data === "string") {
      return err.data;
    }

    if (err.message) {
      return err.message;
    }
  }

  return "Something went wrong. Please try again.";
}