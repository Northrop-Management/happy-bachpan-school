import Link from "next/link";
import { mainNav } from "@/data/navigation";
import { footerContent } from "@/data/footer";

const exploreLinks = mainNav.filter((item) => !item.children);

export function FooterLinks() {
  return (
    <div>
      <h2 className="font-heading text-lg font-semibold text-white">{footerContent.columns.explore}</h2>
      <ul className="mt-4 space-y-2">
        {exploreLinks.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-white/80 hover:text-sun">
              {item.label}
            </Link>
          </li>
        ))}
        <li>
          <Link href={footerContent.privacy.href} className="text-sm text-white/80 hover:text-sun">
            {footerContent.privacy.label}
          </Link>
        </li>
      </ul>
    </div>
  );
}
