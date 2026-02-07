import express from "express"
import { getLineup, updateLineup } from "./LineupController.js"

//router
const LineupRouter=express.Router()
LineupRouter.get('/Lineup',getLineup)
LineupRouter.put('/Lineup/update',updateLineup)

export default LineupRouter