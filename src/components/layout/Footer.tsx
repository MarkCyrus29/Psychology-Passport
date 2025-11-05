import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const LEGALLINKS = [
    {
      href: "/privacy-policy",
      label: "Privacy Policy",
    },
    {
      href: "/code-of-ethics",
      label: "Code of Ethics",
    },
  ];

  return (
    <footer className="text-sm px-8 md:px-20 py-12 flex-col items-center border-t border-secondary">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Logo & Description */}
        <div className="space-y-4  ">
          <Image
            src="/logo.svg"
            alt="Wilmington Medical Care Logo"
            width={160}
            height={100}
            priority
            className="py-2 "
          />
          <p className="w-40 text-sm ">
            © Psychology Passport <br />
            3825 Market St Ste 2E, Wilmington, NC 28403
          </p>
        </div>

        <div className="text-center">
          <h4>Newsletter Signup</h4>
        </div>
        {/* Navigation & Legal */}
        <div className="gap-8  text-center">
          <h4 className="text-base font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 flex flex-col gap-3 md:gap-1">
            {/* {FOOTERLINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:underline active:underline text-gray"
                  >
                    {label}
                  </Link>
                </li>
              ))} */}
          </ul>
        </div>
        <div className=" text-center md:text-right">
          <h4 className="text-base font-semibold mb-2">Legal</h4>
          <ul className="space-y-1 flex flex-col gap-3 md:gap-1">
            {LEGALLINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  className="hover:underline active:underline text-gray"
                  href={href}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className=" mt-10 border-t border-dark/40 pt-6 text-center text-gray-500">
        © Psychology Passport
      </div>
    </footer>
  );
}
