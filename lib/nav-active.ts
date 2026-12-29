/** Match header nav hrefs to the current route (and home-page hash sections). */
export function isNavHrefActive(
  pathname: string,
  href: string,
  hash = "",
): boolean {
  const [pathPart, fragment] = href.split("#");
  const base = pathPart || "/";

  if (fragment) {
    const onHome = pathname === "/";
    return onHome && hash === `#${fragment}`;
  }

  if (base === "/") {
    return pathname === "/";
  }

  return pathname === base || pathname.startsWith(`${base}/`);
}

export function desktopNavLinkClass(pathname: string, href: string, hash = ""): string {
  const active = isNavHrefActive(pathname, href, hash);
  return `nav-link nav-link--light${active ? " nav-link--active" : ""}`;
}

export function mobileNavLinkClass(pathname: string, href: string, hash = ""): string {
  const active = isNavHrefActive(pathname, href, hash);
  return `nav-link-mobile rounded-lg px-3 py-2.5 text-sm font-medium transition-[background-color,color,transform] duration-300 ${
    active
      ? "bg-gold-light/90 font-semibold text-olive-dark"
      : "text-ink hover:bg-cream hover:text-olive-dark"
  }`;
}
