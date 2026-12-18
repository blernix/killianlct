"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, lienContact } from "@/content/site";
import { Bouton } from "./Bouton";

// Sous-menu des offres, réutilisé par le bureau et par le menu mobile.
const entreesOffres = [
  {
    href: "/services/site-vitrine",
    libelle: "Site vitrine",
    prix: "dès 500 €",
  },
  {
    href: "/services/boutique-en-ligne",
    libelle: "Boutique en ligne",
    prix: "dès 800 €",
  },
  {
    href: "/services/outil-en-ligne",
    libelle: "Outil en ligne",
    prix: "sur devis",
  },
  {
    href: "/services/agent-ia",
    libelle: "Agent IA",
    prix: "sur devis",
  },
];

export function Nav() {
  const chemin = usePathname() || "/";
  const [menuOuvert, setMenuOuvert] = useState(false);
  /* La barre s'efface quand on descend, revient dès qu'on remonte (tous
     écrans) ; elle reste visible en haut de page et menu ouvert. */
  const [masquee, setMasquee] = useState(false);
  const [offresOuvertes, setOffresOuvertes] = useState(false);
  const zoneOffres = useRef(null);
  const boutonOffres = useRef(null);
  const idSousMenu = useId();

  const fermer = () => setMenuOuvert(false);

  /* Sous-menu des offres : Échap et clic extérieur. Le survol est géré en CSS,
     l'état React sert au focus clavier et au tactile. */
  useEffect(() => {
    if (!offresOuvertes) return;

    const surEchap = (evenement) => {
      if (evenement.key === "Escape") {
        setOffresOuvertes(false);
        boutonOffres.current?.focus();
      }
    };
    const surClicExterieur = (evenement) => {
      if (zoneOffres.current && !zoneOffres.current.contains(evenement.target)) {
        setOffresOuvertes(false);
      }
    };

    document.addEventListener("keydown", surEchap);
    document.addEventListener("pointerdown", surClicExterieur);
    return () => {
      document.removeEventListener("keydown", surEchap);
      document.removeEventListener("pointerdown", surClicExterieur);
    };
  }, [offresOuvertes]);

  /* Focus clavier : le sous-menu doit être ouvert quand le focus entre dans la
     zone, et refermé quand il en sort — sans quoi `aria-expanded` mentirait
     pendant la navigation au Tab. */
  useEffect(() => {
    const zone = zoneOffres.current;
    if (!zone) return;

    const surEntree = () => setOffresOuvertes(true);
    const surSortie = (evenement) => {
      if (!zone.contains(evenement.relatedTarget)) setOffresOuvertes(false);
    };

    zone.addEventListener("focusin", surEntree);
    zone.addEventListener("focusout", surSortie);
    return () => {
      zone.removeEventListener("focusin", surEntree);
      zone.removeEventListener("focusout", surSortie);
    };
  }, []);

  /* Menu mobile : Échap, verrou de défilement. */
  useEffect(() => {
    if (!menuOuvert) return;
    const surEchap = (evenement) => {
      if (evenement.key === "Escape") setMenuOuvert(false);
    };
    document.addEventListener("keydown", surEchap);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", surEchap);
      document.body.style.overflow = "";
    };
  }, [menuOuvert]);

  const actif = (href) =>
    href === "/"
      ? chemin === "/"
      : chemin === href || chemin.startsWith(`${href}/`);

  const surUneOffre = chemin.startsWith("/services/");

  useEffect(() => {
    let dernier = window.scrollY;
    let enAttente = false;

    // Le menu ouvert doit toujours garder la barre visible : on ne cache jamais
    // la barre sous le doigt de quelqu'un qui vient de l'ouvrir.
    if (menuOuvert) setMasquee(false);

    const surDefilement = () => {
      if (enAttente) return;
      enAttente = true;
      requestAnimationFrame(() => {
        enAttente = false;
        const y = window.scrollY;
        const delta = y - dernier;
        dernier = y;

        if (menuOuvert) {
          setMasquee(false);
          return;
        }
        if (y < 160) {
          setMasquee(false);
          return;
        }
        if (delta > 10) {
          setMasquee(true);
          setOffresOuvertes(false);
        } else if (delta < -10) {
          setMasquee(false);
        }
      });
    };

    window.addEventListener("scroll", surDefilement, { passive: true });
    return () => window.removeEventListener("scroll", surDefilement);
  }, [menuOuvert]);

  return (
    <>
      <header className="nav" data-masquee={masquee ? "true" : "false"}>
        <div className="nav-in">
          <Link className="brand" href="/" aria-label={`${site.nom} — accueil`}>
            <img
              className="seal"
              src="/marque-kl.png"
              alt=""
              width="48"
              height="32"
            />
            <span className="brand-name">{site.nom}</span>
          </Link>

          <nav className="nav-links" aria-label="Navigation principale">
            <Link
              href="/realisations"
              aria-current={actif("/realisations") ? "page" : undefined}
            >
              Réalisations
            </Link>

            <div
              className="nav-deroulant"
              ref={zoneOffres}
              data-ouvert={offresOuvertes}
              onMouseEnter={() => setOffresOuvertes(true)}
              onMouseLeave={() => setOffresOuvertes(false)}
            >
              <button
                type="button"
                className="nav-deroulant-bouton"
                ref={boutonOffres}
                aria-expanded={offresOuvertes}
                aria-haspopup="true"
                aria-controls={idSousMenu}
                aria-current={surUneOffre ? "page" : undefined}
                onClick={() => setOffresOuvertes((ouvert) => !ouvert)}
              >
                Offres
                <svg
                  className="nav-chevron"
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <ul className="sous-menu" id={idSousMenu}>
                {entreesOffres.map((entree) => (
                  <li key={entree.href}>
                    <Link
                      href={entree.href}
                      onClick={() => setOffresOuvertes(false)}
                      aria-current={actif(entree.href) ? "page" : undefined}
                    >
                      <span>{entree.libelle}</span>
                      <em>{entree.prix}</em>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/#offres" onClick={() => setOffresOuvertes(false)}>
                    <span>Comparer les offres</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Le produit à côté des offres : c'est une autre porte, pas un
                service. Sans lui dans la barre, la page n'existait que pour
                qui descendait jusqu'au pied de page. */}
            <Link href="/ti-boutik" aria-current={actif("/ti-boutik") ? "page" : undefined}>
              Ti-Boutik
            </Link>

            <Link
              href="/app-gestion"
              aria-current={actif("/app-gestion") ? "page" : undefined}
            >
              Espace
            </Link>

            <Link
              href="/hebergement"
              aria-current={actif("/hebergement") ? "page" : undefined}
            >
              Hébergement
            </Link>

            <Link href="/a-propos" aria-current={actif("/a-propos") ? "page" : undefined}>
              À propos
            </Link>
          </nav>

          <Bouton href={lienContact()} variante="solid" className="btn-nav">
            Parler de mon projet
            <span className="btn-nav-fleche" aria-hidden="true">→</span>
          </Bouton>

          <button
            type="button"
            className="burger"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOuvert}
            aria-controls="menu-mobile"
            onClick={() => setMenuOuvert(true)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        className="menu"
        id="menu-mobile"
        data-ouvert={menuOuvert}
        data-masque-flottant={menuOuvert ? "menu" : undefined}
        aria-hidden={!menuOuvert}
      >
        <div className="menu-top">
          <span className="brand">
            <img
              className="seal"
              src="/marque-kl.png"
              alt=""
              width="48"
              height="32"
            />
            <span className="brand-name">{site.nom}</span>
          </span>
          <button
            type="button"
            className="closer"
            aria-label="Fermer le menu"
            onClick={() => setMenuOuvert(false)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="menu-links" aria-label="Navigation mobile">
          <Link href="/realisations" onClick={fermer}>
            Réalisations
          </Link>

          {/* Les trois offres sont visibles directement, sans accordéon. */}
          <div className="menu-bloc">
            <Link href="/#offres" onClick={fermer} className="menu-bloc-titre">
              Offres
            </Link>
            <ul className="menu-sous">
              {entreesOffres.map((entree) => (
                <li key={entree.href}>
                  <Link href={entree.href} onClick={fermer}>
                    <span>{entree.libelle}</span>
                    <em>{entree.prix}</em>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#offres" onClick={fermer}>
                  <span>Comparer les offres</span>
                </Link>
              </li>
            </ul>
          </div>

          <Link href="/ti-boutik" onClick={fermer}>
            Ti-Boutik
          </Link>

          <Link href="/app-gestion" onClick={fermer}>
            Espace de gestion
          </Link>

          <Link href="/hebergement" onClick={fermer}>
            Hébergement
          </Link>

          <Link href="/a-propos" onClick={fermer}>
            À propos
          </Link>
          <Link href="/blog" onClick={fermer}>
            Journal
          </Link>
        </nav>

        <div className="menu-cta">
          <Bouton href={lienContact()} variante="solid" className="btn-nav btn-nav--menu">
            Parler de mon projet
            <span className="btn-nav-fleche" aria-hidden="true">→</span>
          </Bouton>
        </div>

        <div className="menu-foot">
          <div className="menu-foot-icones">
            <a
              href={`mailto:${site.email}`}
              aria-label={`Écrire à ${site.email}`}
              title={site.email}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
              </svg>
            </a>
            <a
              href={site.telephoneHref}
              aria-label={`Appeler le ${site.telephone}`}
              title={site.telephone}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a12 12 0 006 6L16 14l5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 011-2z" />
              </svg>
            </a>
            <a
              href={site.whatsappLien}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${site.whatsappNumero}`}
              title={`WhatsApp ${site.whatsappNumero}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M21 12a9 9 0 01-13.4 7.9L3 21l1.2-4.4A9 9 0 1121 12z" />
              </svg>
            </a>
          </div>
          <span>{site.lieu}</span>
        </div>
      </div>
    </>
  );
}
