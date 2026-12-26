import { ReactNode } from "react";

export interface UserModel {
    user_name: string,
    email: string,
    status?: string,
    is_verified: boolean,
    created_at: Date,
    verified_at?: Date
}

export interface MinUserModel {
    user_name: string,
    email: string
    status?: string
}

export interface LoginResponse {
    user: UserModel,
    token: string,
}

export interface AlertModel {
    alert_id: string,
    style?: "Message" | "Error" | "Success" | "Info" | "Warning",
    children?: ReactNode,
}

export interface GroupModel {
    group_id: number,
    group_name: string,
    description?: string,
    created_at: Date,
}

export type MembershipTypes = "member" | "admin" | "banned" | "left";
//type NotificationTypes = "notify" | "mute";

export interface Timed<T> {
    time: Date,
    item: T,
}

export interface MemberGroup {
    group: GroupModel,
    membership_type: MembershipTypes,
}

export interface GroupMember {
    user: UserModel,
    membership_type: MembershipTypes,
    joined_at: Date,
}

export type ContactStatus = "requested" | "accepted" | "rejected" | "blocked";

export interface ContactModel {
    contact_id: number,
    nickname?: string,
    requested_at: Date,
    responded_at?: Date,
    contact_status: ContactStatus,
}

export type ContactType = "to" | "from";

export interface UserContactModel {
    contact_type: ContactType,
    user: MinUserModel,
    contact: ContactModel,
}

export type ContactListType = "incoming" | "outgoing" | "accepted" | "blocked";