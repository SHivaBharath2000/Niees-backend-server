import express from 'express'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'
import cors from "cors";
//Category based router
import FocalRouter from './Controllers/Focal Areas/Focal.js';
import GalleryRouter from './Controllers/Gallery/Gallery.js';
import ContactRouter from './Controllers/Contacts/Contacts.js';
import LineupRouter from './Controllers/Line Up/Lineup.js';
import TeamRouter from './Controllers/Team members/Team.js';
import AboutRouter from './Controllers/About/About.js';
import PublicationRouter from './Controllers/Publications/Publication.js';
import NewsRouter from './Controllers/News/News.js';
import { LeaderRouter, LogoRouter, PhotosRouter } from './Controllers/Home/Home.js';
import AccountRouter from './Controllers/Account/Account.js';

dotenv.config()
const app=express();
const PORT=process.env.Port || 5000;

//middleware
 //Ithu request body-la irukkura JSON string-ah JavaScript object-ah mathum.
// app.use(express.urlencoded({ extended: false })) //Browser form htmldata-va name=Siva&age=23 nu anupum, atha object-ah matha ithu thevai.
// --- MIDDLEWARE UPDATED HERE ---
// express.json() limit-ah 10mb-ah mathunga
app.use(express.json({ limit: '50mb' })); 

// urlencoded-layum limit-ah 10mb-ah sethu mathunga
app.use(express.urlencoded({ limit: '50mb', extended: true })); 
// -------------------------------

app.use(cors());



//Router Middleware
app.use('/',FocalRouter)
app.use('/',GalleryRouter)
app.use('/',ContactRouter)
app.use('/',LineupRouter)
app.use('/',TeamRouter)
app.use('/',AboutRouter)
app.use('/',PublicationRouter)
app.use('/',NewsRouter)
app.use('/',LogoRouter)
app.use('/',LeaderRouter)
app.use('/',PhotosRouter)
app.use('/',AccountRouter)



app.listen(PORT,()=>{
      console.log(process.env.DB_HOST)
        console.log(process.env.DB_PORT)
        console.log(process.env.DB_USER)
        console.log(process.env.DB_PASSWORD)
    console.log(`Server is running on port ${PORT}`)});
