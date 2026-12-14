import { NavLinks } from './NavLinks';

export function Navbar() {
  return (
    <div className="nav-drop sticky top-4 z-50 mx-auto w-fit max-w-[calc(100%-1.5rem)]">
      <nav aria-label="Primary" className="rounded-full border border-white/10 bg-ink/70 px-2 py-2 shadow-polaroid backdrop-blur-md">
        <NavLinks />
      </nav>
    </div>
  );
}
