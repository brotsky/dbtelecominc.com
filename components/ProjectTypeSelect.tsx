"use client";

import { useEffect, useRef, useState } from "react";
import * as Select from "@radix-ui/react-select";

const PROJECT_TYPES = [
  "Smart home",
  "Lighting control",
  "Audio + video",
  "Networking + security",
  "Commercial access control",
  "Other",
];

/**
 * Project-type selector for the consultation form.
 *
 * A native <select> hands its dropdown to the OS, so on Windows the option list
 * ignored the site's dark palette and rendered near-invisible. Radix renders the
 * listbox itself, so every colour here is ours on every platform — while still
 * emitting a hidden native <select name="project_type"> that FormData picks up
 * for the Web3Forms submit in components/Interactions.tsx.
 */
export default function ProjectTypeSelect({ labelledBy }: { labelledBy: string }) {
  const [value, setValue] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Interactions.tsx calls form.reset() after a successful send; Radix keeps its
  // own state, so mirror the reset back into ours.
  useEffect(() => {
    const form = triggerRef.current?.closest("form");
    if (!form) return;
    const onReset = () => setValue("");
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, []);

  return (
    <Select.Root name="project_type" value={value} onValueChange={setValue}>
      <Select.Trigger
        ref={triggerRef}
        className="field-select-trigger"
        aria-labelledby={labelledBy}
      >
        <Select.Value placeholder="Select one" />
        <Select.Icon className="field-select-icon">
          <ChevronIcon />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          className="field-select-content"
          position="popper"
          side="bottom"
          align="end"
          sideOffset={6}
          collisionPadding={12}
        >
          <Select.ScrollUpButton className="field-select-scroll" data-side="up">
            <ChevronIcon />
          </Select.ScrollUpButton>

          <Select.Viewport className="field-select-viewport">
            {PROJECT_TYPES.map((type) => (
              <Select.Item key={type} value={type} className="field-select-item">
                <Select.ItemText>{type}</Select.ItemText>
                <Select.ItemIndicator className="field-select-indicator">
                  <CheckIcon />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>

          <Select.ScrollDownButton className="field-select-scroll" data-side="down">
            <ChevronIcon />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 12 8" aria-hidden="true" focusable="false">
      <path
        d="M1 1.5 6 6.5 11 1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 12 10" aria-hidden="true" focusable="false">
      <path
        d="M1 5.2 4.3 8.5 11 1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
