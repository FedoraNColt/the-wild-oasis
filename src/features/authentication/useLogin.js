import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: login, isPending: isLoggingIn } = useMutation({
    mutationFn: ({ email, password }) => loginApi({ email, password }),
    onSuccess: (data) => {
      navigate("/dashboard", { replace: true });
      queryClient.setQueryData(["user"], data.user);
    },
    onError: (error) => {
      console.error(error);
      toast.error("Invalid login credentials");
    },
  });

  return { login, isLoggingIn };
}
