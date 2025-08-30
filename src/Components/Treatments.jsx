import React from "react";

const Treatments = () => {
  const treatment = [
    {
      title: "Alcohol De-Addiction",
      tag: "Overcome alcohol addiction at Sanchit Rehab Centre with personalized treatment plans, expert care, and a supportive environment.",
      imgsrc:
        "https://res.cloudinary.com/dpzhezt6x/image/upload/v1721118870/1_11zon_avaax8.jpg",
    },
    {
      title: "Drug Addiction",
      tag: "Overcome drug addiction with our holistic treatment programs at Sanchit Rehab Centre Compassionate care for a better life.",
      imgsrc:
        "https://res.cloudinary.com/dpzhezt6x/image/upload/v1721119590/2_11zon_itivbb.jpg",
    },
    {
      title: "Dual Diagnosis Treatment",
      tag: "Sanchit Rehab Centre org offers expert Dual Diagnosis Treatment, addressing both addiction and mental health for lasting recovery",
      imgsrc:
        "https://res.cloudinary.com/dpzhezt6x/image/upload/v1721118855/3_11zon_dp9fst.jpg",
    },
    {
      title: "Detox Treatment",
      tag: "Experience effective and compassionate detox treatment at Sanchit Rehab Centre, your first step towards a healthier life.",
      imgsrc:
        "https://res.cloudinary.com/dpzhezt6x/image/upload/v1721118872/4_11zon_r5wfor.jpg",
    },
    {
      title: "Heroin Addiction Treatment",
      tag: "Sanchit Rehab Centre Expert heroin addiction treatment with compassionate care. Start your journey to recovery today.",
      imgsrc:
        "https://res.cloudinary.com/dpzhezt6x/image/upload/v1721119596/5_11zon_p2lxwf.jpg",
    },
    {
      title: "De Addiction Centre",
      tag: "Sanchit Rehab Centre A premier De-Addiction Centre offering compassionate care and effective treatments for lasting recovery.",
      imgsrc:
        "https://res.cloudinary.com/dpzhezt6x/image/upload/v1721118867/6_11zon_ikngn4.jpg",
    },
  ];
  return (
    <section className="font-serif bg-gray-300 ">
      <div className="w-full py-16 max-w-5xl mx-auto">
        <h1 className="text-2xl md:text-6xl font-medium text-center">
          Our Treatments
        </h1>
        <div className="p-2 mt-12 grid grid-cols-1 md:grid-cols-3 items-stretch gap-5 md:gap-10">
          {treatment.map(({ title, tag, imgsrc }) => (
            <div class="max-w-[500px] bg-white mx-auto">
              <div className="w-full aspect-video">
                <img
                  src={imgsrc}
                  alt="Laptop"
                  class="h-full w-full object-cover"
                />
              </div>
              <div class="px-8 py-6 flex justify-center flex-col items-center">
                <h1 class="inline-flex items-center text-xl font-semibold">
                  {title}
                </h1>
                <p class="mt-3 text-md text-gray-600 text-center">{tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Treatments;
