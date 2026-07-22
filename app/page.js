"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { useApp } from "@/components/layout/AppProviders";
import { HomeView } from "@/components/features/home/HomeView";
import { QuickParentSignup } from "@/components/features/auth/QuickParentSignup";
import { C, SPACE } from "@/lib/data/constants";
import { useState } from "react";

const ROLE_TO_PATH = {
  home: "/",
  parent: "/parent",
  judge: "/judge",
  public: "/vote",
  live: "/live",
  admin: "/admin",
};

export default function HomePage() {
  const router = useRouter();
  const { setParentIntent, currentUser, journeyStages, termsVersions } = useApp();
  const [signupOpen, setSignupOpen] = useState(false);

  const currentTerms = termsVersions[termsVersions.length - 1];

  // Registering a child both creates the guardian's REAL account (via
  // QuickParentSignup -> /api/register -> NextAuth signIn) and carries
  // the "open the Add Child modal immediately" intent through to
  // /parent. If a session already exists, skip straight there.
  const go = (target, intent) => {
    if (target === "parent" && intent === "register" && !currentUser) {
      setSignupOpen(true);
      return;
    }
    if (intent) setParentIntent(intent);
    router.push(ROLE_TO_PATH[target] || "/");
  };

  return (
    <div className="amst" dir="rtl" style={{ background: C.paper, minHeight: "100vh", padding: `0 0 ${SPACE[8]}px` }}>
      <Header />
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: `${SPACE[7]}px ${SPACE[6]}px` }}>
        <HomeView go={go} termsVersion={currentTerms} journeyStages={journeyStages} />
      </div>
      <QuickParentSignup
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        onDone={() => {
          setSignupOpen(false);
          setParentIntent("register");
          router.push("/parent");
        }}
      />
    </div>
  );
}
