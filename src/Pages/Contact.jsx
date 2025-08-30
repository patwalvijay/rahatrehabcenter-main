import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import {
  faLocationDot,
  faPhoneVolume,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const Contact = () => {
  const contacts = [
    { text: "Email", link: "info@sanchitrehab.com", icon: faEnvelope },
    { text: "Phone", link: "8302102094", icon: faPhoneVolume },
    {
      text: "Address",
      link: "NH 75, New, Gwalior - Jhansi Rd, Housing Board Colony, Datia, Madhya Pradesh 475661",
      icon: faLocationDot,
    },
  ];
  return (
    <>
      <div className="py-10 md:py-20">
        <p className="text-4xl md:text-6xl font-serif font-medium text-center">
          Contact Us
        </p>
      </div>
      <section className="w-full h-72 bg-gray-400">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d459262.2756433372!2d77.9753172392905!3d25.935667113082413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397713761c6e14af%3A0x864eac6f76f1d42a!2zU2FtYXJwYW4gTmFzaGEgTXVrdGkgS2VuZHJhIEpoYW5zaSAoRGVhZGRpY3Rpb24gQ2VudGVyIEpoYW5zaSkg4KSo4KS24KS-IOCkruClgeCkleCljeCkpOCkvyDgpJXgpYfgpILgpKbgpY3gpLAg4KSd4KS-4KSC4KS44KWA!5e0!3m2!1sen!2sin!4v1756547633389!5m2!1sen!2sin"
          allowfullscreen="true"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        ></iframe>
      </section>
      <div className="bg-white py-5 md:py-10 font-serif md:mt-12">
        <div class="mx-auto max-w-7xl px-2 lg:px-8">
          <div class="grid grid-cols-1 gap-y-8 text-center sm:gap-12 md:grid-cols-3">
            {contacts.map(({ text, link, icon }) => (
              <div>
                <div class="mx-auto flex h-20 w-20 p-6 items-center justify-center rounded-full bg-green-800">
                  <FontAwesomeIcon
                    icon={icon}
                    className="w-full h-full text-white"
                  />
                </div>
                <h3 class="mt-8 text-4xl font-medium text-gray-800 capitalize">
                  {text}
                </h3>
                <h3 class="mt-1 text-2xl font-medium text-gray-700">{link}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div class="mx-auto max-w-7xl px-4">
        <div class="mx-auto max-w-7xl py-12 md:py-24">
          <div class="grid items-center justify-items-center gap-x-4 gap-y-10 lg:grid-cols-2">
            <div class="flex items-center justify-center">
              <div class="px-2 md:px-12">
                <p class="text-2xl font-bold text-gray-900 md:text-4xl">
                  Get in touch
                </p>
                <p class="mt-4 text-lg text-gray-600">
                  Our friendly team would love to hear from you.
                </p>
                <form action="" class="mt-8 space-y-4">
                  <div class="grid w-full gap-y-4 md:gap-x-4 lg:grid-cols-2">
                    <div class="grid w-full  items-center gap-1.5">
                      <label
                        class="text-sm font-medium leading-none text-gray-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        for="first_name"
                      >
                        First Name
                      </label>
                      <input
                        class="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-50 dark:focus:ring-gray-400 dark:focus:ring-offset-gray-900"
                        type="text"
                        id="first_name"
                        placeholder="First Name"
                      />
                    </div>
                    <div class="grid w-full  items-center gap-1.5">
                      <label
                        class="text-sm font-medium leading-none text-gray-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        for="last_name"
                      >
                        Last Name
                      </label>
                      <input
                        class="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-50 dark:focus:ring-gray-400 dark:focus:ring-offset-gray-900"
                        type="text"
                        id="last_name"
                        placeholder="Last Name"
                      />
                    </div>
                  </div>
                  <div class="grid w-full  items-center gap-1.5">
                    <label
                      class="text-sm font-medium leading-none text-gray-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      for="email"
                    >
                      Email
                    </label>
                    <input
                      class="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-50 dark:focus:ring-gray-400 dark:focus:ring-offset-gray-900"
                      type="text"
                      id="email"
                      placeholder="Email"
                    />
                  </div>
                  <div class="grid w-full  items-center gap-1.5">
                    <label
                      class="text-sm font-medium leading-none text-gray-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      for="phone_number"
                    >
                      Phone number
                    </label>
                    <input
                      class="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-50 dark:focus:ring-gray-400 dark:focus:ring-offset-gray-900"
                      type="tel"
                      id="phone_number"
                      placeholder="Phone number"
                    />
                  </div>
                  <div class="grid w-full  items-center gap-1.5">
                    <label
                      class="text-sm font-medium leading-none text-gray-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      for="message"
                    >
                      Message
                    </label>
                    <textarea
                      class="flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-50 dark:focus:ring-gray-400 dark:focus:ring-offset-gray-900"
                      id="message"
                      placeholder="Leave us a message"
                      cols="3"
                    ></textarea>
                  </div>
                  <button
                    type="button"
                    class="w-full rounded-md bg-btn px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-btn/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
            <img
              alt="Contact us"
              class="hidden max-h-full w-full rounded-lg object-cover lg:block"
              src="https://images.unsplash.com/photo-1543269664-56d93c1b41a6?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxzZWFyY2h8MzZ8fGhhcHB5JTIwcGVvcGxlfGVufDB8fDB8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
