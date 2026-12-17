// A form field with its label above it, "Required" in the label, helper text
// and an error that screen readers announce. Focus the first field with an
// error when the form is submitted.

import { useId } from "react";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  autoComplete?: string;
};

export function Field({ label, name, type = "text", required, hint, error, autoComplete }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-semibold">
        {label}
        {required ? <span className="font-normal text-muted-foreground"> (required)</span> : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-cbe-small text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-cbe-small font-semibold text-destructive">
          {error}
        </p>
      ) : null}
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        className="min-h-11 rounded-control border border-input bg-background px-3 text-cbe-body aria-[invalid=true]:border-destructive aria-[invalid=true]:border-2"
      />
    </div>
  );
}
