import { useQuery } from "@tanstack/react-query";
import { getStaysTodayActivity } from "../../services/apiBookings";

export function useTodayActivities() {
  const { data: activities, isPending } = useQuery({
    queryKey: ["today's activities"],
    queryFn: getStaysTodayActivity,
  });
  return { activities, isPending };
}
