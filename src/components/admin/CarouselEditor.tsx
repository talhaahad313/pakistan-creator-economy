"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import {
  deleteCarouselAction,
  logCarouselExportAction,
  saveCarouselAction,
  type CarouselIntent,
} from "@/app/admin/(panel)/carousels/actions";
import { ScaledSlide, Slide, type SlideData } from "@/components/carousel/Slide";
import { downloadBlob, exportSlides, zipSlides } from "@/lib/carousel/export";
import {
  CAROUSEL_HEIGHT,
  CAROUSEL_MAX_SLIDES,
  CAROUSEL_TEMPLATES,
  CAROUSEL_WIDTH,
  SLIDE_BACKGROUNDS,
  SLIDE_TYPES,
  type CarouselTemplate,
  type SlideBackground,
  type SlideType,
} from "@/lib/constants";
import type { CarouselProject, StaffRole } from "@/lib/types";
import { slugify } from "@/lib/utils";
import { ImageField } from "./ImageField";
import { Button, Card, Field, Notice, StatusBadge } from "./ui";

type EditorSlide = SlideData & { key: string };

let keyCounter = 0;
const nextKey = () => `s${++keyCounter}`;
const withoutKey = (slide: EditorSlide): SlideData => ({
  slide_type: slide.slide_type,
  headline: slide.headline,
  body: slide.body,
  background_style: slide.background_style,
  image_url: slide.image_url,
});

export function CarouselEditor({
  project,
  initialSlides,
  role,
  footer,
  article,
  justCreated,
}: {
  project: CarouselProject & { ai_assisted?: boolean };
  initialSlides: SlideData[];
  role: StaffRole;
  footer: string;
  article: { id: string; title: string; slug: string; status: string } | null;
  justCreated?: boolean;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(project.title);
  const [template, setTemplate] = useState<CarouselTemplate>(project.template);
  const [caption, setCaption] = useState(project.caption);
  const [hashtags, setHashtags] = useState(project.hashtags);
  const [slides, setSlides] = useState<EditorSlide[]>(() => initialSlides.map((s) => ({ ...s, key: nextKey() })));
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState(project.status);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(
    justCreated
      ? {
          tone: "info",
          text: project.ai_assisted
            ? "AI drafted this outline from the article. Check every slide against the article before approving."
            : "Outline created from the article. Edit the slides, then approve and export.",
        }
      : null,
  );
  const [pendingAction, setPendingAction] = useState<string | null>(null);
  const [progress, setProgress] = useState("");
  const [copied, setCopied] = useState("");
  const [, startTransition] = useTransition();
  const exportRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isAdmin = role === "admin";
  const busy = pendingAction !== null;
  const current = slides[Math.min(selected, slides.length - 1)];
  const currentIndex = Math.min(selected, slides.length - 1);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const touch = () => setDirty(true);
  const patch = (changes: Partial<SlideData>) => {
    setSlides((list) => list.map((s, i) => (i === currentIndex ? { ...s, ...changes } : s)));
    touch();
  };
  const move = (delta: number) => {
    const target = currentIndex + delta;
    if (target < 0 || target >= slides.length) return;
    setSlides((list) => {
      const next = [...list];
      [next[currentIndex], next[target]] = [next[target], next[currentIndex]];
      return next;
    });
    setSelected(target);
    touch();
  };
  const addSlide = (duplicate = false) => {
    if (slides.length >= CAROUSEL_MAX_SLIDES) return;
    const fresh: EditorSlide = duplicate
      ? { ...current, key: nextKey() }
      : { slide_type: "point", headline: "", body: "", background_style: "light", image_url: null, key: nextKey() };
    setSlides((list) => [...list.slice(0, currentIndex + 1), fresh, ...list.slice(currentIndex + 1)]);
    setSelected(currentIndex + 1);
    touch();
  };
  const removeSlide = () => {
    if (slides.length <= 1) return;
    setSlides((list) => list.filter((_, i) => i !== currentIndex));
    setSelected(Math.max(0, currentIndex - 1));
    touch();
  };

  const save = (intent: CarouselIntent) => {
    setMessage(null);
    setPendingAction(intent);
    startTransition(async () => {
      const result = await saveCarouselAction(
        { id: project.id, title, template, caption, hashtags, slides: slides.map(withoutKey) },
        intent,
      );
      setPendingAction(null);
      if (!result.ok) return setMessage({ tone: "error", text: result.message });
      setDirty(false);
      if (result.data) setStatus(result.data.status);
      setMessage({ tone: "success", text: result.message ?? "Saved." });
      router.refresh();
    });
  };

  const runExport = async (mode: "zip" | "current") => {
    setMessage(null);
    setPendingAction(`export-${mode}`);
    setProgress("Preparing…");
    try {
      const base = slugify(title) || "carousel";
      const nodes =
        mode === "current"
          ? [exportRefs.current[currentIndex]].filter((n): n is HTMLDivElement => Boolean(n))
          : exportRefs.current.slice(0, slides.length).filter((n): n is HTMLDivElement => Boolean(n));
      const files = await exportSlides(nodes, base, (done, total) => setProgress(`Rendering slide ${done} of ${total}…`));

      if (mode === "current") {
        const name = `${base}-${String(currentIndex + 1).padStart(2, "0")}.png`;
        downloadBlob(files[0].blob, name);
        setMessage({ tone: "success", text: `Slide ${currentIndex + 1} downloaded as ${name} (${CAROUSEL_WIDTH} × ${CAROUSEL_HEIGHT} px).` });
      } else {
        setProgress("Packing ZIP…");
        downloadBlob(await zipSlides(files), `${base}.zip`);
        setMessage({
          tone: "success",
          text: `${files.length} slides exported to ${base}.zip. Every image was checked at ${CAROUSEL_WIDTH} × ${CAROUSEL_HEIGHT} px.`,
        });
      }
      void logCarouselExportAction(project.id, title);
    } catch (error) {
      console.error(error);
      setMessage({
        tone: "error",
        text:
          error instanceof Error && /rendered at|could not be rendered/.test(error.message)
            ? error.message
            : "The export failed. If a slide uses an image from another website, replace it with an uploaded image and try again.",
      });
    } finally {
      setPendingAction(null);
      setProgress("");
    }
  };

  const copy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setMessage({ tone: "error", text: "Copying is blocked by the browser. Select the text and copy it manually." });
    }
  };

  const label = (name: string, idle: string) => (pendingAction === name ? "Working…" : idle);
  const fullCaption = [caption.trim(), hashtags.trim()].filter(Boolean).join("\n\n");

  return (
    <div className="space-y-6">
      {message && <Notice tone={message.tone}>{message.text}</Notice>}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="min-w-0 space-y-6">
          {/* ------------------------------------------------ slide strip */}
          <Card
            title={`Slides (${slides.length})`}
            description="Select a slide to edit it. Use the arrows to reorder."
            actions={
              <div className="flex flex-wrap gap-1.5">
                <Button size="sm" disabled={currentIndex === 0} onClick={() => move(-1)} aria-label="Move slide earlier">
                  ← Move
                </Button>
                <Button size="sm" disabled={currentIndex === slides.length - 1} onClick={() => move(1)} aria-label="Move slide later">
                  Move →
                </Button>
                <Button size="sm" disabled={slides.length >= CAROUSEL_MAX_SLIDES} onClick={() => addSlide(false)}>
                  Add slide
                </Button>
                <Button size="sm" disabled={slides.length >= CAROUSEL_MAX_SLIDES} onClick={() => addSlide(true)}>
                  Duplicate
                </Button>
                <Button size="sm" variant="danger" disabled={slides.length <= 1} onClick={removeSlide}>
                  Remove
                </Button>
              </div>
            }
          >
            <ol className="flex gap-3 overflow-x-auto pb-2">
              {slides.map((slide, i) => (
                <li key={slide.key} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    aria-label={`Slide ${i + 1}`}
                    aria-current={i === currentIndex ? "true" : undefined}
                    className={`block border-2 ${i === currentIndex ? "border-brand" : "border-transparent hover:border-[#cfcfcf]"}`}
                  >
                    <ScaledSlide width={112} slide={slide} index={i} total={slides.length} template={template} footer={footer} />
                  </button>
                  <p className="mt-1 text-center text-[0.6875rem] text-slate">{i + 1}</p>
                </li>
              ))}
            </ol>
          </Card>

          {/* ------------------------------------------------ slide editor */}
            <Card title={`Slide ${currentIndex + 1} of ${slides.length}`}>
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Slide type" htmlFor="slide-type">
                    <select id="slide-type" value={current.slide_type} onChange={(e) => patch({ slide_type: e.target.value as SlideType })} className="field-input">
                      {SLIDE_TYPES.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Background" htmlFor="slide-bg">
                    <select id="slide-bg" value={current.background_style} onChange={(e) => patch({ background_style: e.target.value as SlideBackground })} className="field-input">
                      {SLIDE_BACKGROUNDS.map((b) => (
                        <option key={b.value} value={b.value}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field
                  label={current.slide_type === "stat" ? "Figure" : current.slide_type === "quote" ? "Quotation" : "Headline"}
                  htmlFor="slide-headline"
                  hint={`${current.headline.length} characters. ${current.slide_type === "stat" ? "A number that appears in the article, e.g. 42%." : current.slide_type === "quote" ? "Only words that were actually said or written." : "Shorter is stronger: aim for under 70. Put *stars* around words to highlight them."}`}
                >
                  <textarea id="slide-headline" value={current.headline} rows={3} maxLength={300} onChange={(e) => patch({ headline: e.target.value })} className="field-input font-display text-base font-semibold" />
                </Field>
                <Field label={current.slide_type === "quote" ? "Who said it" : "Body"} htmlFor="slide-body" hint={`${current.body.length} characters. Aim for under 220 so it stays readable on a phone. Start a line with + or - or x to turn it into a pill.`}>
                  <textarea id="slide-body" value={current.body} rows={5} maxLength={600} onChange={(e) => patch({ body: e.target.value })} className="field-input" />
                </Field>
                <details className="border-t border-rule pt-3">
                  <summary className="cursor-pointer text-[0.8125rem] font-semibold">Image (optional)</summary>
                  <p className="mb-3 mt-1 text-xs text-slate">Fills the top of the slide. Upload the image so it exports reliably.</p>
                  <ImageField value={current.image_url ?? ""} onChange={(url) => patch({ image_url: url || null })} folder="carousels" />
                </details>
              </div>
            </Card>
        </div>

        {/* ----------------------------------------------------- sidebar */}
        <div className="space-y-6">
            {/* Instagram-style preview */}
            <div className="mx-auto w-[22.5rem] max-w-full">
              <div className="border border-rule bg-white">
                <div className="flex items-center gap-2.5 px-3 py-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-white">P</span>
                  <span className="text-[0.8125rem] font-semibold">{footer.replace(/^@/, "")}</span>
                </div>
                <ScaledSlide width={358} slide={current} index={currentIndex} total={slides.length} template={template} footer={footer} />
                <div className="flex items-center justify-between px-3 pt-2.5">
                  <button type="button" disabled={currentIndex === 0} onClick={() => setSelected(currentIndex - 1)} className="text-lg leading-none disabled:opacity-25" aria-label="Previous slide">
                    ‹
                  </button>
                  <div className="flex gap-1" aria-hidden>
                    {slides.map((s, i) => (
                      <span key={s.key} className={`h-1.5 w-1.5 rounded-full ${i === currentIndex ? "bg-[#3897f0]" : "bg-[#c7c7c7]"}`} />
                    ))}
                  </div>
                  <button type="button" disabled={currentIndex === slides.length - 1} onClick={() => setSelected(currentIndex + 1)} className="text-lg leading-none disabled:opacity-25" aria-label="Next slide">
                    ›
                  </button>
                </div>
                <p className="line-clamp-3 whitespace-pre-line px-3 pb-3 pt-2 text-[0.8125rem] leading-snug">
                  <span className="font-semibold">{footer.replace(/^@/, "")}</span> {caption || <span className="text-slate">Caption preview</span>}
                </p>
              </div>
              <p className="mt-2 text-center text-xs text-slate">Preview at phone size. Exports are {CAROUSEL_WIDTH} × {CAROUSEL_HEIGHT} px.</p>
            </div>

          <Card title="Status and export">
            <div className="flex items-center justify-between gap-2">
              <StatusBadge status={status} label={status === "approved" ? "Approved" : "Draft"} />
              {dirty && <span className="text-xs text-slate">Unsaved changes</span>}
            </div>
            <div className="mt-4 space-y-2">
              <Button variant="primary" className="w-full" disabled={busy} onClick={() => save("save")}>
                {label("save", "Save draft")}
              </Button>
              {isAdmin && status === "draft" && (
                <Button className="w-full" disabled={busy} onClick={() => save("approve")}>
                  {label("approve", "Save and approve")}
                </Button>
              )}
              {isAdmin && status === "approved" && (
                <Button className="w-full" disabled={busy} onClick={() => save("unapprove")}>
                  {label("unapprove", "Return to draft")}
                </Button>
              )}
            </div>

            <div className="mt-4 border-t border-rule pt-4">
              <p className="text-[0.8125rem] font-semibold">Export images</p>
              <p className="mt-0.5 text-xs text-slate">
                PNG, {CAROUSEL_WIDTH} × {CAROUSEL_HEIGHT} px (4:5). Post them to Instagram by hand; nothing is published automatically.
              </p>
              {status !== "approved" && (
                <Notice tone="warning" className="mt-2">
                  This carousel is not approved yet. You can export to check it, but get it approved before posting.
                </Notice>
              )}
              <div className="mt-2 grid gap-2">
                <Button variant="brand" disabled={busy} onClick={() => void runExport("zip")}>
                  {pendingAction === "export-zip" ? progress || "Exporting…" : `Download all ${slides.length} slides (ZIP)`}
                </Button>
                <Button disabled={busy} onClick={() => void runExport("current")}>
                  {pendingAction === "export-current" ? progress || "Exporting…" : `Download slide ${currentIndex + 1} (PNG)`}
                </Button>
              </div>
            </div>

            {isAdmin && (
              <div className="mt-4 border-t border-rule pt-3 text-xs">
                <button
                  type="button"
                  disabled={busy}
                  className="text-brand hover:underline disabled:opacity-50"
                  onClick={() => {
                    if (!window.confirm("Delete this carousel permanently?")) return;
                    setPendingAction("delete");
                    startTransition(async () => {
                      const result = await deleteCarouselAction(project.id);
                      setPendingAction(null);
                      if (result && !result.ok) setMessage({ tone: "error", text: result.message });
                    });
                  }}
                >
                  {label("delete", "Delete carousel")}
                </button>
              </div>
            )}
          </Card>

          <Card title="Carousel details">
            <div className="space-y-4">
              <Field label="Title" htmlFor="c-title" hint="Internal name, also used for file names.">
                <input id="c-title" value={title} maxLength={200} onChange={(e) => { setTitle(e.target.value); touch(); }} className="field-input" />
              </Field>
              <Field label="Template" htmlFor="c-template" hint="Sets the label on the cover slide.">
                <select id="c-template" value={template} onChange={(e) => { setTemplate(e.target.value as CarouselTemplate); touch(); }} className="field-input">
                  {CAROUSEL_TEMPLATES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </Field>
              {article && (
                <p className="text-xs text-slate">
                  Based on:{" "}
                  <Link href={`/admin/articles/${article.id}`} className="font-medium text-ink underline">
                    {article.title}
                  </Link>
                </p>
              )}
            </div>
          </Card>

          <Card title="Caption and hashtags">
            <div className="space-y-4">
              <Field label="Caption" htmlFor="c-caption" hint={`${caption.length}/2200 characters.`}>
                <textarea id="c-caption" value={caption} rows={7} maxLength={2200} onChange={(e) => { setCaption(e.target.value); touch(); }} className="field-input" />
              </Field>
              <Field label="Hashtags" htmlFor="c-hashtags" hint="Five to eight relevant tags is plenty.">
                <textarea id="c-hashtags" value={hashtags} rows={2} maxLength={600} onChange={(e) => { setHashtags(e.target.value); touch(); }} className="field-input" />
              </Field>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => void copy("caption", caption)}>
                  {copied === "caption" ? "Copied" : "Copy caption"}
                </Button>
                <Button size="sm" onClick={() => void copy("hashtags", hashtags)}>
                  {copied === "hashtags" ? "Copied" : "Copy hashtags"}
                </Button>
                <Button size="sm" variant="primary" onClick={() => void copy("both", fullCaption)}>
                  {copied === "both" ? "Copied" : "Copy both"}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/*
        Full-size slides for export. They are rendered off-screen (not hidden
        with display:none, which would stop them being rasterised) and are
        kept out of the accessibility tree.
      */}
      <div aria-hidden style={{ position: "fixed", left: -20000, top: 0, width: CAROUSEL_WIDTH, pointerEvents: "none" }}>
        {slides.map((slide, i) => (
          <div
            key={slide.key}
            ref={(node) => {
              exportRefs.current[i] = node;
            }}
            style={{ width: CAROUSEL_WIDTH, height: CAROUSEL_HEIGHT }}
          >
            <Slide slide={slide} index={i} total={slides.length} template={template} footer={footer} />
          </div>
        ))}
      </div>
    </div>
  );
}
