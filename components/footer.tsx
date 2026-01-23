import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="font-serif text-xl tracking-tight">
            Elena Voss
          </Link>

          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="#about" className="hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="#services" className="hover:text-foreground transition-colors">
              Services
            </Link>
            <Link href="#portfolio" className="hover:text-foreground transition-colors">
              Portfolio
            </Link>
            <Link href="/book" className="hover:text-foreground transition-colors">
              Book
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">
            © {currentYear} Elena Voss Photography
          </p>
        </div>
      </div>
    </footer>
  )
}
