export const fail = (error, status) => Response.json({ error }, { status });

// общий try/catch для всех route handlers; сломанный JSON — это 400
export const handle = (action) => async (request, context) => {
  try {
    return await action(request, context);
  } catch (error) {
    return fail(error.message, error instanceof SyntaxError ? 400 : 500);
  }
};
