type MarkdownRendererProps = {
  content: string;
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const lines = content.split('\n').filter(line => line.trim() !== '');

  return (
    <div className="space-y-4 text-sm">
      {lines.map((line, index) => {
        if (line.startsWith('## ')) {
          return (
            <h2 key={index} className="text-xl font-semibold text-primary tracking-tight !mt-6 border-b pb-2">
              {line.substring(3)}
            </h2>
          );
        }
        if (line.startsWith('### ')) {
          return (
            <h3 key={index} className="text-lg font-semibold tracking-tight !mt-4">
              {line.substring(4)}
            </h3>
          );
        }
        if (line.startsWith('- ')) {
            return <p key={index} className="pl-4">{line}</p>;
        }
        return <p key={index}>{line}</p>;
      })}
    </div>
  );
}
