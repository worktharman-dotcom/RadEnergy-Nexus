"use client";

import { DASHBOARD_NAV, type NavRootItem } from "@/lib/navigation-config";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

function pathMatches(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/" || pathname === "";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function groupActive(pathname: string, item: NavRootItem & { type: "group" }) {
  return item.items.some((sub) => pathMatches(pathname, sub.href));
}

export function NestedSidebar() {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenGroups((p) => {
      const group = DASHBOARD_NAV.find(
        (i): i is Extract<NavRootItem, { type: "group" }> =>
          i.type === "group" && i.id === id,
      );
      const fallback = group ? groupActive(pathname, group) : false;
      const current = p[id] !== undefined ? p[id] : fallback;
      return { ...p, [id]: !current };
    });
  };

  const isGroupExpanded = (item: NavRootItem & { type: "group" }) => {
    if (openGroups[item.id] !== undefined) {
      return openGroups[item.id];
    }
    return groupActive(pathname, item);
  };

  return (
    <aside className="flex h-screen w-[13.5rem] shrink-0 flex-col border-r border-slate-800/80 bg-slate-950/95 backdrop-blur-sm lg:w-[17rem]">
      <div className="border-b border-slate-800/80 px-3 py-3 lg:px-4">
        <Link
          href="/"
          className="block text-base font-semibold tracking-tight text-white hover:text-slate-200"
        >
          RadEnergy Nexus
        </Link>
        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-600">
          Operating system
        </p>
      </div>
      <nav className="flex-1 overflow-y-auto px-1.5 py-2" aria-label="Main">
        <ul className="space-y-0.5">
          {DASHBOARD_NAV.map((item) => {
            if (item.type === "link") {
              const active = pathMatches(pathname, item.href);
              return (
                <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-md px-2.5 py-2 text-[13px] font-medium leading-tight transition ${
                    active
                      ? "bg-slate-800/90 text-white"
                      : "text-slate-400 hover:bg-slate-900/80 hover:text-slate-200"
                  }`}
                >
                    {item.label}
                  </Link>
                </li>
              );
            }

            const expanded = isGroupExpanded(item);
            const groupIsActive = groupActive(pathname, item);

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-[12px] font-semibold uppercase tracking-wide transition ${
                    groupIsActive
                      ? "text-slate-200"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                  aria-expanded={expanded}
                >
                  <span>{item.label}</span>
                  <span className="text-slate-500" aria-hidden>
                    {expanded ? "▾" : "▸"}
                  </span>
                </button>
                {expanded ? (
                  <ul className="ml-1.5 mt-0.5 space-y-0.5 border-l border-slate-800/70 pl-2">
                    {item.items.map((sub) => {
                      const subActive = pathMatches(pathname, sub.href);
                      return (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className={`block rounded-md px-2 py-1.5 text-[12px] leading-snug transition ${
                              subActive
                                ? "bg-slate-800/80 text-white"
                                : "text-slate-500 hover:bg-slate-900/60 hover:text-slate-300"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
