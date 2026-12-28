// **stars** in a headline mark the words shown in the primary colour
export const highlight = (text: string) =>
  text.split('**').map((bit, i) =>
    i % 2 ? (
      <span key={i} className="text-primary">
        {bit}
      </span>
    ) : (
      bit
    )
  );
