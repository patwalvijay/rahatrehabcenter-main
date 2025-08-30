import React from 'react'

import { CheckCircle, Users, Building2, Award, MapPin } from 'lucide-react'

const reasons = [
  {
    title: "Comprehensive Care",
    description: "As a leading rehab center in Dehradun, we provide comprehensive care that addresses the physical, psychological, and social aspects of addiction. Our approach ensures long-term recovery and a better quality of life.",
    icon: CheckCircle
  },
  {
    title: "Experienced Team",
    description: "Our team consists of:",
    list: [
      "Certified medical professionals",
      "Licensed therapists",
      "Experienced counselors",
      "Support staff dedicated to providing personalized care"
    ],
    icon: Users
  },
  {
    title: "State-of-the-Art Facilities",
    description: "We provide a safe and serene environment for recovery, equipped with modern amenities to ensure a comfortable stay. Our facilities include:",
    list: [
      "Private and shared accommodations",
      "Nutritious meal plans designed by in-house nutritionists",
      "Recreational areas for leisure activities"
    ],
    icon: Building2
  },
  {
    title: "Proven Track Record",
    description: "Our center has helped countless individuals overcome addiction and rebuild their lives. We take pride in the success stories of our clients who have emerged stronger and healthier.",
    icon: Award
  }
]

const benefits = [
  "Proximity to nature for enhanced recovery",
  "Reduced distractions compared to urban settings",
  "Opportunities for outdoor activities and nature-based therapies"
]

const WhyChoose = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8 font-serif">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-8">
          Why Choose Sanchit Rehabilitation Centre?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <reason.icon className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900">{reason.title}</h3>
              </div>
              <p className="text-gray-600 mb-4">{reason.description}</p>
              {reason.list && (
                <ul className="list-disc list-inside text-gray-600">
                  {reason.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <MapPin className="w-6 h-6 text-primary mr-2" />
            Benefits of Choosing a Nasha Mukti Kendra in Dehradun
          </h3>
          <p className="text-gray-600 mb-4">
            Dehradun's tranquil surroundings make it an ideal location for addiction recovery. The natural beauty and peaceful environment help individuals focus on healing and self-improvement.
          </p>
          <h4 className="text-xl font-semibold text-gray-900 mb-2">Advantages of Sanchit Rehabilitation center in Dehradun:</h4>
          <ul className="list-disc list-inside text-gray-600">
            {benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default WhyChoose

