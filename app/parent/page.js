"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { useApp } from "@/components/layout/AppProviders";
import { TermsGate } from "@/components/features/terms/TermsGate";
import { ParentPortal } from "@/components/features/parent/ParentPortal";
import { AccessDeniedNotice } from "@/components/features/auth/AccessDeniedNotice";
import { C, SPACE } from "@/lib/data/constants";

export default function ParentPage() {
  const router = useRouter();
  const {
    currentUser,
    parentIntent,
    setParentIntent,
    guests,
    setGuests,
    guestQuota,
    termsVersions,
    acceptedVersions,
    acceptTerms,
  } = useApp();
  const currentTerms = termsVersions[termsVersions.length - 1];

  const body =
    currentUser?.role === "parent" ? (
      <TermsGate role="parent" termsVersion={currentTerms} acceptedVersions={acceptedVersions} onAccept={acceptTerms}>
        <ParentPortal
          intent={parentIntent}
          clearIntent={() => setParentIntent(null)}
          guests={guests}
          setGuests={setGuests}
          guestQuota={guestQuota}
        />
      </TermsGate>
    ) : (
      <AccessDeniedNotice
        label="ولي الأمر — سجّل طفلك من الرئيسية لإنشاء حسابك تلقائياً"
        onOpenLogin={() => router.push("/")}
      />
    );

  return (
    <div className="amst" dir="rtl" style={{ background: C.paper, minHeight: "100vh", padding: `0 0 ${SPACE[8]}px` }}>
      <Header />
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: `${SPACE[7]}px ${SPACE[6]}px` }}>{body}</div>
    </div>
  );
}
