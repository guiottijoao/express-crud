import express from "express"
import UserController from "./controllers/UserController.js"

const routes = express.Router()

routes.get('/users', UserController.index) // get
routes.get('/users/:id', UserController.show) // get by id
routes.post('/users', UserController.store) // post
routes.put('/users/:id', UserController.update) // put
routes.delete('/users/:id', UserController.delete) // delete

export default routes