import express from "express"
import { getNews,AddNews, UpdateNews, DeleteNews } from "./NewsController.js"

//router
const NewsRouter=express.Router()
NewsRouter.get('/News',getNews)
NewsRouter.post('/News/Add',AddNews)
NewsRouter.put('/News/Update/:id',UpdateNews)
NewsRouter.delete('/News/Delete/:id',DeleteNews)

export default NewsRouter