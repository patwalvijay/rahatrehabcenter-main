import React from 'react'

import { Bed, Utensils, Gamepad2, Users, Dumbbell, TreesIcon as Tree } from 'lucide-react'

const facilities = [
  {
    title: "Accommodation",
    description: "Well-furnished private and shared rooms that offer a peaceful retreat for rest and reflection.",
    icon: Bed
  },
  {
    title: "Dining",
    description: "Nutritious and balanced meals prepared by our in-house culinary team, catering to individual dietary requirements.",
    icon: Utensils
  },
  {
    title: "Recreational Areas",
    description: "Spaces equipped for leisure activities, including indoor games, reading, and relaxation, promoting holistic well-being.",
    icon: Gamepad2
  },
  {
    title: "Therapy Rooms",
    description: "Private and group therapy rooms designed to provide a comfortable setting for counseling sessions.",
    icon: Users
  },
  {
    title: "Fitness Center",
    description: "A fully equipped gymnasium to encourage physical fitness as a component of recovery.",
    icon: Dumbbell
  },
  {
    title: "Outdoor Spaces",
    description: "Lush gardens and walking paths that offer a tranquil environment for reflection and meditation.",
    icon: Tree
  }
]

const OurFacility = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Facility</h1>
        <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          Sanchit Rehabilitation center is designed to provide a safe, comfortable, and conducive environment for recovery. Our facilities include:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="p-6">
                <facility.icon className="w-12 h-12 text-primary mb-4" />
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{facility.title}</h2>
                <p className="text-gray-600">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OurFacility

