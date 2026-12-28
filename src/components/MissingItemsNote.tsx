import type { MissingItem } from "../logic/sharing";

type MissingItemsNoteProps = {
  items: MissingItem[];
};

export function MissingItemsNote({ items }: MissingItemsNoteProps) {
  const names = items.map((item) => `${item.label} “${item.id}”`).join(", ");

  return (
    <p className="card warn missing-items" role="alert">
      Not found in the current data: {names}. Choose a replacement to see the
      result.
    </p>
  );
}
