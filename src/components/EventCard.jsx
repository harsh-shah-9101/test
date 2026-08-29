import { Fragment } from "react";

import { SmartImage } from "./ui/SmartImage";
import { useInView } from "../hooks/useInView";

export function EventCard({ event, index }) {
  const [ref, inView] = useInView({ threshold: 0.2 });

  const details = [
    ["DATE", event.date],
    ["TIME", event.time],
    ["VENUE", event.venue],
  ];

  return (
    <div
      ref={ref}
      className="relative mx-auto my-[20px] h-[260px] w-full max-w-[1300px] overflow-hidden rounded-[20px] shadow-[0_15px_40px_rgba(0,0,0,.25)] transition-all duration-1000 md:my-[40px] md:h-[650px] md:rounded-[35px]"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(100px)",
      }}
    >
      <SmartImage
        src={event.image}
        alt=""
        placeholderLabel={event.title}
        seed={index}
        loading="lazy"
        className="size-full object-cover"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(rgba(0,0,0,.15),rgba(0,0,0,.45))] p-[15px] text-center text-white md:p-[30px]">
        <h2 className="mb-[10px] font-script text-[32px] font-bold text-shadow-[0_5px_15px_rgba(0,0,0,.5)] md:text-[70px]">
          {event.title}
        </h2>

        <p className="mb-[25px] max-w-[600px] text-[14px] md:text-[22px]">
          {event.description}
        </p>

        <div className="flex flex-col gap-[6px]">
          {details.map(([label, value]) => (
            <Fragment key={label}>
              <span className="text-[14px] tracking-[3px] opacity-80">
                {label}
              </span>
              <strong className="text-[14px] font-semibold md:text-[24px]">
                {value}
              </strong>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
