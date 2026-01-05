import express from 'express';
import {createUser, userLogin, userLogout, profile} from '../controller/userController.js'
import auth from '../middleware/auth.js';

const loginRoute = express();

loginRoute.post("/signup", createUser);
loginRoute.post("/login", userLogin);
loginRoute.post("/logout", userLogout);
loginRoute.get("/profile", auth, profile);

export default loginRoute;