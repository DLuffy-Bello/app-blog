import React from 'react'
import User from '@assets/icons/user.svg';
import { ICommentItemProps } from '.';
import './CommentItem.scss'

export const CommentItem: React.FC<ICommentItemProps> = ({ comment: { user, comment } }) => {
    return <section className="comment-item">
        <img src={User} alt="user icon" />
        <article className="comment-item__text">
            <label>{user.name}</label>
            <p>{comment}</p>
        </article>
    </section>
}
