export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
      <section
        id="top"
        className="flex min-h-[70svh] flex-col items-center justify-center gap-6 px-5 py-16 text-center"
      >
        <p className="eyebrow">Design system foundation</p>
        <h1 className="type-hero max-w-4xl">Andre Robert Silitonga</h1>
        <p className="type-lead measure-narrow">
          Building thoughtful digital products through software, engineering, and continuous
          learning.
        </p>
      </section>
    </main>
  );
}
