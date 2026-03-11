const express = require("express")
const router = express.Router()

const {
    searchCharacter
} = require("../controllers/characterController")

router.get("/search", searchCharacter)

module.exports = router