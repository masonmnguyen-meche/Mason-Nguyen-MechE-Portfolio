/* ===================== EDIT THIS FILE TO UPDATE YOUR SITE =====================
   TO ADD A PROJECT: copy one whole { ... } block in PROJECTS, paste it at the end of the
   list (add a comma after the block before it), give it a new unique id, and edit the text.
   Leave a field as "" or [] to hide it. Images: [["images/file.jpg", "description", "caption"]].
   The first image is the card photo and the big photo on the project page.
   To link a skill to a project, add the project's id to that skill's list in SKILLS.
   ================================================================================ */

const SITE = {
  name: "Mason Nguyen",
  role: "Mechanical Engineering Student, Texas A&M",
  label: "MECHANICAL ENGINEERING PORTFOLIO  |  TEXAS A&M  |  CLASS OF 2029",
  intro: "Sophomore in mechanical engineering with a minor in nuclear engineering (3.79 GPA, graduating May 2029). I design in SolidWorks, support decisions with trade studies and FEA, and build prototypes by welding, laser cutting, and 3D printing.",
  email: "masonmnguyen@tamu.edu",
  github: "https://github.com/your-username",   // replace with your GitHub profile link
  linkedin: "",                                 // add your LinkedIn link, or leave empty to hide
};

const PROJECTS = [
  {
    id: "nasa",
    title: "NASA Cable Management Device",
    status: "Proposal complete",
    year: "Sep to Dec 2026",
    role: "Mechanical Leader (team of 6)",
    tools: "SolidWorks, technical writing",
    short: "Led a team of 5 other engineering students designing a device that deploys and retrieves 30 ft of cable in under 5 minutes.",
    objective: "Develop a cable management device that lets astronauts deploy and retrieve 30 ft of power transfer cable in under 5 minutes, within strict weight, size, and torque limits, while preventing regolith and dust intrusion.",
    results: [
      "Led a team of 5 other engineering students as Mechanical Leader",
      "Wrote the technical proposal covering the manufacturing process, stress analysis, and safety analysis",
      "Modeled the entire device in SolidWorks and created technical drawings for the specialty parts"
    ],
    learned: [],
    images: [
      ["images/nasa-reel.jpg", "SolidWorks model of the cable management device", "SolidWorks model of the cable management device"]
    ],
    repo: "",
    report: ""
  },
  {
    id: "rtx",
    title: "RTX Ignite Design Challenge",
    status: "1st place",
    year: "Nov to Dec 2026",
    role: "Systems Engineer",
    tools: "SolidWorks, trade studies",
    short: "Systems engineer on the 1st place team designing a counter-drone system for a stadium: 32 sensors across 12 stations on a $750k budget.",
    objective: "Design a counter-UAS system for stadium security that gives 360° coverage using multimodal sensors, within a $750k budget.",
    results: [
      "Won 1st place in the RTX SEC Ignite Design Challenge",
      "Integrated 32 multimodal sensors across 12 stations to achieve 360° coverage",
      "Devised a system architecture with a human in the loop and defended the design choices to RTX engineers using 4 hardware trade studies",
      "Designed modular, weatherproof housings in SolidWorks that meet a factor of safety of 2 under weight and size limits"
    ],
    learned: [],
    images: [
      ["images/rtx-team.jpg", "Team 27 after the RTX Ignite Design Challenge", "Team 27 after the RTX Ignite Design Challenge"],
      ["images/rtx-coverage.jpg", "Sensor coverage at Kyle Field with 4 rooftop stations, then 12 stations with the mezzanine added", "Sensor coverage at Kyle Field: 4 rooftop stations, then 12 stations with the mezzanine added"],
      ["images/rtx-mounting.jpg", "CAD model of a sensor station with mast, brackets, and weatherproof enclosure", "CAD model of a sensor station: mast, sensor brackets, and weatherproof enclosure"],
      ["images/rtx-dashboard.jpg", "Operator dashboard concept showing tracks ranked by risk", "Operator dashboard concept: tracks ranked by risk, with a recommended response for the operator to approve"],
      ["images/rtx-flow.jpg", "System data flow from sensor input to anomaly alert", "System data flow: sensors, data processing, adaptive extended Kalman filter, and machine learning anomaly detection"]
    ],
    repo: "",
    report: ""
  },
  {
    id: "rocket",
    title: "Scott and Russell Rocket Toy",
    status: "Built",
    year: "Sep to Dec 2026",
    role: "Designer",
    tools: "SolidWorks, laser cutting, FDM printing",
    short: "A hand-operated Scott and Russell linkage toy with a laser cut plywood frame and a 3D printed PLA rocket, refined over 3 iterations.",
    objective: "Develop a hand-operated toy that moves a rocket in 2D motion using a Scott and Russell linkage.",
    results: [
      "Built the toy from laser cut plywood and a 3D printed PLA rocket",
      "Created 5 hand sketches of preliminary ideas in orthographic, isometric, and 2-point perspective",
      "Modeled the 6-component assembly in SolidWorks with engineering drawings and a bill of materials",
      "Tested and refined the toy in 3D motion over 3 iterations to balance stability and manufacturability"
    ],
    learned: [],
    images: [
      ["images/rocket-built.jpg", "The finished rocket toy with a 3D printed rocket on a laser cut plywood frame", "The finished toy: 3D printed rocket on a laser cut plywood frame"],
      ["images/rocket-assembly.jpg", "SolidWorks assembly of the Scott and Russell linkage moving the rocket", "SolidWorks assembly: the Scott and Russell linkage moving the rocket"],
      ["images/rocket-parts.jpg", "Laser cut plywood parts for the rocket toy", "Laser cut plywood parts"],
      ["images/rocket-part.jpg", "SolidWorks model of the 3D printed rocket", "SolidWorks model of the 3D printed rocket"]
    ],
    repo: "",
    report: ""
  },
  {
    id: "tennis",
    title: "Tennis Ball Machine",
    status: "Built",
    year: "Summer 2025",
    role: "Designer and builder",
    tools: "Hand sketching, soldering",
    short: "A tennis ball machine built from salvaged plywood and brackets, with a soldered motor circuit powered by a leaf blower battery.",
    objective: "Build a working tennis ball machine from salvaged garage materials.",
    results: [
      "Hand sketched the design and assembled it from salvaged plywood and brackets",
      "Aligned the feeding chute with the wheels for reliable firing",
      "Soldered the motor wires and built a parallel circuit with a manual switch",
      "Fixed insufficient motor rpm by switching to a leaf blower battery"
    ],
    learned: [],
    images: [
      ["images/tennis-side.jpg", "Tennis ball machine with feed hose, side view", "Side view with the feed hose"],
      ["images/tennis-front.jpg", "Tennis ball machine, view of the two drive wheels", "The two drive wheels and motor wiring"]
    ],
    repo: "",
    report: ""
  },
  {
    id: "gokart",
    title: "ASME Go Kart",
    status: "Built",
    year: "Sep 2025 to May 2026",
    role: "Design and Manufacturing",
    tools: "Fusion (modeling and FEA), welding",
    short: "Designed and built a go-kart with a 30 mph top speed that handles a curvy course, finishing $153 under budget.",
    objective: "Design and build a go-kart that reaches a top speed of 30 mph and can maneuver a curvy course, within a $1,300 budget.",
    results: [
      "Researched 3 chassis options before choosing the frame design",
      "Modeled the steering components in Fusion and ran FEA in Fusion Simulation to achieve a 2.0 factor of safety",
      "Cut 18 square steel tubes into 6 different lengths with a miter saw, tack welded them onto a board, then fully welded each joint to finish the frame",
      "Assembled the rear axle and steering system and mounted the engine and seat with clearance for the belt cover",
      "Finished $153 under the $1,300 budget"
    ],
    learned: [
      "Most of our problems came from measurements that were not accurate enough, like tie rods that were too long and a crooked brake mount. We fixed them, but better preparation would have avoided them.",
      "Next time I would improve the rear axle mounting and support, and place the seat better, adjusting the steering system to match."
    ],
    images: [
      ["images/kart-final.jpg", "Finished go-kart, side view", "The finished kart"],
      ["images/kart-cad.jpg", "CAD model of the go-kart", "CAD model of the kart"],
      ["images/kart-frame.jpg", "Kart frame with axle and steering installed", "Frame with the rear axle and steering installed"],
      ["images/kart-seat.jpg", "Seat and steering area of the kart", "Seat and steering area"]
    ],
    repo: "",
    report: ""
  }
];

/* Skills come from your resume. Each skill lists the project ids where you used it. */
const SKILLS = [
  { area: "Design", items: [
    ["SolidWorks", ["nasa", "rtx", "rocket"]],
    ["Engineering Drawings", ["nasa", "rocket"]]
  ]},
  { area: "Analysis", items: [
    ["FEA", ["gokart"]],
    ["Trade Studies", ["rtx"]]
  ]},
  { area: "Manufacturing", items: [
    ["FDM Printing", ["rocket"]],
    ["Laser Cutting", ["rocket"]],
    ["Welding", ["gokart"]],
    ["Soldering", ["tennis"]]
  ]},
  { area: "Communication", items: [
    ["Technical Writing", ["nasa"]],
    ["Microsoft Office (PowerPoint, Excel, Word)", []]
  ]}
];
