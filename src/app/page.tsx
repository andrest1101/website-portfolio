import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function Home() {
  return (
    <main
      id="main-content"
      className="flex min-h-svh flex-col items-center justify-center gap-6 px-5 text-center"
    >
      <p className="eyebrow">Design system foundation</p>
      <h1 className="type-hero max-w-4xl">Andre Robert Silitonga</h1>
      <p className="type-lead measure-narrow">
        Building thoughtful digital products through software, engineering, and continuous learning.
      </p>
      <ThemeToggle className="mt-2" />
    </main>
  );
}
