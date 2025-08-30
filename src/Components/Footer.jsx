import React from "react";
import { menuItems } from "./Navbar";
import { logo } from "../imageDb";
import { Link } from "react-router-dom";

import { MapPin, Phone, Mail, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="text-gray-600 body-font border-t-2 font-serif">
      <div className="container px-5 py-24 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
        <div className="w-full md:w-5/12 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left md:mt-0">
          <section className="w-full aspect-video bg-gray-400">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d459262.2756433372!2d77.9753172392905!3d25.935667113082413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397713761c6e14af%3A0x864eac6f76f1d42a!2zU2FtYXJwYW4gTmFzaGEgTXVrdGkgS2VuZHJhIEpoYW5zaSAoRGVhZGRpY3Rpb24gQ2VudGVyIEpoYW5zaSkg4KSo4KS24KS-IOCkruClgeCkleCljeCkpOCkvyDgpJXgpYfgpILgpKbgpY3gpLAg4KSd4KS-4KSC4KS44KWA!5e0!3m2!1sen!2sin!4v1756538035707!5m2!1sen!2sin"
              allowfullscreen="true"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </section>
        </div>
        <div className="flex-grow order-first flex flex-col   pt-10">
          <div className="w-40 object-cover">
            <Link to={"/"} className="w-full">
              <img
                className="w-full h-auto object-cover"
                src={logo}
                alt="Sanchit Rehab Centre"
              />
            </Link>
          </div>
          <div className="flex-grow flex flex-wrap justify-center items-center md:pr-20 md:text-left text-center pt-5">
            <div className="flex flex-col md:flex-row justify-center md:justify-start w-full">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className=" flex rounded-md p-3 text-lg font-semibold hover:bg-gray-50"
                >
                  <span className="ml-3 text-lg font-medium text-gray-900">
                    {item.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 ml-3">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="ml-3 text-gray-800">
                  NH 75, New, Gwalior - Jhansi Rd, Housing Board Colony, Datia, Madhya Pradesh 475661
                </p>
              </div>
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                <a
                  href="tel:+918302102094"
                  className="ml-3 text-gray-800 hover:text-primary"
                >
                  +91 8302102094
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@sanchitrehab.com"
                  className="ml-3 text-gray-800 hover:text-primary"
                >
                  info@sanchitrehab.com
                </a>
              </div>
              <div className="flex items-center">
                <Globe className="w-6 h-6 text-primary flex-shrink-0" />
                <a
                  href="https://www.sanchitrehab.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-3 text-gray-800 hover:text-primary"
                >
                  www.sanchitrehab.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-100">
        <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © 2020 Sanchit rehab —
            <a
              href="https://twitter.com/Sanchit"
              rel="noopener noreferrer"
              className="text-gray-600 ml-1"
              target="_blank"
            >
              @sanchitrehab
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
