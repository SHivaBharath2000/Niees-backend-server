import express from 'express'
import { AddGallery, GetGallery,UpdateGallery,DeleteGallery } from './GalleryController.js'

//router
const GalleryRouter=express.Router()
GalleryRouter.get('/Gallery',GetGallery)
GalleryRouter.post('/Gallery/Add',AddGallery)
GalleryRouter.put('/Gallery/Update/:id',UpdateGallery)
GalleryRouter.delete('/Gallery/Delete/:id',DeleteGallery)

export default GalleryRouter
