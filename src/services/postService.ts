import axios from '@utils/axios';
import { IApi } from '@interfaces/Api';
import { IPost } from '@interfaces/services/PostService';

export const getAllPosts = async ():Promise<IPost[]> => {
    try {
        const { data } = await axios.get<IApi<IPost[]>>('/posts/all');
        return data.data;
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
};
