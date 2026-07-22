"use client";

import { Header } from "@/components/layout/Header";
import { useApp } from "@/components/layout/AppProviders";
import { LiveEventView } from "@/components/features/live/LiveEventView";
import { C, SPACE } from "@/lib/data/constants";

export default function LivePage() {
  const { guests, setGuests, currentUser } = useApp();

  return (
    <div className="amst" dir="rtl" style={{ background: C.paper, minHeight: "100vh", padding: `0 0 ${SPACE[8]}px` }}>
      <Header />
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: `${SPACE[7]}px ${SPACE[6]}px` }}>
        <LiveEventView guests={guests} setGuests={setGuests} checkinOnly={currentUser?.subRole === "volunteer"} />
      </div>
    </div>
  );
}
