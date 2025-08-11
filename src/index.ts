
import express from "express";
import http from "http";
import cors from "cors";
import compression from "compression";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import router from './router/index.js';



const app = express();

app.use(cors({credentials:true}));
app.use(compression());
app.use(bodyParser.json({strict: true}));
app.use(cookieParser());




const server=http.createServer(app)



const DATABASE_URL= 'mongodb+srv://nivashkr1209:1209nivash@nivash.hhh7kjn.mongodb.net/?retryWrites=true&w=majority&appName=nivash'

async function connectDB () {
    try{
        await mongoose.connect(DATABASE_URL)
    }
    catch(error){
        console.log('database connection error: ',error)
    }
}

mongoose.connection.on('error', (error:Error) => console.log(error))

connectDB();

server.listen(3000, () => {console.log("server running on port 3000")})

app.use('/', router())
