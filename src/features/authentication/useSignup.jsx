import { useMutation } from "@tanstack/react-query";
import { signup as signupApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
  const { mutate: signup, isPending: isSigningup } = useMutation({
    mutationFn: signupApi,
    onSuccess: (data) => {
      //   console.log(data);
      toast.success(
        "Account created successfully.\nPlease confirm the email address before signing in."
      );
    },
    onError: () =>
      toast.error(
        "There was an error while creating the account now. Please try again later."
      ),
  });

  return { signup, isSigningup };
}
