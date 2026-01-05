import { useState, useEffect } from 'react'
import axiosInstance from '../config/backendConfig'
import RecipeTextBox from '../components/RecipeTextBox'

const DashboardPage = () => {
  const [savedRecipe, setSavedRecipe] = useState([])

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

  const editRecipe = async (id, updatedData) => {
  try {
    const response = await axiosInstance.put(
      `api/v1/dashboardRecipe/editRecipe/${id}`,
      updatedData,
    )
    alert(response.data.message);
    viewAllRecipe();
  } catch (error) {
    alert(error.response.data.message);
  }
}

  const deleteRecipe = async(id) => {
    try {
      const response = await axiosInstance.delete(
        `api/v1/dashboardRecipe/deleteRecipe/${id}`,
      )
      alert(response.data.message)
      viewAllRecipe();
    } catch (error) {
      alert(error.response.data.message)
    }
    
  }

  const viewAllRecipe = async() => {
    try {
      const response = await axiosInstance.get(
        'api/v1/dashboardRecipe/viewRecipe', 
      )
      setSavedRecipe(Array.isArray(response.data.data) ? response.data.data : [response.data.data])
    } catch (error) {
      alert(error.response.data.message)
    }
  }

    useEffect(() => {
    viewAllRecipe()
  },[])

  return (
    <div className="flex flex-col sm:flex-row justify-center items-center pt-10"> 
    <RecipeTextBox
      recipes={savedRecipe}   // pass the whole array of recipe objects
      showDelete={true}
      showEdit={true}
      onDelete={deleteRecipe}
      onEdit={editRecipe}
    />
    </div> 
  )
}

export default DashboardPage