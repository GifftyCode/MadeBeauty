"use client";

import { useActionState } from "react";
import {
  importTreatments,
  loadStarterTreatments,
  saveTreatment,
} from "@/app/actions/treatments";
import { Button } from "@/components/ui/Button";
import { serviceCategories } from "@/config/services";

const input =
  "mt-1 min-h-11 w-full rounded-xl border border-clay-300 bg-white px-3 text-sm text-espresso-900";
const label = "block text-xs font-semibold text-espresso-900";

type Row = {
  id: string;
  name: string;
  categoryId: string;
  summary: string;
  minutes: number;
  price: number;
  active: boolean;
  popular: boolean;
};

/** Edits one treatment, or adds a new one when `treatment` is left out. */
export function TreatmentForm({ treatment }: { treatment?: Row }) {
  const [state, action, pending] = useActionState(saveTreatment, {});
  const fresh = !treatment;

  return (
    <form action={action} className="grid gap-3 sm:grid-cols-6">
      {treatment && <input type="hidden" name="id" value={treatment.id} />}
      <label className={`${label} sm:col-span-3`}>
        Name
        <input name="name" required defaultValue={treatment?.name} className={input} />
      </label>
      <label className={`${label} sm:col-span-3`}>
        Category
        <select
          name="categoryId"
          required
          defaultValue={treatment?.categoryId ?? ""}
          className={input}
        >
          <option value="" disabled>
            Choose
          </option>
          {serviceCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Duration (minutes)
        <input
          name="minutes"
          type="number"
          min={5}
          max={480}
          step={5}
          required
          defaultValue={treatment?.minutes}
          className={input}
        />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Price (₦)
        <input
          name="price"
          type="number"
          min={0}
          step={500}
          required
          defaultValue={treatment?.price}
          className={input}
        />
      </label>
      <label className={`${label} sm:col-span-6`}>
        Short summary
        <input
          name="summary"
          required
          maxLength={200}
          defaultValue={treatment?.summary}
          className={input}
        />
      </label>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-6">
        <label className="flex items-center gap-2 text-sm text-espresso-700">
          <input
            type="checkbox"
            name="active"
            defaultChecked={treatment?.active ?? true}
            className="size-4 accent-clay-700"
          />
          Show on the website and for booking
        </label>
        <label className="flex items-center gap-2 text-sm text-espresso-700">
          <input
            type="checkbox"
            name="popular"
            defaultChecked={treatment?.popular}
            className="size-4 accent-clay-700"
          />
          Feature on the homepage
        </label>
        <Button type="submit" disabled={pending} className="ml-auto">
          {pending ? "Saving" : fresh ? "Add treatment" : "Save"}
        </Button>
      </div>
      <p
        role="status"
        className={`text-sm sm:col-span-6 ${state.success ? "text-clay-800" : "text-red-700"}`}
      >
        {state.message}
      </p>
    </form>
  );
}

export function ImportForm() {
  const [state, action, pending] = useActionState(importTreatments, {});

  return (
    <form action={action} className="space-y-4">
      <label className={label}>
        CSV file
        <input
          name="file"
          type="file"
          accept=".csv,text/csv"
          required
          className="mt-1 block w-full text-sm"
        />
      </label>
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "Importing" : "Import"}
      </Button>
      <p
        role="status"
        className={`text-sm ${state.success ? "text-clay-800" : "text-red-700"}`}
      >
        {state.message}
      </p>
    </form>
  );
}

export function StarterButton() {
  const [state, action, pending] = useActionState(loadStarterTreatments, {});

  return (
    <form action={action} className="space-y-3">
      <Button type="submit" disabled={pending}>
        {pending ? "Loading" : "Load the starter treatments"}
      </Button>
      <p role="status" className="text-sm text-red-700">
        {state.message}
      </p>
    </form>
  );
}
