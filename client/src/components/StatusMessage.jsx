import { Loader2, AlertCircle } from "lucide-react";

export function Loading({ text = "Loading..." }) {
  return (
    <div className="status">
      <Loader2 className="spin" size={20} /> {text}
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="status status-error">
      <AlertCircle size={20} />
      <span>{message}</span>
      {onRetry && (
        <button className="btn btn-small" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
