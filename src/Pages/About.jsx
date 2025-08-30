import React from "react";
import Team from "../Components/Team";
import Gallery from "../Components/Gallery";

const About = () => {
  return (
    <>
      <div className="py-10 md:py-20">
        <p className="text-4xl md:text-6xl font-serif font-medium text-center">
          About US
        </p>
      </div>
      <div class="relative w-full bg-white mx-auto font-serif">
        <div class="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:px-8">
          <div class="flex flex-col justify-center px-4 py-12 md:py-16 lg:col-span-8 lg:gap-x-6 lg:px-6 lg:py-24 xl:col-span-7">
            <h1 class="mt- text-3xl font-bold tracking-tight text-black md:text-4xl lg:text-6xl">
              Get the Atmosphere Of Awakening
            </h1>
            <p class="mt-8 text-lg md:text-xl text-gray-700">
             At Sanchit Rehab Centre, we believe in the power of transformation and the potential for every individual to lead a healthy, fulfilling, and meaningful life. Situated in the historic city of Gwalior, our centre is dedicated to providing holistic rehabilitation that heals both the body and the mind.

Our approach blends evidence-based therapies with compassionate care, ensuring that every person receives individualized attention tailored to their unique journey of recovery. With a team of experienced doctors, therapists, and counselors, we work together to create a structured path toward lasting wellness.

At Sanchit Rehab Centre, we focus not just on treatment, but on empowerment and self-discovery. From overcoming challenges to rediscovering joy, we help individuals embrace physical strength, mental clarity, and emotional balance.

We also emphasize the importance of family involvement, aftercare, and long-term support, ensuring that recovery extends beyond our walls. Our nurturing environment is designed to help every individual rebuild confidence, restore relationships, and step into a brighter future.

Because here, we don’t just treat — we inspire transformation, rebuild hope, and empower you to reclaim your life.
            </p>
            {/* <div className="pt-4 w-8/12">
              <p className="text-xl md:text-2xl border-b-2 mb-2 px-2">
                Research-based treatment
              </p>
              <p className="text-xl md:text-2xl border-b-2 mb-2 px-2">
                Residential & Outpatient Care
              </p>
              <p className="text-xl md:text-2xl border-b-2 mb-2 px-2">
                Dual Diagnosis (Co-occurring Disorders)
              </p>
              <p className="text-xl md:text-2xl border-b-2 mb-2 px-2">
                Experienced addiction treatment staff
              </p>
            </div> */}
          </div>
          <div class="relative lg:col-span-4 lg:-mr-8 xl:col-span-5">
            <img
              class="aspect-[3/2] bg-gray-50 object-cover lg:aspect-[4/3] lg:h-[700px] xl:aspect-[16/9]"
              src="https://res.cloudinary.com/dpzhezt6x/image/upload/fl_preserve_transparency/v1756547165/Untitled_2000_x_1700_px_1000_x_2000_px_1000_x_2000_px_1500_x_2000_px_mwh2zr.jpg?_s=public-apps"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="bg-green-600 py-10 font-serif mt-12">
        <div class="mx-auto my-32 max-w-7xl px-2 lg:px-8">
          <div class="grid grid-cols-1 gap-y-8 text-center sm:grid-cols-2 sm:gap-12 lg:grid-cols-4">
            <div>
              <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
                <svg
                  class="h-9 w-9 text-blue-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
                  ></path>
                </svg>
              </div>
              <h3 class="mt-8 text-4xl font-semibold text-white">90</h3>
              <h3 class="mt-2 text-2xl font-semibold text-white">
                Secured Payments
              </h3>
            </div>
            <div>
              <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
                <svg
                  class="h-9 w-9 text-orange-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  ></path>
                </svg>
              </div>
              <h3 class="mt-8 text-4xl font-semibold text-white">90</h3>
              <h3 class="mt-2 text-2xl font-semibold text-white">
                Professionals
              </h3>
            </div>
            <div>
              <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <svg
                  class="h-9 w-9 text-green-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  ></path>
                </svg>
              </div>
              <h3 class="mt-8 text-4xl font-semibold text-white">256</h3>
              <h3 class="mt-2 text-2xl font-semibold text-white">Programs</h3>
            </div>
            <div>
              <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
                <svg
                  class="h-9 w-9 text-red-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  ></path>
                </svg>
              </div>
              <h3 class="mt-8 text-4xl font-semibold text-white">1285</h3>
              <h3 class="mt-2 text-2xl font-semibold text-white">
                Happy families
              </h3>
            </div>
          </div>
        </div>
      </div>
      {/* <Team /> */}
      <Gallery />
    </>
  );
};

export default About;
