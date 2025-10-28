"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);    
  const [helpOpen, setHelpOpen] = useState(false);  

  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
    setHelpOpen(false);
  }, [pathname]);

  const baseItem =
    "px-5 py-2 rounded-lg font-medium transition-colors text-[16px] max-[1300px]:text-[14px] max-[1300px]:px-4 max-[1300px]:py-2";
  const item = baseItem + " text-white/85 hover:text-white hover:bg-white/5";
  const itemActive =
    baseItem + " text-[#18bfa5] bg-white/10 ring-1 ring-white/10";

  const active = (href) => (pathname === href ? itemActive : item);

  return (
    <header className="z-50 fixed left-0 right-0">
   
      <div
        className="
          mx-auto flex h-20 items-center justify-between
          max-w-7xl w-[75%] border-b border-[#18bfa5] rounded-[0_0_35px_0]
          max-[1300px]:w-[86%] max-[1300px]:h-[72px]
          max-[800px]:w-[92%]
        "
      >
        <Link href="/" className="inline-flex items-center gap-3">
          <img
            src="/img/wisefin-logo.webp"
            alt="WISE Financial Advisors"
            className="h-[40px] w-auto max-[1300px]:h-[34px]"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <Link href="/" className={active("/")}>Home</Link>
          <Link href="/about" className={active("/about")}>About</Link>

          <div className="relative group">
            <Link href="/service" className={active("/service")}>
              Service <i className="fa-solid fa-angle-down ml-1 text-[#18bfa5]" />
            </Link>
            <div className="absolute hidden group-hover:block bg-[#18bfa5] shadow-md rounded-md mt-2 z-50">
              <div className="pb-5 bg-[#122f28]"></div>
                <ul className="py-2 w-64">
                  <li>
                    <Link
                      href="/retirement-planner-melbourne"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      Retirement Planner
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/property-investment-advisor-melbourne"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      Property Investment Advisor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/smsf-advisor-melbourne"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      SMSF Advisor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/private-wealth-advisor-melbourne"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      Private Wealth Advisor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/personal-insurance-advisor-melbourne"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      Personal Insurance Advisor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/superannuation-advisor-melbourne"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      Superannuation
                    </Link>
                  </li>
                </ul>
              <div className="pt-5 bg-[#122f28]"></div>              
            </div>
          </div>

          <div className="relative group">
            <Link href="/who-we-help" className={active("/who-we-help")}>
              Who We Help <i className="fa-solid fa-angle-down ml-1 text-[#18bfa5]" />
            </Link>
            <div className="absolute hidden group-hover:block bg-[#18bfa5] shadow-md rounded-md mt-2 z-50">
              <div className="pb-5 bg-[#122f28]"></div> 
                <ul className="py-2 w-64">
                  <li>
                    <Link
                      href="/financial-advice-for-everyday-families"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      Everyday Families
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/financial-advice-for-high-earners"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      High Earners
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/financial-advice-for-seniors"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      Seniors
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/financial-advice-for-small-business-owners"
                      className="block px-4 py-2 text-[#16332e] hover:text-white hover:bg-[#122f28]"
                    >
                      Small Business
                    </Link>
                  </li>
                </ul>
              <div className="pt-5 bg-[#122f28]"></div> 
            </div>
          </div>

          <Link href="/blog" className={item}>Blog</Link>
          <Link href="/contact" className={item}>Contact Us</Link>
        </nav>

        <Link
          href="/appointment"
          className="
            hidden lg:inline-flex bg-[#18bfa5] text-white/85 rounded-[0_0_35px_0]
            px-8 py-7 font-semibold shadow-md hover:bg-[#56c9b4] transition
            max-[1320px]:px-6 max-[1320px]:py-5
          "
        >
          Make Appointment
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-3 rounded-md text-white/85 hover:text-white hover:bg-white/10"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <i className="ri-menu-line text-2xl" />
        </button>
      </div>

      <button
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className={[
          "fixed inset-0 bg-black/40 transition-opacity md:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      />

      <aside
        className={[
          "fixed left-0 top-0 h-full w-full bg-[rgba(22,51,46,.9)] md:hidden",
          "transition-transform duration-200 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div
          className={[
            "fixed left-0 top-0 h-full w-[80%] max-w-[360px] bg-[#18bfa5] md:hidden",
            "transition-transform duration-700 ease-in-out",
            open ? "translate-x-0" : "-translate-x-full",
          ].join(" ")}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Panel"
        >
          <div className="flex items-center justify-between bg-[#18bfa5] px-2 py-4">
            <h2 className="text-[#0E3C38] text-lg font-semibold"></h2>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="p-2 text-[#0E3C38] border border-[#0E3C38]"
            >
              <i className="ri-close-line text-2xl" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto bg-[#18bfa5] ">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block px-5 py-3 border-b border-[#0E3C38]/20 "
            >
              Home
            </Link>

            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="block px-5 py-3 border-b border-[#0E3C38]/20"
            >
              About
            </Link>

            <div className="border-b border-[#0E3C38]/20">
              <div className="flex items-center justify-between py-3 px-2">
                <Link
                  href="/service"
                  onClick={() => setOpen(false)}
                  className="text-[#16332e] hover:text-white hover:bg-[#122f28] px-3 py-2 rounded-md flex-1 transition-colors"
                >
                  Service
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation(); 
                    setSvcOpen((s) => !s);
                  }}
                  className="p-2 text-[#122f28] hover:text-white hover:bg-[#122f28] border  rounded-md transition-colors"
                  aria-expanded={svcOpen}
                  aria-controls="mobile-service-menu"
                >
                  <i className={`fa-solid fa-angle-${svcOpen ? "up" : "down"}`} />
                </button>
              </div>

              {svcOpen && (
                <ul id="mobile-service-menu" className="mt-1 space-y-1 px-3 pb-2">
                  <li>
                    <Link
                      href="/retirement-planner-melbourne"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      Retirement Planner
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/property-investment-advisor-melbourne"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      Property Investment Advisor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/smsf-advisor-melbourne"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      SMSF Advisor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/private-wealth-advisor-melbourne"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      Private Wealth Advisor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/personal-insurance-advisor-melbourne"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      Personal Insurance Advisor
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/superannuation-advisor-melbourne"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      Superannuation
                    </Link>
                  </li>
                </ul>
              )}
            </div>


            <div className="border-b border-[#0E3C38]/20">
              <div className="flex items-center justify-between py-3 px-2">
                <Link
                  href="/who-we-help"
                  onClick={() => setOpen(false)}
                  className="text-[#16332e] hover:text-white hover:bg-[#122f28] px-3 py-2 rounded-md flex-1 transition-colors"
                >
                  Who We Help
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation(); 
                    setHelpOpen((s) => !s);
                  }}
                  className="p-2 text-[#122f28] hover:text-white hover:bg-[#122f28] border  rounded-md transition-colors"
                  aria-expanded={helpOpen}
                  aria-controls="mobile-service-menu"
                >
                  <i className={`fa-solid fa-angle-${helpOpen ? "up" : "down"}`} />
                </button>
              </div>

              {helpOpen && (
                <ul id="mobile-service-menu" className="mt-1 space-y-1 px-3 pb-2">
                  <li>
                    <Link
                      href="/financial-advice-for-everyday-families"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      Everyday Families
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/financial-advice-for-high-earners"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      High Earners
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/financial-advice-for-seniors"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                     Seniors
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/financial-advice-for-small-business-owners"
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 rounded text-[#16332e] hover:bg-[#122f28] hover:text-white"
                    >
                      Small Business
                    </Link>
                  </li>
                </ul>
              )}
            </div>
            <Link
              href="/blog"
              onClick={() => setOpen(false)}
              className="block px-5 py-3 border-b border-[#0E3C38]/20"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block px-5 py-3 border-b border-[#0E3C38]/20"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      </aside>
    </header>
  );
}
