'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ActiveLink = ({ href, children }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <li>
      <Link
        href={href}
        className={isActive ? 'text-primary font-semibold' : 'text-base-content'}
      >
        {children}
      </Link>
    </li>
  );
};

export default ActiveLink;
