import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { findUpcomingEventBySlug, getCmsData } from "@/lib/cms";
import { getRegistrationByCode } from "@/lib/registrations";
import { TicketView } from "./TicketView";

export const dynamic = "force-dynamic";

interface TicketPageProps {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({
  params,
}: TicketPageProps): Promise<Metadata> {
  const { code } = await params;
  return {
    title: `E-Ticket ${code.toUpperCase()}`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function TicketPage({ params }: TicketPageProps) {
  const { code } = await params;
  const [registration, cms, isAdmin] = await Promise.all([
    getRegistrationByCode(code),
    getCmsData(),
    isAdminAuthenticated(),
  ]);

  if (!registration) {
    notFound();
  }

  const matchedEvent = findUpcomingEventBySlug(
    cms.upcomingEvents,
    registration.eventSlug
  );
  const paymentInstructions =
    matchedEvent?.instruksiPembayaran ||
    "Silakan kirim bukti pembayaran melalui tombol WhatsApp di bawah untuk mengaktifkan tiket Anda.";

  return (
    <TicketView
      initialRegistration={registration}
      site={cms.site}
      paymentInstructions={paymentInstructions}
      isAdmin={isAdmin}
    />
  );
}
