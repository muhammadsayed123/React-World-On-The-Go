import { Suspense } from 'react'
import './App.css'
import Countries from './componant/countries/countries'
import Country from './componant/Country/Country'

function App() {

  const countriesPromise=fetch('https://openapi.programming-hero.com/api/all')
  .then(res=>res.json())

  return (
    <>
      <Suspense fallback={<p>Data loading......</p>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
      <Country></Country>
    </>
  )
}

export default App
