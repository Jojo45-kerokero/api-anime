const { fetchAniList } = require("../services/anilistService")
const cache = require("../utils/cache")
const limit = parseInt(req.query.limit) || 5

async function searchAnime(req,res){

 const q = req.query.q
 const limit = parseInt(req.query.limit) || 5

 if(!q){
  return res.json({error:"query kosong"})
 }

 const query = `
 query ($search: String, $limit: Int) {
  Page(perPage: $limit) {
   media(search: $search, type: ANIME) {
    title{
     romaji
     english
    }
    episodes
    description
    coverImage{
     large
    }
   }
  }
 }`

 try{

  const data = await fetchAniList(query,{
   search: q,
   limit: limit
  })

  const results = data.Page.media.map(a => ({
   title: a.title.english || a.title.romaji,
   episodes: a.episodes,
   image: a.coverImage.large,
   description: a.description
  }))

  res.json({
   total: results.length,
   results: results
  })

 }catch(err){
  res.json({error:"API error"})
 }

}

async function latestAnime(req,res){

    const query = `
    query {
      Page(page:1,perPage:10){
        media(sort:START_DATE_DESC,type:ANIME){
          id
          title{
            romaji
            english
          }
          episodes
          coverImage{
            large
          }
        }
      }
    }`

    const data = await fetchAniList(query)

    res.json(data)

}

module.exports = {
    searchAnime,
    latestAnime
}