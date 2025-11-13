import { useEffect, useState } from "react"
import echo from '@utils/echo';
import { IPost, IComment } from '@interfaces/services'
import { ITextProps } from '@components/comment'
import { getAllPosts, toogleLike, getCommentsByPost, postCommentByPost } from '@/services'

interface ICardProps {
    handleLike: (postId: string) => () => void;
    handleComment: (postId: string) => () => void;
}

interface IModalProps {
    textProps: ITextProps;
    allComments: IComment[];
    modalComment: IStateModalComment;
    handleModal: (type: string) => void;
}

interface IUseHomeReturn {
    allPosts: IPost[];
    cardProps: ICardProps;
    modalProps: IModalProps;
}

interface IStateModalComment {
    show: boolean;
    postId: string;
}

const useHome = (): IUseHomeReturn => {
    const [allPosts, setAllPosts] = useState<IPost[]>([]);
    const [comment, setComment] = useState<string>('');
    const [allComments, setAllComments] = useState<IComment[]>([]);
    const [modalComment, setModalComment] = useState<IStateModalComment>({
        show: false,
        postId: '',
    });

    const fetchPosts = async (): Promise<void> => {
        const posts = await getAllPosts();
        setAllPosts(posts);
    }

    const handleLike = (postId: string) => async (): Promise<void> => {
        const updatePosts = allPosts.map(async (post) => {
            if (post.id === postId) {
                const isLiked = await toogleLike(postId);
                return { ...post, liked_by_user: isLiked };
            }
            return post;
        });
        const results = await Promise.all(updatePosts);
        setAllPosts(results);
    }

    const toogleModal = (postId = ''): void => {
        setComment('');
        setModalComment({ postId, show: !modalComment.show });
    }

    const handleModal = (type: string): void => type === 'background-comment' ? toogleModal() : undefined;

    const handleComment = (postId: string) => async (): Promise<void> => {
        const data = await getCommentsByPost(postId);
        setAllComments(data);
        toogleModal(postId);
    }

    const saveComment = async (): Promise<void> => {
        const data = {
            comment,
            post_id: modalComment.postId,
        }
        setComment('');
        await postCommentByPost(data);
    }

    const handleChange = ({ target }: React.ChangeEvent<HTMLTextAreaElement>): void => setComment(target.value);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>): void => {
        if (!comment || event.key !== 'Enter') return;
        event.preventDefault();
        saveComment();
    }

    useEffect(() => {
        if (!modalComment.postId) return;
        const channelName = `comments.${modalComment.postId}`;
        const channel = echo.channel(channelName);

        channel.subscribed((e: any) => {
            console.log('Subs', e);
        });

        channel.error((error: any) => {
            console.error('❌', error);
        });

        channel.listen('.comment.created', (e: IComment) => {
            setAllComments([...allComments, e]);
        });
        return ():void => {
            echo.leave(channelName);
        }
    }, [modalComment]);

    useEffect(() => {
        fetchPosts();
    }, []);

    return {
        allPosts,
        cardProps: {
            handleLike,
            handleComment,
        },
        modalProps: {
            allComments,
            modalComment,
            textProps: {
                value: comment,
                onChange: handleChange,
                onKeyDown: handleKeyDown,
            },
            handleModal,

        }
    }
}

export default useHome;
