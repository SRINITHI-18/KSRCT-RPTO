/*
 * Training Program page data only.
 * Specifications and curriculum supplied by the RPTO project owner.
 * This file does not change shared enrollment or Home page data.
 */

export const trainingCourses = [
  {
    id: "small",
    label: "Small Category",
    title: "Small Category Drone Pilot Training",
    summarySpecification: "Up to 5 kg",
    specification: "Up to 5 kg",
    durationDays: 5,
    days: [
      {
        number: 1,
        title: "Aviation Regulations & Flight Fundamentals",
        topics: [
          "DGCA Drone Rules 2021 and aviation regulations",
          "Drone classification and operational requirements",
          "Basic principles of flight and aerodynamics",
          "Multi-rotor drone introduction and components",
          "Airspace structure and No Drone Zones",
          "ATC procedures and Radio Telephony",
        ],
      },
      {
        number: 2,
        title: "Drone Systems & Technical Knowledge",
        topics: [
          "Drone components, motors, propellers and ESC",
          "Flight controllers and navigation systems",
          "Ground Control Station (GCS) familiarisation",
          "Weather and meteorology",
          "Battery management and safety procedures",
          "Drone equipment inspection and maintenance",
        ],
      },
      {
        number: 3,
        title: "Flight Safety & Payload Operations",
        topics: [
          "Pre-flight and post-flight procedures",
          "Risk assessment and safety management",
          "Emergency identification and handling",
          "Loss of communication and signal recovery",
          "Payload installation and utilisation",
          "Aerial photography and image interpretation",
        ],
      },
      {
        number: 4,
        title: "Simulator & Practical Laboratory",
        topics: [
          "Flight simulator familiarisation",
          "Basic flight controls and manoeuvres",
          "Take-off, hovering and landing practice",
          "Drone assembly and disassembly",
          "Component integration and troubleshooting",
          "Flight planning and mission preparation",
        ],
      },
      {
        number: 5,
        title: "Practical Flight Training & Assessment",
        topics: [
          "Instructor-guided practical flying",
          "Take-off and landing exercises",
          "Climbing, descending and hovering",
          "Directional control and flight manoeuvres",
          "Practical flight evaluation",
          "Course assessment and conclusion",
        ],
      },
    ],
  },
  {
    id: "medium",
    label: "Medium Category",
    title: "Medium Category Drone Pilot Training",
    summarySpecification: "Upto 25 kg + Payload",
    specification: "Upto 25 kg + Payload",
    durationDays: 5,
    days: [
      {
        number: 1,
        title: "Advanced Aviation Regulations & Flight Principles",
        topics: [
          "DGCA regulations and Medium Category drone operations",
          "Advanced principles of flight and aerodynamics",
          "Airspace management and flight restrictions",
          "ATC procedures and Radio Telephony",
          "Medium-category aircraft configurations",
          "Flight planning and operational procedures",
        ],
      },
      {
        number: 2,
        title: "Medium Drone Systems & Engineering",
        topics: [
          "Medium drone structure and components",
          "Heavy-lift multi-rotor systems",
          "Motors, propellers and propulsion systems",
          "Flight controllers, avionics and navigation",
          "Power systems and battery management",
          "Ground Control Station (GCS) operations",
        ],
      },
      {
        number: 3,
        title: "Payload, Engine & Maintenance",
        topics: [
          "Payload integration and load management",
          "Engine fundamentals and propulsion maintenance",
          "Fuel handling and safety procedures, where applicable",
          "Drone inspection and preventive maintenance",
          "Fault identification and troubleshooting",
          "Emergency and abnormal flight procedures",
        ],
      },
      {
        number: 4,
        title: "Simulator & Technical Laboratory",
        topics: [
          "Medium-category flight simulator training",
          "Advanced flight control techniques",
          "Mission planning and navigation",
          "Drone assembly and component integration",
          "System calibration and functional checks",
          "Pre-flight inspection and safety assessment",
        ],
      },
      {
        number: 5,
        title: "Practical Flight Training & Assessment",
        topics: [
          "Instructor-guided medium-category flying",
          "Heavy-lift drone handling and control",
          "Take-off, hovering and landing procedures",
          "Flight manoeuvres and operational exercises",
          "Practical flight evaluation",
          "Course assessment and conclusion",
        ],
      },
    ],
  },
  {
    id: "combined",
    label: "Small & Medium Category",
    title: "Combined Small & Medium Category Training",
    summarySpecification: "Both Categories",
    specification: "Both Small and Medium Categories",
    durationDays: 7,
    days: [
      {
        number: 1,
        title: "Aviation Regulations & Flight Fundamentals",
        topics: [
          "DGCA Drone Rules 2021",
          "Drone classification and categorisation",
          "Basic principles of flight and aerodynamics",
          "Multi-rotor drone introduction",
          "Airspace structure and ATC procedures",
          "Radio Telephony",
        ],
      },
      {
        number: 2,
        title: "Drone Systems & Meteorology",
        topics: [
          "Small and medium drone components",
          "Motors, propellers and flight controllers",
          "Avionics and navigation systems",
          "Weather and meteorology",
          "Ground Control Station operations",
          "Battery and equipment maintenance",
        ],
      },
      {
        number: 3,
        title: "Flight Safety & Technical Operations",
        topics: [
          "Risk assessment and safety management",
          "Emergency identification and handling",
          "Payload installation and utilisation",
          "Drone maintenance and troubleshooting",
          "Image and video interpretation",
          "Flight planning and mission preparation",
        ],
      },
      {
        number: 4,
        title: "Simulator & Laboratory Training",
        topics: [
          "Flight simulator familiarisation",
          "Basic and advanced flight manoeuvres",
          "Drone assembly and disassembly",
          "Component integration and calibration",
          "Pre-flight and post-flight checks",
          "Practical laboratory exercises",
        ],
      },
      {
        number: 5,
        title: "Small Category Practical Flying",
        topics: [
          "Small drone familiarisation",
          "Instructor-guided flying",
          "Take-off, hovering and landing",
          "Directional control and flight manoeuvres",
          "Flight pattern and navigation exercises",
          "Practical flying assessment",
        ],
      },
      {
        number: 6,
        title: "Medium Category Technical & Flight Training",
        topics: [
          "Medium drone structure and propulsion systems",
          "Engine fundamentals and maintenance",
          "Payload and load management",
          "Instructor-guided medium-category flying",
          "Advanced flight manoeuvres",
          "Operational safety procedures",
        ],
      },
      {
        number: 7,
        title: "Advanced Flying & Final Assessment",
        topics: [
          "Small-category flying practice",
          "Medium-category flying practice",
          "Advanced flight manoeuvres",
          "Emergency response exercises",
          "Practical flight evaluation",
          "Final assessment and course conclusion",
        ],
      },
    ],
  },
];