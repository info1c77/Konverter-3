import React from "react";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export const MarkdownEditor: React.FC<Props> = ({ value, onChange }) => {
  return (
    <Textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Введите или загрузите Markdown..."
      className="min-h-[560px] font-mono text-sm leading-relaxed resize-y"
      spellCheck={false}
    />
  );
};
