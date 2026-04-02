import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

const userSlice = createSlice({
    name: "user",
    initialState: {
        loading: false,
        isAuthenticated: false,
        user: {},
        leaderboard: [],
    },
    reducers: {
        registerRequest(state) {
            state.loading = true;
            state.isAuthenticated = false;
            state.user = {};
        },
        registerSuccess(state, action) {
            state.loading = false;
            state.isAuthenticated = true;
            state.user = action.payload.user;
        },
        registerFailed(state) {
            state.loading = false;
            state.isAuthenticated = false;
            state.user = {};
        },

        loginRequest(state) {
            state.loading = true;
            state.isAuthenticated = false;
            state.user = {};
        },
        loginSuccess(state, action) {
            state.loading = false;
            state.isAuthenticated = true;
            state.user = action.payload.user;
        },
        loginFailed(state) {
            state.loading = false;
            state.isAuthenticated = false;
            state.user = {};
        },

        fetchUserRequest(state) {
            state.loading = true;
            state.isAuthenticated = false;
            state.user = {};
        },
        fetchUserSuccess(state, action) {
            state.loading = false;
            state.isAuthenticated = true;
            state.user = action.payload;
        },
        fetchUserFailed(state) {
            state.loading = false;
            state.isAuthenticated = false;
            state.user = {};
        },

        logoutSuccess(state) {
            state.isAuthenticated = false;
            state.user = {};
        },
        logoutFailed(state) {
            state.loading = false;
        },

        fetchLeaderboardRequest(state) {
            state.loading = true;
            state.leaderboard = [];
        },
        fetchLeaderboardSuccess(state, action) {
            state.loading = false;
            state.leaderboard = action.payload;
        },
        fetchLeaderboardFailed(state) {
            state.loading = false;
            state.leaderboard = [];
        },

        clearAllErrors(state) {
            state.loading = false;
        },
    },
});


// 🔹 REGISTER
export const register = (data) => async(dispatch) => {
    dispatch(userSlice.actions.registerRequest());
    try {
        const res = await axios.post(
            "http://localhost:5000/api/v1/user/register",
            data, {
                withCredentials: true,
                headers: { "Content-Type": "multipart/form-data" },
            }
        );

        dispatch(userSlice.actions.registerSuccess(res.data));
        toast.success(res.data.message);
    } catch (err) {
        dispatch(userSlice.actions.registerFailed());

        let message = "Error";
        if (
            err &&
            err.response &&
            err.response.data &&
            err.response.data.message
        ) {
            message = err.response.data.message;
        }

        toast.error(message);
    }
};


// 🔹 LOGIN
export const login = (data) => async(dispatch) => {
    dispatch(userSlice.actions.loginRequest());
    try {
        const res = await axios.post(
            "http://localhost:5000/api/v1/user/login",
            data, {
                withCredentials: true,
            }
        );

        dispatch(userSlice.actions.loginSuccess(res.data));
        toast.success(res.data.message);
    } catch (err) {
        dispatch(userSlice.actions.loginFailed());

        let message = "Error";
        if (
            err &&
            err.response &&
            err.response.data &&
            err.response.data.message
        ) {
            message = err.response.data.message;
        }

        toast.error(message);
    }
};




// 🔥 ADD THIS BELOW LOGIN FUNCTION







export const forgotPassword = (email) => async() => {
    try {
        const res = await axios.post(
            "http://localhost:5000/api/v1/user/password/forgot", { email }
        );
        toast.success(res.data.message);
    } catch (err) {
        let message = "Error";

        if (
            err &&
            err.response &&
            err.response.data &&
            err.response.data.message
        ) {
            message = err.response.data.message;
        }

        toast.error(message);
    }
};

export const resetPassword = (token, password) => async() => {
    try {
        const res = await axios.put(
            `http://localhost:5000/api/v1/user/password/reset/${token}`, { password }
        );
        toast.success(res.data.message);
    } catch (err) {
        let message = "Error";

        if (
            err &&
            err.response &&
            err.response.data &&
            err.response.data.message
        ) {
            message = err.response.data.message;
        }

        toast.error(message);
    }
};






// 🔹 LOGOUT
export const logout = () => async(dispatch) => {
    try {
        const res = await axios.get(
            "http://localhost:5000/api/v1/user/logout", {
                withCredentials: true,
            }
        );

        dispatch(userSlice.actions.logoutSuccess());
        toast.success(res.data.message);
    } catch (err) {
        dispatch(userSlice.actions.logoutFailed());

        let message = "Error";
        if (
            err &&
            err.response &&
            err.response.data &&
            err.response.data.message
        ) {
            message = err.response.data.message;
        }

        toast.error(message);
    }
};


// 🔹 FETCH USER
export const fetchUser = () => async(dispatch) => {
    dispatch(userSlice.actions.fetchUserRequest());
    try {
        const res = await axios.get(
            "http://localhost:5000/api/v1/user/me", {
                withCredentials: true,
            }
        );

        dispatch(userSlice.actions.fetchUserSuccess(res.data.user));
    } catch (err) {
        dispatch(userSlice.actions.fetchUserFailed());
    }
};


// 🔹 FETCH LEADERBOARD
export const fetchLeaderboard = () => async(dispatch) => {
    dispatch(userSlice.actions.fetchLeaderboardRequest());
    try {
        const res = await axios.get(
            "http://localhost:5000/api/v1/user/leaderboard", {
                withCredentials: true,
            }
        );

        dispatch(
            userSlice.actions.fetchLeaderboardSuccess(res.data.leaderboard)
        );
    } catch (err) {
        dispatch(userSlice.actions.fetchLeaderboardFailed());
    }
};

export default userSlice.reducer;