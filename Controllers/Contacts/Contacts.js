import express from 'express'
import { GetContacts, UpdateContact } from './ContactsController.js'

//router
const ContactRouter=express.Router()
ContactRouter.get('/Contact',GetContacts)
ContactRouter.put('/Contact/Update',UpdateContact)

export default ContactRouter