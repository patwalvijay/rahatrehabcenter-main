import React from "react";
import AlcoholDeAddiction from "../assets/Images/Alcohol-De-Addiction.webp";
import Detoxification from "../assets/Images/Detoxification.webp";
// import DetoxTreatment from "../assets/Images/Detox-Treatment.webp";
import DrugAddiction from "../assets/Images/Drug-Addiction.webp";
import DualDiagnosisTreatment from "../assets/Images/Dual-Diagnosis-Treatment.webp";
import HeroinAddiction from "../assets/Images/heroin-addiction.webp";
// import HolisticTherapies from "../assets/Images/Holistic-Therapies.webp";
// import InitialAssessment from "../assets/Images/Initial-Assessment-and-Evaluation.webp";
import TherapeuticInterventions from "../assets/Images/Therapeutic-Interventions.webp";
const treatments = [
  {
    title: "Initial Assessment and Evaluation",
    content:
      "Upon admission, each client undergoes a thorough assessment conducted by our team of medical professionals and therapists. This evaluation helps in understanding the severity of the addiction, any co-occurring mental health concerns, and the individual's personal history. The insights gained from this assessment are crucial in formulating a personalized treatment plan that addresses the specific needs of the client. Along with medical and psychological evaluation, we also take into account the client’s emotional well-being, family dynamics, and social background, as these factors play a vital role in long-term recovery. By creating a compassionate and supportive environment from the very beginning, we ensure that every client feels heard, valued, and motivated to embark on their healing journey with confidence.",
    image:
      "https://res.cloudinary.com/dpzhezt6x/image/upload/v1736747934/Initial_Assessment_and_Evaluation_hmqp9u.jpg",
  },
  {
    title: "Detoxification",
    content:
      "Detoxification is the critical first step in the recovery journey. Our medically supervised detox programs ensure the safe elimination of harmful substances from the body. We provide 24/7 medical supervision to manage withdrawal symptoms effectively, ensuring the process is as comfortable as possible for the client. During this phase, our team not only focuses on physical stabilization but also offers emotional support to help clients cope with anxiety, cravings, and discomfort. Nutritional care, hydration, and therapeutic interventions are also integrated to strengthen the body and mind. By laying a strong foundation through detox, we prepare clients for the next stages of therapy and rehabilitation, giving them the best possible start toward lasting recovery.",
    image: Detoxification,
  },
  {
    title: "Therapeutic Interventions",
    content: [
      {
        subheading: "Individual Therapy",
        description:
          "One-on-one sessions with experienced therapists to explore underlying issues contributing to addiction.",
      },
      {
        subheading: "Group Therapy",
        description:
          "Facilitated group sessions that provide peer support and shared experiences, fostering a sense of community.",
      },
      {
        subheading: "Family Therapy",
        description:
          "Sessions involving family members to address familial dynamics and rebuild trust, recognizing the family's role in the recovery process.",
      },
      {
        subheading: "Cognitive Behavioral Therapy (CBT)",
        description:
          "A structured approach that helps clients identify and modify negative thought patterns and behaviors associated with substance use.",
      },
    ],
    image: TherapeuticInterventions,
  },
  {
    title: "Holistic Therapies",
    content: [
      {
        subheading: "Yoga and Meditation",
        description:
          "Practices that enhance mental clarity, reduce stress, and improve physical health.",
      },
      {
        subheading: "Art and Music Therapy",
        description:
          "Creative outlets that allow clients to express emotions and experiences non-verbally, facilitating healing.",
      },
      {
        subheading: "Physical Fitness Programs",
        description:
          "Customized exercise routines to rebuild physical strength and promote a healthy lifestyle.",
      },
    ],
    image:
      "https://res.cloudinary.com/dpzhezt6x/image/upload/v1736747943/Holistic_Therapies_2_i0ajln.jpg",
  },
  {
    title: "Relapse Prevention Education",
    content:
      "Understanding triggers and developing coping strategies are essential for sustained recovery. Our relapse prevention education equips clients with the tools to maintain sobriety post-treatment. This includes training in stress management, developing healthy routines, and building a robust support network.",
    subContent: [
      "Coping mechanisms",
      "Trigger management techniques",
      "Ongoing support through follow-up sessions",
    ],
    image:
      "https://res.cloudinary.com/dpzhezt6x/image/upload/v1736747950/Relapse_Prevention_Education_y4begt.jpg",
  },
  {
    title: "Alcohol De-Addiction",
    content:
      "At Sanchit Rehab Centre, we offer personalized treatment plans carefully crafted to help individuals overcome alcohol addiction. Our dedicated team of professionals provides round-the-clock support to ensure a safe, comfortable, and sustainable recovery. Through evidence-based therapies and holistic wellness practices, we focus on treating not just the symptoms but also the root causes of alcohol dependency. At our centre, we create a compassionate and supportive environment where individuals can heal, rebuild confidence, and rediscover purpose in life. With a balance of medical care, counseling, and lifestyle transformation, we empower you to embrace long-term sobriety. Our approach goes beyond treatment — it’s about guiding you towards a healthier, happier, and more fulfilling future. At Sanchit Rehab Centre, your journey to recovery becomes a journey of self-discovery and renewal.",
    image: AlcoholDeAddiction,
  },
  {
    title: "Drug Addiction",
    content:
      "Sanchit Rehab Centre’s drug addiction treatment programs are thoughtfully tailored to meet the unique needs of every individual with compassion and professionalism. We believe that recovery is not just about breaking free from addiction, but about restoring balance to the mind, body, and spirit. Our comprehensive approach addresses physical health, emotional stability, and mental well-being, ensuring that every aspect of healing is covered. Our expert team integrates evidence-based therapies, personalized counseling sessions, and necessary medical care to provide structured guidance throughout the recovery journey. In addition to treatment, we focus on building resilience, self-confidence, and healthy coping mechanisms that support long-term sobriety. At Sanchit, we create a safe, nurturing, and judgment-free environment where individuals feel empowered to heal at their own pace.",
    image: DrugAddiction,
  },
  {
    title: "Dual Diagnosis Treatment",
    content:
      "At Sanchit Rehab Centre, our Dual Diagnosis Treatment is designed to address both addiction and underlying mental health disorders, ensuring a comprehensive and balanced approach to recovery. We recognize that conditions such as depression, anxiety, or trauma often go hand-in-hand with substance use, and treating one without the other can hinder long-term healing. Our specialized team integrates evidence-based mental health counseling with proven addiction recovery strategies, helping clients regain emotional stability, build resilience, and develop healthier coping mechanisms. By treating the mind and body together, we empower our clients to achieve sustainable recovery and rediscover a renewed sense of purpose in life.",
    image: DualDiagnosisTreatment,
  },
  {
    title: "Detox Treatment",
    content:
      "Detox is the first vital step toward a healthier and addiction-free life. At Sanchit Rehab Centre, we provide medically supervised detoxification programs that prioritize both safety and comfort throughout the withdrawal process. Our experienced medical team works around the clock to ease withdrawal symptoms, stabilize health, and support clients through this challenging phase. Beyond medical care, we also focus on emotional reassurance, nutritional support, and holistic practices that help the body regain strength and balance. This crucial step not only cleanses the system of harmful substances but also prepares the mind and body to actively engage in the deeper therapeutic journey ahead. By starting with a strong foundation, we ensure that clients are better equipped for long-term recovery and overall well-being.",
    image:
      "https://res.cloudinary.com/dpzhezt6x/image/upload/v1736747939/Detoxification_wjwfac.jpg",
  },
  {
    title: "Heroin Addiction Treatment",
    content:
      "Sanchit Rehab Centre provides specialized heroin addiction treatment with a compassionate and client-focused approach. Our team of experienced professionals is committed to guiding individuals through every stage of their recovery journey. We combine evidence-based practices such as medication-assisted treatment (MAT) with personalized counseling sessions to effectively manage withdrawal symptoms, reduce cravings, and promote emotional healing. Alongside medical care, we emphasize building coping skills, emotional resilience, and a supportive environment that empowers clients to regain control over their lives. At Sanchit Rehab Centre, our goal is not just recovery, but helping individuals rediscover hope, purpose, and the strength to build a healthier future.",
    image: HeroinAddiction,
  },
];

const TreatmentPrograms = () => {
  return (
    <div className="bg-gray-100 py-16 font-serif">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Our Treatment Programs
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16 max-w-4xl mx-auto">
         At Sanchit Rehab Centre, we understand that every individual’s journey with addiction is unique. Our treatment programs are thoughtfully crafted to address the diverse needs of our clients, focusing on a holistic approach to recovery and overall well-being
        </p>
        <div className="space-y-24">
          {treatments.map((treatment, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-8`}
            >
              <div className="w-full lg:w-1/2">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg object-cover w-full h-full"
                />
              </div>
              <div className="w-full lg:w-1/2">
                <h3 className="text-3xl font-medium text-gray-900 mb-4">
                  {treatment.title}
                </h3>
                {Array.isArray(treatment.content) ? (
                  <div>
                    <p className="text-base sm:text-lg text-gray-600 mb-4">
                      Therapy forms the cornerstone of our treatment programs.
                      We offer a range of therapeutic interventions, including:
                    </p>
                    {treatment.content.map((item, i) => (
                      <div key={i} className="mb-4">
                        <h4 className="text-xl font-medium text-gray-800 mb-2">
                          {item.subheading}
                        </h4>
                        <p className="text-base sm:text-lg text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-base sm:text-lg text-gray-600">
                    {treatment.content}
                  </p>
                )}
                {treatment.subContent && (
                  <div className="mt-4">
                    <p className="text-base sm:text-lg text-gray-600 mb-2">
                      Maintaining sobriety requires preparation and resilience.
                      Our relapse prevention programs equip clients with:
                    </p>
                    <ul className="list-disc list-inside text-base sm:text-lg text-gray-600">
                      {treatment.subContent.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TreatmentPrograms;
