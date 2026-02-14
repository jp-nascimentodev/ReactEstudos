const express = require("express")
const router = express()

module.exports = router

router.use("/api/users", require("./UserRouter"))
router.use("/api/photos", require("./PhotoRoutes"))


//TEST ROUTER

router.get("/", (req,res) =>{
    res.send("API WORKING")
})