import React from "react";
import { Link } from "react-router-dom";
import Treatments from "../Components/Treatments";
import Gallery from "../Components/Gallery";
import Testemonials from "../Components/Testemonials";

const HomeBackup = () => {
    const steps = [
        {
          title: "Personal Aftercare",
          tag: "Substance abuse often leaves the body physically and chemically weak. Therefore, one of the keys to...",
        },
    
        {
          title: "Physical Healing",
          tag: "Substance abuse often leaves the body physically and chemically weak. Therefore, one of the keys to...",
        },
    
        {
          title: "Emotional Healing",
          tag: "Once the client starts to feel better physically, it’s time to ramp up emotional healing. This is when we offer...",
        },
    
        {
          title: "Drug and Alcohol Rehab",
          tag: "Medical and non-medical detox is available on site to help clients withdraw from drugs and alcohol and...",
        },
      ];
      return (
        <>
          <section className="text-gray-600 body-font w-full h-screen bg-cover bg-no-repeat lg:flex hidden  bg-[url('https://res.cloudinary.com/dpzhezt6x/image/upload/v1721070791/Rediscover_20240716_004027_0000_11zon_rs9m6m.jpg')]">
            <div className="w-full h-full mx-auto flex px-5 py-24 items-center justify-center flex-col">
              <div className="text-center lg:w-2/3 w-full font-serif">
                <h1 className="title-font text-4xl md:text-8xl mb-4 font-semibold text-white">
                  Rediscover the
                </h1>
                <h1 className="title-font text-4xl md:text-8xl mb-4 font-semibold text-white">
                  Joy Of Life
                </h1>
                <p className="text-xl md:text-4xl mb-8 leading-relaxed text-white">
                  Rediscover Life with Our Caring Recovery Program
                </p>
                <div className="flex justify-center">
                  <Link
                    to={"/about"}
                    className="inline-flex text-white bg-btn border-0 py-2 px-6 focus:outline-none hover:bg-btn/70 rounded text-lg"
                  >
                    Know More
                  </Link>
                </div>
              </div>
            </div>
          </section>
          <section className="text-gray-600 body-font w-full h-screen bg-cover bg-no-repeat lg:hidden bg-[url('https://res.cloudinary.com/dpzhezt6x/image/upload/v1721118145/Rediscover_390_x_844_px_xxu77j.png')]">
            <div className="w-full h-full mx-auto flex px-5 py-24 items-center justify-center flex-col">
              <div className="text-center lg:w-2/3 w-full font-serif">
                <h1 className="title-font text-4xl md:text-8xl mb-4 font-semibold text-white">
                  Rediscover the
                </h1>
                <h1 className="title-font text-4xl md:text-8xl mb-4 font-semibold text-white">
                  Joy Of Life
                </h1>
                <p className="text-xl md:text-4xl mb-8 leading-relaxed text-white">
                  Rediscover Life with Our Caring Recovery Program
                </p>
                <div className="flex justify-center">
                  <Link
                    to={"/about"}
                    className="inline-flex text-white bg-btn border-0 py-2 px-6 focus:outline-none hover:bg-btn/70 rounded text-lg"
                  >
                    Know More
                  </Link>
                </div>
              </div>
            </div>
          </section>
    
          <section>
            <div class="mx-auto my-32 w-full px-2 lg:px-8 font-serif">
              <div class="grid grid-cols-1 gap-y-8 text-center sm:grid-cols-1 sm:gap-12 lg:grid-cols-3">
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
                  <h3 class="mt-8 text-2xl font-semibold text-black">
                    Counselling
                  </h3>
                  <p class="mt-4 text-xl text-gray-600">
                    We’ll guide you through the entire period of your healing.
                  </p>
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
                  <h3 class="mt-8 text-2xl font-semibold text-black">
                    Intervention
                  </h3>
                  <p class="mt-4 text-xl text-gray-600">
                    Our center’s innovative programs will surely get you back on
                    track!
                  </p>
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
                  <h3 class="mt-8 text-2xl font-semibold text-black">Recovery</h3>
                  <p class="mt-4 text-xl text-gray-600">
                    We provide an environment uniquely suited to support your
                    healing.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <Treatments />
          <section className="w-full max-h-screen bg-cover bg-no-repeat bg-[url('https://pinevale.axiomthemes.com/wp-content/uploads/2018/07/bg-2.jpg')]">
            <div className="py-8 md:py-12 font-serif w-9/12 mx-auto">
              <div>
                <div className=" pt-20">
                  <p className="capitalize text-4xl md:text-6xl font-semibold text-white">
                    Join Story session of <br /> recovery
                  </p>
                  <span className="border-b-2 border-white block w-5/12 pt-4"></span>
                </div>
              </div>
              <div className="pt-20">
                <div className="flex justify-end">
                  <div className="flex gap-x-6">
                    <div className="w-[300px] aspect-video drop-shadow-md shadow-md">
                      <img
                        className="w-full h-full object-cover"
                        src="https://pinevale.axiomthemes.com/wp-content/uploads/2018/07/image-18-copyright.jpg"
                        alt=""
                      />
                    </div>
                    <div className="w-[300px] aspect-video drop-shadow-md shadow-md">
                      <img
                        className="w-full h-full object-cover"
                        src="https://pinevale.axiomthemes.com/wp-content/uploads/2018/07/image-19-copyright.jpg"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="font-serif bg-white ">
            <div className="w-full py-10 md:py-20 max-w-5xl mx-auto">
              <p className="text-4xl md:text-6xl font-medium text-center">
                Rehabilitation Phases
              </p>
              <div className="p-2 mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10">
                {steps.map(({ title, tag }) => (
                  <div class="max-w-[500px] bg-gray-200 mx-auto">
                    <div class="w-10/12 md:w-9/12 mx-auto py-4 md:py-10">
                      <p className="mb-2 uppercase text-green-500 font-semibold">
                        phases
                      </p>
                      <h1 class="inline-flex text-3xl font-semibold">{title}</h1>
                      <p class="mt-3 text-xl text-gray-600">{tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className=" body-font font-serif">
            <p className="text-4xl md:text-6xl font-medium text-center">
              About Centre
            </p>
            <div className="container mx-auto flex px-5 py-12 md:py-24 items-center justify-center flex-wrap">
              <div className="md:w-6/12 w-5/6 mb-10">
                <img
                  className="  object-cover object-center rounded"
                  alt="hero"
                  src="https://res.cloudinary.com/dpzhezt6x/image/upload/v1721138010/about_11zon_vzkvpf.jpg"
                />
              </div>
              <div className="text-center md:w-6/12 w-full p-4">
                <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
                  Get the Atmosphere Of Awakening
                </h1>
                <p className="mb-8 leading-relaxed">
                  At rahat, our rehab center offers a peaceful and supportive
                  environment for healing and recovery. Nestled in a serene,
                  nature-filled setting, rahat helps reduce stress and focus on
                  well-being. We provide personalized care with a dedicated team
                  that understands each patient’s needs, creating tailored treatment
                  plans that build trust and confidence. Our state-of-the-art
                  facilities include advanced therapy equipment, therapeutic pools,
                  and relaxation areas. Our compassionate staff offer medical and
                  emotional support, making patients feel valued. We use a holistic
                  approach, combining therapies, counseling, nutrition, and
                  mindfulness to heal body and mind. At rahat, patients join a
                  community, sharing journeys and motivating each other. Success
                  stories from former patients inspire and give hope. We celebrate
                  progress, involve family, and empower patients for long-term
                  independence. Our inspiring environment, innovative therapies, and
                  recreational activities make recovery enjoyable. Even after
                  leaving, patients stay connected through follow-ups and online
                  resources. At rahat, we help patients rediscover strength and
                  reclaim their lives.
                </p>
                <div className="flex justify-center">
                  <Link
                    to={"/about"}
                    className="inline-flex text-white bg-btn border-0 py-2 px-6 focus:outline-none hover:bg-btn/70 rounded text-lg"
                  >
                    Know more about us
                  </Link>
                </div>
              </div>
            </div>
          </section>
          <Gallery />
          <Testemonials />
        </>
      );
}

export default HomeBackup