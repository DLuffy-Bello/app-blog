export interface IComment {
    id: string;
    comment: string;
    user_id: string;
    post_id: string;
    user: IUser;
}

export interface IUser {
    id: string;
    name: string;
}

export interface ISaveComment {
    comment: string;
    post_id: string;
}