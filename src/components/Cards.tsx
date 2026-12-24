/**
 * Links with a picture on top, for the pages that send people somewhere.
 *
 *   <Cards>
 *     <Card to="/docs/enroll" shot="device-6-link" title="Enrol it">Run one command.</Card>
 *   </Cards>
 */
import React, { type ReactNode } from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";

import { useShot } from "./Shot";
import s from "./Cards.module.css";

export function Cards({ children }: { children: ReactNode }): ReactNode {
  return <div className={s.cards}>{children}</div>;
}

function ShotCover({ name }: { name: string }): ReactNode {
  return <img src={useBaseUrl(useShot(name).src)} alt="" loading="lazy" />;
}

function ImageCover({ src }: { src: string }): ReactNode {
  return <img src={useBaseUrl(src)} alt="" loading="lazy" />;
}

type CardProps = { to: string; title: string; shot?: string; img?: string; children?: ReactNode };

export function Card({ to, title, shot, img, children }: CardProps): ReactNode {
  return (
    <Link className={s.card} to={to}>
      {(shot || img) && (
        <span className={s.cover}>{shot ? <ShotCover name={shot} /> : <ImageCover src={img!} />}</span>
      )}
      <span className={s.body}>
        <strong>{title}</strong>
        {children && <span>{children}</span>}
      </span>
    </Link>
  );
}
