import React from "react";

interface Props {
  html: string;
}

export const HtmlPreview: React.FC<Props> = ({ html }) => {
  return (
    <iframe
      title="Предпросмотр HTML"
      srcDoc={html}
      className="w-full h-[560px] rounded-md border bg-white"
      sandbox="allow-same-origin allow-popups"
    />
  );
};
