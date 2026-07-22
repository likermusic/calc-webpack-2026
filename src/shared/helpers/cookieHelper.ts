import { RefreshTokenDTO } from "@/components/auth-form/types";

export function getCookie(
  cookieName: "accessToken" | "refreshToken",
): string | undefined {
  const cookieArr = document.cookie.split("; ");
  const isAuth = cookieArr.includes(cookieName);

  const data = cookieArr.find((el) => el.includes(cookieName));
  const token = data?.split("=")[1];

  return token;
}

export function setCookie(data: RefreshTokenDTO): void {
  document.cookie = `accessToken=${data.accessToken}; max-age=1800; path=/`;
  document.cookie = `refreshToken=${data.refreshToken}; max-age=86400; path=/`;
}
