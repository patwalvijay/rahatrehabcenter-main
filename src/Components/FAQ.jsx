import React from "react";
import { useState } from "react";
import { ChevronDown, ChevronUp, Phone, Mail, Globe } from "lucide-react";

const faqs = [
  {
    question: "What is Sanchit Rehabilitation Centre?",
    answer:
      "Sanchit Rehabilitation Centre is a trusted Rehab Centre in Gwalior that helps people overcome addiction and achieve sobriety.",
  },
  {
    question: "What services does Sanchit Rehabilitation Centre offer?",
    answer: (
      <ul className="list-disc list-inside">
        <li>Alcohol De-Addiction</li>
        <li>Drug Addiction</li>
        <li>Dual Diagnosis Treatment</li>
        <li>Detox Treatment</li>
        <li>Heroin Addiction Treatment</li>
        <li>De-Addiction Centre</li>
      </ul>
    ),
  },
  {
    question: "What is the duration of the treatment program?",
    answer:
      "The duration varies depending on the individual's condition. Programs typically last from 30 days to 90 days or more.",
  },
  {
    question: "Is the treatment confidential?",
    answer: "Yes, we ensure complete confidentiality for all our clients.",
  },
  {
    question: "Can family members visit?",
    answer:
      "Yes, family visits are encouraged as part of the recovery process, subject to our guidelines.",
  },
  {
    question: "What is the cost of treatment?",
    answer:
      "Costs vary based on the program selected. Contact us for detailed information.",
  },
  {
    question: "Is aftercare support available?",
    answer:
      "Yes, we provide aftercare services to help clients maintain sobriety post-treatment.",
  },
  {
    question: "How can I contact Sanchit Rehabilitation Centre?",
    answer: (
      <div>
        <p>
          Here are the different ways to contact Sanchit Rehabilitation Centre:
        </p>
        <ul className="list-none mt-2">
          <li className="flex items-center mb-2">
            <Phone className="w-5 h-5 mr-2 text-primary" />
            <span>8302102094</span>
          </li>
          <li className="flex items-center mb-2">
            <Mail className="w-5 h-5 mr-2 text-primary" />
            <a
              href="mailto:info@sanchitrehab.com"
              className="text-primary hover:underline"
            >
              info@sanchitrehab.com
            </a>
          </li>
          <li className="flex items-center">
            <Globe className="w-5 h-5 mr-2 text-primary" />
            <a
              href="https://www.sanchitrehab.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              https://www.sanchitrehab.com/
            </a>
          </li>
        </ul>
      </div>
    ),
  },
];

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="flex justify-between items-center w-full text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg font-semibold text-gray-900">{question}</h3>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-primary" />
        ) : (
          <ChevronDown className="w-5 h-5 text-primary" />
        )}
      </button>
      {isOpen && (
        <div className="mt-2 text-gray-600">
          {typeof answer === "string" ? <p>{answer}</p> : answer}
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8 font-serif">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-8">
          Frequently Asked Questions (FAQs)
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
