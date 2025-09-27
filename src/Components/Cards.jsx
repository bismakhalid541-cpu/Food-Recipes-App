import React from 'react'
import "./Cards.scss"
import { Link } from "react-router-dom";
function Cards({ detail }) {
    console.log(detail)
    return (
        <div className='Meals'>
            {detail && detail.map((item) => {
                return (
                    <div className='img-section'>
                        <img src={item.strMealThumb} alt="" />
                        <p>{item.strMeal}</p>
                        <Link to={`/recipes/${item.idMeal}`}>
                            <button style=
                                {{
                                    height: '40px', width: '100px', border: 'none',
                                    outline: 'none',
                                    background: '#f44336 ', // red button
                                    color: 'white',
                                    borderradius: ' 5px',
                                    cursor: 'pointer'
                                }}>Recipes</button>
                        </Link>

                    </div>
                )


            })}
        </div>
    )
}

export default Cards