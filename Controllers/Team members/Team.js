import express from "express"
import { getTeam,addTeamMember,updateTeamMember, deleteTeamMember } from "./TeamController.js"

//router
const TeamRouter=express.Router()
TeamRouter.get('/Team',getTeam)
TeamRouter.post('/Team/add',addTeamMember)
TeamRouter.put('/Team/update/:id',updateTeamMember)
TeamRouter.delete('/Team/delete/:id',deleteTeamMember)

export default TeamRouter