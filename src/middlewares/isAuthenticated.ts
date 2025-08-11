import express from 'express';
import {getUserBySession} from '../db/users.js';
import pkg from 'lodash';

const {merge} = pkg; 

export const isAuthenticated = async (
    req: express.Request,
    res: express.Response, 
    next: express.NextFunction
) => {
    try{

        if(!req.cookies){
            return res.sendStatus(400);
        }

        const sessionToken= req.cookies['session-token'];

        if(!sessionToken) {
            return res.sendStatus(400);
        }

        const existingUser= await getUserBySession(sessionToken);

        if(!existingUser){
            return res.sendStatus(403);
        }
        
        merge(req, {user: existingUser});

        return next();

    }catch(error){
        console.log(error);
        return res.sendStatus(400);
    }
    
}