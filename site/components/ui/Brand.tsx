import Image from "next/image";

export function Brand({ large = false }: { large?: boolean }) {
  return <span className={`royal-brand ${large ? "royal-brand-large" : ""}`}>
    <Image src="/brand/royal-crest.svg" alt="" width={48} height={61} />
    <span><span className="royal-wordmark">ROYAL</span>{" "}<span className="royal-imports">IMPORTS</span></span>
  </span>;
}
