const express = require("express")
const router = express.Router()

const {
    searchAnime,
    latestAnime
} = require("../controllers/animeController")

router.get("/search", searchAnime)
router.get("/latest", latestAnime)

module.exports = router