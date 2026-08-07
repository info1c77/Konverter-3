import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Copy, Download } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Props {
  html: string;
}

export const HtmlSource: React.FC<Props> = ({ html }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      toast({ title: "HTML скопирован в буфер обмена" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Не удалось скопировать", variant: "destructive" });
    }
  };

  const download = () => {
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "document.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: "Файл document.html скачан" });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={copy}>
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          Копировать
        </Button>
        <Button variant="outline" size="sm" onClick={download}>
          <Download className="h-4 w-4" /> Скачать HTML
        </Button>
      </div>
      <pre className="bg-muted text-foreground p-4 rounded-md overflow-auto max-h-[520px] text-xs font-mono leading-relaxed border">
        <code>{html}</code>
      </pre>
    </div>
  );
};
