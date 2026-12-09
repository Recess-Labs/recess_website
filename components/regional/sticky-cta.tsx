"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { BOOK_HREF, BOOK_LABEL } from "@/lib/region-content"

const HIDDEN_ON = ["/get-started", "/confirm-champion", "/nps"]

function isBlogPost(pathname: string) {
  return /^\/blog\/[^/]+\/?$/.test(pathname)
}

export function GlobalStickyCta() {
  const pathname = usePathname() ?? "/"
  if (isBlogPost(pathname)) return null
  if (HIDDEN_ON.some((path) => pathname === path || pathname.startsWith(`${path}/`))) return null
  return <StickyCta />
}

export function StickyCta({ label = BOOK_LABEL, href = BOOK_HREF }: { label?: string; href?: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 900
      setShow(window.scrollY > 500 && !nearEnd)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border/50 bg-background/95 p-3 backdrop-blur transition-transform duration-300 md:p-4 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <Link
        href={href}
        tabIndex={show ? 0 : -1}
        className="mx-auto flex h-12 w-full max-w-md items-center justify-center gap-2 rounded-full bg-foreground font-serif font-semibold text-primary-foreground"
      >
        {label}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  )
}
