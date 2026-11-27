"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, site, lienContact } from "@/content/site";
import { Bouton } from "./Bouton";

// Navigation : barre fixe en haut, menu plein écran sur mobile.
// Le menu est rendu dans le HTML (pas monté à la volée) : il reste accessible
// sans JavaScript côté client, seul le déplacement est animé.
export function Nav() {
  const chemin = usePathname() || "/";
  const [ouvert, setOuvert] = useState(false);

  /* Fermer au clic sur un lien : le menu ne doit pas rester ouvert après la
     navigation. Pas d'effet sur le chemin (un effet qui remet l'état à zéro
     provoque un rendu en cascade, et React le signale à raison). */
  const fermer = () => setOuvert(false);

  useEffect(() => {
    if (!ouvert) return;
    const surEchap = (evenement) => {
      if (evenement.key === "Escape") setOuvert(false);
    };
    document.addEventListener("keydown", surEchap);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", surEchap);
      document.body.style.overflow = "";
    };
  }, [ouvert]);

  const actif = (href) =>
    href === "/"
      ? chemin === "/"
      : chemin === href || chemin.startsWith(`${href}/`);

  return (
    <>
      <header className="nav">
        <div className="nav-in">
          <Link className="brand" href="/" aria-label={`${site.nom} — accueil`}>
            <span className="seal" aria-hidden="true">
              kl
            </span>
            <span className="brand-name">{site.nom}</span>
          </Link>

          <nav className="nav-links" aria-label="Navigation principale">
            {navigation.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                aria-current={actif(lien.href) ? "page" : undefined}
              >
                {lien.label}
              </Link>
            ))}
          </nav>

          <Bouton href={lienContact()} variante="solid">
            Parler de mon site
          </Bouton>

          <button
            type="button"
            className="burger"
            aria-label="Ouvrir le menu"
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            onClick={() => setOuvert(true)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="menu" id="menu-mobile" data-ouvert={ouvert} aria-hidden={!ouvert}>
        <div className="menu-top">
          <span className="brand">
            <span className="seal" aria-hidden="true">
              kl
            </span>
            <span className="brand-name">{site.nom}</span>
          </span>
          <button
            type="button"
            className="closer"
            aria-label="Fermer le menu"
            onClick={() => setOuvert(false)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="menu-links" aria-label="Navigation mobile">
          {navigation.map((lien) => (
            <Link key={lien.href} href={lien.href} onClick={fermer}>
              {lien.label}
            </Link>
          ))}
          <Link href="/blog" onClick={fermer}>
            Journal
          </Link>
        </nav>

        <div className="menu-foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.telephoneHref}>{site.telephone}</a>
          <span>{site.lieu}</span>
        </div>
      </div>
    </>
  );
}
