import { notFound } from "next/navigation";

/** Endereços desconhecidos caem aqui para usar o not-found.tsx no idioma certo. */
export default function UnknownPage() {
  notFound();
}
