// The site's menu: the sections of the home page, behind the design system's Menu, on every page.
import { Menu } from "@ds";

const items = [
  { href: "#work", label: "Work" },
  { href: "#speaking", label: "Speaking" },
  { href: "#contact", label: "Contact" },
];

export function SiteMenu({ home }: { home: string }) {
  return <Menu items={items.map((item) => ({ href: home + item.href, label: item.label }))} />;
}
