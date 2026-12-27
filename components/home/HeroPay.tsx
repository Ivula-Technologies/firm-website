"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { paye } from "@/components/Tools";
import { rates } from "@/lib/site";

const kes = (n: number) => Math.round(n).toLocaleString("en-KE");

/** The homepage hero card: a live take-home pay estimate using the same rates as the PAYE calculator. */
export function HeroPay() {
  const id = useId();
  const [value, setValue] = useState("120000");
  const gross = Math.max(0, Number(value.replace(/[^\d.]/g, "")) || 0);
  const r = paye(gross);
  const rows: [string, number][] = [
    ["PAYE", r.paye],
    ["NSSF", r.nssf],
    ["SHIF", r.shif],
    ["Housing levy", r.ahl],
  ];
  return (
    <div className="bpay">
      <div className="bpay__head">
        <h2 className="bpay__title">Take-home pay</h2>
        <span className="bpay__tag">Rates from {rates.label.replace(/\s*\(.*\)$/, "")}</span>
      </div>
      <label className="bpay__field" htmlFor={id}>
        <span>Gross monthly salary (KES)</span>
        <input
          id={id}
          inputMode="numeric"
          value={gross ? kes(gross) : ""}
          onChange={(e) => setValue(e.target.value.replace(/[^\d]/g, "").slice(0, 9))}
        />
      </label>
      <dl className="bpay__rows">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{kes(v)}</dd>
          </div>
        ))}
      </dl>
      <div className="bpay__net">
        <span>You take home</span>
        <strong>KES {kes(r.net)}</strong>
      </div>
      <Link href="/free-tools#paye" className="bpay__more">Full breakdown and employer cost</Link>
    </div>
  );
}
