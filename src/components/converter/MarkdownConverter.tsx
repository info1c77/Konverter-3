import React, { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Check, Copy, Download, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { FileUploader } from "./FileUploader";
import { MarkdownEditor } from "./MarkdownEditor";
import { HtmlPreview } from "./HtmlPreview";
import { HtmlSource } from "./HtmlSource";
import { convertMarkdown } from "./converterUtils";

const SAMPLE_MD = `# Добро пожаловать в конвертер

Это демонстрационный **Markdown** документ, который будет преобразован
в HTML с привлекательными **Bootstrap-стилями**.

## Возможности

- Поддержка **жирного** и *курсивного* текста
- Списки, таблицы и цитаты
- Блоки кода и инлайн \`код\`
- [Ссылки](https://example.com) и изображения

## Таблица услуг

| Услуга | Цена | Срок |
|--------|------|-----|
| Проектирование | 5 000 ₽ | 7 дней |
| Строительство | 50 000 ₽ | 90 дней |
| Отделка | 20 000 ₽ | 30 дней |

## Цитата

> Хорошо спроектированный сайт — лицо компании.
> Bootstrap делает типографику красивой из коробки.

## Блок кода

\`\`\`js
function greet(name) {
  return \`Привет, \${name}!\`;
}
\`\`\`

## Список задач

- [x] Загрузка Markdown-файла
- [x] Редактор с подсветкой
- [x] Предпросмотр с Bootstrap
- [ ] Экспорт в HTML
`;

export const MarkdownConverter: React.FC = () => {
  const [md, setMd] = useState<string>(SAMPLE_MD);
  const [tab, setTab] = useState<string>("editor");
  const [copied, setCopied] = useState<boolean>(false);

  const { fullDocument } = useMemo(() => convertMarkdown(md), [md]);

  const handleFileLoad = (content: string, name: string) => {
    setMd(content);
    setTab("editor");
    toast({ title: `Файл «${name}» загружен` });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullDocument);
      setCopied(true);
      toast({ title: "HTML скопирован в буфер обмена" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Не удалось скопировать", variant: "destructive" });
    }
  };

  const download = () => {
    const blob = new Blob([fullDocument], { type: "text/html;charset=utf-8" });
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

  const clear = () => {
    setMd("");
    setTab("editor");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <FileUploader onFileLoad={handleFileLoad} />
          <Button variant="ghost" size="sm" onClick={clear}>
            <Trash2 className="h-4 w-4" /> Очистить
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={copy}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            Копировать HTML
          </Button>
          <Button size="sm" onClick={download}>
            <Download className="h-4 w-4" /> Скачать HTML
          </Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="editor">Редактор</TabsTrigger>
          <TabsTrigger value="preview">Предпросмотр</TabsTrigger>
          <TabsTrigger value="source">Исходный код</TabsTrigger>
        </TabsList>
        <TabsContent value="editor" className="mt-4">
          <MarkdownEditor value={md} onChange={setMd} />
        </TabsContent>
        <TabsContent value="preview" className="mt-4">
          <HtmlPreview html={fullDocument} />
        </TabsContent>
        <TabsContent value="source" className="mt-4">
          <HtmlSource html={fullDocument} />
        </TabsContent>
      </Tabs>
    </div>
  );
};
