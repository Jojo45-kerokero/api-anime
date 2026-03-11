const { fetchAniList } = require("../services/anilistService")

async function searchCharacter(req,res){

    const q = req.query.q

    const query = `
    query ($search: String) {
      Character(search: $search) {
        id
        name {
          full
        }
        image {
          large
        }
        description
      }
    }`

    try{

        const data = await fetchAniList(query,{search:q})

        res.json(data)

    }catch(err){

        res.json({error:"API error"})

    }

}

module.exports = { searchCharacter }