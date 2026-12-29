"use client";

import type { SeatStatus } from "@/lib/seat-status";

export type SeatProps = {
  row: string;
  number: number;
  status: SeatStatus;
  onSelect?: () => void;
};

export function Seat({ row, number, status, onSelect }: SeatProps) {
  const label = `Row ${row}, Seat ${number}, ${status}`;
  const booked = status === "booked";

  return (
    <button
      type="button"
      aria-label={`Row ${row}, Seat ${number}, ${status}`}
      aria-pressed={status === "selected"}
      aria-disabled={booked}
      onClick={() => {
        if (booked) return;
        onSelect?.();
      }}
      className={`seat seat--${status}`}
    >
      <span aria-hidden="true">{number}</span>
    </button>
  );
}
