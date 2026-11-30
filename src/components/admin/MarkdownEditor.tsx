"use client";

import { useRef, useState } from "react";
import { Markdown } from "@/components/site/Markdown";
import { cn } from "@/lib/utils";

type Tool = { label: string; title: string; apply: (selected: string) => { text: string; select?: [number, number] } };

const TOOLS: Tool[] = [
  { label: "H2", title: "Section heading", apply: (s) => ({ text: `\n## ${s || "Heading"}\n` }) },
  { label: "H3", title: "Sub-heading", apply: (s) => ({ text: `\n### ${s || "Sub-heading"}\n` }) },
  { label: "B", title: "Bold", apply: (s) => ({ text: `**${s || "bold text"}**` }) },
  { label: "I", title: "Italic", apply: (s) => ({ text: `*${s || "italic text"}*` }) },
  { label: "Link", title: "Link", apply: (s) => ({ text: `[${s || "link text"}](https://)` }) },
  { label: "Quote", title: "Quotation", apply: (s) => ({ text: `\n> ${s || "Quotation"}\n` }) },
  { label: "List", title: "Bulleted list", apply: (s) => ({ text: `\n- ${(s || "List item").split("\n").join("\n- ")}\n` }) },
  { label: "1.", title: "Numbered list", apply: (s) => ({ text: `\n1. ${(s || "First step").split("\n").join("\n1. ")}\n` }) },
];

/**
 * Plain Markdown editor with a small toolbar and a live preview that uses the
 * same renderer as the public site. Deliberately not a rich-text editor: the
 * stored content stays portable and safe (no raw HTML).
 */
export function MarkdownEditor({
  id,
  value,
  onChange,
  rows = 22,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  invalid?: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [mode, setMode] = useState<"write" | "preview">("write");

  const applyTool = (tool: Tool) => {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const { text } = tool.apply(value.slice(start, end));
    onChange(value.slice(0, start) + text + value.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + text.length, start + text.length);
    });
  };

  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className={cn("border bg-white", invalid ? "border-brand" : "border-[#cfcfcf]")}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-mist px-2 py-1.5">
        <div className="flex flex-wrap gap-1" role="toolbar" aria-label="Formatting">
          {TOOLS.map((tool) => (
            <button
              key={tool.label}
              type="button"
              title={tool.title}
              aria-label={tool.title}
              disabled={mode === "preview"}
              onClick={() => applyTool(tool)}
              className="h-7 min-w-7 rounded-[2px] border border-transparent px-2 text-xs font-semibold text-ink hover:border-[#cfcfcf] hover:bg-white disabled:opacity-40"
            >
              {tool.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate">{words} words</span>
          <div className="flex overflow-hidden rounded-[2px] border border-[#cfcfcf] text-xs font-semibold">
            {(["write", "preview"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={cn("px-2.5 py-1 capitalize", mode === m ? "bg-ink text-white" : "bg-white text-ink")}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>
      {mode === "write" ? (
        <textarea
          ref={ref}
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          spellCheck
          className="block w-full resize-y border-0 px-3.5 py-3 font-mono text-[0.8125rem] leading-relaxed outline-none"
          placeholder={"Write the article here.\n\n## Use headings to break up sections\n\nSeparate paragraphs with a blank line."}
        />
      ) : (
        <div className="min-h-64 px-5 py-4">
          {value.trim() ? <Markdown>{value}</Markdown> : <p className="text-sm text-slate">Nothing to preview yet.</p>}
        </div>
      )}
    </div>
  );
}
