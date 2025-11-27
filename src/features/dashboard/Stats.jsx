import {
  HiOutlineBanknotes,
  HiOutlineBriefcase,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
} from "react-icons/hi2";
import Stat from "./Stat";
import { formatCurrency } from "../../utils/helpers";

function Stats({ bookings, confirmedStays, numCabins, numDays }) {
  const numBookings = bookings.length;
  const sales = bookings.reduce((acc, cur) => acc + cur.totalPrice, 0);
  const checkins = confirmedStays.length;
  const occupancyRate = Math.round(
    (confirmedStays.reduce((acc, cur) => acc + cur.numNights, 0) /
      (numCabins * numDays)) *
      100
  );
  return (
    <>
      <Stat
        icon={<HiOutlineBriefcase />}
        color="blue"
        title="Bookings"
        value={numBookings}
      />
      <Stat
        icon={<HiOutlineBanknotes />}
        color="green"
        title="Sales"
        value={formatCurrency(sales)}
      />
      <Stat
        icon={<HiOutlineCalendarDays />}
        color="indigo"
        title="Check ins"
        value={checkins}
      />
      <Stat
        icon={<HiOutlineChartBar />}
        color="yellow"
        title="Occupancy Rate"
        value={`${occupancyRate}%`}
      />
    </>
  );
}

export default Stats;
