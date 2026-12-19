import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { SITE_CONFIG } from "@/lib/config";
import {
  getDashboardStats,
  listEvents,
  listLeaderboard,
  listPartnershipInquiries,
  listPrivateEventInquiries,
  listRegistrations,
  listVenues,
} from "@/lib/data";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    return <AdminLoginForm isSupabaseConfigured={SITE_CONFIG.isSupabaseConfigured} />;
  }

  return (
    <AdminDashboard
      session={session}
      initialEvents={listEvents({ includeAllStatuses: true, includePast: true })}
      initialVenues={listVenues()}
      initialRegistrations={listRegistrations()}
      initialPartnerships={listPartnershipInquiries()}
      initialPrivateInquiries={listPrivateEventInquiries()}
      initialLeaderboard={listLeaderboard()}
      stats={getDashboardStats()}
    />
  );
}
