"use client";

import { Header } from "@/components/layout/Header";
import { useApp } from "@/components/layout/AppProviders";
import { TermsGate } from "@/components/features/terms/TermsGate";
import { AdminPortal } from "@/components/features/admin/AdminPortal";
import { AccessDeniedNotice } from "@/components/features/auth/AccessDeniedNotice";
import { C, SPACE } from "@/lib/data/constants";

export default function AdminPage() {
  const {
    currentUser,
    setLoginModalOpen,
    stageConfigs,
    setStageConfigs,
    termsVersions,
    setTermsVersions,
    acceptedVersions,
    acceptTerms,
    acceptanceLog,
    guestQuota,
    setGuestQuota,
    pendingSignups,
    setPendingSignups,
    accounts,
    setAccounts,
    mediaLibrary,
    setMediaLibrary,
    competitionLogo,
    setCompetitionLogo,
    journeyStages,
    setJourneyStages,
  } = useApp();
  const currentTerms = termsVersions[termsVersions.length - 1];

  const isAdmin = currentUser?.role === "admin" && currentUser.subRole !== "volunteer";

  const body = isAdmin ? (
    <TermsGate role="admin" termsVersion={currentTerms} acceptedVersions={acceptedVersions} onAccept={acceptTerms}>
      <AdminPortal
        stageConfigs={stageConfigs}
        setStageConfigs={setStageConfigs}
        termsVersions={termsVersions}
        setTermsVersions={setTermsVersions}
        acceptanceLog={acceptanceLog}
        guestQuota={guestQuota}
        setGuestQuota={setGuestQuota}
        pendingSignups={pendingSignups}
        setPendingSignups={setPendingSignups}
        accounts={accounts}
        setAccounts={setAccounts}
        permittedTabs={currentUser?.permittedTabs}
        mediaLibrary={mediaLibrary}
        setMediaLibrary={setMediaLibrary}
        competitionLogo={competitionLogo}
        setCompetitionLogo={setCompetitionLogo}
        journeyStages={journeyStages}
        setJourneyStages={setJourneyStages}
      />
    </TermsGate>
  ) : (
    <AccessDeniedNotice label="فريق الإدارة المعتمد فقط" onOpenLogin={() => setLoginModalOpen(true)} />
  );

  return (
    <div className="amst" dir="rtl" style={{ background: C.paper, minHeight: "100vh", padding: `0 0 ${SPACE[8]}px` }}>
      <Header />
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: `${SPACE[7]}px ${SPACE[6]}px` }}>{body}</div>
    </div>
  );
}
