export interface register {
    name: string,
    email: string,
    password: string,
    phone: string,
    profile: string,
    city: string,
    state: string,
    gender: 'male'|'female'| 'non-binary',
    role: 'Admin'|'User'|'Project Manager',
    token?: string;
    resetToken?: string
};