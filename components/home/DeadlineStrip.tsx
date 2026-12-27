"use client";

import { useEffect, useState } from "react";
import { upcomingDeadlines, type Deadline } from "@/lib/deadlines";

const short = (name: string) => name.split(",")[0];
const day = (t: number) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Next two KRA dates, recounted in the browser so a cached page stays right. */
export function DeadlineStrip({ initial, place }: { initial: Deadline[]; place: string }) {
  const [list, setList] = useState(initial);
  useEffect(() => setList(upcomingDeadlines()), []);
  const [a, b] = list;
  return (
    <div className="bstrip">
      <div className="container bstrip__grid">
        {a && (
          <p>
            <span className="bstrip__k">Next deadline</span>
            <span className="bstrip__v">{short(a.name)}, {day(a.when)}</span>
          </p>
        )}
        {b && (
          <p>
            <span className="bstrip__k">Then</span>
            <span className="bstrip__v">{short(b.name)}, {day(b.when)}</span>
          </p>
        )}
        <p>
          <span className="bstrip__k">Our office</span>
          <span className="bstrip__v">{place}</span>
        </p>
      </div>
    </div>
  );
}
