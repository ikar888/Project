import Recipe from '../models/recipeSchema.js';

const authorizeRecipeOwner = async (req, res, next) => {
  try {
    const {id} = req.params;
    const recipe = await Recipe.findById(id);

    if(!recipe) {
      return res.status(404).json({
        status: 'Error',
        message: 'Recipe not found!'
      });
    }

    if(recipe.userID.toString() !== req.payload.id.toString()) {
      return res.status(403).json({
        status: 'Error',
        message: 'Unauthorized user!'
      });
    }
    next();
    
  } catch (error) {
    next(error);
  }
}

export default authorizeRecipeOwner;