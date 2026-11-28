import React from "react";
import NavTabs from "./NavTabs";
import { RESUME_URL } from "@/lib/site";

interface Link {
  title: string;
  path: string;
}

interface MobileMenuProps {
  links: Link[];
}

const MobileMenu: React.FC<MobileMenuProps> = ({ links }) => {
  return (
    <ul className="flex flex-col p-4 md:p-0 md:flex-col md:space-x-8 mt-2">
      {links.map((link, index) => (
        <li key={index}>
          <NavTabs href={link.path} title={link.title} />
        </li>
      ))}
      <li>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block pl-3 pr-4 font-semibold text-zinc-900 hover:text-orange-600"
        >
          Resume
        </a>
      </li>
    </ul>
  );
};
export default MobileMenu;
