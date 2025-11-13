import React from "react";
import UnLike from '@assets/icons/unlike.png';
import Like from '@assets/icons/like.png';
import Comment from '@assets/icons/comment.png';
import { ICardPostProps } from '.';
import './Card.scss';

export const CardPost: React.FC<ICardPostProps> = ({ children, imgSrc, post, ...props }) => {
    return <article className="card-post">
        <section className="card-post__body">
            {imgSrc && <img src={imgSrc} className="card-post__image" alt="Card Image" />}
            <h2 className="md:text-3xl text-lg">{post.title}</h2>
            {children}
        </section>
        <section className="card-post__actions">
            <button className="card-post__btn-unlike" onClick={props.handleLike(post.id)}>
                <img src={post.liked_by_user ? Like : UnLike} alt="Like" />
            </button>
            <button className="card-post__btn-comment" onClick={props.handleComment(post.id)}>
                <img src={Comment} alt="Comment" />
            </button>
        </section>
    </article>
}