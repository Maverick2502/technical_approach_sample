import Cookies from "js-cookie";

export const setCookies = ({ access_token, expires = 7 }: { access_token: string; expires?: number }) => {
  Cookies.set("accessToken", access_token, { expires });
};

export const removeCookies = () => {
  Cookies.remove("accessToken");
};
