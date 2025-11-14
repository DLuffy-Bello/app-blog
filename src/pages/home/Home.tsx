import React from 'react'
import parse from 'html-react-parser'
import { CardPost, ModalComment, CommentItem } from '@/components'
import useHome from './useHome';
import './Home.scss';


const Home: React.FC = () => {
    const { allPosts, cardProps, modalProps } = useHome();

    return (
        <>
            {modalProps.modalComment.show && <ModalComment {...modalProps}>
                {modalProps.allComments.map((item, index) => (
                    <CommentItem key={index} comment={item} />
                ))}
            </ModalComment>}
            <section className='home'>
                <h1 className='font-bebaskai text-center text-5xl'>IA Conciente</h1>
                {allPosts.map((item, index) => (
                    <CardPost key={index} imgSrc='https://www.w3schools.com/css/pineapple.jpg' post={item} {...cardProps}>
                        {parse(item.body)}
                    </CardPost>
                ))}
            </section>
        </>
    )
}

export default Home
