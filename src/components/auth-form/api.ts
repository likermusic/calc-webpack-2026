import type {
  LoginDTO,
  Login,
  RefreshTokenDTO,
  RefreshToken,
} from "@/components/auth-form/types";
import { API_BASE_URL } from "@/shared/api/baseUrl";
import { api, protectedApi } from "@/shared/api/client";
import { API_ENDPOINTS } from "@/shared/api/endpoints";
import { getCookie } from "@/shared/helpers/cookieHelper";
import axios from "axios";

export async function login(credentials: Login): Promise<LoginDTO> {
  // const resp = await axios.post<LoginDTO>(
  //   `${API_BASE_URL}/${API_ENDPOINTS.login}`,
  //   { ...credentials, expiresInMins: 30 },
  //   // { ...credentials },

  //   // {
  //   //   withCredentials: true,
  //   // },
  // );

  const resp = await api.post<LoginDTO>(
    `/${API_ENDPOINTS.login}`,
    { ...credentials, expiresInMins: 30 },
    // { ...credentials },

    // {
    //   withCredentials: true,
    // },
  );

  return resp.data;
}

// export async function login(credentials: Login): Promise<LoginDTO> {
//   const resp = await axios.get<LoginDTO>(
//     `${API_BASE_URL}/products`,
//     // { ...credentials },

//     // {
//     //   withCredentials: true,
//     // },
//   );

//   return resp.data;
// }

export async function authMe(): Promise<void> {
  await protectedApi.get(`/${API_ENDPOINTS.authMe}`);
}

export async function refreshAccessToken(
  refreshToken: RefreshToken,
): Promise<RefreshTokenDTO> {
  const resp = await api.post<RefreshTokenDTO>(`/${API_ENDPOINTS.refresh}`, {
    refreshToken: refreshToken,
  });

  return resp.data;
}
