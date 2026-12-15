"use client";

import { useActionState } from "react";
import { loadStarterProducts, saveProduct } from "@/app/actions/admin-shop";
import { Button } from "@/components/ui/Button";

const input =
  "mt-1 min-h-11 w-full rounded-xl border border-clay-300 bg-white px-3 text-sm text-espresso-900";
const label = "block text-xs font-semibold text-espresso-900";

type Row = {
  id: string;
  name: string;
  category: string;
  size: string;
  price: number;
  stock: number;
  summary: string;
  image: string;
  alt: string;
  active: boolean;
  featured: boolean;
};

type Props = { product?: Row; images: string[]; categories: string[] };

/** Edits one product, or adds a new one when `product` is left out. */
export function ProductForm({ product, images, categories }: Props) {
  const [state, action, pending] = useActionState(saveProduct, {});
  const listId = `categories-${product?.id ?? "new"}`;

  return (
    <form action={action} className="grid gap-3 sm:grid-cols-6">
      {product && <input type="hidden" name="id" value={product.id} />}
      <label className={`${label} sm:col-span-3`}>
        Name
        <input name="name" required defaultValue={product?.name} className={input} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Category
        <input name="category" required list={listId} defaultValue={product?.category} className={input} />
        <datalist id={listId}>
          {categories.map((category) => (
            <option key={category} value={category} />
          ))}
        </datalist>
      </label>
      <label className={label}>
        Size
        <input name="size" required placeholder="50 ml" defaultValue={product?.size} className={input} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Price (₦)
        <input name="price" type="number" min={0} step={100} required defaultValue={product?.price} className={input} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        In stock
        <input name="stock" type="number" min={0} required defaultValue={product?.stock ?? 0} className={input} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Picture
        <select name="image" required defaultValue={product?.image ?? ""} className={input}>
          <option value="" disabled>
            Choose
          </option>
          {images.map((image) => (
            <option key={image} value={image}>
              {image.split("/").pop()}
            </option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-6`}>
        Short summary
        <input name="summary" required maxLength={200} defaultValue={product?.summary} className={input} />
      </label>
      <label className={`${label} sm:col-span-6`}>
        Picture description (for screen readers)
        <input name="alt" maxLength={120} defaultValue={product?.alt} className={input} />
      </label>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-6">
        <label className="flex items-center gap-2 text-sm text-espresso-700">
          <input type="checkbox" name="active" defaultChecked={product?.active ?? true} className="size-4 accent-clay-700" />
          Show in the shop
        </label>
        <label className="flex items-center gap-2 text-sm text-espresso-700">
          <input type="checkbox" name="featured" defaultChecked={product?.featured} className="size-4 accent-clay-700" />
          Feature on the homepage
        </label>
        <Button type="submit" disabled={pending} className="ml-auto">
          {pending ? "Saving" : product ? "Save" : "Add product"}
        </Button>
      </div>
      <p role="status" className={`text-sm sm:col-span-6 ${state.success ? "text-clay-800" : "text-red-700"}`}>
        {state.message}
      </p>
    </form>
  );
}

export function StarterProductsButton() {
  const [state, action, pending] = useActionState(loadStarterProducts, {});
  return (
    <form action={action} className="space-y-3">
      <Button type="submit" disabled={pending}>
        {pending ? "Loading" : "Load the starter products"}
      </Button>
      <p role="status" className="text-sm text-red-700">
        {state.message}
      </p>
    </form>
  );
}
