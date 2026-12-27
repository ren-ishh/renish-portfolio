"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

type Props = {
  children: ReactNode;
  close: () => void;
  trigger?: HTMLButtonElement;
};

// Use the card's current location so a horizontal swipe or resize doesn't
// send the dialog back to a stale position.
function cardFrame(trigger: HTMLButtonElement, dialog: HTMLDialogElement) {
  const card = trigger.getBoundingClientRect();
  const x = card.left + card.width / 2 - window.innerWidth / 2;
  const y = card.top + card.height / 2 - window.innerHeight / 2;
  return {
    transform: `translate(${x}px,${y}px) scale(${Math.min(1, card.width / dialog.offsetWidth)})`,
    opacity: 0,
  };
}

const expanded = { transform: "none", opacity: 1 };

export default function Modal({ children, close, trigger }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const exiting = useRef(false);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    if (trigger && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.animate([cardFrame(trigger, dialog), expanded], {
        duration: 365,
        easing: "cubic-bezier(.17,.87,.23,1)",
      });
    }
    return () => dialog.close();
  }, [trigger]);

  function dismiss() {
    const dialog = ref.current!;
    if (exiting.current) return;
    if (!trigger?.isConnected || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      close();
      return;
    }
    exiting.current = true;
    const current = getComputedStyle(dialog);
    const exit = dialog.animate(
      [{ transform: current.transform, opacity: current.opacity }, cardFrame(trigger, dialog)],
      { duration: 205, easing: "cubic-bezier(.4,0,.7,.3)", fill: "forwards" },
    );
    exit.onfinish = close;
  }

  return (
    <dialog
      ref={ref}
      className={trigger ? "from-card" : undefined}
      aria-labelledby="detail-title"
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === ref.current) dismiss();
      }}
    >
      <div className="modal">
        <button className="icon-btn close" onClick={dismiss} aria-label="Close details">
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
