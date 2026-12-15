import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductForm, StarterProductsButton } from "@/components/admin/ProductForms";
import { productImages } from "@/config/products";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Products" };

export default function AdminProductsPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Products />
    </Suspense>
  );
}

const card = "rounded-4xl bg-white p-6 shadow-sm sm:p-8";

async function Products() {
  await requireAdmin();
  const rows = await db.product.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
  const categories = [...new Set(rows.map((row) => row.category))];

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">Products</h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        Stock goes down automatically when an order is placed and returns if an
        order is cancelled. A product with no stock shows as sold out.
      </p>

      {rows.length === 0 && (
        <div className={`${card} mt-8`}>
          <h2 className="font-display text-2xl font-semibold">Nothing here yet</h2>
          <p className="mt-2 mb-5 text-muted">
            The shop is showing its built-in starter list. Load it here to start editing it.
          </p>
          <StarterProductsButton />
        </div>
      )}

      <div className={`${card} mt-8`}>
        <h2 className="mb-5 font-display text-2xl font-semibold">Add a product</h2>
        <ProductForm images={productImages} categories={categories} />
      </div>

      <ul className="mt-10 space-y-4">
        {rows.map((row) => (
          <li key={row.id} className={card}>
            <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
              {!row.active && "Hidden from the shop · "}
              {row.stock === 0 ? "Sold out" : row.stock <= 5 ? `Low stock: ${row.stock} left` : `${row.stock} in stock`}
            </p>
            <ProductForm product={row} images={productImages} categories={categories} />
          </li>
        ))}
      </ul>
    </>
  );
}
