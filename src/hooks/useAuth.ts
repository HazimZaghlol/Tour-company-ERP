import { LoginUser } from "@/api/endpoint/auth";
import { setAuth } from "@/features/authSlice";
import type { RootState } from "@/store/store";
import type { LoginBody } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useDispatch, useSelector } from "react-redux";

export const useLoginMutation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (body: LoginBody) => LoginUser(body),
    onSuccess: async (data) => {
      dispatch(setAuth({ user: data.user, token: data.token }));
      await new Promise((resolve) => setTimeout(resolve, 0));
      navigate({ to: "/dashboard" });
    },
  });
};

export function useAuth() {
  const { user, token } = useSelector((state: RootState) => state.auth);
  return {
    user,
    token,
    isLoggedIn: !!token,
  };
}
