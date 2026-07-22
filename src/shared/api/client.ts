import { refreshAccessToken } from "@/components/auth-form/api";
import {
  RefreshTokenDTOSchema,
  RefreshTokenSchema,
} from "@/components/auth-form/contracts";
import { API_BASE_URL } from "@/shared/api/baseUrl";
import { getCookie, setCookie } from "@/shared/helpers/cookieHelper";
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export const protectedApi = axios.create({
  baseURL: API_BASE_URL,
});

protectedApi.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  //Здесь не нужно останавливать запрос если токен не найден, так как в случае отсутствия токена сервер вернет 401 и сработает интерцептор ответа. А иначе интерцептор не сработает и тогда запрос на refresh не будет отправлен.
  const accessToken = getCookie("accessToken");
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

protectedApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalConfig = error.config;
    if (!originalConfig) {
      return Promise.reject(error);
    }
    if (error.response?.status === 401) {
      // if (error.response?.status === 401 && !originalConfig.headers["x-retry"]) {
      // originalConfig.headers["x-retry"] = "1";
      try {
        const refreshToken = getCookie("refreshToken");
        RefreshTokenSchema.parse(refreshToken);
        const tokens = await refreshAccessToken(refreshToken!);
        RefreshTokenDTOSchema.parse(tokens);
        setCookie(tokens);
        originalConfig.headers.Authorization = `Bearer ${tokens.accessToken}`;
        return protectedApi.request(originalConfig);
      } catch (error) {
        return Promise.reject(error);
      }
    } else {
      return Promise.reject(error);
    }
  },
);
