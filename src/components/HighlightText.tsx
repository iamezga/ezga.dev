export function HighlightText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((seg, idx) => {
        if (seg.startsWith('**')) {
          return <strong key={idx}>{seg.slice(2, -2)}</strong>;
        }
        return seg
          .split(/(`[^`\n]+`)/g)
          .map((s, j) =>
            s.startsWith('`') && s.endsWith('`') && s.length > 1 ? (
              <code className="hl-code" key={`${idx}-${j}`}>
                {s.slice(1, -1)}
              </code>
            ) : (
              s
            ),
          );
      })}
    </>
  );
}
