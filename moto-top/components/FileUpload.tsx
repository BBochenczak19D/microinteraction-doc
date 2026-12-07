import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpTrayIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { a11y } from "@/content/a11y.de";
import styles from "./FileUpload.module.css";

export type Photo = { file: File; url: string };

type Props = {
  title: string;
  subtitle: string;
  max: number;
  accept: string;
  photos: Photo[];
  onChange: (photos: Photo[]) => void;
};

/** File Upload z DS: obszar „Fotos hochladen” (klik, Enter/Spacja albo przeciągnięcie) + miniatury. */
export function FileUpload({ title, subtitle, max, accept, photos, onChange }: Props) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const accepted = accept.split(",").map((s) => s.trim());

  const add = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files)
      .filter((f) => accepted.includes(f.type))
      .map((file) => ({ file, url: URL.createObjectURL(file) }));
    onChange([...photos, ...next].slice(0, max));
    if (inputRef.current) inputRef.current.value = "";
  };

  const remove = (index: number) => {
    URL.revokeObjectURL(photos[index].url);
    onChange(photos.filter((_, i) => i !== index));
  };

  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  const full = photos.length >= max;

  return (
    <div className={styles.upload}>
      <label
        htmlFor={id}
        className={[styles.drop, dragging && styles.dragging, full && styles.full].filter(Boolean).join(" ")}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add(e.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          multiple
          accept={accept}
          disabled={full}
          className={styles.input}
          aria-describedby={`${id}-sub`}
          onChange={(e) => add(e.target.files)}
        />
        <ArrowUpTrayIcon aria-hidden="true" width={28} height={28} className={styles.icon} />
        <span className={styles.title}>{title}</span>
        <span id={`${id}-sub`} className={styles.subtitle}>
          {subtitle}
        </span>
      </label>

      {photos.length > 0 && (
        <ul className={styles.thumbs}>
          {photos.map((p, i) => (
            <li key={p.url} className={styles.thumb}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt={p.file.name} />
              <button
                type="button"
                className={styles.remove}
                aria-label={a11y.removePhoto(p.file.name)}
                onClick={() => remove(i)}
              >
                <XMarkIcon aria-hidden="true" width={20} height={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
