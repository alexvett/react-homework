import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addNewPost } from '../redux/postsSlice';
import styles from './NewPostForm.module.scss';
import pageStyles from '../pages/Pages.module.scss';

const NewPostForm = () => {
    const dispatch = useDispatch();
    
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [content, setContent] = useState('');
    
    const status = useSelector(state => state.posts.status);
    const error = useSelector(state => state.posts.error);

    const isPending = status === 'loading';
    
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !author.trim() || !content.trim()) {
            console.warn("Все поля должны быть заполнены.");
            return;
        }

        const newPostData = {
            title: title.trim(),
            author: author.trim(),
            content: content.trim(),
        };

        if (!isPending) {
            dispatch(addNewPost(newPostData))
                .unwrap()
                .then(() => {
                    setTitle('');
                    setAuthor('');
                    setContent('');
                })
                .catch((err) => {
                    console.error("Ошибка при добавлении поста:", err);
                });
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.formContainer}>
            <h2 className={styles.formTitle}>Создать новый пост</h2>
            
            {/* Поле: Заголовок */}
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

            {/* Поле: Автор */}
            <div className={styles.formGroup}>
                <label htmlFor="postAuthor">Имя автора:</label>
                <input
                    id="postAuthor"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                    disabled={isPending}
                />
            </div>

            {/* Поле: Контент */}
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

            {/* Кнопка отправки и индикация */}
            <button 
                type="submit" 
                className={pageStyles.homeButton} 
                disabled={isPending}
                style={{ opacity: isPending ? 0.6 : 1 }}
            >
                {isPending ? 'Публикация...' : 'Опубликовать пост'}
            </button>
            
            {error && error.message && (
                <p className={styles.submissionError}>
                    Ошибка: {error.message}. Попробуйте еще раз.
                </p>
            )}
        </form>
    );
};

export default NewPostForm;