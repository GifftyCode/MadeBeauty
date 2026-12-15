import "server-only";
import type { Order, OrderItem } from "@/generated/prisma/client";
import { siteConfig } from "@/config/site";
import { layout } from "./booking-emails";
import { adminEmail, sendMail } from "./mail";
import { formatNaira } from "./money";

type FullOrder = Order & { items: OrderItem[] };

export const orderUrl = (order: Pick<Order, "token">) =>
  `${siteConfig.url}/order/${order.token}`;

const lines = (order: FullOrder): [string, string][] => [
  ...order.items.map(
    (item): [string, string] => [
      `${item.quantity} × ${item.name} (${item.size})`,
      formatNaira(item.price * item.quantity),
    ],
  ),
  ["Delivery", order.deliveryFee ? formatNaira(order.deliveryFee) : "None"],
  ["Total", formatNaira(order.total)],
];

const how = (order: FullOrder) =>
  order.fulfilment === "DELIVERY"
    ? `Delivery to: ${order.address}`
    : `Pickup at ${siteConfig.name}, ${siteConfig.address}`;

export async function sendOrderConfirmation(order: FullOrder) {
  const payNote = "You pay when you collect or receive your order, by cash or transfer.";
  await sendMail({
    to: order.email,
    subject: `We have your order ${order.reference}`,
    html: layout({
      heading: `Thank you, ${order.name.split(" ")[0]}`,
      intro: `We have received your order ${order.reference}. ${how(order)}.`,
      rows: lines(order),
      button: { label: "View your order", href: orderUrl(order) },
      footer: `${payNote} We will contact you on ${order.phone} to arrange ${order.fulfilment === "DELIVERY" ? "delivery" : "pickup"}.`,
    }),
    text: [
      `Thank you, ${order.name.split(" ")[0]}.`,
      `Order ${order.reference}`,
      how(order),
      "",
      ...lines(order).map(([k, v]) => `${k}: ${v}`),
      "",
      payNote,
      `View your order: ${orderUrl(order)}`,
    ].join("\n"),
  });
}

export async function sendAdminNewOrder(order: FullOrder) {
  const rows: [string, string][] = [
    ...lines(order),
    ["Guest", order.name],
    ["Phone", order.phone],
    ["Email", order.email],
    [order.fulfilment === "DELIVERY" ? "Deliver to" : "Collection", order.fulfilment === "DELIVERY" ? (order.address ?? "") : "Pickup at the spa"],
    ["Notes", order.notes || "None"],
  ];
  await sendMail({
    to: adminEmail,
    subject: `New order ${order.reference}: ${formatNaira(order.total)}`,
    html: layout({
      heading: "New order",
      intro: `${order.name} has placed an order (${order.reference}).`,
      rows,
      button: { label: "Open orders", href: `${siteConfig.url}/admin/orders` },
    }),
    text: ["New order " + order.reference, "", ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n"),
  });
}

export async function sendOrderCancelled(order: FullOrder) {
  await sendMail({
    to: order.email,
    subject: `Order ${order.reference} cancelled`,
    html: layout({
      heading: "Order cancelled",
      intro: `Your order ${order.reference} has been cancelled.`,
      rows: lines(order),
      footer: `Questions? Call ${siteConfig.phones[0].label}.`,
    }),
    text: `Your order ${order.reference} has been cancelled. Questions? Call ${siteConfig.phones[0].label}.`,
  });
}

