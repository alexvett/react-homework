import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addNewPost, resetAddPostStatus } from '../redux/postsSlice';
import styles from './NewPostForm.module.scss';
import pageStyles from '../pages/Pages.module.scss';

const NewPostForm = () => {
    const dispatch = useDispatch();
    
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    
    const addPostStatus = useSelector(state => state.posts.addPostStatus);
    const error = useSelector(state => state.posts.error);
    const userName = useSelector(state => state.auth.user?.userName);

    const isPending = addPostStatus === 'loading';
    
    useEffect(() => {
        if (addPostStatus === 'succeeded') {
            const timer = setTimeout(() => {
                dispatch(resetAddPostStatus());
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [addPostStatus, dispatch]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            return;
        }

        if (isPending) {
            return;
        }

        const newPostData = {
            title: title.trim(),
            author: userName || 'Аноним',
            content: content.trim(),
        };

        try {
            const result = await dispatch(addNewPost(newPostData)).unwrap();
            if (result) {
                setTitle('');
                setContent('');
            }
        } catch (err) {
            console.error("Ошибка при добавлении поста:", err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.formContainer}>
            <h2 className={styles.formTitle}>Создать новый пост</h2>
            
            <div className={styles.formGroup}>
                <label htmlFor="postTitle">Заголовок:</label>
                <input
                    id="postTitle"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    disabled={isPending}
                />
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="postContent">Содержимое поста:</label>
                <textarea
                    id="postContent"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="6"
                    required
                    disabled={isPending}
                />
            </div>

            <button 
                type="submit" 
                className={pageStyles.homeButton} 
                disabled={isPending}
                style={{ opacity: isPending ? 0.6 : 1 }}
            >
                {isPending ? 'Публикация...' : 'Опубликовать пост'}
            </button>
            
            {error && (
                <p className={styles.submissionError}>
                    Ошибка: {typeof error === 'string' ? error : error?.message || 'Неизвестная ошибка'}. Попробуйте еще раз.
                </p>
            )}
        </form>
    );
};

export default NewPostForm;