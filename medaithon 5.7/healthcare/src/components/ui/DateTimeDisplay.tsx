import React, { useEffect, useState } from "react";

export default function DateTimeDisplay() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white/80 dark:bg-card/80 rounded-xl px-4 py-2 shadow-lg text-right text-sm font-semibold text-primary border border-primary/20">
      {now.toLocaleDateString()}<br />
      <span className="text-base font-bold">{now.toLocaleTimeString()}</span>
    </div>
  );
}
