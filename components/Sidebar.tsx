'use client';
import { navItems } from '@/constants';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

interface Props {
  fullName: string;
  avatar: string;
  email: string;
}

const Sidebar = ({ fullName, email, avatar }: Props) => {
  const pathname = usePathname();
  return (
    <aside className="sidebar">
      <Link href="/">
        <Image
          src="/assets/images/zetacave-full.png"
          width={300}
          height={50}
          alt="logo"
          className="hidden h-auto lg:block"
        />

        <Image
          src="/assets/images/zetacave.png"
          width={60}
          height={60}
          alt="logo"
          className="lg:hidden"
        />
      </Link>

      <nav className="sidebar-nav">
        <ul className="flex flex-1 flex-col gap-6">
          {navItems.map(({ url, icon, name }) => {
            return (
              <Link href={url} key={name} className="lg:w-full">
                <li
                  className={cn(
                    'sidebar-nav-item',
                    pathname === url && 'shad-active'
                  )}
                >
                  <Image
                    src={icon}
                    alt={name}
                    width={24}
                    height={24}
                    className={cn(
                      'nav-icon',
                      pathname === url && 'nav-icon-active'
                    )}
                  />
                  <p className="hidden lg:block">{name}</p>
                </li>
              </Link>
            );
          })}
        </ul>
      </nav>
      {/* <Image
        className=""
        src="/assets/images/files.png"
        height={218}
        width={206}
        alt="logo"
      /> */}

      <div className="sidebar-user-info">
        <Image
          src={avatar}
          alt="avatar"
          width={44}
          height={44}
          className="sidebar-user-avatar"
        />

        <div className="hidden lg:block">
          <p className="subtitle-2 capitalize">{fullName}</p>
          <p className="caption">{email}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
