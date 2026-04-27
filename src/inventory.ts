import { Product } from "./types";

export const inventory: Product[] = [
  {
    id: "sram-red-axs-rd",
    name: "SRAM RED eTap AXS Rear Derailleur",
    brand: "SRAM",
    category: "Drivetrain",
    weight: 275,
    material: "Carbon Cage, Ceramic Bearings",
    price: 750,
    stock: 5,
    technologies: ["AXS", "Orbit Chain Management", "X-SYNC"],
    compatibility: ["12-speed", "AXS Apps", "Max 33T"],
    description: "The heart of the connected cockpit.",
    performanceBenefit: "Reduces chain slap and increases shifting precision under load."
  },
  {
    id: "shimano-dura-ace-9270",
    name: "Dura-Ace C50 Wheelset",
    brand: "Shimano",
    category: "Wheels",
    weight: 1461,
    material: "Carbon Fiber",
    price: 2100,
    stock: 2,
    technologies: ["D2 Rim", "OPTBAL Lacing", "Science of Speed"],
    compatibility: ["12-speed Shimano", "Disc Brake", "Tubeless"],
    description: "Perfect balance of aerodynamics and weight.",
    performanceBenefit: "Saves ~5 watts at 40km/h vs C40 series."
  },
  {
    id: "enve-ses-45",
    name: "ENVE SES 4.5 Wheelset",
    brand: "ENVE",
    category: "Wheels",
    weight: 1452,
    material: "Carbon Fiber",
    price: 2850,
    stock: 3,
    technologies: ["Wide Hookless Bead", "Anti-Pinch Flat"],
    compatibility: ["XDR/Shimano", "Disc Brake", "Tubeless Only"],
    description: "Real-world fast.",
    performanceBenefit: "Optimized for 27-29mm tires, maximizing aero efficiency and comfort."
  },
  {
    id: "darimo-t1-loop",
    name: "Darimo T1 Loop Seatpost",
    brand: "Darimo",
    category: "Components",
    weight: 70,
    material: "Carbon Fiber (Unidirectional)",
    price: 320,
    stock: 1,
    technologies: ["Dyneema Loops", "Handcrafted in Spain"],
    compatibility: ["Round Rails", "Oval Rails (with adapter)"],
    description: "The lightest seatpost in the world.",
    performanceBenefit: "Saves up to 150g over standard carbon posts, improving W/kg on climbs."
  },
  {
    id: "sram-xx-sl-eagle",
    name: "SRAM XX SL Eagle Transmission",
    brand: "SRAM",
    category: "Drivetrain",
    weight: 1540,
    material: "Forged Aluminum, Carbon",
    price: 2200,
    stock: 4,
    technologies: ["T-Type", "Full Mount", "Magic Pulley"],
    compatibility: ["UDH Frames only", "12-speed T-Type"],
    description: "The peak of MTB performance.",
    performanceBenefit: "Shifts flawlessly under full power, no derailleur hanger needed."
  }
];
