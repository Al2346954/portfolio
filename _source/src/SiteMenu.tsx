// The site's menu: the sections of the home page, shown on every page.
// It uses the design system's JumpLinks, since the system has no menu component.
import { JumpLinks } from "@ds";

export function SiteMenu({ home }: { home: string }) {
  return (
    <JumpLinks
      label="Site"
      links={[
        { href: `${home}#work`, label: "Work" },
        { href: `${home}#speaking`, label: "Speaking" },
        { href: `${home}#contact`, label: "Contact" },
      ]}
    />
  );
}
