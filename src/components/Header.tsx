import { useState } from "react";
import Icon from "./Icon";

// Desktop navigation and collapsible mobile menu.
export default function Header() {
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 border-b border-white/20 text-white">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 lg:px-10">
        <a href="#" className="flex items-center gap-3" aria-label="Skybound home">
          <span className="grid size-10 place-items-center rounded-full bg-[#e1262e]">
            <Icon name="plane" className="size-6 rotate-45" />
          </span>
          <span className="font-display text-2xl font-semibold tracking-tight">Skybound</span>
        </a>
        <nav className="hidden items-center gap-9 text-sm font-medium lg:flex">
          <a className="nav-link" href="#book">
            Book
          </a>
          <a className="nav-link" href="#manage">
            Manage booking
          </a>
          <a className="nav-link" href="#status">
            Flight status
          </a>
          <a className="nav-link" href="#contact">
            Help
          </a>
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <button className="flex items-center gap-2 text-sm font-medium">
            <Icon name="search" /> Search
          </button>
          <span className="h-5 w-px bg-white/30" />
          <button className="flex items-center gap-2 text-sm font-medium">
            <Icon name="user" /> Sign in
          </button>
        </div>
        <button
          className="grid size-10 place-items-center rounded-full border border-white/40 lg:hidden"
          onClick={() => setMobileNav(!mobileNav)}
          aria-label="Toggle menu"
        >
          <Icon name="menu" />
        </button>
      </div>
      {/* Render mobile links only while the menu is open. */}
      {mobileNav && (
        <nav className="mx-4 rounded-xl bg-white p-4 text-sm font-semibold text-slate-800 shadow-xl lg:hidden">
          {["Book", "Manage booking", "Flight status", "Help"].map((item, index) => (
            <a
              key={item}
              className="block border-b border-slate-100 px-3 py-3 last:border-0"
              href={["#book", "#manage", "#status", "#contact"][index]}
              onClick={() => setMobileNav(false)}
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
