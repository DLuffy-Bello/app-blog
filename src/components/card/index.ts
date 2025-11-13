import { IPost } from '@/interfaces/services';

export * from './Card'

export interface ICardPostProps {
    imgSrc?: string;
    children?: React.ReactNode;
    post: IPost;
    handleLike: (postId: string) => () => void;
    handleComment: (postId: string) => () => void;
}
