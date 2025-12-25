import express from 'express';
import mongoose from 'mongoose';
import dotenv from "dotenv";
import cors from "cors";
import connectDb from './connection/db.js';
import {userSignup,userLogin} from './controller/user.js';

const app=express();
app.use(express.json());
app.use(cors());
dotenv.config({quiet:true});

const PORT = process.env.PORT || 8080;
app.get("/",(req,res)=>{
    res.json({
        message:"Welcome to tiny tours",
    });
});

app.get("/health",(req,res)=>{
    res.json({
        message:"Welcome to tiny tours Health Api"
    });
});

app.listen(PORT,(error)=>{
    console.log(`Server is running on port : ${PORT}`);
});

app.post("/signup",userSignup);
app.post("/login",userLogin);

connectDb();