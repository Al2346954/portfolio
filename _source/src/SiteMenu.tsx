// The site's menu: the sections of the home page, shown on every page.
// On the home page it is the design system's JumpLinks. On other pages the links lead to another page, so they are TextLinks.
import { JumpLinks, TextLink } from "@ds";

const items = [
  { href: "#work", label: "Work" },
  { href: "#speaking", label: "Speaking" },
  { href: "#contact", label: "Contact" },
];

export function SiteMenu({ home }: { home: string }) {
  if (home === "") return <JumpLinks label="Site" links={items} />;
  return (
    <nav aria-label="Site" className="site-menu">
      {items.map((item) => (
        <TextLink key={item.href} href={home + item.href}>
          {item.label}
        </TextLink>
      ))}
    </nav>
  );
}
