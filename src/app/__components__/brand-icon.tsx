import { siDevdotto, siGithub, siYoutube } from "simple-icons";

export type Brand = "github" | "linkedin" | "devto" | "youtube";

const paths: Record<Exclude<Brand, "linkedin">, string> = {
  github: siGithub.path,
  devto: siDevdotto.path,
  youtube: siYoutube.path,
};

/** Ícones de marca: simple-icons; o LinkedIn não está no pacote, então é desenhado aqui. */
export default function BrandIcon({ brand, size = 18 }: { brand: Brand; size?: number }) {
  if (brand === "linkedin") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" fillRule="evenodd">
        <path d="M5 1h14a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V5a4 4 0 0 1 4-4zM8.7 7.2a1.7 1.7 0 1 1-3.4 0 1.7 1.7 0 0 1 3.4 0zM5.5 10h3v8.5h-3zM10.5 10h2.9v1.2c.5-.8 1.5-1.5 3-1.5 2.6 0 3.1 1.7 3.1 3.9v4.9h-3v-4.3c0-1-.1-2.2-1.4-2.2-1.4 0-1.6 1-1.6 2.1v4.4h-3z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={paths[brand]} />
    </svg>
  );
}
