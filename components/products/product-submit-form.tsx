"use client";

import { Loader2Icon, SparklesIcon } from "lucide-react";
import FormField from "../forms/form-field";
import { Button } from "../ui/button";
import { addProductAction } from "@/lib/products/product-actions";
import { useActionState, useEffect, useState } from "react";
import { FormState } from "@/types";
import { cn } from "@/lib/utils";

const initialState: FormState = {
  success: false,
  errors: undefined,
  message: "",
};

function ProductSubmitForm() {
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    addProductAction, //ham query
    initialState,
  );

  const { errors, message, success } = state;

  const [visibleMessage, setVisibleMessage] = useState(message);

  useEffect(() => {
    if (!message) return;

    setVisibleMessage(message);

    const timer = setTimeout(() => {
      setVisibleMessage("");
    }, 5000);

    return () => clearTimeout(timer); // tránh memory leak
  }, [message]);

  return (
    <form className="space-y-6" action={formAction}>
      <FormField
        label="Product Name"
        name="name"
        id="name"
        placeholder="Enter product name"
        required
        onChange={() => {}}
        error={errors?.name ?? []}
      />
      <FormField
        label="Slug"
        name="slug"
        id="slug"
        placeholder="Enter product slug"
        required
        onChange={() => {}}
        error={errors?.slug ?? []}
        helperText="URL-friendly version of your product name"
      />
      <FormField
        label="Tagline"
        name="tagline"
        id="tagline"
        placeholder="Enter product tagline"
        required
        onChange={() => {}}
        error={errors?.tagline ?? []}
      />
      <FormField
        label="Description"
        name="description"
        id="description"
        placeholder="Enter product description"
        required
        onChange={() => {}}
        error={errors?.description ?? []}
        textarea
      />
      <FormField
        label="Website URL"
        name="websiteUrl"
        id="websiteUrl"
        placeholder="https://yourproduct.com"
        required
        onChange={() => {}}
        error={errors?.websiteUrl ?? []}
        helperText="Enter your product website or landing page URL"
      />
      <FormField
        label="Tags"
        name="tags"
        id="tags"
        placeholder="AI, PRODUCTIVITY, DESIGN"
        required
        onChange={() => {}}
        error={errors?.tags ?? []}
        helperText="comma-separated tags (e.g. Ai, Productivity, Design)"
      />
      <Button type="submit" size="lg" className="w-full cursor-pointer">
        {isPending ? (
          <Loader2Icon className="size-4 animate-spin" />
        ) : (
          <>
            <SparklesIcon className="size-4" />
            Submit Product
          </>
        )}
      </Button>
      {/* thong bao thanh cong hay fail */}
      {visibleMessage && (
        <div
          className={cn(
            "p-4 rounded-lg border",
            success
              ? "bg-primary/10 border-primary text-primary"
              : "bg-destructive/10 border-destructive text-destructive",
          )}
          role="alert"
          aria-live="polite"
        >
          {visibleMessage}
        </div>
      )}
    </form>
  );
}

export default ProductSubmitForm;
