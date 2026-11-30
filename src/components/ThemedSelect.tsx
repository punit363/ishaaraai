"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface ThemedSelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  disabled?: boolean;
  onChange: (value: string) => void;
}

/** Single-choice listbox. Focus stays on the trigger for keyboard and touch parity. */
export function ThemedSelect({
  label,
  value,
  options,
  disabled,
  onChange,
}: ThemedSelectProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const search = useRef({ text: "", time: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState({
    left: 0,
    top: 0,
    width: 0,
    maxHeight: 280,
    fontFamily: "inherit",
  });
  const selected = options.findIndex((option) => option.value === value);
  const expanded = open && !disabled;

  const show = (index = Math.max(0, selected)) => {
    const button = trigger.current;
    if (!button || disabled || !options.length) return;
    const rect = button.getBoundingClientRect();
    const width = Math.min(Math.max(rect.width, 220), window.innerWidth - 24);
    const below = window.innerHeight - rect.bottom - 12;
    const above = rect.top - 12;
    const height = Math.min(280, options.length * 44 + 12);
    const upward = below < height && above > below;
    const maxHeight = Math.max(
      44,
      Math.min(280, upward ? above - 8 : below - 8),
    );
    setPlacement({
      left: Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)),
      top: upward
        ? Math.max(12, rect.top - Math.min(height, maxHeight) - 8)
        : rect.bottom + 8,
      width,
      maxHeight,
      fontFamily: getComputedStyle(button).fontFamily,
    });
    setActive(index);
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!trigger.current?.contains(target) && !menu.current?.contains(target))
        setOpen(false);
    };
    const close = () => setOpen(false);
    const scroll = (event: Event) => {
      if (!menu.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", scroll, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", scroll, true);
    };
  }, [expanded]);

  useEffect(() => {
    if (expanded)
      menu.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, expanded]);

  const keyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const index =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? options.length - 1
            : !expanded
              ? Math.max(0, selected)
              : (active +
                  (event.key === "ArrowDown" ? 1 : -1) +
                  options.length) %
                options.length;
      if (expanded) setActive(index);
      else show(index);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (expanded) choose(active);
      else show();
    } else if (
      event.key.length === 1 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey
    ) {
      event.preventDefault();
      const now = Date.now();
      const text =
        (now - search.current.time < 700 ? search.current.text : "") +
        event.key.toLowerCase();
      search.current = { text, time: now };
      const index = options.findIndex((option) =>
        option.label.toLowerCase().startsWith(text),
      );
      if (index >= 0) {
        if (expanded) setActive(index);
        else show(index);
      }
    }
  };

  return (
    <div className="theme-select">
      <button
        ref={trigger}
        type="button"
        role="combobox"
        className="theme-select-trigger"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        aria-activedescendant={expanded ? `${id}-${active}` : undefined}
        disabled={disabled}
        onKeyDown={keyDown}
        onBlur={(event) => {
          if (!menu.current?.contains(event.relatedTarget)) setOpen(false);
        }}
        onClick={() => (expanded ? setOpen(false) : show())}
      >
        <span>{options[selected]?.label ?? "Choose an option"}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {expanded &&
        createPortal(
          <ul
            id={id}
            ref={menu}
            role="listbox"
            aria-label={label}
            className="theme-select-menu"
            style={placement}
          >
            {options.map((option, index) => (
              <li
                id={`${id}-${index}`}
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                className={active === index ? "is-highlighted" : undefined}
                onPointerMove={() => setActive(index)}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => choose(index)}
              >
                <span>{option.label}</span>
                {option.value === value && (
                  <Check size={16} aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>,
          document.body,
        )}
    </div>
  );
}
