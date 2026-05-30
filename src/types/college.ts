export type Course = {
  name: string;
  duration: string;
  annualFees: number;
  seats: number;
};

export type Placement = {
  averagePackageLpa: number;
  highestPackageLpa: number;
  placementRate: number;
  topRecruiters: string[];
};

export type Review = {
  author: string;
  rating: number;
  text: string;
  date: string;
};

export type College = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  type: "Private" | "Government" | "Deemed" | "IIT" | "IIM";
  established: number;
  annualFees: number;
  rating: number;
  accent: string;
  overview: string;
  facilities: string[];
  courses: Course[];
  placements: Placement;
  reviews: Review[];
};

export type CollegeListQuery = {
  q?: string;
  state?: string;
  type?: string;
  minFees?: number;
  maxFees?: number;
  minRating?: number;
  sort?: "rating" | "fees-asc" | "fees-desc" | "name";
  page?: number;
  pageSize?: number;
};
