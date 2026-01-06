import mongoose from 'mongoose';

const recipeSchema = mongoose.Schema ({
  recipeTitle: {
    type: String,
    required: true,
  },

  recipeBody: {
    type: String,
    required: true,
  },

  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
},{timestamps:true});

const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;