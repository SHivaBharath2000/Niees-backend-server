import express from "express"
import { getAbout, updateAbout } from "./AboutController.js"

//router
const AboutRouter=express.Router()
AboutRouter.get('/About',getAbout)
AboutRouter.put('/About/update',updateAbout)

export default AboutRouter