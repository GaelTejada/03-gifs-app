import { mockGifs } from "./mock-data/gifs.mock"
import { CustomHeader } from "./shared/components/CustomHeader"
import { PreviousSearches } from "./gifs/components/PreviousSearches"
import { SearchBar } from "./shared/components/SearchBar"
import { GifsList } from "./gifs/components/GifsList"
import { useState } from "react"


export const GifsApp = () => {

  const [previousTerms, setPreviousTerms] = useState(['the office']);
  const handleTermClicked = (term:string) =>{
    console.log({term});
  };

  const handleSearch= (query: string) =>{
    if(query === null){
      
    }

  }
  return (
    <>
    {/* Header */}

    <CustomHeader title = "Buscador de gifs"
     description="Descubre y comparte!"
    />

    {/* <div className="content-center">
        <h1>Buscador de Gifs</h1>
        <p>Descubre y comparte!</p>
    </div> */}


      {/* Search */}
      {/* SearchBar */}

        <SearchBar placeholder="Buscar gif"
        onQuery = {handleSearch}

        />



      {/* <div className="search-container">
        <input type="text" placeholder="Buscar gifs" />
        <button>Buscar</button>
      </div> */}



        {/*Busquedas previas*/}

        <PreviousSearches 
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
        />

        {/* <div className="previous-searches">
            <h2>Búsquedas Previas</h2>
            <ul className="previous-searches-list">
                <li>The office</li>
                <li>Demon Slayer</li>
                <li>Sonic</li>
            </ul>
        </div> */}




         {/* Gifs */}
         {/* {GifsList: Props => gifs:Gif[]} */}

          <GifsList gifs={mockGifs}/>

         {/* <div className="gifs-container">
            {
                mockGifs.map(gif =>(
                    <div key = {gif.id} className="gif-card">
                        <img src={gif.url} alt={gif.title} />
                        <h3>{gif.title}</h3>
                        <p>
                            {gif.width}x{gif.height} (2mb)
                        </p>

                    </div>
                ))
            }

         </div> */}



    </>
  )
}
