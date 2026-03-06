import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Project {
    id: string;
    title: string;
    createdAt: Time;
    updatedAt: Time;
    state: string;
    formatPreset: FormatPreset;
}
export interface UserProfile {
    name: string;
}
export enum FormatPreset {
    tiktok = "tiktok",
    instagram = "instagram",
    youtube = "youtube"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProject(id: string, title: string, formatPreset: FormatPreset, state: string): Promise<void>;
    deleteProject(id: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getProject(projectId: string): Promise<Project>;
    getProjects(): Promise<Array<Project>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateProject(id: string, title: string, formatPreset: FormatPreset, state: string): Promise<void>;
}
