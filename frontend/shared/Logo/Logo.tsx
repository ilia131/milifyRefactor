import Image from "next/image";

export default function Logo({ size = 24, decorative = false }: { size?: number; decorative?: boolean }) {
  return <Image src="/Icons/milify.png" alt={decorative ? "" : "Milify"} width={size} height={size} />;
}
