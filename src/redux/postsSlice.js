import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getPosts, addPost } from '../mock/api'; 
import { comments } from '../mock/comments'; 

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
            return rejectWithValue(error.message || "Ошибка при добавлении поста");
        }
    }
);

const mockAddComment = async (commentData) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const newId = comments.length + 1000;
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
        error: null,
        comments: comments, 
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.status = 'failed';
                console.error("Redux Posts Fetch Rejected:", action.payload);
                state.error = action.payload; 
            })
            .addCase(addNewPost.fulfilled, (state, action) => {
                state.items.unshift(action.payload);
            })
            .addCase(addNewPost.rejected, (state, action) => {
                console.error("Redux Add New Post Rejected:", action.payload);
                state.error = action.payload;
            })
            .addCase(addNewComment.fulfilled, (state, action) => {
                state.comments.push(action.payload);
                console.log("Комментарий успешно добавлен в Redux.");
            });
    },
});

export default postsSlice.reducer;