"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { useApp } from "@/components/layout/AppProviders";
import { TermsGate } from "@/components/features/terms/TermsGate";
import { JudgePortal } from "@/components/features/judge/JudgePortal";
import { AccessDeniedNotice } from "@/components/features/auth/AccessDeniedNotice";
import { C, SPACE } from "@/lib/data/constants";

export default function JudgePage() {
  const router = useRouter();
  const { currentUser, stageConfigs, termsVersions, acceptedVersions, acceptTerms, setLoginModalOpen } = useApp();
  const currentTerms = termsVersions[termsVersions.length - 1];

  const body =
    currentUser?.role === "judge" ? (
      <TermsGate role="judge" termsVersion={currentTerms} acceptedVersions={acceptedVersions} onAccept={acceptTerms}>
        <JudgePortal stageConfigs={stageConfigs} assignedStages={currentUser.assignedStages} />
      </TermsGate>
    ) : (
      <AccessDeniedNotice label="المحكّمين المعتمدين فقط" onOpenLogin={() => setLoginModalOpen(true)} />
    );

  return (
    <div className="amst" dir="rtl" style={{ background: C.paper, minHeight: "100vh", padding: `0 0 ${SPACE[8]}px` }}>
      <Header />
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: `${SPACE[7]}px ${SPACE[6]}px` }}>{body}</div>
    </div>
  );
}
