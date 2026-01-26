import express from 'express';
import {viewAllRecipe, saveRecipe, editRecipeById, deleteRecipeById} from '../controller/dashboardController.js';
const dashboard = express();
import authorizeRecipeOwner from '../middleware/authorizeRecipeOwner.js';

dashboard.get('/viewRecipe', viewAllRecipe);
dashboard.post('/saveRecipe', saveRecipe);
dashboard.put('/editRecipe/:id', authorizeRecipeOwner, editRecipeById);
dashboard.delete('/deleteRecipe/:id', authorizeRecipeOwner, deleteRecipeById);
export default dashboard;