import Image from 'next/image';
import React from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen">
      <section className="bg-[#19A5BE] p-10 hidden w-1/2 items-center justify-center lg:flex xl:w-2/5">
        <div className="flex max-h-[800px] max-w-[430px] flex-col  justify-center space-y-12">
          <div className="flex items-center">
            <Image
              src="/assets/images/zetacave.png"
              alt="logo"
              width={160}
              height={82}
              className="h-auto"
            />
            <h1 className="text-[50px] font-bold text-[#eef7f8f1]">Zetacave</h1>
          </div>
          <div className="space-y-5 text-white">
            <h1 className="h1">Manage your file the base way</h1>
            <p className="body-1">
              This is a place where you can store all your documents
            </p>
          </div>

          <Image
            src="/assets/images/files.png"
            alt="files"
            width={342}
            height={342}
            className="transition-all hover:scale-105 hover:rotate-2"
          />
        </div>
      </section>

      <section className="flex flex-col flex-1 items-center bg-white p-4 py-10 lg:justify-center lg:p-10 lg:py-0">
        <div className="mb-16 lg:hidden">
          <Image
            src="/assets/icons/logo-full-brand.svg"
            alt="logo"
            width={224}
            height={82}
            className="h-autow-[200px] lg:w-[240px]"
          />
        </div>
        {children}
      </section>
    </div>
  );
};

export default Layout;
