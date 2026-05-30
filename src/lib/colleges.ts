import { College } from "@/types/college";

export const COLLEGES: College[] = [
  {
    id: "1",
    slug: "iit-bombay",
    name: "Indian Institute of Technology Bombay",
    shortName: "IIT Bombay",
    city: "Mumbai",
    state: "Maharashtra",
    type: "IIT",
    established: 1958,
    annualFees: 230000,
    rating: 4.8,
    accent: "#1f3a5f",
    overview:
      "IIT Bombay is one of India's premier engineering and research institutions. Known for its rigorous academic standards, world-class faculty, and strong industry connections, IIT Bombay consistently ranks among the top engineering colleges in the country and produces graduates who go on to lead in technology, research, and entrepreneurship globally.",
    facilities: ["Central Library", "Sports Complex", "Hostels", "Research Labs", "Innovation Hub", "Medical Centre"],
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", annualFees: 230000, seats: 120 },
      { name: "B.Tech Electrical Engineering", duration: "4 years", annualFees: 230000, seats: 100 },
      { name: "M.Tech", duration: "2 years", annualFees: 150000, seats: 400 },
      { name: "MBA", duration: "2 years", annualFees: 800000, seats: 130 },
    ],
    placements: {
      averagePackageLpa: 21.8,
      highestPackageLpa: 230,
      placementRate: 95,
      topRecruiters: ["Google", "Microsoft", "Goldman Sachs", "McKinsey", "Apple", "Meta"],
    },
    reviews: [
      { author: "Aarav S.", rating: 5, text: "Best decision of my life. The peer group alone is worth it.", date: "2025-08-12" },
      { author: "Priya M.", rating: 4, text: "Academically intense but the exposure and opportunities are unmatched.", date: "2025-06-04" },
    ],
  },
  {
    id: "2",
    slug: "iit-delhi",
    name: "Indian Institute of Technology Delhi",
    shortName: "IIT Delhi",
    city: "New Delhi",
    state: "Delhi",
    type: "IIT",
    established: 1961,
    annualFees: 225000,
    rating: 4.7,
    accent: "#7a1f1f",
    overview:
      "IIT Delhi is a leading institute for technical education and research in India. Located in the heart of the national capital, it offers unparalleled industry exposure, world-class infrastructure, and a vibrant campus life. The institute is known for its strong programs in engineering, sciences, and management.",
    facilities: ["Central Library", "Research Park", "Sports Facilities", "Hostels", "Auditorium", "Health Centre"],
    courses: [
      { name: "B.Tech Computer Science", duration: "4 years", annualFees: 225000, seats: 110 },
      { name: "B.Tech Mechanical Engineering", duration: "4 years", annualFees: 225000, seats: 95 },
      { name: "M.Sc.", duration: "2 years", annualFees: 90000, seats: 200 },
    ],
    placements: {
      averagePackageLpa: 20.4,
      highestPackageLpa: 200,
      placementRate: 93,
      topRecruiters: ["Microsoft", "Amazon", "Adobe", "Bain", "BCG", "Uber"],
    },
    reviews: [
      { author: "Rohan K.", rating: 5, text: "Brilliant faculty and infrastructure. Delhi location helps a lot.", date: "2025-09-01" },
      { author: "Sneha R.", rating: 4, text: "Workload is heavy but you grow tremendously.", date: "2025-05-22" },
    ],
  },
  {
    id: "3",
    slug: "bits-pilani",
    name: "Birla Institute of Technology and Science, Pilani",
    shortName: "BITS Pilani",
    city: "Pilani",
    state: "Rajasthan",
    type: "Deemed",
    established: 1964,
    annualFees: 485000,
    rating: 4.6,
    accent: "#5c3a1f",
    overview:
      "BITS Pilani is a private deemed university famous for its rigorous merit-based admission via BITSAT, its flexible curriculum, and its strong alumni network across the global tech industry. The Practice School program offers students real-world industry experience as part of the curriculum.",
    facilities: ["Library", "Sports Complex", "Hostels", "Innovation Cell", "Auditorium", "Tech Park"],
    courses: [
      { name: "B.E. Computer Science", duration: "4 years", annualFees: 485000, seats: 250 },
      { name: "B.E. Electronics", duration: "4 years", annualFees: 485000, seats: 180 },
      { name: "M.Sc. Economics", duration: "5 years", annualFees: 485000, seats: 60 },
    ],
    placements: {
      averagePackageLpa: 18.2,
      highestPackageLpa: 105,
      placementRate: 92,
      topRecruiters: ["Microsoft", "Goldman Sachs", "Oracle", "Cisco", "Texas Instruments", "Flipkart"],
    },
    reviews: [
      { author: "Karan V.", rating: 5, text: "Flexible curriculum lets you explore. Practice School is gold.", date: "2025-07-18" },
      { author: "Anika D.", rating: 4, text: "Campus is in a small town but the academics are top-tier.", date: "2025-04-30" },
    ],
  },
  {
    id: "4",
    slug: "iim-ahmedabad",
    name: "Indian Institute of Management Ahmedabad",
    shortName: "IIM Ahmedabad",
    city: "Ahmedabad",
    state: "Gujarat",
    type: "IIM",
    established: 1961,
    annualFees: 1450000,
    rating: 4.9,
    accent: "#8a3f1f",
    overview:
      "IIM Ahmedabad is India's most prestigious business school and consistently ranks among Asia's best. The flagship two-year Post Graduate Programme in Management is one of the most selective in the world, with an emphasis on the case method of teaching and a globally recognized faculty.",
    facilities: ["Vikram Sarabhai Library", "Hostels", "Sports Centre", "Auditoriums", "IT Infrastructure"],
    courses: [
      { name: "PGP (MBA)", duration: "2 years", annualFees: 1450000, seats: 400 },
      { name: "PGPX (1-year MBA)", duration: "1 year", annualFees: 3100000, seats: 145 },
      { name: "PhD (FPM)", duration: "4-5 years", annualFees: 0, seats: 35 },
    ],
    placements: {
      averagePackageLpa: 34.5,
      highestPackageLpa: 130,
      placementRate: 100,
      topRecruiters: ["McKinsey", "BCG", "Bain", "JP Morgan", "Goldman Sachs", "Amazon"],
    },
    reviews: [
      { author: "Vikrant J.", rating: 5, text: "Transformative two years. Case method changes how you think.", date: "2025-08-25" },
      { author: "Meera P.", rating: 5, text: "The brand alone opens doors. Network is everything.", date: "2025-03-15" },
    ],
  },
  {
    id: "5",
    slug: "bennett-university",
    name: "Bennett University",
    shortName: "Bennett University",
    city: "Greater Noida",
    state: "Uttar Pradesh",
    type: "Private",
    established: 2016,
    annualFees: 350000,
    rating: 4.2,
    accent: "#2f5d3a",
    overview:
      "Bennett University, established by the Times Group, is a private university known for its strong industry-linked programs, modern campus, and growing reputation in media, business, and engineering education. The university offers a contemporary curriculum with significant focus on practical exposure and entrepreneurship.",
    facilities: ["Library", "Media Lab", "Innovation Lab", "Hostels", "Sports Complex", "Cafeteria"],
    courses: [
      { name: "BBA", duration: "3 years", annualFees: 350000, seats: 180 },
      { name: "BBA (Honours)", duration: "4 years", annualFees: 370000, seats: 120 },
      { name: "B.Tech CSE", duration: "4 years", annualFees: 400000, seats: 240 },
      { name: "B.A. Journalism", duration: "3 years", annualFees: 280000, seats: 90 },
    ],
    placements: {
      averagePackageLpa: 8.6,
      highestPackageLpa: 42,
      placementRate: 86,
      topRecruiters: ["Times Internet", "Deloitte", "EY", "Wipro", "TCS", "HDFC Bank"],
    },
    reviews: [
      { author: "Aditya G.", rating: 4, text: "Modern campus, good faculty. BBA program has solid analytics focus.", date: "2025-09-12" },
      { author: "Ishita N.", rating: 4, text: "Industry interaction is the strongest part. Placements improving year over year.", date: "2025-06-28" },
    ],
  },
  {
    id: "6",
    slug: "amity-university-noida",
    name: "Amity University Noida",
    shortName: "Amity Noida",
    city: "Noida",
    state: "Uttar Pradesh",
    type: "Private",
    established: 2005,
    annualFees: 280000,
    rating: 4.0,
    accent: "#4a2f7a",
    overview:
      "Amity University Noida is one of the largest private universities in India, offering an enormous range of programs across disciplines. Known for its sprawling campus, international tie-ups, and large student community, Amity provides extensive specialization options especially in business, technology, and creative fields.",
    facilities: ["Central Library", "Sports Complex", "Hostels", "Auditoriums", "Research Centres", "Health Centre"],
    courses: [
      { name: "BBA", duration: "3 years", annualFees: 280000, seats: 600 },
      { name: "BBA (Digital Marketing)", duration: "3 years", annualFees: 295000, seats: 120 },
      { name: "BBA (Business Analytics)", duration: "3 years", annualFees: 310000, seats: 120 },
      { name: "B.Tech CSE", duration: "4 years", annualFees: 360000, seats: 480 },
    ],
    placements: {
      averagePackageLpa: 6.4,
      highestPackageLpa: 38,
      placementRate: 82,
      topRecruiters: ["Accenture", "Cognizant", "Infosys", "HCL", "Wipro", "Deloitte"],
    },
    reviews: [
      { author: "Rishabh T.", rating: 4, text: "Wide specialization options. Campus life is vibrant.", date: "2025-07-30" },
      { author: "Tanya B.", rating: 4, text: "Lots of clubs and events. Placements depend on your effort.", date: "2025-05-10" },
    ],
  },
  {
    id: "7",
    slug: "ashoka-university",
    name: "Ashoka University",
    shortName: "Ashoka University",
    city: "Sonipat",
    state: "Haryana",
    type: "Private",
    established: 2014,
    annualFees: 950000,
    rating: 4.5,
    accent: "#6b1f3a",
    overview:
      "Ashoka University is a leading liberal arts university in India, modeled on top global liberal arts institutions. It emphasizes critical thinking, interdisciplinary learning, and a strong foundation in humanities and social sciences alongside business and computer science programs.",
    facilities: ["Library", "Residential Houses", "Sports Facilities", "Auditorium", "Research Centres", "Health Centre"],
    courses: [
      { name: "BA (Liberal Arts)", duration: "3 years", annualFees: 950000, seats: 600 },
      { name: "BSc Economics", duration: "3 years", annualFees: 950000, seats: 100 },
      { name: "BSc Computer Science", duration: "3 years", annualFees: 950000, seats: 80 },
    ],
    placements: {
      averagePackageLpa: 11.5,
      highestPackageLpa: 55,
      placementRate: 78,
      topRecruiters: ["McKinsey", "BCG", "Deloitte", "JP Morgan", "Google", "Bain"],
    },
    reviews: [
      { author: "Devika R.", rating: 5, text: "Liberal arts is genuinely transformative. Peer group is exceptional.", date: "2025-09-05" },
      { author: "Aryan S.", rating: 4, text: "Expensive but the experience and faculty quality justify it.", date: "2025-06-15" },
    ],
  },
  {
    id: "8",
    slug: "shiv-nadar-university",
    name: "Shiv Nadar University",
    shortName: "Shiv Nadar",
    city: "Greater Noida",
    state: "Uttar Pradesh",
    type: "Private",
    established: 2011,
    annualFees: 425000,
    rating: 4.3,
    accent: "#1f4a5a",
    overview:
      "Shiv Nadar University is a research-driven, multidisciplinary university founded by the HCL founder. It offers a strong curriculum across engineering, natural sciences, humanities, and management, with significant emphasis on undergraduate research and a residential campus model.",
    facilities: ["Library", "Research Labs", "Hostels", "Sports Complex", "Auditorium", "Health Centre"],
    courses: [
      { name: "B.Tech CSE", duration: "4 years", annualFees: 425000, seats: 200 },
      { name: "BBA", duration: "3 years", annualFees: 395000, seats: 90 },
      { name: "BSc Research", duration: "4 years", annualFees: 415000, seats: 120 },
    ],
    placements: {
      averagePackageLpa: 9.8,
      highestPackageLpa: 51,
      placementRate: 84,
      topRecruiters: ["HCL", "Microsoft", "Amazon", "Deloitte", "Adobe", "JP Morgan"],
    },
    reviews: [
      { author: "Mihir L.", rating: 4, text: "Research focus is real. Faculty actually care about students.", date: "2025-08-08" },
      { author: "Sara F.", rating: 4, text: "Underrated campus. Quality is genuinely high.", date: "2025-05-25" },
    ],
  },
  {
    id: "9",
    slug: "vit-vellore",
    name: "Vellore Institute of Technology",
    shortName: "VIT Vellore",
    city: "Vellore",
    state: "Tamil Nadu",
    type: "Deemed",
    established: 1984,
    annualFees: 198000,
    rating: 4.1,
    accent: "#1f5c4a",
    overview:
      "VIT Vellore is one of India's largest deemed universities, known for its engineering programs, large international student community, and consistent placement record. The flexible credit system and FFCS (Fully Flexible Credit System) allow students considerable autonomy in course selection.",
    facilities: ["Library", "Sports Complex", "Hostels", "Tech Park", "Auditorium", "Hospital"],
    courses: [
      { name: "B.Tech CSE", duration: "4 years", annualFees: 198000, seats: 600 },
      { name: "B.Tech Mechanical", duration: "4 years", annualFees: 175000, seats: 240 },
      { name: "MBA", duration: "2 years", annualFees: 380000, seats: 180 },
    ],
    placements: {
      averagePackageLpa: 9.2,
      highestPackageLpa: 88,
      placementRate: 90,
      topRecruiters: ["Microsoft", "Amazon", "Cognizant", "TCS", "Infosys", "Wipro"],
    },
    reviews: [
      { author: "Naman C.", rating: 4, text: "Massive placement drives. CSE here is genuinely strong.", date: "2025-09-20" },
      { author: "Pooja V.", rating: 4, text: "Big campus, lots of clubs, decent academics.", date: "2025-04-12" },
    ],
  },
  {
    id: "10",
    slug: "srm-chennai",
    name: "SRM Institute of Science and Technology",
    shortName: "SRM Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    type: "Deemed",
    established: 1985,
    annualFees: 250000,
    rating: 3.9,
    accent: "#5a2f1f",
    overview:
      "SRM Institute of Science and Technology is a private deemed university with a sprawling campus near Chennai. It offers a wide range of engineering, management, medical, and law programs, and is known for its international collaborations and large industry partnership network.",
    facilities: ["Library", "Sports Complex", "Hostels", "Hospital", "Research Centres", "Tech Park"],
    courses: [
      { name: "B.Tech CSE", duration: "4 years", annualFees: 250000, seats: 720 },
      { name: "B.Tech IT", duration: "4 years", annualFees: 250000, seats: 240 },
      { name: "MBA", duration: "2 years", annualFees: 320000, seats: 240 },
    ],
    placements: {
      averagePackageLpa: 7.4,
      highestPackageLpa: 51,
      placementRate: 84,
      topRecruiters: ["Cognizant", "TCS", "Infosys", "Accenture", "Wipro", "Capgemini"],
    },
    reviews: [
      { author: "Harsh M.", rating: 4, text: "Huge campus, lots of opportunities. You have to be proactive.", date: "2025-08-30" },
      { author: "Riya K.", rating: 3, text: "Quality varies by department. CSE is the strongest.", date: "2025-06-02" },
    ],
  },
  {
    id: "11",
    slug: "manipal-institute",
    name: "Manipal Institute of Technology",
    shortName: "Manipal MIT",
    city: "Manipal",
    state: "Karnataka",
    type: "Deemed",
    established: 1957,
    annualFees: 380000,
    rating: 4.3,
    accent: "#1f5a6b",
    overview:
      "Manipal Institute of Technology, part of MAHE, is one of India's oldest and most respected private engineering institutions. The Manipal campus has the feel of a small university town and the institute is known for its strong alumni network and consistent placement track record.",
    facilities: ["Library", "Innovation Centre", "Hostels", "Sports Complex", "Auditorium", "Hospital"],
    courses: [
      { name: "B.Tech CSE", duration: "4 years", annualFees: 380000, seats: 240 },
      { name: "B.Tech Electronics", duration: "4 years", annualFees: 380000, seats: 180 },
      { name: "B.Tech Mechanical", duration: "4 years", annualFees: 360000, seats: 180 },
    ],
    placements: {
      averagePackageLpa: 11.2,
      highestPackageLpa: 65,
      placementRate: 89,
      topRecruiters: ["Microsoft", "Amazon", "JP Morgan", "Cisco", "Deloitte", "Goldman Sachs"],
    },
    reviews: [
      { author: "Akshay N.", rating: 4, text: "Manipal as a town is part of the experience. Strong CSE program.", date: "2025-07-22" },
      { author: "Bhavya P.", rating: 4, text: "Faculty is hit or miss but peer learning is excellent.", date: "2025-05-18" },
    ],
  },
  {
    id: "12",
    slug: "christ-university",
    name: "Christ University",
    shortName: "Christ Bangalore",
    city: "Bangalore",
    state: "Karnataka",
    type: "Deemed",
    established: 1969,
    annualFees: 195000,
    rating: 4.4,
    accent: "#3a1f5a",
    overview:
      "Christ University, located in Bangalore, is a leading institution for business, commerce, humanities, and law programs. Known for its disciplined academic culture, urban campus, and strong placements in finance and consulting, it attracts students from across India.",
    facilities: ["Library", "Auditoriums", "Sports Facilities", "Hostels", "Cafeteria", "Health Centre"],
    courses: [
      { name: "BBA", duration: "3 years", annualFees: 195000, seats: 480 },
      { name: "BBA (Finance)", duration: "3 years", annualFees: 215000, seats: 120 },
      { name: "B.Com (Honours)", duration: "3 years", annualFees: 175000, seats: 360 },
      { name: "MBA", duration: "2 years", annualFees: 420000, seats: 180 },
    ],
    placements: {
      averagePackageLpa: 6.8,
      highestPackageLpa: 24,
      placementRate: 88,
      topRecruiters: ["Deloitte", "EY", "KPMG", "Accenture", "ICICI Bank", "HDFC Bank"],
    },
    reviews: [
      { author: "Nikhil A.", rating: 5, text: "Strong commerce/business programs. Bangalore location is a huge plus.", date: "2025-09-10" },
      { author: "Aisha S.", rating: 4, text: "Disciplined environment. Great if you want structure.", date: "2025-06-20" },
    ],
  },
  {
    id: "13",
    slug: "symbiosis-pune",
    name: "Symbiosis Institute of Business Management",
    shortName: "SIBM Pune",
    city: "Pune",
    state: "Maharashtra",
    type: "Deemed",
    established: 1978,
    annualFees: 1050000,
    rating: 4.5,
    accent: "#7a3a1f",
    overview:
      "SIBM Pune is one of India's top private business schools, part of the Symbiosis International University. The two-year MBA program is among the most selective in the country and the institute is well-regarded for its marketing, HR, and operations specializations.",
    facilities: ["Library", "Hostels", "Auditorium", "Sports Complex", "Cafeteria", "Computer Centres"],
    courses: [
      { name: "MBA", duration: "2 years", annualFees: 1050000, seats: 240 },
      { name: "MBA (Innovation & Entrepreneurship)", duration: "2 years", annualFees: 1150000, seats: 60 },
    ],
    placements: {
      averagePackageLpa: 25.1,
      highestPackageLpa: 64,
      placementRate: 100,
      topRecruiters: ["Deloitte", "EY", "Accenture Strategy", "TCS", "Cognizant", "Aditya Birla Group"],
    },
    reviews: [
      { author: "Kunal D.", rating: 4, text: "Strong placements. Marketing specialization is well-known.", date: "2025-08-05" },
      { author: "Sneha A.", rating: 5, text: "Great peer group and faculty. Worth the investment.", date: "2025-05-30" },
    ],
  },
  {
    id: "14",
    slug: "nmims-mumbai",
    name: "Narsee Monjee Institute of Management Studies",
    shortName: "NMIMS Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    type: "Deemed",
    established: 1981,
    annualFees: 1140000,
    rating: 4.4,
    accent: "#1f3a7a",
    overview:
      "NMIMS Mumbai is a leading private deemed university with strong programs in business, finance, and engineering. The Mumbai location offers unmatched proximity to India's financial capital and the institute's MBA program is consistently ranked among the top in the country.",
    facilities: ["Library", "Auditoriums", "Computer Labs", "Cafeteria", "Sports Facilities"],
    courses: [
      { name: "MBA", duration: "2 years", annualFees: 1140000, seats: 600 },
      { name: "BBA", duration: "3 years", annualFees: 390000, seats: 360 },
      { name: "B.Tech", duration: "4 years", annualFees: 425000, seats: 240 },
    ],
    placements: {
      averagePackageLpa: 19.6,
      highestPackageLpa: 56,
      placementRate: 98,
      topRecruiters: ["Goldman Sachs", "JP Morgan", "Deloitte", "Accenture", "Citi", "HDFC Bank"],
    },
    reviews: [
      { author: "Rahul B.", rating: 4, text: "Mumbai location is everything for finance careers.", date: "2025-09-18" },
      { author: "Diya M.", rating: 5, text: "Strong brand, strong placements. Network is real.", date: "2025-04-22" },
    ],
  },
  {
    id: "15",
    slug: "delhi-university",
    name: "University of Delhi (North Campus)",
    shortName: "DU North Campus",
    city: "New Delhi",
    state: "Delhi",
    type: "Government",
    established: 1922,
    annualFees: 18000,
    rating: 4.4,
    accent: "#5a1f3a",
    overview:
      "The University of Delhi is one of India's largest and most prestigious public universities. The North Campus colleges (St. Stephen's, Hindu, SRCC, Hansraj, Miranda House, and others) are among the most sought-after undergraduate institutions in India, particularly for humanities, commerce, and economics.",
    facilities: ["Central Library", "Sports Facilities", "Hostels", "Auditoriums", "Cultural Societies"],
    courses: [
      { name: "B.A. (Honours) Economics", duration: "3 years", annualFees: 18000, seats: 60 },
      { name: "B.Com (Honours)", duration: "3 years", annualFees: 16000, seats: 480 },
      { name: "BBA / BMS", duration: "3 years", annualFees: 24000, seats: 270 },
    ],
    placements: {
      averagePackageLpa: 8.2,
      highestPackageLpa: 42,
      placementRate: 75,
      topRecruiters: ["Deloitte", "EY", "KPMG", "ICICI Bank", "HDFC", "TCS"],
    },
    reviews: [
      { author: "Ananya G.", rating: 5, text: "Unbeatable value. The peer group at top colleges is incredible.", date: "2025-08-15" },
      { author: "Yash R.", rating: 4, text: "Brand recognition is huge. Cut-offs are brutal though.", date: "2025-06-08" },
    ],
  },
  {
    id: "16",
    slug: "jindal-global",
    name: "O.P. Jindal Global University",
    shortName: "Jindal Global",
    city: "Sonipat",
    state: "Haryana",
    type: "Private",
    established: 2009,
    annualFees: 700000,
    rating: 4.2,
    accent: "#3a5a1f",
    overview:
      "O.P. Jindal Global University is a leading private university known for its globally-oriented law, business, international affairs, and liberal arts programs. The university has a strong faculty drawn from international institutions and emphasizes interdisciplinary learning and global exposure.",
    facilities: ["Library", "Hostels", "Sports Complex", "Auditoriums", "Moot Court", "Health Centre"],
    courses: [
      { name: "BBA", duration: "3 years", annualFees: 700000, seats: 240 },
      { name: "BBA (Honours)", duration: "4 years", annualFees: 720000, seats: 180 },
      { name: "B.A. LL.B (Honours)", duration: "5 years", annualFees: 800000, seats: 240 },
    ],
    placements: {
      averagePackageLpa: 9.4,
      highestPackageLpa: 48,
      placementRate: 80,
      topRecruiters: ["Deloitte", "EY", "AZB & Partners", "Cyril Amarchand", "PwC", "ICICI Bank"],
    },
    reviews: [
      { author: "Aarush K.", rating: 4, text: "Global faculty is the highlight. Law school is genuinely top-tier.", date: "2025-09-02" },
      { author: "Tanvi J.", rating: 4, text: "Modern campus, strong international focus.", date: "2025-05-15" },
    ],
  },
  {
    id: "17",
    slug: "lpu-punjab",
    name: "Lovely Professional University",
    shortName: "LPU",
    city: "Phagwara",
    state: "Punjab",
    type: "Private",
    established: 2005,
    annualFees: 165000,
    rating: 3.8,
    accent: "#5a4a1f",
    overview:
      "Lovely Professional University is one of India's largest private universities by enrollment. The sprawling Phagwara campus offers an enormous breadth of programs across engineering, management, agriculture, design, and humanities. LPU is known for accessibility and a wide range of programs at competitive fee levels.",
    facilities: ["Library", "Hostels", "Sports Complex", "Auditoriums", "Tech Park", "Hospital"],
    courses: [
      { name: "B.Tech CSE", duration: "4 years", annualFees: 195000, seats: 1200 },
      { name: "BBA", duration: "3 years", annualFees: 165000, seats: 600 },
      { name: "MBA", duration: "2 years", annualFees: 260000, seats: 480 },
    ],
    placements: {
      averagePackageLpa: 5.8,
      highestPackageLpa: 64,
      placementRate: 78,
      topRecruiters: ["Cognizant", "TCS", "Infosys", "Wipro", "Capgemini", "Byju's"],
    },
    reviews: [
      { author: "Vivek S.", rating: 4, text: "Massive campus. Lots of opportunities if you stay proactive.", date: "2025-08-20" },
      { author: "Komal R.", rating: 3, text: "Quality varies a lot. Choose your program carefully.", date: "2025-06-25" },
    ],
  },
  {
    id: "18",
    slug: "loyola-chennai",
    name: "Loyola College",
    shortName: "Loyola Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    type: "Private",
    established: 1925,
    annualFees: 42000,
    rating: 4.5,
    accent: "#1f5a3a",
    overview:
      "Loyola College, Chennai is one of India's most respected autonomous undergraduate colleges. With a Jesuit heritage dating back to 1925, the college is consistently ranked among the top undergraduate institutions in commerce, science, and humanities in the country.",
    facilities: ["Library", "Auditoriums", "Sports Facilities", "Hostels", "Chapel", "Health Centre"],
    courses: [
      { name: "B.Com (Honours)", duration: "3 years", annualFees: 38000, seats: 180 },
      { name: "BBA", duration: "3 years", annualFees: 42000, seats: 120 },
      { name: "B.Sc. Mathematics", duration: "3 years", annualFees: 36000, seats: 90 },
    ],
    placements: {
      averagePackageLpa: 6.2,
      highestPackageLpa: 22,
      placementRate: 82,
      topRecruiters: ["Deloitte", "EY", "Standard Chartered", "ICICI Bank", "TCS", "Infosys"],
    },
    reviews: [
      { author: "Joseph M.", rating: 5, text: "Heritage institution. Faculty is genuinely committed.", date: "2025-09-08" },
      { author: "Lakshmi V.", rating: 4, text: "Strong commerce programs. Chennai location is a plus.", date: "2025-04-28" },
    ],
  },
];

export function findCollegeById(id: string): College | undefined {
  return COLLEGES.find((c) => c.id === id || c.slug === id);
}

export function findCollegesByIds(ids: string[]): College[] {
  return ids.map((id) => findCollegeById(id)).filter((c): c is College => Boolean(c));
}

export function filterColleges(
  data: College[],
  q: {
    q?: string;
    state?: string;
    type?: string;
    minFees?: number;
    maxFees?: number;
    minRating?: number;
  }
): College[] {
  return data.filter((c) => {
    if (q.q) {
      const term = q.q.toLowerCase();
      const match =
        c.name.toLowerCase().includes(term) ||
        c.shortName.toLowerCase().includes(term) ||
        c.city.toLowerCase().includes(term) ||
        c.state.toLowerCase().includes(term);
      if (!match) return false;
    }
    if (q.state && c.state !== q.state) return false;
    if (q.type && c.type !== q.type) return false;
    if (typeof q.minFees === "number" && c.annualFees < q.minFees) return false;
    if (typeof q.maxFees === "number" && c.annualFees > q.maxFees) return false;
    if (typeof q.minRating === "number" && c.rating < q.minRating) return false;
    return true;
  });
}

export function sortColleges(
  data: College[],
  sort?: "rating" | "fees-asc" | "fees-desc" | "name"
): College[] {
  const copy = [...data];
  switch (sort) {
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    case "fees-asc":
      return copy.sort((a, b) => a.annualFees - b.annualFees);
    case "fees-desc":
      return copy.sort((a, b) => b.annualFees - a.annualFees);
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy.sort((a, b) => b.rating - a.rating);
  }
}

export const ALL_STATES = Array.from(new Set(COLLEGES.map((c) => c.state))).sort();
export const ALL_TYPES = Array.from(new Set(COLLEGES.map((c) => c.type))).sort();
