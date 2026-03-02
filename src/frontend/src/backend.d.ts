import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PersonalInfo {
    dob: string;
    sex: string;
    languages: string;
    nationality: string;
    fatherName: string;
    maritalStatus: string;
    hobbies: string;
}
export interface JobPortfolio {
    contactInfo: ContactInfo;
    objective: string;
    name: string;
    education: Array<Education>;
    personalInfo: PersonalInfo;
    skills: Array<string>;
    workExperiences: Array<WorkExperience>;
}
export interface ContactInfo {
    email: string;
    address: string;
    phone: string;
}
export interface WorkExperience {
    endDate: string;
    role: string;
    companyName: string;
    location: string;
    startDate: string;
}
export interface Education {
    institution: string;
    year: string;
    degree: string;
}
export interface backendInterface {
    getJobPortfolio(): Promise<JobPortfolio>;
}
