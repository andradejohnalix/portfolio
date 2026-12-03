"use client";
import { LoaderCircle } from "lucide-react";

export function OperationOverlay({ label }: { label: string }) {
  return (
    <div className="operation-backdrop" role="status" aria-live="polite" aria-label={label}>
      <div className="operation-dialog">
        <span className="operation-spinner"><LoaderCircle className="spin" size={22}/></span>
        <strong>{label}</strong>
        <span>Keep this page open while the change is saved.</span>
      </div>
    </div>
  );
}
