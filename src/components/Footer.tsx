import Image from "next/image";
import Link from "next/link";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/goldheartconstruction",
    icon: "M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/goldheartconstruction",
    icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    name: "Google reviews",
    href: "https://share.google/sZb24ec9clauTfrXr",
    icon: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
  },
];

const pages = [
  { name: "Services", href: "/#services" },
  { name: "Service area", href: "/#area" },
  { name: "About", href: "/#about" },
  { name: "Get a free quote", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/images/logo-icon.png" alt="" width={40} height={40} className="h-9 w-9" />
            <span className="font-semibold text-plaster" style={{ fontVariationSettings: '"wdth" 118' }}>
              Gold Heart Construction
            </span>
          </Link>
          <p className="mt-5 max-w-[34ch] text-sand">
            Remodeling in Palm Beach County since 2014. Based in West Palm Beach.
          </p>
          <a href="mailto:info@goldheartconstruction.com" className="link-quiet mt-5 inline-block">
            info@goldheartconstruction.com
          </a>
          <p className="mt-2 text-sm text-dust">Monday to Friday, 9am to 5pm</p>
        </div>

        <nav className="md:col-span-3 md:col-start-7" aria-label="Footer">
          <ul className="space-y-3">
            {pages.map((page) => (
              <li key={page.name}>
                <Link href={page.href} className="text-sand transition-colors hover:text-plaster">
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-3 md:col-span-3 md:justify-end">
          {socials.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-11 w-11 items-center justify-center border border-rule text-sand transition-colors hover:border-copper hover:text-copper"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={social.icon} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="shell border-t border-rule py-6 text-sm text-dust">
        &copy; {new Date().getFullYear()} Gold Heart Construction
      </div>
    </footer>
  );
}
