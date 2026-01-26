import { beforeEach, jest } from '@jest/globals';
import Recipe from '../../models/recipeSchema.js';
import { viewAllRecipe, saveRecipe, editRecipeById, deleteRecipeById } from '../../controller/dashboardController.js';

describe('View all Recipe', () => {
  let mockReq, mockRes, next;

  beforeEach(() => {
    mockReq = {
      payload: {
        id: '123',
      },
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    next = jest.fn();
  });

  it('shows all Recipe', async () => {
    const mockSavedRecipes = {
      _id: '1',
      recipeTitle: 'Test Recipe Title',
      recipeBody: 'Test Recipe Body',
      userID: 'test User ID',
    };

    jest.spyOn(Recipe, 'find').mockReturnValue({
      populate: jest.fn().mockResolvedValue(mockSavedRecipes),
    });

    await viewAllRecipe(mockReq, mockRes, next);

    expect(Recipe.find).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith({
      data: {
        _id: '1',
        recipeTitle: 'Test Recipe Title',
        recipeBody: 'Test Recipe Body',
        userID: 'test User ID',
      },
    });
  });

  it('catches unexpected error', async () => {
    const error = 'Internal Error';

    jest.spyOn(Recipe, 'find').mockReturnValue({
      populate: jest.fn().mockRejectedValue(error),
    });

    await viewAllRecipe(mockReq, mockRes, next);

    expect(next).toHaveBeenCalledWith(error);
  });

});

describe('Save Recipe', () => {
  let mockReq, mockRes, next;

  beforeEach(() => {
    mockReq = {
      payload: {
        id: '123',
      },
      body: {
      recipeTitle: 'Test Recipe Title',
      recipeBody: 'Test Recipe Body',
      }
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    next = jest.fn();
  });

  it('saves the recipe', async () => {
    Recipe.prototype.save = jest.fn().mockResolvedValue(mockReq.body);

    await saveRecipe(mockReq, mockRes, next);

    expect(Recipe.prototype.save).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(201);
    expect(mockRes.json).toHaveBeenCalledWith({
      data: {
        recipeTitle: 'Test Recipe Title',
        recipeBody: 'Test Recipe Body',},
      status: 'Success!',
      message: 'Recipe successfully saved!'
    });
  });

  it('returns Recipe Title or Recipe Instructions cannot be empty if the Recipe Title or Recipe Instructions is empty', async () => {
    mockReq = {
      payload: {
        id: '123',
      },
      body: {
      recipeTitle: '',
      recipeBody: '',
      }
    };

    await saveRecipe(mockReq, mockRes, next);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      message: 'Recipe Title or Recipe Instructions cannot be empty'
    })
  });

  it('catches unexpected error', async () => {
    const error = 'Internal Error';
    Recipe.prototype.save = jest.fn().mockRejectedValue(error);

    await saveRecipe(mockReq, mockRes, next);

    expect(next).toHaveBeenCalledWith('Internal Error');
  });
});

describe('editRecipeById', () => {
  beforeEach(() => {
    mockReq = {
      params: {
        id:'123'
      },
  
      body: {
      recipeTitle: 'Test Recipe Title',
      recipeBody: 'Test Recipe Body',
      }
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    next = jest.fn();
  });

  it('saves the edited recipe', async () => {
    Recipe.findByIdAndUpdate = jest.fn().mockResolvedValue(mockReq);

    await editRecipeById(mockReq, mockRes, next);

    expect(Recipe.findByIdAndUpdate).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith({
      status: 'Success',
      message: 'Successfully updated!'
    })
  });

  it('it shows the error Recipe not Found if the recipe is empty', async () => {
    Recipe.findByIdAndUpdate = jest.fn().mockResolvedValue(null);

    await editRecipeById(mockReq, mockRes, next);

    expect(Recipe.findByIdAndUpdate).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(404);
    expect(mockRes.json).toHaveBeenCalledWith({
      status: 'Error',
      message: 'Recipe not Found'
    })
  });

  it('catches unexpected error', async () => {
    const error = 'Internal Error';
    Recipe.findByIdAndUpdate = jest.fn().mockRejectedValue(error);

    await editRecipeById(mockReq, mockRes, next);

    expect(next).toHaveBeenCalledWith('Internal Error');
  });
});

describe('deleteRecipeById', () => {
  beforeEach(() => {
    mockReq = {
      params: {
        id:'123'
      }
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    next = jest.fn();
  });

  it('deletes recipe by ID', async () => {
    const mockRecipe = {
      recipeTitle: 'Test Recipe Title',
      recipeBody: 'Test Recipe Body'
    }
    Recipe.findByIdAndDelete = jest.fn().mockResolvedValue(mockRecipe);

    await deleteRecipeById(mockReq, mockRes, next);

    expect(Recipe.findByIdAndDelete).toHaveBeenCalled();
    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith({
      data: {recipeTitle: 'Test Recipe Title',
      recipeBody: 'Test Recipe Body'},
      message: 'Success!',
      Status: 'Successfully deleted!'
    });
  });

  it('catches unexpected error', async () => {
    const error = 'Internal Error';
    Recipe.findByIdAndDelete = jest.fn().mockRejectedValue(error);

    await deleteRecipeById(mockReq, mockRes, next);

    expect(next).toHaveBeenCalledWith('Internal Error');
  });
});