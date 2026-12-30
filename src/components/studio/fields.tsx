import { useEffect, useId, useState, type ReactNode } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { SayButton } from "@/components/explores/say-button";
import { openStored } from "@/lib/explores/content";
import { PICTURE_NAMES, RECORDED_WORDS, pictureUrl } from "@/lib/explores/library";
import { uploadFile } from "@/lib/studio";
import { cn } from "@/lib/utils";

const inputClass =
  "block min-h-12 w-full rounded-md border border-navy bg-card px-3.5 py-2.5 text-base text-navy";

export function TextField({
  label,
  value,
  onChange,
  hint,
  multiline = false,
  type = "text",
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  multiline?: boolean;
  type?: "text" | "password";
  autoComplete?: string;
}) {
  const id = useId();
  const shared = {
    id,
    value,
    className: inputClass,
    ...(hint ? { "aria-describedby": `${id}-hint` } : {}),
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-navy">
        {label}
      </label>
      {multiline ? (
        <textarea rows={4} {...shared} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input
          type={type}
          {...shared}
          {...(autoComplete ? { autoComplete } : {})}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-body">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-navy">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className={inputClass}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

const ACCEPT = {
  picture: "image/png,image/jpeg,image/webp",
  video: "video/mp4,video/webm,video/quicktime",
  audio: "audio/mpeg,audio/mp4,audio/wav,audio/webm,audio/x-m4a,.mp3,.m4a,.wav",
  pdf: "application/pdf",
};
const LIMIT_MB = { picture: 10, video: 500, audio: 50, pdf: 50 };

/* Choose a file, see it upload, then see it in place. Pictures and words can also be picked from the library. */
export function FileField({
  label,
  kind,
  contentId,
  value,
  onChange,
  onFile,
  hint,
}: {
  label: string;
  kind: keyof typeof ACCEPT;
  contentId: string;
  value: string;
  onChange: (value: string) => void;
  /* Runs once the chosen file has uploaded. */
  onFile?: (file: File) => void;
  hint?: string;
}) {
  const id = useId();
  const [percent, setPercent] = useState<number>();
  const [problem, setProblem] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    let current = true;
    setAddress("");
    void openStored(value).then((url) => {
      if (current) setAddress(url.startsWith("storage:") ? "" : url);
    });
    return () => {
      current = false;
    };
  }, [value]);

  const choose = async (file: File | undefined) => {
    if (!file) return;
    setProblem("");
    if (file.size > LIMIT_MB[kind] * 1024 * 1024)
      return setProblem(`This file is too large. The limit is ${LIMIT_MB[kind]} MB.`);
    setPercent(0);
    try {
      onChange(await uploadFile(contentId, file, setPercent));
      onFile?.(file);
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "The file didn't upload. Try again.");
    } finally {
      setPercent(undefined);
    }
  };

  const bank = kind === "picture" ? PICTURE_NAMES : kind === "audio" ? RECORDED_WORDS : [];
  const uploading = percent !== undefined;

  return (
    <div role="group" aria-labelledby={`${id}-label`} className="min-w-0">
      <p id={`${id}-label`} className="mb-1.5 font-semibold text-navy">
        {label}
      </p>
      {address ? (
        <div className="mb-3 flex flex-wrap items-center gap-4">
          {kind === "picture" ? (
            <img
              src={pictureUrl(address)}
              alt=""
              className="h-24 w-auto rounded-md border border-rule object-contain"
            />
          ) : kind === "audio" ? (
            <SayButton src={address} label="Listen" />
          ) : kind === "video" ? (
            <video src={address} controls preload="metadata" className="h-40 rounded-md bg-navy" />
          ) : (
            <a href={address} target="_blank" rel="noopener noreferrer" className={textLinkClass()}>
              Open the PDF
            </a>
          )}
          <button type="button" className={textLinkClass()} onClick={() => onChange("")}>
            Remove<span className="sr-only"> {label}</span>
          </button>
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <label
          className={cn(
            buttonClass("outline", "min-h-12 cursor-pointer py-2.5 focus-within:outline-2"),
            uploading && "pointer-events-none opacity-60",
          )}
        >
          {uploading ? `Uploading ${percent}%` : value ? "Replace file" : "Upload file"}
          <input
            type="file"
            accept={ACCEPT[kind]}
            disabled={uploading}
            aria-label={`Upload ${label}`}
            className="sr-only"
            onChange={(event) => {
              void choose(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
        {bank.length ? (
          <select
            aria-label={`${label}: choose from the library`}
            value={bank.includes(value) ? value : ""}
            onChange={(event) => onChange(event.target.value)}
            className={cn(inputClass, "w-auto max-w-full")}
          >
            <option value="">Or choose from the library</option>
            {bank.map((name) => (
              <option key={name} value={name}>
                {name.replaceAll("-", " ")}
              </option>
            ))}
          </select>
        ) : null}
      </div>
      {hint ? <p className="mt-1.5 text-sm text-body">{hint}</p> : null}
      {problem ? (
        <p role="alert" className="mt-2 font-semibold text-destructive">
          {problem}
        </p>
      ) : null}
    </div>
  );
}

/* A list of repeated blocks with add, remove and move. */
export function ListField<T>({
  label,
  itemLabel,
  items,
  onChange,
  blank,
  children,
}: {
  label: string;
  itemLabel: string;
  items: T[];
  onChange: (items: T[]) => void;
  blank: () => T;
  children: (item: T, update: (item: T) => void, index: number) => ReactNode;
}) {
  const move = (index: number, by: number) => {
    const next = [...items];
    const [item] = next.splice(index, 1);
    next.splice(index + by, 0, item!);
    onChange(next);
  };
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 font-display text-2xl text-navy">{label}</legend>
      <ol className="grid gap-5">
        {items.map((item, index) => (
          <li key={index} className="min-w-0 rounded-md border border-rule bg-card p-4 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-x-5">
              <p className="font-semibold text-navy">
                {itemLabel} {index + 1}
              </p>
              <span className="flex gap-5">
                {index > 0 ? (
                  <button type="button" className={textLinkClass()} onClick={() => move(index, -1)}>
                    Move up
                  </button>
                ) : null}
                {index < items.length - 1 ? (
                  <button type="button" className={textLinkClass()} onClick={() => move(index, 1)}>
                    Move down
                  </button>
                ) : null}
                <button
                  type="button"
                  className={textLinkClass()}
                  onClick={() => onChange(items.filter((_, other) => other !== index))}
                >
                  Remove
                </button>
              </span>
            </div>
            <div className="grid gap-5">
              {children(
                item,
                (next) => onChange(items.map((old, other) => (other === index ? next : old))),
                index,
              )}
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        className={buttonClass("outline", "mt-4")}
        onClick={() => onChange([...items, blank()])}
      >
        Add {itemLabel.toLowerCase()}
      </button>
    </fieldset>
  );
}
