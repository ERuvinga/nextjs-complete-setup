//optimized blog datas
export interface OptimizedBlogDatasTypes {
  _id: string;
  title: string;
  description: string;
  coverImage: {
    localUrl: string;
    cloudUrl: string;
    secureCloudUrl: string;
  };
  createdAt: string;
  updatedAt: string;
}

// Blog Datas
export interface blogDatasTypes {
  _id: string;
  title: string;
  description: string;
  content: string;
  coverImage: {
    localUrl: string;
    cloudUrl: string;
    secureCloudUrl: string;
  };
  timeToReading: number;
  isDeleted: boolean;
  deletedAt?: string | null;
  publishedstatus: 'draft' | 'published' | 'archived'; // si tu veux limiter aux statuts connus
  status: 'active' | 'inactive';
  sections: Section[];
  createdAt: string;
  updatedAt: string;
  isLiked: boolean;
  category: Category;
  creator: Creator;
  comments: {
    total: number;
  };
  likesData: {
    totalLikes: number;
  };
}

export interface Section {
  _id: string;
  title: string;
  description: string;
  coverImage: string | null;
  content: string;
  order: number;
  chapiter: string[]; // si chapiter est censé contenir des IDs ou titres
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  designation: string;
  description: string;
  image: string | null;
  createdBy: string;
  status: 'active' | 'inactive';
}

export interface Creator {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
}
