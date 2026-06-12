export interface Scheme {
  id: string;
  name: string;
  ministry: string;
  state: string;
  benefits: string;
  eligibility: string;
  requiredDocs: string[];
  deadline: string;
  description: string;
  type: string;
}

export const SCHEMES: Scheme[] = [
  {
    id: "sc1",
    name: "PM Scholarship Scheme (PMSS)",
    ministry: "Kendriya Sainik Board",
    state: "Central",
    benefits: "₹3,000/month for girls, ₹2,500/month for boys",
    eligibility: "Wards of Ex-Servicemen/Widows, 60% in Class 12, Professional Degree courses",
    requiredDocs: ["Ex-Servicemen Certificate", "Class 12 Marksheet", "Aadhaar Card", "Bank Passbook"],
    deadline: "2025-11-30",
    description: "Encouraging higher technical and professional education for the dependent wards and widows of Central Armed Police Forces & Assam Rifles personnel.",
    type: "Financial Aid"
  },
  {
    id: "sc2",
    name: "Mukhyamantri Medhavi Vidyarthi Yojana",
    ministry: "Department of Technical Education",
    state: "Madhya Pradesh",
    benefits: "Full Tuition Fee Waiver",
    eligibility: "MP Domicile, 70% in MP Board or 85% in CBSE/ICSE, Family income < ₹6 Lakhs",
    requiredDocs: ["Domicile Certificate", "Income Certificate", "Class 12 Marksheet", "Aadhaar Card", "Admission Proof"],
    deadline: "2025-10-15",
    description: "Financial assistance for meritorious students of Madhya Pradesh to pursue professional courses like Engineering, Medical, and Law.",
    type: "Education"
  },
  {
    id: "sc3",
    name: "Swami Vivekananda Merit-cum-Means Scholarship",
    ministry: "Higher Education Department",
    state: "West Bengal",
    benefits: "₹12,000 to ₹96,000 per year",
    eligibility: "WB Domicile, 60% marks in last qualifying exam, Family income < ₹2.5 Lakhs",
    requiredDocs: ["Income Certificate", "Domicile Certificate", "Marksheet", "Bank Passbook"],
    deadline: "2025-12-31",
    description: "To assist the meritorious students belonging to economically backward families in the State of West Bengal to pursue higher studies.",
    type: "Scholarship"
  },
  {
    id: "sc4",
    name: "Vidyalakshmi Portal Education Loans",
    ministry: "Ministry of Finance",
    state: "Central",
    benefits: "Subsidized Education Loan up to ₹15 Lakhs",
    eligibility: "Indian Nationals securing admission to higher education courses in recognized institutions",
    requiredDocs: ["Admission Letter", "Fee Schedule", "Aadhaar Card", "PAN Card", "Income Proof of Co-borrower"],
    deadline: "Rolling",
    description: "A first-of-its-kind portal for students seeking Education Loan. Provides a single window for students to access information and make applications to multiple banks.",
    type: "Financial Aid"
  },
  {
    id: "sc5",
    name: "Rajiv Gandhi National Fellowship",
    ministry: "Ministry of Social Justice and Empowerment",
    state: "Central",
    benefits: "₹31,000 to ₹35,000 per month + Contingency",
    eligibility: "SC/ST candidates who have passed Post-Graduation and registered for M.Phil/Ph.D",
    requiredDocs: ["Caste Certificate", "PG Marksheet", "Institution Joining Report", "Research Proposal"],
    deadline: "2025-09-30",
    description: "Financial assistance to Scheduled Caste and Scheduled Tribe students for pursuing higher studies leading to M.Phil/Ph.D.",
    type: "Fellowship"
  },
  {
    id: "sc6",
    name: "National Fellowship for OBC Students",
    ministry: "Ministry of Social Justice & Empowerment",
    state: "Central",
    benefits: "₹31,000 to ₹35,000 per month",
    eligibility: "OBC candidates who have qualified UGC-NET or CSIR-NET and registered for M.Phil/Ph.D",
    requiredDocs: ["OBC Certificate", "NET Award Letter", "Institution Joining Report"],
    deadline: "2025-10-31",
    description: "Scheme to increase opportunities for students of Other Backward Classes (OBCs) for pursuing higher education leading to degrees such as M.Phil. and Ph.D.",
    type: "Fellowship"
  },
  {
    id: "sc7",
    name: "Dr. Ambedkar Pre-Matric Scholarship",
    ministry: "Ministry of Social Justice",
    state: "Central",
    benefits: "₹2,250 to ₹3,500 per year",
    eligibility: "SC students studying in Classes 9 and 10, Family income < ₹2.5 Lakhs",
    requiredDocs: ["Caste Certificate", "Income Certificate", "Previous Year Marksheet"],
    deadline: "2025-08-31",
    description: "To support parents of SC children for education of their wards studying in classes IX and X so that the incidence of drop-out is minimized.",
    type: "Education"
  },
  {
    id: "sc8",
    name: "WARB Scholarship Scheme",
    ministry: "Ministry of Home Affairs",
    state: "Central",
    benefits: "₹3,000/month for girls, ₹2,500/month for boys",
    eligibility: "Wards of CAPFs & AR personnel (Deceased/Disabled/Ex-CAPFs/Serving)",
    requiredDocs: ["Service/Discharge Certificate", "Aadhaar Card", "Bank Passbook", "Class 12 Marksheet"],
    deadline: "2025-11-15",
    description: "Financial assistance to the wards of Central Armed Police Forces & Assam Rifles personnel to pursue technical and professional education.",
    type: "Scholarship"
  },
  {
    id: "sc9",
    name: "Mukhyamantri Yuva Swavalamban Yojana",
    ministry: "Education Department",
    state: "Gujarat",
    benefits: "50% of tuition fee or up to ₹2 Lakhs",
    eligibility: "Gujarat Domicile, 80+ percentile in 10th/12th, Family income < ₹6 Lakhs",
    requiredDocs: ["Domicile Certificate", "Income Certificate", "Marksheet", "Fee Receipt", "Aadhaar Card"],
    deadline: "2025-12-31",
    description: "Financial assistance to meritorious and needy students of Gujarat state for pursuing higher education.",
    type: "Financial Aid"
  },
  {
    id: "sc10",
    name: "E-Kalyan Scholarship Scheme",
    ministry: "Welfare Department",
    state: "Jharkhand",
    benefits: "Tuition fee reimbursement and maintenance allowance",
    eligibility: "Jharkhand Domicile, SC/ST/OBC category, Family income < ₹2.5 Lakhs (SC/ST) or ₹1.5 Lakhs (OBC)",
    requiredDocs: ["Caste Certificate", "Income Certificate", "Residential Certificate", "Bonafide Certificate"],
    deadline: "2025-10-31",
    description: "Post-matric scholarship scheme for the welfare of SC, ST and Backward Class students of Jharkhand.",
    type: "Scholarship"
  },
  {
    id: "sc11",
    name: "Pragati Scholarship for Girls",
    ministry: "AICTE",
    state: "Central",
    benefits: "₹50,000 per annum",
    eligibility: "Girl students admitted to first year of AICTE approved degree/diploma courses, Family income < ₹8 Lakhs",
    requiredDocs: ["Income Certificate", "Admission Letter", "Aadhaar Card", "Bank Passbook"],
    deadline: "2025-11-30",
    description: "Scheme being implemented by AICTE aimed at providing assistance for Advancement of Girls pursuing Technical Education.",
    type: "Scholarship"
  },
  {
    id: "sc12",
    name: "Saksham Scholarship Scheme",
    ministry: "AICTE",
    state: "Central",
    benefits: "₹50,000 per annum",
    eligibility: "Specially abled students with disability > 40%, admitted to AICTE approved courses, Family income < ₹8 Lakhs",
    requiredDocs: ["Disability Certificate", "Income Certificate", "Admission Letter", "Aadhaar Card"],
    deadline: "2025-11-30",
    description: "Scheme aimed at providing encouragement and support to specially abled children to pursue Technical Education.",
    type: "Financial Aid"
  }
];