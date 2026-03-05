import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Vivid Health home">
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M8 8L20 32L26 20L20 8H8Z" fill="#2C5F6E" />
        <path d="M20 8L26 20L32 8H20Z" fill="#B83280" />
        <path d="M26 20L20 32L32 8L26 20Z" fill="#2C5F6E" opacity="0.8" />
      </svg>
      <span className="font-heading text-lg font-bold tracking-tight">
        <span className="text-gray-900">VIVID</span>{" "}
        <span className="text-gray-600 font-normal">HEALTH</span>
      </span>
    </Link>
  );
}
