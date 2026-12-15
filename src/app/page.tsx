import QuizApp from "@/components/QuizApp";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold">
          漢字 <span className="font-normal text-slate-500">Kuis Kanji N5–N4</span>
        </h1>
        <ThemeToggle />
      </header>
      <QuizApp />
    </main>
  );
}
