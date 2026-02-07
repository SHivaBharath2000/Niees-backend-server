import express from "express"
import { getPublication, addPublication, updatePublication, deletePublication } from "./PublicationController.js"

const PublicationRouter = express.Router()

PublicationRouter.get('/Publication', getPublication)
PublicationRouter.post('/Publication/add', addPublication)


PublicationRouter.put('/Publication/update/:id', updatePublication)
PublicationRouter.delete('/Publication/delete/:id', deletePublication)

export default PublicationRouter