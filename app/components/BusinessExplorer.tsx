"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Dumbbell,
  HeartPulse,
  Hotel,
  Pause,
  PawPrint,
  Play,
  Scissors,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Utensils,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Industry = {
  id: string;
  name: string;
  icon: LucideIcon;
  solutions: string[];
};

const industries: Industry[] = [
  {
    id: "cafe",
    name: "Café & Restaurant",
    icon: Utensils,
    solutions: [
      "Online ordering",
      "Digital menu",
      "Table booking",
      "Customer loyalty",
      "Order management",
      "Business analytics",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    solutions: [
      "Appointment booking",
      "Patient portal",
      "Digital records",
      "Online presence",
      "Automated reminders",
      "Clinic dashboard",
    ],
  },
  {
    id: "retail",
    name: "Retail",
    icon: ShoppingBag,
    solutions: [
      "Online storefront",
      "Inventory tracking",
      "Order management",
      "Customer accounts",
      "Sales analytics",
      "Payment integration",
    ],
  },
  {
    id: "ecommerce",
    name: "Ecommerce",
    icon: ShoppingCart,
    solutions: [
      "Product catalogue",
      "Cart & checkout",
      "Secure payments",
      "Order tracking",
      "Inventory sync",
      "Sales analytics",
    ],
  },
  {
    id: "clothing",
    name: "Clothing Brand",
    icon: Shirt,
    solutions: [
      "Lookbook website",
      "Size & colour variants",
      "Online store",
      "Collection launches",
      "Returns & exchanges",
      "Customer loyalty",
    ],
  },
  {
    id: "salon",
    name: "Salons & Beauty",
    icon: Scissors,
    solutions: [
      "Online booking",
      "Service catalogue",
      "Customer profiles",
      "Staff scheduling",
      "Loyalty programmes",
      "Business dashboard",
    ],
  },
  {
    id: "hotel",
    name: "Hotels",
    icon: Hotel,
    solutions: [
      "Room reservations",
      "Guest management",
      "Online payments",
      "Booking dashboard",
      "Guest messaging",
      "Website & listings",
    ],
  },
  {
    id: "fitness",
    name: "Fitness",
    icon: Dumbbell,
    solutions: [
      "Membership portal",
      "Class scheduling",
      "Workout tracking",
      "Member management",
      "Payment automation",
      "Performance analytics",
    ],
  },
  {
    id: "education",
    name: "Education",
    icon: BookOpen,
    solutions: [
      "Student portal",
      "Course management",
      "Online enrolment",
      "Fee management",
      "Progress tracking",
      "Learning dashboard",
    ],
  },
  {
    id: "pet",
    name: "Pet Grooming",
    icon: PawPrint,
    solutions: [
      "Appointment booking",
      "Pet profiles",
      "Service catalogue",
      "Customer reminders",
      "Payment management",
      "Business dashboard",
    ],
  },
];

// Each layout's viewBox matches its aspect ratio, so lines and cards line up.
const layouts = {
  desktop: {
    w: 1000,
    h: 420,
    visibility: "hidden md:block",
    node: "20%",
    hub: "w-[25%]",
    points: [
      [120, 60],
      [120, 210],
      [120, 360],
      [880, 60],
      [880, 210],
      [880, 360],
    ],
    path: (x: number, y: number) => {
      const bend = x < 500 ? 340 : 660;
      return `M500 210 C${bend} 210 ${bend} ${y} ${x} ${y}`;
    },
  },
  mobile: {
    w: 360,
    h: 420,
    visibility: "block md:hidden",
    node: "31%",
    hub: "w-[52%]",
    points: [
      [60, 45],
      [180, 45],
      [300, 45],
      [60, 375],
      [180, 375],
      [300, 375],
    ],
    path: (x: number, y: number) => {
      const bend = y < 210 ? 130 : 290;
      return `M180 210 C180 ${bend} ${x} ${bend} ${x} ${y}`;
    },
  },
};

type DiagramProps = {
  layout: (typeof layouts)["desktop"];
  name: string;
  icon: LucideIcon;
  solutions: string[];
  reducedMotion: boolean;
};

function Diagram({
  layout,
  name,
  icon: Icon,
  solutions,
  reducedMotion,
}: DiagramProps) {
  const { w, h, points, path, node, hub, visibility } = layout;

  return (
    <div
      className={`relative w-full ${visibility}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {points.map(([x, y], i) => (
          <g key={i} fill="none" strokeLinecap="round">
            <path
              d={path(x, y)}
              stroke="#6095ed"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            {!reducedMotion && (
              <path
                d={path(x, y)}
                pathLength={1}
                stroke="#3b82f6"
                strokeWidth="2.5"
                strokeDasharray="0.08 1"
                style={{
                  animation: `be-flow 3.2s linear ${i * 0.35}s infinite backwards`,
                }}
              />
            )}
          </g>
        ))}
      </svg>

      <ul aria-label={`Solutions for ${name}`}>
        {points.map(([x, y], i) => (
          // The outer element positions; Framer only animates the inner one.
          <li
            key={i}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(x / w) * 100}%`,
              top: `${(y / h) * 100}%`,
              width: node,
            }}
          >
            <motion.div
              key={solutions[i]}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: i * 0.05 }}
              className="flex min-h-14 items-center justify-center rounded-xl border border-border bg-background px-2 text-center text-xs font-medium leading-tight text-foreground shadow-sm md:text-sm"
            >
              {solutions[i]}
            </motion.div>
          </li>
        ))}
      </ul>

      <div
        className={`absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 ${hub}`}
      >
        <div className="rounded-2xl border border-blue-500/40 bg-background p-3 md:p-4 text-center shadow-xl shadow-blue-500/15">
          <Icon size={22} className="mx-auto mb-2 text-blue-500" />
          <p className="mt-0.5 line-clamp-2 break-words text-sm font-semibold text-foreground md:text-base">
            {name}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BusinessExplorer() {
  const reducedMotion = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  const { name, icon, solutions } = industries[active];
  const autoPlay = !reducedMotion && !paused && !hovering;

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(
      () => setActive((i) => (i + 1) % industries.length),
      5000,
    );
    return () => clearInterval(timer);
  }, [autoPlay]);

  // Resume 15s after a pause.
  useEffect(() => {
    if (!paused || hovering) return;
    const timer = setTimeout(() => setPaused(false), 15000);
    return () => clearTimeout(timer);
  }, [paused, hovering]);

  return (
    <section className="mx-auto w-full max-w-6xl px-3 pb-10 pt-20 sm:px-6 md:pb-16 md:pt-28">
      <style>{`@keyframes be-flow{from{stroke-dashoffset:.08}to{stroke-dashoffset:-1}}`}</style>

      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl">
          Zaid Studio can build this for you.
        </h2>
      </div>

      <div
        className="mx-auto mt-4 max-w-5xl md:mt-8"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
      >
        <Diagram
          layout={layouts.desktop}
          name={name}
          icon={icon}
          solutions={solutions}
          reducedMotion={reducedMotion}
        />
        <Diagram
          layout={layouts.mobile}
          name={name}
          icon={icon}
          solutions={solutions}
          reducedMotion={reducedMotion}
        />
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <a
          href="#contact"
          className="rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          Start your project
        </a>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Resume auto-play" : "Pause auto-play"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}
      </div>
    </section>
  );
}
