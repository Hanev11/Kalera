import type { Metadata } from "next";
import {
  isAdminAuthenticated,
  isUsingDefaultPassword,
} from "@/lib/admin-auth";
import { defaultHomeLayout, getCmsData } from "@/lib/cms";
import { AdminPortal } from "@/components/admin/AdminPortal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel Admin — Kalera Production",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const [authenticated, data] = await Promise.all([
    isAdminAuthenticated(),
    getCmsData(),
  ]);

  return (
    <AdminPortal
      initialAuthenticated={authenticated}
      usingDefaultPassword={isUsingDefaultPassword()}
      initialData={data}
      defaultHomeLayout={defaultHomeLayout}
    />
  );
}
