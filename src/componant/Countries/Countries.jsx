import React, { use } from 'react';

const Countries = ({countriesPromise}) => {
    const countriesData=use(countriesPromise)
    // console.log(countriesData)
    const countries=countriesData.countries
    console.log(countries)
    return (
        <div>
            <h1>From countries : {countries.length}</h1>
        </div>
    );
};

export default Countries;