const express = require('express')
const app = express()
const path = require("path")
const userRoutes = require("./src/routes/userRoutes")

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs")
app.use(express.urlencoded({extended: true}))
app.use('/', userRoutes)

const PORT = 3000;
app.listen(PORT, (error) => {
    if(error){
        throw error;
    }

    console.log(`server run: http://localhost:${PORT}`)
})