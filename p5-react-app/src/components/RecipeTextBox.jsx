import { useState } from "react"
import Button01 from './Button01'

const RecipeTextBox = ({ recipes = [], onDelete, onEdit, showDelete, showEdit }) => {
  const [expandedId, setExpandedId] = useState(null)
  const [editId, setEditId] = useState(null)
  const [editTitle, setEditTitle] = useState("")
  const [editBody, setEditBody] = useState("")
  const [savingRecipe, setSavingRecipe] = useState(false)

  const startEdit = (recipe) => {
    setEditId(recipe._id)
    setEditTitle(recipe.recipeTitle)
    setEditBody(recipe.recipeBody)
  }

  const saveEdit = async () => {
    setSavingRecipe(true)
    try {
      await onEdit(editId, { recipeTitle: editTitle, recipeBody: editBody });
      setEditId(null)
    } finally {
      setSavingRecipe(false)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Title box */}
      <div className="bg-white shadow-md w-[300px] h-[450px] overflow-auto p-2 rounded-[10px]">
        <ul>
          {recipes.map((recipe) => (
            <li key={recipe._id} className="break-words">
              <span
                className="cursor-pointer font-bold"
                onClick={() =>
                  setExpandedId(expandedId === recipe._id ? null : recipe._id)
                }
              >
                {recipe.recipeTitle}
              </span>
              {showDelete && (
                <span
                  className="cursor-pointer ml-2"
                  onClick={() => onDelete(recipe._id)}
                >
                  ❌
                </span>
              )}
              {showEdit && (
                <span
                  className="cursor-pointer ml-2"
                  onClick={() => startEdit(recipe)}
                >
                  ✏️
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {expandedId && (
        <div className="bg-white shadow-md whitespace-pre-wrap w-[300px] h-[450px] overflow-auto p-2 rounded-[10px]">
          {editId === expandedId ? (
            <>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full border p-1 mb-2"
              />
              <textarea
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
                className="w-full border p-1 h-64"
              />
              {/* <button
                onClick={saveEdit}
                className="mt-2 bg-green-500 text-white px-3 py-1 rounded"
              >
                Save
              </button> */}
              <Button01 
              disabled={savingRecipe}
              onClick={saveEdit}
              buttonName={savingRecipe ? 'Saving...' : 'Save'}/>
            </>
          ) : (
            <pre className="whitespace-pre-wrap">
              {recipes.find((r) => r._id === expandedId)?.recipeBody}
            </pre>
          )}
        </div>
      )}
    </div>
  );
};

export default RecipeTextBox