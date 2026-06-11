const API_BASE_URL = import.meta.env.VITE_BACKEND_URL ?? "http://localhost:5000";

async function parseJson(response: Response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function logFormSubmission(
  formName: string,
  payload: Record<string, unknown>
) {
  const response = await fetch(`${API_BASE_URL}/api/forms/${formName}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await parseJson(response);
  if (!response.ok) {
    throw new Error((data && (data as any).error) || "Failed to store form submission");
  }

  return data;
}

export { API_BASE_URL };
