"use client";

import { useRef, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { Button } from "./ui";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

/**
 * Featured image picker. Uploads straight from the browser to the `media`
 * bucket in Supabase Storage using the editor's own session; the storage
 * policies only accept uploads from staff. A link to an image hosted
 * elsewhere can be pasted instead.
 */
export function ImageField({
  value,
  onChange,
  folder = "articles",
}: {
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file: File) => {
    setError("");
    const ext = TYPES[file.type];
    if (!ext) return setError("Use a JPG, PNG, WebP, AVIF or GIF image.");
    if (file.size > MAX_BYTES) return setError("The image is larger than 5 MB. Compress it and try again.");

    setBusy(true);
    try {
      const supabase = createBrowserSupabase();
      const path = `${folder}/${new Date().getFullYear()}/${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("media")
        .upload(path, file, { cacheControl: "31536000", contentType: file.type, upsert: false });
      if (uploadError) throw uploadError;
      onChange(supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
    } catch (e) {
      console.error(e);
      setError("The upload failed. Check that you are still signed in and try again.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      {value ? (
        <div className="border border-rule bg-mist">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="aspect-[3/2] w-full object-cover" />
        </div>
      ) : (
        <div className="flex aspect-[3/2] items-center justify-center border border-dashed border-[#cfcfcf] bg-mist px-4 text-center text-xs text-slate">
          No image. A generated cover is shown on the site until you add one.
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          ref={inputRef}
          type="file"
          accept={Object.keys(TYPES).join(",")}
          className="sr-only"
          aria-label="Upload featured image"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void upload(file);
          }}
        />
        <Button size="sm" disabled={busy} onClick={() => inputRef.current?.click()}>
          {busy ? "Uploading…" : value ? "Replace image" : "Upload image"}
        </Button>
        {value && (
          <Button size="sm" variant="ghost" onClick={() => onChange("")}>
            Remove
          </Button>
        )}
      </div>
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="…or paste an image link (https://)"
        aria-label="Image link"
        className="field-input mt-2"
      />
      {error && <p className="mt-1.5 text-xs font-medium text-brand">{error}</p>}
      <p className="field-hint">Landscape, at least 1600 px wide. Only use images you have the right to publish.</p>
    </div>
  );
}
