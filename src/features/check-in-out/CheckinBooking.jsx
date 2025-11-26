import styled from "styled-components";
import BookingDataBox from "../../features/bookings/BookingDataBox";

import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";

import { useMoveBack } from "../../hooks/useMoveBack";
import { useBooking } from "../bookings/useBooking";
import Spinner from "../../ui/Spinner";
import { useCheckin } from "./useCheckin";
import Checkbox from "../../ui/Checkbox";
import { useEffect, useState } from "react";
import { formatCurrency } from "../../utils/helpers";
import { useSettings } from "../settings/useSettings";
import { el } from "date-fns/locale";

const Box = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 4rem;
`;

function CheckinBooking() {
  const moveBack = useMoveBack();

  const { booking = {}, isPending } = useBooking();
  const { checkin, isCheckingIn } = useCheckin();
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [breakfastAdded, setBreakfastAdded] = useState(false);
  const { settings: { breakfastPrice } = {}, isPending: isSettingsPending } =
    useSettings();

  useEffect(
    () => setPaymentConfirmed(booking?.isPaid ?? false),
    [booking.isPaid]
  );

  if (isPending || isSettingsPending) return <Spinner />;

  const {
    id: bookingId,
    guests,
    totalPrice,
    numGuests,
    hasBreakfast,
    numNights,
  } = booking;

  const optionalBreakfastPrice = numGuests * numNights * breakfastPrice;

  function handleCheckin() {
    if (breakfastAdded) {
      checkin({
        bookingId,
        breakfast: {
          hasBreakfast: true,
          extrasPrice: optionalBreakfastPrice,
          totalPrice: totalPrice + optionalBreakfastPrice,
        },
      });
    } else {
      checkin({ bookingId, breakfast: {} });
    }
  }

  return (
    <>
      <Row $type="horizontal">
        <Heading as="h1">Check in booking #{bookingId}</Heading>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />
      {!hasBreakfast && (
        <Box>
          <Checkbox
            checked={breakfastAdded}
            onChange={() => {
              setBreakfastAdded((added) => !added);
              setPaymentConfirmed(false);
            }}
          >
            Add breakfast for {formatCurrency(optionalBreakfastPrice)} ?
          </Checkbox>
        </Box>
      )}
      <Box>
        <Checkbox
          checked={paymentConfirmed}
          onChange={() => setPaymentConfirmed((paid) => !paid)}
          disabled={isCheckingIn || paymentConfirmed}
          id="confirm-payment"
        >
          I confirm that {guests.fullName} has paid the total amount of{" "}
          {!breakfastAdded
            ? formatCurrency(totalPrice)
            : `${formatCurrency(
                totalPrice + +optionalBreakfastPrice
              )} (${formatCurrency(totalPrice)} + ${formatCurrency(
                optionalBreakfastPrice
              )})`}
        </Checkbox>
      </Box>
      <ButtonGroup>
        <Button onClick={handleCheckin} disabled={isCheckingIn}>
          Check in booking #{bookingId}
        </Button>
        <Button
          $variation="secondary"
          onClick={moveBack}
          disabled={isCheckingIn}
        >
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}

export default CheckinBooking;
