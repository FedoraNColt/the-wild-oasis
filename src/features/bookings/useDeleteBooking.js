import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking as deleteBookingApi } from "../../services/apiBookings";

import toast from "react-hot-toast";

export function useDeleteBooking() {
  const queryClient = useQueryClient();
  const { mutate: deleteBooking, isPending: isDeleting } = useMutation({
    mutationFn: (bookingId) => deleteBookingApi(bookingId),
    onSuccess: () => {
      toast.success(`Booking has been deleted successfully`);
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: () =>
      toast.error("There was an error while deleting this booking"),
  });

  return { deleteBooking, isDeleting };
}
