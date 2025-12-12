import Link from "next/link"
import Image from "next/image"

export default function Logo() {
  return (
    <Link aria-label="Home" href="/">
      <Image
        src="/icons/logo.svg"
        alt="Protocol"
        className="h-6 w-auto"
        width={100}
        height={24}
      />
    </Link>
  )
}
