export const CLINIC = {
  name: "Dr. Shalu Mahajan's Dental & Wellness Clinic",
  shortName: "Dr. Shalu Mahajan",
  doctor: "Dr. Shalu Mahajan",
  tagline: "Your Smile, Our Priority",
  description:
    "Advanced dental care with a gentle, modern, and personalized approach.",
  phone: "+91 8273551192",
  whatsapp: "918273551192",
  email: "contact@drshalumahajan.com",
  address: "Moradabad, Uttar Pradesh, India",
  mapUrl: "https://maps.google.com",
  rating: "4.9",
  reviewCount: "121+",
} as const;

export const SERVICES = [
  {
    title: "Root Canal Treatment",
    description:
      "Painless, advanced root canal procedures using modern rotary endodontics for maximum comfort and precision.",
    icon: "tooth",
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with veneers, bonding, and advanced aesthetic treatments tailored to your unique features.",
    icon: "sparkles",
  },
  {
    title: "Dental Implants",
    description:
      "Permanent tooth replacement solutions with titanium implants that look, feel, and function like natural teeth.",
    icon: "implant",
  },
  {
    title: "Wisdom Tooth Extraction",
    description:
      "Safe and comfortable wisdom tooth removal with minimal downtime using advanced surgical techniques.",
    icon: "extract",
  },
  {
    title: "Pediatric Dentistry",
    description:
      "Gentle, child-friendly dental care in a warm environment that makes every visit a positive experience.",
    icon: "child",
  },
  {
    title: "Smile Designing",
    description:
      "Complete smile makeovers using digital planning and premium materials for a naturally beautiful result.",
    icon: "smile",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Minhajur Rahman",
    initials: "MR",
    text: "Visited Moradabad for my work, and I got a very bad tooth ache. I was looking for a good dentist and I heard about Dr Shalu Mahajan. After consultation, I got my RCT done. She explained me the procedure very well. And it was very painless procedure. Thank you doctor!",
    rating: 5,
    treatment: "Root Canal Treatment",
    timeAgo: "6 months ago",
    color: "from-blue-400 to-blue-600",
    avatar: "/reviews/minhajur-rahman.jpg",
  },
  {
    name: "Pooja Aggarwal",
    initials: "PA",
    text: "I am an NRI and faced a small dental issue while visiting my sister. I have always been wary of dentist visits in India, but Dr. Shalu explained everything to me and discussed short term fix and long term treatment options. She did not push me to pursue the treatment with her. Eventually I did get the treatment done with her. It was painless and she explained things as she went along. Very reassuring for me. Plus her facility was clean and hygienic. I would highly recommend her services to anyone looking for a competent dentist in the area.",
    rating: 5,
    treatment: "General Dentistry",
    timeAgo: "10 months ago",
    color: "from-purple-400 to-purple-600",
    avatar: "/reviews/pooja-aggarwal.jpg",
  },
  {
    name: "Shaleen Sharma",
    initials: "SS",
    text: "The treatment I got is painless. I had always been scared of the dentist chair. I had to undergo a number of procedures to which I had always been on time and the magic Dr. Shalu does while treating is amazing.",
    rating: 5,
    treatment: "General Dentistry",
    timeAgo: "6 months ago",
    color: "from-teal-400 to-teal-600",
    avatar: "/reviews/shaleen-sharma.jpg",
  },
  {
    name: "Suryansh Sharma",
    initials: "SS",
    text: "Recently I had underwent dental implant for my 2 teeth. The procedure was flawless and absolutely painless. I did not face pain even after surgery. I highly recommend this clinic to everyone.",
    rating: 5,
    treatment: "Dental Implants",
    timeAgo: "8 months ago",
    color: "from-indigo-400 to-indigo-600",
    avatar: "/reviews/suryansh-sharma.jpg",
  },
  {
    name: "Neha Agarwal",
    initials: "NA",
    text: "I was really scared of root canals but Dr. Shalu made it completely painless. Finished in one sitting. Very gentle and caring doctor.",
    rating: 5,
    treatment: "Root Canal Treatment",
    timeAgo: "2 weeks ago",
    color: "from-blue-400 to-blue-600",
  },
  {
    name: "Mohd Irfan",
    initials: "MI",
    text: "Best dentist in Moradabad. Got my smile designing done here and the results are amazing. Clinic is very clean and staff is polite.",
    rating: 5,
    treatment: "Smile Designing",
    timeAgo: "1 month ago",
    color: "from-emerald-400 to-emerald-600",
  },
  {
    name: "Priya Sharma",
    initials: "PS",
    text: "Took my 5 year old daughter for her first dental checkup. Dr. Shalu was so patient with her. My daughter actually wants to go back!",
    rating: 5,
    treatment: "Pediatric Dentistry",
    timeAgo: "3 weeks ago",
    color: "from-purple-400 to-purple-600",
  },
  {
    name: "Rajesh Tyagi",
    initials: "RT",
    text: "Got dental implants done. The whole process was smooth and the result looks completely natural. Dr. Shalu explained everything clearly.",
    rating: 5,
    treatment: "Dental Implants",
    timeAgo: "1 month ago",
    color: "from-amber-400 to-amber-600",
  },
  {
    name: "Sunita Devi",
    initials: "SD",
    text: "Very happy with my treatment. The clinic has all modern equipment. Dr. Shalu is very knowledgeable and gives honest advice. Highly recommended.",
    rating: 5,
    treatment: "General Dentistry",
    timeAgo: "2 months ago",
    color: "from-rose-400 to-rose-600",
  },
  {
    name: "Amit Gupta",
    initials: "AG",
    text: "Had a wisdom tooth removed. Was done quickly with no pain at all. The clinic follows proper hygiene standards. Will visit again for sure.",
    rating: 5,
    treatment: "Wisdom Tooth Extraction",
    timeAgo: "3 months ago",
    color: "from-cyan-400 to-cyan-600",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;
