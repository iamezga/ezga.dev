export function HighlightText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((seg, idx) =>
        seg.startsWith('**') ? (
          <strong key={idx}>{seg.slice(2, -2)}</strong>
        ) : (
          seg
        ),
      )}
    </>
  );
}
