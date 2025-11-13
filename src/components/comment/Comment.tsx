import React from "react"
import { IModalCommentProps } from '.'
import './Comment.scss'

export const ModalComment: React.FC<IModalCommentProps> = ({ title = 'Comentarios de la publicación', children, textProps, handleModal }) => {
    return <div className="background-comment" onClick={({ target }: any): void => handleModal(target?.className || '')}>
        <article className="modal-comment">
            <section className="modal-comment__title-section">
                <h1>{title}</h1>
            </section>
            <section className="modal-comment__body-section">
                {children}
            </section>
            <section className="modal-comment__action-section">
                {<textarea placeholder="Comentar" {...textProps} />}
            </section>
        </article>
    </div>
}