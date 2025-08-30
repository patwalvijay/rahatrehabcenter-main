import { IconButton } from "@material-tailwind/react";
import React from "react";
import { Link } from "react-router-dom";
import { logo } from "../imageDb";

export const menuItems = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <div className="relative w-full bg-white z-50">
      <div className="z-50 relative bg-white mx-auto flex w-full items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center space-x-2">
          <span>
            <Link to={"/"}>
              <img className="w-20 md:w-28" src={logo} alt="logo" />
            </Link>
          </span>
          <span className="font-bold text-black"></span>
        </div>
        <div className="hidden grow items-end  justify-center lg:flex pr-4">
          <ul className="ml-12 inline-flex gap-4 ">
            {menuItems.map((item) => (
              <li
                key={item.name}
                className=" px-2 py-1 font-serif border-b-4 border-white hover:border-primary transition-all duration-200 ease-linear"
              >
                <Link
                  to={item.href}
                  className="text-lg font-semibold text-gray-800 hover:text-gray-900 group-hover:text-primary"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:block">
          <a
            className="rounded-md bg-btn px-3 py-2 text-lg font-semibold font-serif text-white shadow-sm hover:bg-btn/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            href="tel:+91 8302102094"
          >
            {" "}
            Call Now +91 8302102094
          </a>
        </div>
        <div className="lg:hidden">
          <IconButton
            variant="text"
            className="ml-auto h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
            ripple={false}
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </IconButton>
        </div>
      </div>
      <div
        className={`${
          isMenuOpen ? "top-full" : "-top-[300%]"
        } z-40 absolute block w-full inset-x-0  origin-top-right transform transition lg:hidden`}
      >
        <div className="divide-y-2 divide-gray-50 bg-white shadow-lg ring-1 ring-black ring-opacity-5">
          <div className="px-5 pb-6 pt-5">
            <div className="">
              <nav className="grid gap-y-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="-m-3 flex items-center rounded-md p-3 text-sm font-semibold hover:bg-gray-50"
                  >
                    <span className="ml-3 text-base font-medium text-gray-900">
                      {item.name}
                    </span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex justify-center">
              <a
                type="button"
                className="rounded-md bg-btn px-3 py-2 text-lg font-semibold font-serif text-white shadow-sm hover:bg-btn/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                href="tel:+91 7895980047"
                target="_blank"
              >
                {" "}
                Call NOW +91 7456885555
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
