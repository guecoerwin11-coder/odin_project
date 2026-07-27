const { Router } = require("express")
const {
    usersListGet, usersCreateGet, usersUpdateGet, usersDeletePost
} = require('../controllers/usersController')
const usersRouter = Router();


usersRouter.get("/", usersListGet)
usersRouter.get("/:id/update", usersUpdateGet)
usersRouter.post("/:id/update", usersCreateGet)
usersRouter.post("/:id/delete", usersDeletePost);



module.exports = usersRouter
