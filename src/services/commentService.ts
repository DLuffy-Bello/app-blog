import axios from "@utils/axios";
import { IApi } from "@interfaces/Api";
import { IComment, ISaveComment } from "@interfaces/services/CommentService";

export const getCommentsByPost = async (postId: string): Promise<IComment[]> => {
    try {
        const { data } = await axios.get<IApi<IComment[]>>(`/comments/${postId}`);
        return data.data;
    } catch (error) {
        console.error('Error fetching comments:', error);
        return [];
    }
};

export const postCommentByPost = async (comment: ISaveComment): Promise<boolean> => {
    try {
        const { data } = await axios.post<IApi<boolean>>('/comments/', comment);
        return data.data;
    } catch (error) {
        console.error('Error fetching save comment', error);
        return false;
    }
}
