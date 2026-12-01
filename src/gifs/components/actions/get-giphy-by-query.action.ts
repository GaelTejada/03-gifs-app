

import type { GiphyResponse } from '../interface/giphy.respons';
import type { Gif } from '../interface/gif.interface';
import { giphyApi } from '../api/giphy.api';


export const getGifsByQuery = async(query : string):Promise<Gif[]>=>{
    const response = await giphyApi<GiphyResponse>('/search', {
        params: {
            q: query,
            limit:25,
            // lang:'es',
            // api_key: import.meta.env.VITE_GIPHY_API_KEY,
            //api_key:'wRbREYkVIQv8yyEIJ5YXQ6WlAEmAMwhm'
        }

        
        
     
    });



        return response.data.data.map( (gif) => ({
            id: gif.id,
            title: gif.title,
            url: gif.images.original.url,
            width:Number(gif.images.original.width),
            height:Number(gif.images.original.height),


        }))
       
  

}