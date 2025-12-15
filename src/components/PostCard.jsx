import React, { useReducer, useCallback, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { addNewComment, togglePostLike } from '../redux/postsSlice'; 
import styles from './PostCard.module.scss';
import postStyles from '../pages/Pages.module.scss';

const formReducer = (state, action) => {
    switch (action.type) {
        case 'CHANGE_FIELD':
            return {
                ...state,
                [action.field]: action.value,
            };
        case 'RESET_FORM':
            return {
                commentText: '',
            };
        default:
            return state;
    }
};

const initialFormState = {
    commentText: '',
};

const PostCard = ({ postId, formatDate }) => {
    const dispatch = useDispatch();
    const location = useLocation();

    const [formState, dispatchForm] = useReducer(formReducer, initialFormState);
    const [isCommentVisible, setIsCommentVisible] = useState(false);
    const [isLiked, setIsLiked] = useState(false);
    
    const post = useSelector(state => 
        state.posts.items.find(p => p.id === postId)
    );
    
    const postComments = useSelector(state => 
        state.posts.comments.filter(c => c.postId === postId)
    );
    const userName = useSelector(state => state.auth.user?.userName);
    
    const isDetailPage = location.pathname.startsWith(`/articles/${postId}`);

    const handleInputChange = (e) => {
        dispatchForm({
            type: 'CHANGE_FIELD',
            field: e.target.name,
            value: e.target.value,
        });
    };
    
    const handleSubmit = useCallback((e) => {
        e.preventDefault();

        if (!formState.commentText.trim()) {
            return;
        }

        const newComment = {
            postId: postId,
            commenterName: userName || 'Аноним',
            commentText: formState.commentText.trim(),
            date: Date.now(),
        };

        dispatch(addNewComment(newComment)); 
        
        dispatchForm({ type: 'RESET_FORM' });
        setIsCommentVisible(false);

    }, [formState.commentText, postId, dispatch, userName]);

    const handleLikePost = () => {
        const newIsLiked = !isLiked;
        setIsLiked(newIsLiked);
        dispatch(togglePostLike({ postId, isLiked: newIsLiked }));
    };

    if (!post) {
        return <div className={styles.postCard}>Пост не найден.</div>;
    }

    return (
        <div className={styles.postCard}>
            
            {isDetailPage ? (
                <h2 className={styles.title}>{post.title}</h2>
            ) : (
                <Link to={`/articles/${postId}`} className={styles.titleLink}>
                    <h2 className={styles.title}>{post.title}</h2>
                </Link>
            )}

            <p className={styles.content}>
                {isDetailPage ? post.content : `${post.content.substring(0, 150)}...`}
            </p>

            <div className={styles.meta}>
                <span className={styles.author}>{post.author}</span>
                <span className={styles.date}>{formatDate(post.date)}</span>
            </div>

            <div className={styles.cardFooter}>
                <span className={styles.likesCount}>Лайки: {post.currentLikes ?? 0}</span>
                <button 
                    onClick={handleLikePost}
                    className={`${styles.likeButton} ${isLiked ? styles.liked : ''}`}
                >
                    {isLiked ? '❤️' : '🤍'}
                </button>
            </div>

            {isDetailPage && (
                <div className={styles.commentsBlock}>
                    <h3>Комментарии ({postComments.length})</h3>
                    {postComments.length > 0 ? (
                        <div className={styles.commentsList}>
                            {postComments.map((comment, index) => (
                                <div key={index} className={styles.comment}>
                                    <p className={styles.commentText}>
                                        {comment.commentText}
                                    </p>
                                    <span className={styles.commentMeta}>
                                        — {comment.commenterName} ({formatDate(comment.date)})
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p>Пока нет комментариев. Будьте первым!</p>
                    )}
                </div>
            )}

            {isDetailPage && (
                <button 
                    onClick={() => setIsCommentVisible(prev => !prev)}
                    className={postStyles.homeButton}
                    style={{ marginTop: '15px' }}
                >
                    {isCommentVisible ? 'Скрыть форму' : 'Оставить комментарий'}
                </button>
            )}

            {isDetailPage && isCommentVisible && (
                <form onSubmit={handleSubmit} className={styles.commentForm}>
                    <h3>Добавить комментарий</h3>
                    <div className={styles.formGroup}>
                        <label htmlFor="commentText">Текст комментария:</label>
                        <textarea
                            id="commentText"
                            name="commentText"
                            value={formState.commentText}
                            onChange={handleInputChange}
                            rows="4"
                            required
                        />
                    </div>
                    <button type="submit" className={postStyles.homeButton}>
                        Отправить комментарий
                    </button>
                </form>
            )}
        </div>
    );
};

export default PostCard;