import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts } from '../redux/postsSlice';
import PostCard from '../components/PostCard.jsx';
import postStyles from './Pages.module.scss';
import NewPostForm from '../components/NewPostForm.jsx';
import SortButtons from '../components/SortButtons.jsx';

const ArticlesPage = ({ formatDate }) => {
    const dispatch = useDispatch();
    
    const posts = useSelector((state) => state.posts.items);
    const postStatus = useSelector((state) => state.posts.status);
    const postError = useSelector((state) => state.posts.error);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [sortOrder, setSortOrder] = useState('newest');

    useEffect(() => {
        if (postStatus === 'idle') {
            dispatch(fetchPosts());
        }
    }, [postStatus, dispatch]);
    
    const sortPosts = (criteria) => {
        setSortOrder(criteria);
    };

    const getSortedPosts = () => {
        const postsCopy = [...posts];
        if (sortOrder === 'newest') {
            return postsCopy.sort((a, b) => b.date - a.date);
        } else if (sortOrder === 'oldest') {
            return postsCopy.sort((a, b) => a.date - b.date);
        } else if (sortOrder === 'likes') {
            return postsCopy.sort((a, b) => (b.currentLikes || 0) - (a.currentLikes || 0));
        }
        return postsCopy;
    };
    
    const sortedPosts = getSortedPosts();

    let content;

    if (postStatus === 'loading' && posts.length === 0) {
        content = <h2 className={postStyles.loading}>Загрузка постов...</h2>;
    } else if (postStatus === 'failed' && posts.length === 0) {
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
    } else if (posts.length > 0 || postStatus === 'succeeded') {
        content = (
            <div className={postStyles.articlesGrid}>
                {sortedPosts.map((post) => (
                    <PostCard key={post.id} postId={post.id} formatDate={formatDate} />
                ))}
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

            {posts.length > 0 && (
                <SortButtons 
                    onSort={sortPosts} 
                    currentSort={sortOrder}
                    label="Сортировать посты:"
                    dateLabel="По дате"
                    likesLabel="По лайкам"
                />
            )}

            {content}
        </div>
    );
};

export default ArticlesPage;