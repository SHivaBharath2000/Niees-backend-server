import express from 'express';
import { AddFocal, GetFocal,DeleteFocal, UpdateFocal, AddToExistingContent, DeleteKeyArea, UpdateKeyarea } from './FocalController.js';

//router
const FocalRouter = express.Router();
FocalRouter.get('/Focal',GetFocal)
FocalRouter.post('/FocalAdd',AddFocal)
FocalRouter.delete('/Focaldelete/:id',DeleteFocal)
FocalRouter.put('/FocalUpdate/:id',UpdateFocal)
FocalRouter.put('/Focal/Content/Add/:id',AddToExistingContent)
FocalRouter.put('/Focal/Content/Delete/:id',DeleteKeyArea)
FocalRouter.put('/Focal/Content/update/:id',UpdateKeyarea)

export default FocalRouter;