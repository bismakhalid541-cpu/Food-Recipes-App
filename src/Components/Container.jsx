import React, { useEffect, useState } from 'react'
import Cards from './Cards'
import "./Container.scss"
function Container() {

    const [shouldfetch, setShouldfetch] = useState(false)
    const [meal, setMeal] = useState([])
    const [search, setSearchvalue] = useState()

    const handleinput = (e) => {
            setSearchvalue(e.target.value)
    }
    useEffect(() => {
        console.log("test api");

        if (shouldfetch) {
            fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
                .then((res) => res.json())
                .then((data) => {
                    console.log(data);
                    setMeal(data.meals);
                    setShouldfetch(false)
                    //.catch((err) => console.log(err))
                });


        }

    }, [shouldfetch])

    return (
        <div className='container'>
            <h1>Food Recipe App</h1>
            <div className="search_section">
                <input type="text " placeholder='Search your meal' onChange={handleinput} />
                <button onClick={() => setShouldfetch(true)}>Search</button>

            </div>

             <Cards  detail={meal}/>
        </div>
    )
}

export default Container