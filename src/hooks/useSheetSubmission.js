import { useRef, useState } from "react";

export default function useSheetSubmission(type) {
  const [pending, setPending] = useState(false);
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);

  const attempt = useRef(null);
  const inFlight = useRef(false);

  async function send(fields) {
    if (inFlight.current) return false;

    inFlight.current = true;
    setPending(true);
    setError("");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 75_000);

    try {
      if (!attempt.current) {
        attempt.current = {
          type,
          requestId: crypto.randomUUID(),
          fields: { ...fields },
        };
      }

      setLocked(true);

      const response = await fetch("/api/rpto-forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(attempt.current),
        signal: controller.signal,
      });

      let result;

      try {
        result = await response.json();
      } catch {
        throw new Error(
          "The form server did not return JSON. Open the site using npm run dev, not Live Server."
        );
      }

      if (!response.ok || result.ok !== true) {
        const definitelyNotSaved = [
          "VALIDATION",
          "CONFIG",
          "AUTH",
          "METHOD",
          "ORIGIN",
          "RATE_LIMIT",
        ].includes(result.code);

        if (definitelyNotSaved) {
          attempt.current = null;
          setLocked(false);
        }

        throw new Error(result.error || "Saving was not confirmed.");
      }

      if (result.reference !== attempt.current.requestId) {
        throw new Error("The submission reference could not be confirmed.");
      }

      setReceipt(result);
      attempt.current = null;
      setLocked(false);

      return true;
    } catch (problem) {
      const message = problem.name === "AbortError"
        ? "The request timed out."
        : problem.message || "Could not confirm saving.";

      const retryMessage = attempt.current
        ? " Keep this page open and use Retry. Reference: " +
          attempt.current.requestId
        : "";

      setError(message + retryMessage);
      return false;
    } finally {
      clearTimeout(timeout);
      setPending(false);
      inFlight.current = false;
    }
  }

  function reset() {
    if (inFlight.current || attempt.current) return false;

    setReceipt(null);
    setError("");
    setLocked(false);
    return true;
  }

  return {
    pending,
    locked,
    error,
    receipt,
    send,
    reset,
  };
}