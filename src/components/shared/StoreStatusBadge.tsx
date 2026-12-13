import { useEffect, useState } from "react";

function getStoreStatus() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const totalMinutes = hour * 60 + minute;

  const isWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(weekday);
  const isSaturday = weekday === "Sat";

  const isOpen =
    (isWeekday && totalMinutes >= 8 * 60 && totalMinutes < 18 * 60) ||
    (isSaturday && totalMinutes >= 8 * 60 && totalMinutes < 13 * 60);

  return isOpen;
}

export function StoreStatusBadge({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    setIsOpen(getStoreStatus());
    const interval = setInterval(() => setIsOpen(getStoreStatus()), 60_000);
    return () => clearInterval(interval);
  }, []);

  if (isOpen === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
        isOpen
          ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
          : "border-amber-500/30 bg-amber-500/15 text-amber-300"
      } ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isOpen ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
        }`}
      />
      {isOpen ? "Loja aberta agora" : "Fora do horário • Deixe sua mensagem"}
    </span>
  );
}
