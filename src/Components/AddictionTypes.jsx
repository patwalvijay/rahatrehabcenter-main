import React from "react";
import NicotineAddiction from "../assets/Images/nicotineaddiction.webp";

const addictionTypes = [
  {
    title: "Alcohol Addiction",
    description:
      "We help individuals regain control through a combination of therapy and support.",
    image:
      "https://res.cloudinary.com/dpzhezt6x/image/upload/v1721118870/1_11zon_avaax8.jpg",
  },
  {
    title: "Drug Addiction",
    description:
      "Our rehabilitation programs focus on treating the root causes and symptoms of addiction.",
    image:
      "https://res.cloudinary.com/dpzhezt6x/image/upload/v1721119590/2_11zon_itivbb.jpg",
  },
  {
    title: "Prescription Drug Addiction",
    description:
      "We offer tailored strategies to safely reduce reliance on prescription drugs.",
    image:
      "https://res.cloudinary.com/dpzhezt6x/image/upload/v1736747936/Prescription_Drug_Addiction_me4wfm.jpg",
  },
  {
    title: "Nicotine Addiction",
    description:
      "Our programs help individuals quit smoking and manage cravings effectively.",
    image: NicotineAddiction,
  },
];

const AddictionTypes = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-8">
          Various Types of Substance and Behavioral Addictions
        </h1>
        <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          Addiction is a chronic, relapsing disorder that affects the brain and
          behaviour. It is characterized by compulsive substance use despite
          harmful consequences. Understanding addiction is the first step toward
          overcoming it.
        </p>
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
          Types of Addiction We Treat
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {addictionTypes.map((type) => (
            <div
              key={type.title}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${type.image})` }}
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {type.title}
                </h3>
                <p className="text-gray-600">{type.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AddictionTypes;
