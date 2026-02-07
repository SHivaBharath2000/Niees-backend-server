import express from "express"
import { addAccount, deleteAccount, getAccount, updateAccount } from "./AccountController.js"


const AccountRouter=express.Router()
AccountRouter.post('/account',getAccount)
AccountRouter.post('/account/add',addAccount)
AccountRouter.put('/account/update',updateAccount)
AccountRouter.delete('/account/delete',deleteAccount)

export default AccountRouter