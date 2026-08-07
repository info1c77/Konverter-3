import { FileText } from "lucide-react";
import { MarkdownConverter } from "@/components/converter/MarkdownConverter";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <FileText className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-semibold leading-tight">MD → HTML</h1>
              <p className="text-xs text-muted-foreground">
                Конвертер Markdown в HTML с Bootstrap-стилями
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <MarkdownConverter />
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Конвертер Markdown в HTML · Bootstrap 5 · {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default Index;
