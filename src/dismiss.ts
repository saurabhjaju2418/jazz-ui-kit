import { useEffect, useId, useRef } from "react";

/* Shared dropdown dismissal: outside pointer (click/tap) closes,
   Escape closes, and only one dropdown/popover/menu is open at a time
   across the whole kit (opening one closes the previous). */
let current: { id: string; close: () => void } | null = null;

export function useDropdownDismiss(
  open: boolean,
  close: () => void,
  ref: React.RefObject<HTMLElement | null>,
) {
  const id = useId();
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    if (!open) return;
    if (current && current.id !== id) current.close();
    current = { id, close: () => closeRef.current() };
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) closeRef.current();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("pointerdown", onPointer, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer, true);
      document.removeEventListener("keydown", onKey);
      if (current?.id === id) current = null;
    };
  }, [open, id, ref]);
}
