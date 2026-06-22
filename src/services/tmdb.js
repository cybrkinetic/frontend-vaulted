import axios from 'axios'
const API_KEY = process.env.VUE_APP_TMDB_API_KEY

//vind films in database
export const searchMovies = async (query) => {
    const response = await axios.get(
        'https://api.themoviedb.org/3/search/movie',
        {
            params: {
                api_key: API_KEY,
                query: query,
            },
        }
    )
    return response.data.results
}
//vind film details
export const getMovieDetails = async (id) => {
  const response = await axios.get(
    `https://api.themoviedb.org/3/movie/${id}`,
    {
      params: {
        api_key: API_KEY
      }
    }
  )

  return response.data
}
//vind stream websites
export const getWatchProviders = async (id) => {
  const response = await axios.get(
    `https://api.themoviedb.org/3/movie/${id}/watch/providers`,
    {
      params: {
        api_key: API_KEY
      }
    }
  )

  return response.data
}
//vind credits
export const getMovieCredits = async(id) => {
    const response = await axios.get(`https://api.themoviedb.org/3/movie/${id}/credits`,
        {
            params: {
                api_key: API_KEY
            }
        }
    )
    return response.data
}
//vind volledige taal
let languagesCache = null

export const getLanguages = async () => {
  if (languagesCache) return languagesCache

  const response = await axios.get(
    `https://api.themoviedb.org/3/configuration/languages`,
    {
        params: {
            api_key: API_KEY
        }
    }
  )

  const data = response.data
  languagesCache = data

  return data
}