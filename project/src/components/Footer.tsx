export function Footer() {
  return (
    <footer className="border-t-2 border-black bg-ink-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <div className="flex items-end gap-0.5" aria-hidden="true">
          <span className="h-3 w-2.5 bg-brick-red" />
          <span className="h-5 w-2.5 bg-brick-yellow" />
          <span className="h-4 w-2.5 bg-brick-blue" />
        </div>
        <p className="font-screen text-xs tracking-widest text-slate-500">
          © {new Date().getFullYear()} ALEX BRICK — CONSTRUÍDO BLOCO POR BLOCO
        </p>
      </div>
    </footer>
  );
}
