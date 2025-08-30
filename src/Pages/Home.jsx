import React from "react";
import { Link } from "react-router-dom";
import Treatments from "../Components/Treatments";
import Gallery from "../Components/Gallery";
import Testemonials from "../Components/Testemonials";
import AddictionTypes from "../Components/AddictionTypes";
import TreatmentPrograms from "../Components/TreatmentPrograms";
import OurFacility from "../Components/OurFacility";
import RehabilitationPhases from "../Components/RehabilitationPhases";
import WhyChoose from "../Components/WhyChoose";
import FAQ from "../Components/FAQ";
import Team from "../Components/Team";

const Home = () => {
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
      <section className="text-gray-600 body-font w-full h-screen bg-cover bg-no-repeat lg:flex bg-[url('https://res.cloudinary.com/dpzhezt6x/image/upload/v1721118145/Rediscover_390_x_844_px_xxu77j.png')] lg:bg-[url('https://res.cloudinary.com/dpzhezt6x/image/upload/v1721070791/Rediscover_20240716_004027_0000_11zon_rs9m6m.jpg')]">
        <div className="w-full h-full mx-auto flex px-5 py-24 items-center justify-center flex-col">
          <div className="text-center lg:w-2/3 w-full font-serif">
            <h1 className="title-font text-4xl md:text-8xl mb-4 font-semibold text-white">
              Sanchit Rehab Centre
            </h1>
            <p className="text-xl md:text-4xl mb-8 leading-relaxed text-white">
              Your Path to a Healthier Life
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

      <div className="mx-auto max-w-7xl px-2 sm:px-4 font-serif">
        <div className="mx-auto max-w-7xl py-12 md:py-24">
          <div className="grid gap-x-4 gap-y-10 lg:grid-cols-2">
            <img
              alt="about us"
              className=" aspect-video lg:aspect-auto h-full w-full rounded-lg object-cover block"
              src="https://res.cloudinary.com/dpzhezt6x/image/upload/fl_preserve_transparency/v1756541139/Untitled_2000_x_1700_px_2500_x_1700_px_em6ebh.jpg?_s=public-apps"
            />
            <div className="">
              <div className="px-2 md:px-12">
                <h1 className="text-3xl font-medium text-gray-900 md:text-4xl">
                  Sanchit Rehab Centre
                </h1>
                <p className="mt-4 text-base sm:text-lg text-gray-600">
                 At Sanchit Centre, we believe in the strength of renewal and the potential within every individual to live a balanced, meaningful life. Nestled in the peaceful surroundings of Dehradun, our centre is dedicated to holistic wellness that nurtures both mind and body. By combining evidence-based methods with compassionate care, we ensure that every individual receives personalized guidance on their unique path to recovery and growth.

                </p>

                <p className="text-base sm:text-lg text-gray-600 mt-2">
                  Our experienced team is committed to walking with you on this transformative journey. From rediscovering inner peace to embracing overall well-being, we provide a safe and supportive environment where healing thrives. At Sanchit Rehab Centre, we don’t just guide you towards wellness — we empower you to reclaim your strength, rebuild your life, and flourish.
                </p>
                <p className=" text-base sm:text-lg text-gray-600 mt-2"></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AddictionTypes />
      <TreatmentPrograms />
      <OurFacility />
      <RehabilitationPhases />
      <Gallery />
      {/* <Team /> */}
      <WhyChoose />
      <Testemonials />
      <FAQ />
    </>
  );
};

export default Home;
