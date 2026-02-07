import express from "express"
import { getLogo,getPhotos,getLeaders, addLogo, updateLogo, deleteLogo, addEventPhoto, updateEventPhoto, deleteEventPhoto, addLeader, updateLeader, deleteLeader } from "./HomeController.js"

//router for logo
const LogoRouter=express.Router()
LogoRouter.get('/Home/Logo',getLogo)
LogoRouter.post('/Home/Logo/add',addLogo)
LogoRouter.put('/Home/Logo/update',updateLogo)
LogoRouter.delete('/Home/Logo/delete',deleteLogo)

//router for photos
const PhotosRouter=express.Router()
PhotosRouter.get('/Home/Photo',getPhotos)
PhotosRouter.post('/Home/Photo/add',addEventPhoto)
PhotosRouter.put('/Home/Photo/update',updateEventPhoto)
PhotosRouter.delete('/Home/Photo/delete',deleteEventPhoto)

//router for leaders
const LeaderRouter=express.Router()
LeaderRouter.get('/Home/Leader',getLeaders)
LeaderRouter.post('/Home/Leader/add',addLeader)
LeaderRouter.put('/Home/Leader/update',updateLeader)
LeaderRouter.delete('/Home/Leader/delete',deleteLeader)

export {LogoRouter,PhotosRouter,LeaderRouter}