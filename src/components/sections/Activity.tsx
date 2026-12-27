"use client";

import { useState, useRef, useEffect } from "react";
import { FaGithub } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { activityStats, type Day } from "@/lib/contributions";
import { siteConfig } from "@/lib/data";

const label = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
function describe(day: Day) {
  return (
    label.format(new Date(day.date)) +
    " · " +
    day.count +
    (day.count === 1 ? " contribution" : " contributions")
  );
}

export default function Activity({ days }: { days: Day[] }) {
  const scroll = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<Day>();
  const { total, activeDays, longest } = activityStats(days);
  const offset = days.length ? new Date(days[0].date).getUTCDay() : 0;
  const columns = Math.ceil((days.length + offset) / 7);
  useEffect(() => {
    const el = scroll.current;
    if (!el) return;
    const resize = new ResizeObserver(() => {
      el.scrollLeft = el.scrollWidth;
    });
    resize.observe(el);

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.firstElementChild?.classList.add("in-view");
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => {
      resize.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <section className="wrap content" id="activity">
      <div className="activity glass">
        <div className="row">
          <h2>
            <FaGithub size={27} /> GitHub activity
          </h2>
          <a href={siteConfig.github} target="_blank" rel="noreferrer" className="link">
            @ren-ishh <ArrowUpRight size={16} />
          </a>
        </div>
        {!!days.length && (
          <>
            <div ref={scroll} className="calendar-scroll">
              <div
                className="calendar"
                style={{ gridTemplateColumns: "repeat(" + columns + ",minmax(0,1fr))" }}
                onMouseLeave={() => setCurrent(undefined)}
              >
                {days.map((day, i) => {
                  const date = new Date(day.date);
                  const column = Math.floor((i + offset) / 7) + 1;
                  return (
                    <div key={day.date} style={{ display: "contents" }}>
                      {date.getUTCDate() === 1 && column <= columns - 2 && (
                        <small style={{ gridRow: 1, gridColumn: column }}>
                          {date.toLocaleString("en-US", { month: "short", timeZone: "UTC" })}
                        </small>
                      )}
                      <button
                        aria-label={describe(day)}
                        data-level={day.level}
                        tabIndex={day === (current || days.at(-1)) ? 0 : -1}
                        style={{
                          gridColumn: column,
                          gridRow: 2 + date.getUTCDay(),
                          animationDelay: column * 8 + "ms",
                        }}
                        onMouseEnter={() => setCurrent(day)}
                        onFocus={() => setCurrent(day)}
                        onClick={() => setCurrent(day)}
                        onKeyDown={(e) => {
                          const step = { ArrowRight: 7, ArrowLeft: -7, ArrowUp: -1, ArrowDown: 1 }[
                            e.key
                          ];
                          if (!step) return;
                          e.preventDefault();
                          scroll.current?.querySelectorAll("button")[i + step]?.focus();
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="row totals">
              <div className="insights">
                <span>
                  <b>{total}</b> contributions in the last year
                </span>
                <span>
                  <b>{activeDays}</b> active days
                </span>
                <span>
                  Best streak <b>{longest} days</b>
                </span>
              </div>
              {current ? (
                <span>{describe(current)}</span>
              ) : (
                <span className="scale">
                  Less{" "}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <i key={i} data-level={i} />
                  ))}{" "}
                  More
                </span>
              )}
            </div>
          </>
        )}
        {!days.length && (
          <a className="link" href={siteConfig.github + "?tab=overview"}>
            View contributions on GitHub <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </section>
  );
}
