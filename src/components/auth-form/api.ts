import { AuthResponse, AuthType } from "@/components/auth-form/types";
import { API_BASE_URL } from "@/shared/api/baseUrl";
import { API_ENDPOINTS } from "@/shared/api/endpoints";
import axios from "axios";

export async function login(credentials: AuthType): Promise<AuthResponse> {
  const resp = await axios.post<AuthResponse>(
    `${API_BASE_URL}/${API_ENDPOINTS.login}`,
    { ...credentials, expiresInMins: 1 },
    // {
    //   withCredentials: true,
    // },
  );
  return resp.data;
}

export async function authMe() {
  const cookieArr = document.cookie.split("; ");
  // const isAuth = cookieArr.includes("accessToken");
  // console.log(is);

  const data = cookieArr.find((el) => el.includes("accessToken"));
  const accessToken = data?.split("=")[1];

  await axios.get(`${API_BASE_URL}/${API_ENDPOINTS.authMe}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
