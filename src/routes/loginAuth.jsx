import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

export const LoginRoutes = {
  backendUrl: "http://localhost:9000",
  async login(data) {
    try {
      const res = await axios.post(
        `${this.backendUrl}/api/v1/users/login`,
        data,
        {
          withCredentials: true,
        },
      );

      if (res.data) {
        const accessToken = res.data?.data?.accessToken;
        const refreshToken = res.data?.data?.refreshToken;
        const user = res.data?.data?.user;

        if (accessToken) {
          Cookies.set("accessToken", accessToken, { path: "/" });
        }
        if (refreshToken) {
          Cookies.set("refreshToken", refreshToken, { path: "/" });
        }
        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
        }
      }
      return res.data;
    } catch (e) {
      toast.error(e.response?.data?.message || e.message || "Login Failed");
      throw e;
    }
  },
};
