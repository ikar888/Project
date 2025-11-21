import express from 'express';
import {createUser, userLogin, userLogout} from '../controller/userController.js'
const loginRoute = express();

loginRoute.post("/signup", createUser);
loginRoute.post("/login", userLogin);
loginRoute.post("/logout", userLogout);

export default loginRoute;