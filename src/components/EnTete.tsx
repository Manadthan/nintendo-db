import Link from "next/link";
import { BoutonCompte } from "./BoutonCompte";
import { BoutonHaut } from "./BoutonHaut";
import { BoutonTheme } from "./BoutonTheme";
import { Logo } from "./Logo";

/** Lien icône de la navigation : nom pour les lecteurs d'écran et en infobulle, page courante en couleur. */
function LienIcone({
  href,
  libelle,
  courant,
  children,
}: {
  href: string;
  libelle: string;
  courant: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={libelle}
      title={libelle}
      aria-current={courant ? "page" : undefined}
      className={`flex h-11 w-9 shrink-0 items-center justify-center rounded-full sm:w-11 ${
        courant ? "bg-accent-doux text-accent-fonce" : "text-texte-doux"
      }`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </Link>
  );
}

const URL_HUB =
  process.env.NEXT_PUBLIC_HUB_URL || "https://mon-site-sdlc.vercel.app/hub";

/**
 * En-tête des pages publiques (maquettes 1 et 2) : logo et nom du site, puis des icônes (SPEC v1.15, demande du
 * propriétaire : place pour l'icône de compte sur 375 px) : Hub, Catalogue, À propos, thème (US-08), compte (US-09).
 * Collé en haut de l'écran pendant le défilement, comme gamecartdb ; avec le bouton « Remonter en haut » (SPEC v1.34).
 * Sur ordinateur, le fond occupe toute la largeur et le contenu reste centré (SPEC v1.36).
 */
export function EnTete({ page }: { page?: "catalogue" | "a-propos" }) {
  return (
    <header className="sticky top-0 z-30 border-b border-bordure bg-carte">
      {/* Ordinateur : contenu centré, même largeur que le catalogue (SPEC v1.36). */}
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1 pr-1 pl-3 sm:pl-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 font-titre text-[17px] font-bold tracking-tight sm:gap-2 sm:text-[19px]"
        >
          <Logo />
          Nintendo DB
        </Link>
        <nav aria-label="Navigation principale" className="flex items-center">
          <a
            href={URL_HUB}
            aria-label="Hub des sites"
            title="Hub des sites"
            className="flex h-11 w-9 shrink-0 items-center justify-center rounded-full text-texte-doux sm:w-11"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5.5 9.5V20h13V9.5" />
            </svg>
          </a>
          {/* Fiches et 404 : « Catalogue » reste la page courante, comme dans la maquette de la fiche. */}
          <LienIcone href="/" libelle="Catalogue" courant={page !== "a-propos"}>
            <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
            <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
            <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
            <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
          </LienIcone>
          <LienIcone
            href="/a-propos"
            libelle="À propos"
            courant={page === "a-propos"}
          >
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 11v5.5" />
            <path d="M12 7.6v.1" strokeWidth="2.6" />
          </LienIcone>
          <BoutonTheme />
          <BoutonCompte />
        </nav>
      </div>
      <BoutonHaut />
    </header>
  );
}
