import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { EnTete } from "@/components/EnTete";
import { SynchronisationClz } from "@/components/SynchronisationClz";
import { PAGE_CONNEXION } from "@/lib/auth/routes";
import { chargerCatalogueClz, chargerPossessionsJeux } from "@/lib/profil/clz";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Synchroniser avec CLZ · Nintendo DB",
  robots: { index: false, follow: false },
};

/** Synchronisation d'une collection depuis un export CLZ (US-34), réservée au compte connecté. */
export default async function PageProfilClz() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(PAGE_CONNEXION);

  const [jeux, possessions] = await Promise.all([
    chargerCatalogueClz(),
    chargerPossessionsJeux(supabase),
  ]);

  return (
    <>
      <EnTete />
      <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 pt-4 pb-10">
        <Link
          href="/profil"
          className="inline-flex min-h-11 w-fit items-center gap-1 text-sm font-semibold text-accent"
        >
          <span aria-hidden="true">‹</span> Mon profil
        </Link>
        <SynchronisationClz jeux={jeux} possessionsInitiales={possessions} />
      </main>
    </>
  );
}
