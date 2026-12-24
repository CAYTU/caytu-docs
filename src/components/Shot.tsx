/**
 * A screen with numbered markers on it.
 *
 *   <Shot name="device-1-identity" alt="Step 1 of the form">
 *
 *   1. Give it a name.
 *   2. Choose **IoT Device**.
 *
 *   </Shot>
 *
 * The list under the picture explains marker 1, 2, 3. Where the markers sit is
 * in src/data/shots.json, as percentages of the picture, so they stay put at
 * any size. A page in French gets the French screen, or the English one when
 * there is none. Click a picture to read it full size, markers included.
 *
 * Pick markers with `use`, for a picture that serves two steps: use={[2, 3]}.
 */
import React, { useRef, type CSSProperties, type ReactNode } from "react";
import { translate } from "@docusaurus/Translate";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

import shots from "@site/src/data/shots.json";
import s from "./Shot.module.css";

type Entry = { src: string; w: number; h: number; marks: number[][] };
const SHOTS = shots as unknown as Record<string, Record<string, Entry>>;

export function useShot(name: string): Entry {
  const { i18n } = useDocusaurusContext();
  const entry = SHOTS[i18n.currentLocale]?.[name] ?? SHOTS.en[name];
  if (!entry) {
    throw new Error(`Shot "${name}" is not in src/data/shots.json`);
  }
  return entry;
}

function Picture({ entry, alt, marks }: { entry: Entry; alt: string; marks: number[][] }): ReactNode {
  return (
    <span className={s.picture}>
      <img src={useBaseUrl(entry.src)} alt={alt} width={entry.w} height={entry.h} loading="lazy" />
      {marks.map(([x, y, w, h], i) => (
        <span
          key={i}
          className={s.box}
          style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` } as CSSProperties}
          aria-hidden
        >
          <span className={s.pin + (x < 3 ? " " + s.pinInside : "")}>{i + 1}</span>
        </span>
      ))}
    </span>
  );
}

type Props = {
  name: string;
  alt: string;
  use?: number[];
  /** Portrait pictures and small dialogs read better narrow. */
  size?: "small";
  children?: ReactNode;
};

export default function Shot({ name, alt, use, size, children }: Props): ReactNode {
  const entry = useShot(name);
  const dialog = useRef<HTMLDialogElement>(null);
  const marks = use ? use.map((n) => entry.marks[n - 1]).filter(Boolean) : children ? entry.marks : [];
  const enlarge = translate({ id: "shot.enlarge", message: "Enlarge the picture" });

  return (
    <figure className={s.shot + (size === "small" ? " " + s.small : "")}>
      <button type="button" className={s.open} onClick={() => dialog.current?.showModal()} title={enlarge} aria-label={`${enlarge}: ${alt}`}>
        <Picture entry={entry} alt={alt} marks={marks} />
      </button>
      {children && <figcaption className={s.legend}>{children}</figcaption>}
      <dialog ref={dialog} className={s.dialog} onClick={() => dialog.current?.close()} aria-label={alt}>
        <Picture entry={entry} alt="" marks={marks} />
        <button type="button" className={s.close} aria-label={translate({ id: "shot.close", message: "Close" })}>
          &times;
        </button>
      </dialog>
    </figure>
  );
}
