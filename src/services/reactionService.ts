import axios from '@utils/axios';
import { IApi } from "@/interfaces/Api";

export const toogleLike = async (postId: string): Promise<boolean> => {
    try {
        const { data } = await axios.post<IApi<{ isLiked: boolean }>>('/reactions/toggle-like', { post_id: postId, type: 'like' });
        return data.data.isLiked;
    } catch (error) {
        console.error('Error toggling like:', error);
        return false;
    }
}