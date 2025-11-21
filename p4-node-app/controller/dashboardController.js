import Recipe from '../models/recipeSchema.js';

const viewAllRecipe = async (req, res, next) => {
  try {
    // const savedRecipes = await Recipe.find({userID: req.payload.id});
    const savedRecipes = await Recipe.find({userID: req.payload.id}).populate('userID','username');
    const resObj = {
      data: savedRecipes
    };
    
    res.status(200).json(resObj);

  } catch (error) {
    next(error);
  }
};

const saveRecipe = async (req, res, next) => {
  try {
    const {recipeTitle, recipeBody} = req.body;
    const userID = req.payload.id;

    if (!recipeTitle || !recipeBody) {
      return res.status(400).json({
        message: 'Recipe Title or Recipe Instructions cannot be empty'
      })
    };

    const recipe = new Recipe ({
      recipeTitle,
      recipeBody,
      userID
    });

    const newRecipe = await recipe.save();

    const resObj = ({
      data: newRecipe,
      status: 'Success!',
      message: 'Recipe successfully saved!'
    });

    res.status(201).json(resObj);

  } catch (error) {
    next(error);
  };
};

const editRecipeById = async (req, res, next) => {
  try {
    const {id} = req.params;
    const updateRecipe = req.body;
    // const recipe = await Recipe.findById(id);

    // if(recipe.userID.toString() !== req.payload.id.toString()) {
    //   return res.status(400).json({
    //     status: 'Error',
    //     message: 'Unauthorized user!'
    //   });
    // }

    const editedRecipe = await Recipe.findByIdAndUpdate(id, updateRecipe, {new: true});
    if(!editedRecipe) {
      res.status(404).json({
        status: 'Error',
        message: 'Recipe not Found'
      })
    }

    const resObj = ({
      status: 'Success',
      message: 'Successfully updated!'
    });

    res.status(200).json(resObj);

  } catch (error) {
    next(error);
  };
};

const deleteRecipeById = async (req, res, next) => {
  try {
    const {id} = req.params;
    // const recipe = await Recipe.findById(id);
    //   if(recipe.userID.toString() !== req.payload.id.toString()) {
    //     return res.status(400).json({
    //       status: 'Error',
    //       message: 'Unauthorized user!'
    //     });
    //   }

      const deletedRecipe = await Recipe.findByIdAndDelete(id);
      
      const resObj = ({
        data: deletedRecipe,
        message: 'Success!',
        Status: 'Successfully deleted!'
      });

      res.status(200).json(resObj);

  } catch (error) {
    next(error);
  }
};

export {
  viewAllRecipe,
  saveRecipe,
  editRecipeById,
  deleteRecipeById
}