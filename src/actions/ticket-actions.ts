"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateTicketNumber } from "@/lib/utils";

const ticketSchema = z.object({
  subject: z.string().min(4, "Describe brevemente tu problema").max(180),
  category: z.enum(["WARRANTY", "DELIVERY", "BILLING", "GENERAL"]),
  orderId: z.string().optional().nullable(),
  message: z.string().min(10, "Detalla tu solicitud (mín. 10 caracteres)").max(2000),
});

export async function createSupportTicketAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "Debes iniciar sesión." };
  }

  const parsed = ticketSchema.safeParse({
    subject: formData.get("subject"),
    category: formData.get("category") || "WARRANTY",
    orderId: formData.get("orderId") || null,
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Datos inválidos.",
    };
  }

  const ticket = await prisma.supportTicket.create({
    data: {
      ticketNumber: generateTicketNumber(),
      userId: session.user.id,
      orderId: parsed.data.orderId || null,
      subject: parsed.data.subject,
      category: parsed.data.category,
      status: "OPEN",
      priority: parsed.data.category === "WARRANTY" ? "HIGH" : "MEDIUM",
      messages: {
        create: {
          senderId: session.user.id,
          message: parsed.data.message,
          isAdmin: false,
        },
      },
    },
  });

  revalidatePath("/cuenta");
  return { ok: true, ticketNumber: ticket.ticketNumber };
}
