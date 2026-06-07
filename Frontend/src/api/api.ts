export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

type ApiOptions = RequestInit & {
  withAuth?: boolean;
};

export const apiClient = async (
  endpoint: string,
  options: ApiOptions = {}
) => {
  const { withAuth = false, ...restOptions } = options;

  let token = "";

  if (typeof window !== "undefined") {
    token = localStorage.getItem("token") || "";
  }

  const isFormData = restOptions.body instanceof FormData;

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...restOptions,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(withAuth && token ? { Authorization: `Bearer ${token}` } : {}),
      ...(restOptions.headers || {}),
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Something went wrong");
  }

  return data;
};