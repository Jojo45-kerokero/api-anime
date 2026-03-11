const axios = require("axios")
const config = require("../config/anilist")

async function fetchAniList(query, variables = {}) {

    const response = await axios.post(
        config.url,
        {
            query,
            variables
        },
        {
            headers:{
                "Content-Type":"application/json"
            }
        }
    )

    return response.data.data
}

module.exports = { fetchAniList }