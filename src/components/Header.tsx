export function Header() {
  return (
    <header className="top-0 text-black" id="myheader">
      <nav className="max-w-5xl mx-auto flex gap-6 p-4">
        <a href="#home" className="hover:text-zinc-500">
          Home
        </a>
        <a href="#projects" className="hover:text-zinc-500">
          Projects
        </a>
        <a href="#experience" className="hover:text-zinc-500">
          Experience
        </a>
        <a href="#contact" className="hover:text-zinc-500">
          Contact
        </a>
      </nav>
    </header>
  );
}
