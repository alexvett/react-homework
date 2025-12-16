import { generateNextId } from '../helpers/idHelpers';
import { getCurrentTimestamp } from '../helpers/dateHelpers';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const maybeReject = (input) => {
    if (Math.random() < 0.05) {
        const errorTime = new Date().toISOString();
        const errorMessage = `[${errorTime}] Mock API: Запрос отклонен. Входные данные: ${JSON.stringify(input)}`;
        console.error(errorMessage);
        
        return Promise.reject({
            message: "Имитация ошибки сети/сервера",
            input: input,
            timestamp: errorTime
        });
    }
    return Promise.resolve();
};

const posts = [
    { id: 1, title: 'Первый пост', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.Integer euismod, justo ac pretium luctus, erat erat pulvinar eros... Some more text so that you need to scroll to see it', date: Date.now() - 86400000 * 2, author: 'Автор 1', currentLikes: 7 },
    { id: 2, title: 'Второй пост', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.Integer euismod, justo ac pretium luctus, erat erat pulvinar eros... Some more text so that you need to scroll to see it', date: Date.now() - 86400000, author: 'Автор 2', currentLikes: 2 },
    { id: 3, title: 'Третий пост', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.Integer euismod, justo ac pretium luctus, erat erat pulvinar eros... Some more text so that you need to scroll to see it', date: Date.now(), author: 'Автор 3', currentLikes: 999 },
    { id: 4, title: 'Четвертый пост', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.Integer euismod, justo ac pretium luctus, erat erat pulvinar eros... Some more text so that you need to scroll to see it', date: Date.now() + 86400000 * 3, author: 'Автор 4', currentLikes: 0 },
    { id: 5, title: 'Пятый пост', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.Integer euismod, justo ac pretium luctus, erat erat pulvinar eros... Some more text so that you need to scroll to see it', date: Date.now() - 86400000 * 5, author: 'Автор 5', currentLikes: 11 },
];

export const getPosts = async () => {
    await delay(500);
    await maybeReject("GET /posts"); 
    return posts;
};

export const addPost = async (newPostData) => {
    await delay(300);
    await maybeReject(newPostData); 

    const newPost = {
        ...newPostData,
        id: generateNextId(posts, 'id'),
        date: getCurrentTimestamp(),
        currentLikes: newPostData.currentLikes || 0,
    };
    
    posts.push(newPost);
    return { ...newPost };
};