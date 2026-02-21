import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {
    const [visitedCountries,setVisitedCountries]=useState([])
    const [visitedFlag,setVisitedFlag]=useState([])

    const handleVisitedCountries=(country)=>{
        // console.log('handle Visited Countries',country)
        const newVisitedCountrues=[...visitedCountries,country]
        setVisitedCountries(newVisitedCountrues)
    }
    const handleVisitedFlag=(flag)=>{
        console.log('flag btn clicked' ,flag)
        const newVisitedFlag=[...visitedFlag,flag]
        setVisitedFlag(newVisitedFlag)
    }

    const countriesData=use(countriesPromise)
    const countries=countriesData.countries
    // console.log(countries)
    return (
        <div>
            <h1>From countries : {countries.length}</h1>
            <h3>Total country visited : {visitedCountries.length}</h3>
            <p>Total visited flag : {visitedFlag.length}</p>
            <div>
                {
                    visitedFlag.map((c,index)=> <img key={index}  className='flag' src={c}></img>)
                }
            </div>
            <div className='countries'>
            {
                countries.map(country => <Country 
                country={country}
                key={country.cca3.cca3}
                handleVisitedCountries={handleVisitedCountries} 
                handleVisitedFlag={handleVisitedFlag}
                ></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;