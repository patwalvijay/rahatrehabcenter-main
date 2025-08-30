import React from 'react'

import { Beaker, Heart, Brain, Lightbulb, Compass } from 'lucide-react'

const phases = [
  {
    number: "01",
    title: "Detoxification",
    description: "The initial phase focuses on cleansing the body of addictive substances under medical supervision, ensuring a safe and comfortable process. This phase is crucial for stabilizing physical health before further treatment.",
    icon: Beaker,
    color: "from-primary to-primary/90"
  },
  {
    number: "02",
    title: "Physical Healing",
    description: "After detox, we focus on restoring physical health through proper nutrition, exercise, and medical care. This phase aims to rebuild strength and energy while addressing any physical damage caused by addiction.",
    icon: Heart,
    color: "from-primary to-primary/90"
  },
  {
    number: "03",
    title: "Emotional Healing",
    description: "This phase addresses psychological aspects by exploring emotional issues and helping clients develop healthy coping mechanisms. Various therapies, including individual and group counseling, are used to promote emotional resilience.",
    icon: Brain,
    color: "from-primary to-primary/90"
  },
  {
    number: "04",
    title: "Skill Development",
    description: "Clients engage in activities that build essential life skills, such as communication, stress management, and financial planning. These skills help enhance self-sufficiency and prepare them for a smooth reintegration into society.",
    icon: Lightbulb,
    color: "from-primary to-primary/90"
  },
  {
    number: "05",
    title: "Aftercare Planning",
    description: "We work with clients to develop a comprehensive aftercare plan, including ongoing therapy, support groups, and relapse prevention strategies. This ensures sustained recovery and a successful transition to everyday life.",
    icon: Compass,
    color: "from-primary to-primary/90"
  }
]

const RehabilitationPhases = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8 font-serif">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-8">
          Rehabilitation Phases at Sanchit Rehabilitation Centre
        </h2>
        <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          Our rehabilitation process is structured into distinct phases, each tailored to address specific aspects of recovery:
        </p>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gray-200" />
          
          <div className="space-y-24">
            {phases.map((phase, index) => (
              <div key={index} className={`relative flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-center justify-center gap-8 md:gap-16`}>
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary/20" />
                
                {/* Content container */}
                <div className={`w-full md:w-5/12 flex ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                  <div className="relative w-full max-w-lg group">
                    {/* Hexagon with number */}
                    <div className={`absolute ${index % 2 === 0 ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'} top-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-r ${phase.color} flex items-center justify-center clip-hex z-10 shadow-lg`}>
                      <span className="text-2xl font-bold text-primary-foreground">{phase.number}</span>
                    </div>
                    
                    {/* Content panel */}
                    <div className={`relative bg-white p-6 rounded-lg shadow-md transition-shadow duration-300 group-hover:shadow-xl ${index % 2 === 0 ? 'pr-12' : 'pl-12'}`}>
                      <div className="flex items-start gap-4">
                        <phase.icon className="w-6 h-6 flex-shrink-0 mt-1 text-primary" />
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{phase.title}</h3>
                          <p className="text-gray-600">{phase.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Spacer for opposite side */}
                <div className="hidden md:block w-5/12" />
              </div>
            ))}
          </div>
        </div>
        
        <p className="text-xl text-center text-gray-600 mt-16 max-w-3xl mx-auto">
          Each phase at Sanchit Rehabilitation center is carefully designed to guide individuals through the journey of healing, offering continuous support for a lasting recovery.
        </p>
      </div>
      
      {/* Add the hexagon clip path */}
      <style jsx global>{`
        .clip-hex {
          clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
        }
      `}</style>
    </div>
  )
}

export default RehabilitationPhases

