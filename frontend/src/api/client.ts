import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Sunucuya ulaşılamadı.";
    }

    const status = error.response.status;

    if (status === 401) {
      return "Giriş yapmalısınız.";
    }

    if (status === 403) {
      return "Bu etkinlik size ait değil.";
    }

    if (status === 404) {
      return "Kayıt bulunamadı.";
    }

    return error.response.data?.error?.message || "Bir hata oluştu.";
  }

  return "Bir hata oluştu.";
}

export default client;