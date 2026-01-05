import { useState } from 'react'
import axiosInstance from './../config/backendConfig'
import TextContentBox from '../components/TextContentBox'
import Button01 from '../components/Button01'
import TextBox from '../components/TextBox'
import GeminiAPI from '../services/geminiApi'

const GUARDRAILS_RECIPE = import.meta.env.VITE_GUARDRAILS_RECIPE;
const GUARDRAILS_STORY = import.meta.env.VITE_GUARDRAILS_STORY;

const HomePage = () => {
  const [ingredient, setIngredient] = useState('');
  const [ingredientList, setIngredientList] = useState([])
  const [recipeOutput, setRecipeOutput] = useState('')
  const [storyOutput, setStoryOutput] = useState('')
  const [recipeTitle, setRecipeTitle] = useState('')
  const [loadingRecipe, setLoadingRecipe] = useState(false);
  const [loadingStory, setLoadingStory] = useState(false)
  const [savingRecipe, setSavingRecipe] = useState(false)
  //   recipeTitle: {
  //   type: String,
  //   required: true,
  // },

  // recipeBody: {
  //   type: String,
  //   required: true,
  // },

  // userID: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: 'User',
  //   required: true
  // },

  // createdAt: {
  //   type: Date,
  //   default: Date.now
  // }

  const addIngredient = (value) => {
    setIngredient(value)
  }

  const deleteIngredient = (indexToRemove) => {
    setIngredientList(ingredientList.filter((_, index) => index !== indexToRemove))
  }

  const addIngredientList = () => {
    setIngredientList([...ingredientList, ingredient]);
    setIngredient("")
  }

  const generateRecipe = async() => {
    setLoadingRecipe(true)
    try {
      const prompt = ingredientList.join(', ')
      const result = await GeminiAPI(prompt + GUARDRAILS_RECIPE)
      setRecipeOutput(result)
    } finally {
      setLoadingRecipe(false)
    }
  }

  const generateStory = async() => {
    setLoadingStory(true);
    try {
      const prompt = recipeOutput;
      const result = await GeminiAPI(prompt + GUARDRAILS_STORY)
      setStoryOutput(result)
    } finally {
      setLoadingStory(false)
    }
  }

  const saveRecipe = async() => {
    setSavingRecipe(true)
    try {
      const response = await axiosInstance.post('api/v1/dashboardRecipe/saveRecipe', 
        {
          recipeTitle: recipeTitle,
          recipeBody: recipeOutput
        }
      )
      alert(response.data.message)
      
    } catch (error) {
      alert(error.response.data.message)
    } finally {
      setSavingRecipe(false)
    }
  }

  const addRecipeTitle = (value) => {
    setRecipeTitle(value)
  }

  return (
    <>
    <div className='flex flex-col sm:flex-row justify-center items-center pt-10'>
      <div>
        <TextBox 
        type={'text'}
        placeHolderText='add ingredient'
        value={ingredient}
        onChange={addIngredient}/>

        <Button01 
        buttonName='Add Ingredient'
        onClick={addIngredientList}
        />

        <TextContentBox
        values={ingredientList}
        showDelete={true}
        onDelete={deleteIngredient}
        />
      </div>

      <div className='grid content-center px-5 sm: pt-10'>
        <Button01 
        buttonName={loadingRecipe ? 'Generating...' : 'Generate Recipe'}
        onClick={generateRecipe}
        disabled={!ingredientList.length || loadingRecipe}
        />
      </div>

      <div className='pt-10'>
        <TextContentBox 
        paragraph={recipeOutput}
        loading={loadingRecipe}
        />
        {recipeOutput && (
          <>
            <TextBox
            type={'text'}
            placeHolderText={'add title'}
            value={recipeTitle}
            onChange={addRecipeTitle}
            />
            <Button01 
            buttonName={savingRecipe ? 'Saving...' : 'Save'}
            onClick={saveRecipe}
            disabled={!recipeTitle || savingRecipe}
            />
          </>
          )}
      </div>
    </div>

    <div className='flex justify-center pt-10 pb-5'>
      <div>
        <div className='grid content-center'>
          <Button01 
          buttonName={loadingStory ? 'Generating...' : 'Generate Story'}
          onClick={generateStory}
          disabled={!recipeOutput || loadingStory}
          />
        </div>
        <TextContentBox 
        paragraph={storyOutput}
        loading={loadingStory}/>
      </div>
    </div>
    </>
  )
}

export default HomePage