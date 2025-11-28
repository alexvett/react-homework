import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../redux/postsSlice';
import PostCard from '../components/PostCard.jsx';
import postStyles from './Pages.module.scss';
import NewPostForm from '../components/NewPostForm.jsx';

const ArticlesPage = ({ formatDate }) => {
    const dispatch = useDispatch();
    
    const posts = useSelector((state) => state.posts.items);
    const postStatus = useSelector((state) => state.posts.status);
    const postError = useSelector((state) => state.posts.error);
    const [isFormVisible, setIsFormVisible] = useState(false);

    useEffect(() => {
        if (postStatus === 'idle') {
            dispatch(fetchPosts());
        }
    }, [postStatus, dispatch]);
    
    const sortedPosts = [...posts].sort((a, b) => b.date - a.date);

    let content;

    if (postStatus === 'loading') {
        content = <h2 className={postStyles.loading}>Загрузка постов...</h2>;
    } else if (postStatus === 'succeeded') {
        content = (
            <div className={postStyles.articlesGrid}>
                {sortedPosts.map((post) => (
                    <PostCard key={post.id} postId={post.id} formatDate={formatDate} />
                ))}
            </div>
        );
    } else if (postStatus === 'failed') {
        content = (
            <div className={postStyles.errorContainer}>
                <h2 className={postStyles.errorTitle}>Ошибка загрузки</h2>
                <p className={postStyles.errorMessage}>Не удалось получить посты: {postError?.message || 'Неизвестная ошибка'}.</p>
                <p>Попробуйте перезагрузить страницу или подождите, пока mock API "починит" себя (шанс ошибки 5%).</p>
                <button 
                    onClick={() => dispatch(fetchPosts())}
                    className={postStyles.homeButton}
                >
                    Повторить попытку
                </button>
            </div>
        );
    }

    return (
        <div className={postStyles.pageContainer}>
            <h1 className={postStyles.title}>Все статьи блога</h1>
            
            <button 
                onClick={() => setIsFormVisible(prev => !prev)}
                className={postStyles.homeButton}
                style={{ marginBottom: '20px' }}
            >
                {isFormVisible ? 'Скрыть форму' : 'Написать новый пост'}
            </button>

            {isFormVisible && <NewPostForm />}

            {content}
        </div>
    );
};

export default ArticlesPage;