import React, { useState } from 'react';
import './Country.css'

const Country = ({country}) => {
    // console.log(country)

    const [visited,setVisited]=useState(true)

    const handleVisited=()=>{
        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }

        // setVisited(visited?false:true)

        setVisited(!visited)
    }

    return (
        // <div className={`country ${!visited ?'country-visited':'notvieited'}`}>
        <div className={`country ${!visited && 'country-visited'}`}>
            <img src={country?.flags.flags.png} alt="" />
            <h4>Country : {country?.name.common}</h4>
            <p>Population : {country?.population.population}</p>
            <p>Area : {country?.area.area} </p>
            <p>Size : {country?.area.area>30000 ?'Big country' : 'Small country'}</p>
            <button onClick={handleVisited}>
                {visited ? 'Not Visited' : 'Visited'}
            </button>
        </div>
    );
}; 

export default Country;