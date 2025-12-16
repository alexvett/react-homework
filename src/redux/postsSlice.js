import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPosts, addPost } from '../mock/api'; 
import { comments } from '../mock/comments';
import { generateUniqueId } from '../helpers/idHelpers'; 

export const fetchPosts = createAsyncThunk(
    'posts/fetchPosts', 
    async (_, { rejectWithValue }) => {
        try {
            const response = await getPosts();
            return response;
        } catch (error) {
            return rejectWithValue(error.message || "Ошибка при получении данных");
        }
    }
);

export const addNewPost = createAsyncThunk(
    'posts/addNewPost', 
    async (postData, { rejectWithValue }) => {
        try {
            const response = await addPost(postData);
            return response;
        } catch (error) {
            const errorMessage = error?.message || error?.toString() || "Ошибка при добавлении поста";
            return rejectWithValue(errorMessage);
        }
    }
);

const mockAddComment = async (commentData) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const existingIds = comments.map(c => c.id);
    const newId = generateUniqueId(existingIds);
    const newComment = { ...commentData, id: newId };
    return newComment;
};

export const addNewComment = createAsyncThunk(
    'posts/addNewComment',
    async (commentData) => {
        const response = await mockAddComment(commentData);
        return response;
    }
);

const postsSlice = createSlice({
    name: 'posts',
    initialState: {
        items: [],
        status: 'idle',
        addPostStatus: 'idle',
        error: null,
        comments: comments, 
    },
    reducers: {
        updateComment: (state, action) => {
            const { postId, commentId, updatedFields } = action.payload;
            const comment = state.comments.find(c => c.postId === postId && c.id === commentId);
            if (comment) {
                Object.assign(comment, updatedFields);
            }
        },
        togglePostLike: (state, action) => {
            const post = state.items.find(p => p.id === action.payload.postId);
            if (post) {
                if (action.payload.isLiked) {
                    post.currentLikes = (post.currentLikes || 0) + 1;
                } else {
                    post.currentLikes = Math.max(0, (post.currentLikes || 0) - 1);
                }
            }
        },
        resetAddPostStatus: (state) => {
            state.addPostStatus = 'idle';
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = [...action.payload];
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.status = 'failed';
                console.error("Redux Posts Fetch Rejected:", action.payload);
                state.error = action.payload; 
            })
            .addCase(addNewPost.pending, (state) => {
                state.addPostStatus = 'loading';
                state.error = null;
            })
            .addCase(addNewPost.fulfilled, (state, action) => {
                state.addPostStatus = 'succeeded';
                state.items = [action.payload, ...state.items];
                state.error = null;
            })
            .addCase(addNewPost.rejected, (state, action) => {
                state.addPostStatus = 'failed';
                state.error = action.payload;
            })
            .addCase(addNewComment.fulfilled, (state, action) => {
                state.comments.push(action.payload);
                console.log("Комментарий успешно добавлен в Redux.");
            });
    },
});

export const { updateComment, togglePostLike, resetAddPostStatus } = postsSlice.actions;

export default postsSlice.reducer;