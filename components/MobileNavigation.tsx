'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { navItems } from '@/constants';
import { cn } from '@/lib/utils';
import { Separator } from '@radix-ui/react-separator';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import FileUploader from './FileUploader';
import { signOutUser } from '@/lib/actions/user.action';

interface Props {
  $id: string;
  accountId: string;
  fullName: string;
  email: string;
  avatar: string;
}

const MobileNavigation = ({
  $id: ownerId,
  email,
  fullName,
  accountId,
  avatar,
}: Props) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="mobile-header">
      <Image
        src="/assets/icons/logo-full-brand.svg"
        alt="logo"
        width={120}
        height={52}
        className="h-auto"
      />
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger>
          <Image
            src="/assets/icons/menu.svg"
            alt="menu"
            width={30}
            height={30}
          />
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>
              <div className="header-user">
                <Image
                  src={avatar}
                  alt="avatar"
                  width={44}
                  height={44}
                  className="header-user-avatar"
                />
                <div className="sm:hidden lg:block">
                  <p className="subtitle-2 capitalize text-start">{fullName}</p>
                  <div className="caption">{email}</div>
                </div>
              </div>
              <Separator className="mb-4 bg-light-200/20" />
            </SheetTitle>

            <nav className="mobile-nav">
              <ul className="flex flex-1 flex-col gap-6">
                {navItems.map(({ url, icon, name }) => {
                  return (
                    <Link href={url} key={name} className="lg:w-full">
                      <li
                        className={cn(
                          'mobile-nav-item',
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
                        <p>{name}</p>
                      </li>
                    </Link>
                  );
                })}
              </ul>
            </nav>
          </SheetHeader>

          <Separator className="my-5 bg-light-200/20" />

          <div className="flex flex-col justify-between gap-5">
            <FileUploader accountId={accountId} ownerId={ownerId} />
            <Button
              className="mobile-sign-out-button"
              type="submit"
              onClick={async () => await signOutUser()}
            >
              <Image
                src="/assets/icons/logout.svg"
                width={24}
                height={24}
                alt="logo"
              />
              <p>Logout</p>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default MobileNavigation;
