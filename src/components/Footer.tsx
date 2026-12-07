import Icon from "./Icon";

// Presentational footer component.
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#172234] text-white/60">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-5 py-8 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div className="flex items-center gap-2 text-white">
          <span className="grid size-7 place-items-center rounded-full bg-[#d91f2c]">
            <Icon name="plane" className="size-4 rotate-45" />
          </span>
          <span className="font-display text-lg font-semibold">Skybound</span>
        </div>
        <p>© 2025 Skybound Airways. Prototype experience.</p>
        <div className="flex gap-6">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
