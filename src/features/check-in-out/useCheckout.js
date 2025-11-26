import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function useCheckout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: checkout, isPending: isCheckingOut } = useMutation({
    mutationFn: ({ bookingId }) =>
      updateBooking({
        id: bookingId,
        obj: { status: "checked-out" },
      }),
    onSuccess: (data) => {
      toast.success(`Booking #${data.id} has been checked out successfully`);
      queryClient.invalidateQueries({ active: true });
    },
    onError: () => toast.error("There was an error while checking out."),
  });

  return { checkout, isCheckingOut };
}
