import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ForumPost {
    upvotes: Array<UserId>;
    content: string;
    authorId: UserId;
    createdAt: bigint;
    isAnonymous: boolean;
    category: UserRole;
    downvotes: Array<UserId>;
    postId: bigint;
}
export interface ParentDetails {
    occupation: string;
    numChildren: bigint;
    parentingPhilosophy?: string;
}
export interface ActivitySession {
    id: bigint;
    status: SessionStatus;
    title: string;
    activityType: ActivityType;
    creatorId: Principal;
    description: string;
    availableSlots: bigint;
    waitingList: Array<Principal>;
    maxParticipants: bigint;
    isPublic: boolean;
    participantIds: Array<Principal>;
    scheduledAt: bigint;
}
export interface KidDetails {
    age: bigint;
    learningGoals?: Array<string>;
    favoriteActivities?: Array<string>;
}
export type UserId = Principal;
export interface ActivityData {
    content: string;
    activityId: bigint;
    dataType: ActivityDataType;
    timestamp: bigint;
    kidId: UserId;
    sharedWithParent: boolean;
    mentorReviewed: boolean;
}
export interface Message {
    content: string;
    messageId: bigint;
    read: boolean;
    timestamp: bigint;
    recipientId: UserId;
    senderId: UserId;
}
export interface MentorDetails {
    bio?: string;
    yearsExperience: bigint;
    expertise: Array<string>;
    certifications: Array<string>;
}
export interface UserProfile {
    id: UserId;
    bio?: string;
    username: string;
    kidInfo?: KidDetails;
    interests?: Array<string>;
    role: UserRole;
    avatarUrl?: string;
    mentorInfo?: MentorDetails;
    parentInfo?: ParentDetails;
}
export enum ActivityDataType {
    audio = "audio",
    video = "video",
    quiz = "quiz",
    writing = "writing",
    photo = "photo",
    drawing = "drawing"
}
export enum ActivityType {
    singing = "singing",
    games = "games",
    movies = "movies",
    dance = "dance"
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed",
    waiting = "waiting"
}
export enum SessionStatus {
    active = "active",
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed"
}
export enum UserRole {
    kid = "kid",
    mentor = "mentor",
    parent = "parent"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addInterest(interests: Array<string>): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    createActivitySession(activityType: ActivityType, title: string, description: string, scheduledAt: bigint, maxParticipants: bigint): Promise<ActivitySession>;
    createBooking(sessionId: bigint): Promise<void>;
    createForumPost(content: string, isAnonymous: boolean, category: UserRole): Promise<ForumPost>;
    deleteForumPost(postId: bigint): Promise<void>;
    deleteUser(userId: Principal): Promise<void>;
    getActivityData(): Promise<Array<ActivityData>>;
    getAllActivitiesByType(activityType: ActivityType): Promise<Array<ActivitySession>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getForumPosts(): Promise<Array<ForumPost>>;
    getMessages(): Promise<Array<Message>>;
    getUserProfile(user: Principal): Promise<UserProfile>;
    isCallerAdmin(): Promise<boolean>;
    joinActivitySession(sessionId: bigint): Promise<void>;
    registerUser(role: UserRole, username: string, bio: string | null, avatarUrl: string | null): Promise<void>;
    reviewActivityData(activityId: bigint, sharedWithParent: boolean): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    sendMessage(recipientId: Principal, content: string): Promise<Message>;
    updateActivityData(dataType: ActivityDataType, content: string, sharedWithParent: boolean): Promise<void>;
    updateBookingStatus(bookingId: bigint, status: BookingStatus): Promise<void>;
    updatePermissions(featureName: string, enabled: boolean, targetUserId: Principal): Promise<void>;
    updateUserProfile(profile: UserProfile): Promise<void>;
}
