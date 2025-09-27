import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import "./Recipes.scss"

function Recipes() {
  const { id } = useParams()
  const [recipes, setRecipes] = useState(null)

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}
`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setRecipes(data.meals[0])
      })
  }, [id])
  if (!recipes) {
    return <h2>Loading...</h2>;
  }
  return (
    <div className='recipes'>
      <h1>{recipes.strMeal}</h1>
      <img src={recipes.strMealThumb} alt={recipes.strMeal} />
      <p className='heading'><strong>Category:</strong> {recipes.strCategory}</p>
      <p className='instruction'><strong>Instructions:</strong> {recipes.strInstructions}</p>
    </div>
  )
}

export default Recipes