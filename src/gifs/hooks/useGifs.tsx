import {useRef, useState } from 'react';
import { getGifsByQuery } from '../components/actions/get-giphy-by-query.action';
import type { Gif  } from '../components/interface/gif.interface';


// const gifsCache: Record<string, Gif[]> = {};

export const useGifs = () =>{

  const [gifs, setGifs] = useState<Gif[]>([]);
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);

  const gifsCache = useRef<Record <string, Gif[]>>({});


  const handleTermClicked = async (term:string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }
  };

  const handleSearch= async(query: string = '') =>{
       query = query.trim().toLowerCase(); //elimino espacios y lo paso a minúsculas


        if(query.length === 0) return; //si la función viene vacia, se sale.


        if(previousTerms.includes(query)) return; //si vine duplicado se sale.

        //creación del arreglo

        setPreviousTerms([query, ...previousTerms].splice(0,8)) //


        const gifs = await getGifsByQuery(query);
        setGifs(gifs);

        gifsCache.current[query] = gifs;
        console.log(gifsCache);
      };

   return {
    //values
    gifs, previousTerms,

    //method and action
    
    handleSearch, handleTermClicked



  };
}     
  

