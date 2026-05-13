
const services = [
  {
    id: 1,
    name: "Radiographic Testing (RT)",
    shortDescription:
      "Inspection method using radiation to detect internal weld and material defects.",
    detailedDescription:
      "Radiographic Testing (RT) or Industrial Radiography is a non-destructive testing (NDT) method of inspecting materials for hidden flaws by using the ability of short wavelength electromagnetic radiation (high energy photons) to penetrate various materials. Two radioactive sources are available for industrial use: X-ray and Gamma-ray. The choice of radiation sources depends on factors including size of the component and material thickness. Advantages include inspection of a wide variety of material types, ability to inspect assembled components, minimum surface preparation required, sensitivity to changes in thickness, corrosion, voids, cracks and material density changes, and the ability to provide a permanent record.",
    category: "Radiographic",
  },
  {
    id: 2,
    name: "Industrial X-Ray Testing",
    shortDescription:
      "Uses X-ray technology to identify cracks, porosity, and hidden defects in components.",
    detailedDescription:
      "Industrial X-Ray Testing uses X-ray radiation sources to detect internal flaws including cracks, porosity, and hidden defects in industrial components. It is performed under strict regulatory safety guidelines due to the radioactivity involved.",
    category: "Radiographic",
  },
  {
    id: 3,
    name: "Ultrasonic Testing (UT)",
    shortDescription:
      "Uses high-frequency sound waves to detect internal flaws and measure thickness.",
    detailedDescription:
      "Ultrasonic Testing (UT) is a non-destructive testing technique based on the propagation of ultrasonic waves in the object or material tested. Very short ultrasonic pulse-waves with center frequencies ranging from 0.1–15 MHz are transmitted into materials to detect internal flaws or characterize materials. Sound waves travel through materials and are reflected at interfaces; the reflected beam is detected and analyzed to define the presence and location of flaws.",
    category: "Ultrasonic",
  },
  {
    id: 4,
    name: "Ultrasonic Thickness Gauging (UTG)",
    shortDescription:
      "Measures material thickness to monitor corrosion and wear.",
    detailedDescription:
      "Ultrasonic Thickness Gauging (UTG) is a specialized application of ultrasonic testing used to measure material thickness non-destructively, commonly used for monitoring corrosion and wear in pipework and structural components.",
    category: "Ultrasonic",
  },
  {
    id: 5,
    name: "Liquid Penetrant Testing (PT/LPT)",
    shortDescription:
      "Surface inspection method used to detect cracks and discontinuities on metals.",
    detailedDescription:
      "Penetrant Testing (PT), also called Liquid Penetrant Inspection (LPI) or Dye Penetrant Inspection (DPI), is a non-destructive method for finding discontinuities open to the surface of solid and essentially non-porous materials. Liquid penetrant seeps into minute surface openings (as fine as 4 micro inch in width) by capillary action, making it suitable for detecting surface cracks, laps, porosity, shrinkage areas, lamination, and similar discontinuities in castings, forgings, and welds. Its major limitation is that it can detect only imperfections open to the surface.",
    category: "Surface Testing",
  },
  {
    id: 6,
    name: "Magnetic Particle Testing (MPT/MT)",
    shortDescription:
      "Detects surface and near-surface defects in ferromagnetic materials.",
    detailedDescription:
      "Magnetic Particle Inspection (MPI) is a non-destructive testing process for detecting surface and slightly subsurface discontinuities in ferromagnetic materials such as iron, nickel, cobalt, and their alloys. The process puts a magnetic field into the part, causing discontinuities to produce a leakage field at the surface. Finely divided ferromagnetic particles applied over the surface are gathered and held by the leakage field, forming an outline of the discontinuity indicating its location, size, shape, and extent.",
    category: "Surface Testing",
  },
  {
    id: 7,
    name: "Post Weld Heat Treatment (PWHT) / Stress Relieving (SR)",
    shortDescription:
      "Heat treatment process performed after welding to reduce residual stress, improve material properties, and enhance weld life and safety.",
    detailedDescription:
      "Post Weld Heat Treatment (PWHT) is a method for reducing and redistributing residual stresses in material introduced by welding. It also restores the macro structure of steel and is mandatory in high-pressure applications. PWHT eliminates the effects by heating, soaking, and cooling the weld area in a controlled manner to temperatures below the first transformation point. A commonly used guideline is that joints should be soaked at peak temperature for 1 hour for each 25mm (1 inch) of thickness. PWHT at higher temperatures can also reduce hardness of the as-welded structure, improving ductility and reducing risks of brittle fracture.",
    category: "Heat Treatment",
  },
  {
    id: 8,
    name: "Welding Inspection",
    shortDescription:
      "Ensures weld quality, safety, and compliance with industry standards.",
    detailedDescription:
      "Welding Inspection is a comprehensive quality assurance process that evaluates welds to ensure they meet applicable codes, standards, and specifications for safety and performance in industrial applications.",
    category: "Inspection",
  },
  {
    id: 9,
    name: "Visual Testing (VT)",
    shortDescription:
      "Basic inspection method used to visually identify surface defects and irregularities.",
    detailedDescription:
      "Visual Testing (VT) is the most fundamental NDT method, using direct or aided visual examination to identify surface defects, irregularities, and non-conformances in materials and welds.",
    category: "Inspection",
  },
  {
    id: 10,
    name: "Industrial Inspection Services",
    shortDescription:
      "Comprehensive quality inspection solutions for industrial projects and equipment.",
    detailedDescription:
      "Industrial Inspection Services cover a wide range of quality assurance activities for industrial projects, equipment, and infrastructure including pipeline inspection, fabrication inspection, and manpower supply for industrial inspection.",
    category: "Inspection",
  },
  {
    id: 11,
    name: "Eddy Current Testing (ECT)",
    shortDescription:
      "Uses electromagnetic induction to detect surface and sub-surface flaws in conductive materials.",
    detailedDescription:
      "Eddy-current testing (ECT) is used in non-destructive testing making use of electromagnetic induction to detect and characterize surface and sub-surface flaws in conductive materials. A coil of conductive wire excited with alternating electrical current produces an alternating magnetic field. When the coil approaches a conductive material, eddy currents are induced. Variations in electrical conductivity and the presence of defects cause changes in eddy current that can be detected by measuring impedance changes in the coil. Applications include Aerospace Component Inspections and Heat exchanger tube inspections.",
    category: "Electromagnetic",
  },
  {
    id: 12,
    name: "Pipeline Inspection",
    shortDescription:
      "Specialized inspection services for pipeline integrity and safety.",
    detailedDescription:
      "Pipeline Inspection services ensure the structural integrity, safety, and regulatory compliance of pipeline systems using a combination of NDT methods.",
    category: "Inspection",
  },
  {
    id: 13,
    name: "Fabrication Inspection",
    shortDescription:
      "Quality inspection during and after fabrication processes.",
    detailedDescription:
      "Fabrication Inspection ensures that manufactured components and structures meet quality standards throughout the fabrication process, from raw material to finished product.",
    category: "Inspection",
  },
  {
    id: 14,
    name: "Manpower Supply for Industrial Inspection",
    shortDescription:
      "Supply of qualified inspection personnel for industrial projects.",
    detailedDescription:
      "Provision of qualified and experienced NDT and inspection manpower to support industrial projects across various sectors.",
    category: "Manpower",
  },
];

export default services;