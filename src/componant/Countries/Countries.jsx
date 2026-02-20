import React, { use } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {
    const countriesData=use(countriesPromise)
    // console.log(countriesData)
    const countries=countriesData.countries
    // console.log(countries)
    return (
        <div>
            <h1>From countries : {countries.length}</h1>
            <div className='countries'>
            {
                countries.map(country => <Country 
                country={country}
                key={country.cca3.cca3} ></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;