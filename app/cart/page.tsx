import type { Metadata } from "next";
import { CartClient } from "./CartClient";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your Electro Mart cart, update electronic product quantities, and checkout as a guest or signed-in user.",
};

export default function CartPage() {
  return <CartClient />;
}
