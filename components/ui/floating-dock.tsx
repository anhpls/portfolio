/**
 * Note: Use position fixed according to your needs
 * Desktop navbar is better positioned at the bottom
 * Mobile navbar is better positioned at bottom right.
 **/
"use client";
import { cn } from "@/lib/utils";
import { IconLayoutNavbarCollapse } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export const FloatingDock = ({
  items,
  desktopClassName,
  mobileClassName,
}: {
  items: { title: string; icon: React.ReactNode; href: string }[];
  desktopClassName?: string;
  mobileClassName?: string;
}) => {
  return (
    <>
      <FloatingDockDesktop items={items} className={desktopClassName} />
      <FloatingDockMobile items={items} className={mobileClassName} />
    </>
  );
};

const FloatingDockMobile = ({
  items,
  className,
}: {
  items: { title: string; icon: React.ReactNode; href: string }[];
  className?: string;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn("relative block md:hidden", className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            layoutId="nav"
            className="absolute bottom-full mb-2 inset-x-0 flex flex-col gap-2"
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: 10,
                  transition: {
                    delay: idx * 0.05,
                  },
                }}
                transition={{ delay: (items.length - 1 - idx) * 0.05 }}
              >
                <Link
                  href={item.href}
                  key={item.title}
                  className="h-10 w-10 rounded-full bg-neutral-50  dark:bg-neutral-300 flex items-center justify-center"
                >
                  <div className="h-4 w-4">{item.icon}</div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen(!open)}
        className="h-10 w-10 rounded-full bg-neutral-50 dark:bg-neutral-300 flex items-center justify-center  mt-10 mb-10"
      >
        <IconLayoutNavbarCollapse className="h-5 w-5 text-neutral-500 dark:text-black" />
      </button>
    </div>
  );
};

// Desktop dock: a shallow tray pressed into the page, in the page's own color.
// Hovering an icon raises it out of the tray and tints it orange; nothing else changes size.
const FloatingDockDesktop = ({
  items,
  className,
}: {
  items: { title: string; icon: React.ReactNode; href: string }[];
  className?: string;
}) => {
  return (
    <nav
      aria-label="Links"
      className={cn(
        "mx-auto hidden md:flex h-[76px] items-center gap-2.5 rounded-full bg-[#F4F4F3] px-3 shadow-[inset_3px_3px_8px_rgba(28,25,23,0.09),inset_-3px_-3px_8px_rgba(255,255,255,0.95)]",
        className
      )}
    >
      {items.map((item) => (
        <IconContainer key={item.title} {...item} />
      ))}
    </nav>
  );
};

function IconContainer({
  title,
  icon,
  href,
}: {
  title: string;
  icon: React.ReactNode;
  href: string;
}) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      target={external ? "_blank" : "_self"}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={title}
      className="group relative flex h-[54px] w-[54px] items-center justify-center rounded-full text-stone-500 transition-all duration-[250ms] ease-[cubic-bezier(.2,.8,.2,1)] hover:bg-zinc-50 hover:text-orange-600 hover:shadow-[3px_3px_7px_rgba(28,25,23,0.10),-3px_-3px_7px_rgba(255,255,255,0.95)] focus-visible:bg-zinc-50 focus-visible:text-orange-600 focus-visible:shadow-[3px_3px_7px_rgba(28,25,23,0.10),-3px_-3px_7px_rgba(255,255,255,0.95)] focus-visible:outline-none"
    >
      <span className="flex h-[25px] w-[25px] items-center justify-center [&>svg]:h-full [&>svg]:w-full">
        {icon}
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-stone-900 px-2.5 py-1 text-[12.5px] font-semibold text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {title}
      </span>
    </Link>
  );
}
