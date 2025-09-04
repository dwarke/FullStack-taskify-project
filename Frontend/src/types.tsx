export type task = {
  _id?: string
  projectId: string
  title: string
  description: string
  assignee: string[]
  status: string
  dueDate: string
  priority: string
  file: File[]
}

export type Project = {
  _id?: string,
  title: string,
  description: string,
  status: string,
  dueDate: string,
  file: File[],
}

export type projectTeam = {
  members: [{
    _id?: string;
    name: string;
    email: string,
    phone: string,
    profile: string,
    gender: string,
    DOB: string,
    role: string,
    city: string,
    state: string,
  }],
  projectId: string,
  projectTitle: string,
}

export type projectHistory = {
  projectId: string,
  projectName: string,
  updates: {
    _id: string
    description: string,
    updatedDate: string,
    updatedTime: string,
  }[]
}

export type taskHistory = {
  taskId: string,
  taskName: string,
  updates: {
    _id: string
    description: string,
    updatedDate: string,
    updatedTime: string,
  }[]
}

export type User = {
  _id: string;
  name?: string;
  email: string,
  password: string,
  phone: string,
  profile: string,
  gender: string,
  DOB: string,
  role: string,
  city: string,
  state: string,
  token: string,
  resetToken: string,
};

export type UserProfile = {
  _id?: string;
  name: string;
  email: string,
  password?: string,
  phone: string,
  profile: string,
  gender: string,
  DOB: string,
  role: string,
  city: string,
  state: string,
  token?: string,
  resetToken?: string,
}

export type team = {
  _id?: string
  projectId: string,
  userId: string[]
  teamMembers: [{
    id: string,
    name: string,
    profile: string
  }]
}

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Maharashtra",
  "Madhya Pradesh",
  "Manipur",
  "Meghalaya",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Tripura",
  "Telangana",
  "Mizoram",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman & Nicobar",
  "Chandigarh",
  "Dadra & Nagar Haveli and Daman & Diu",
  "Delhi",
  "Jammu & Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
] as const;