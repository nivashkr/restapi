import express from 'express';
import {getUserBySession} from '../db/users.js';

export const isOwner= async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    try{

        const {id} =req.params;

        if(!id){
            return res.sendStatus(400);
        }

        const sessionToken= req.cookies['session-token'];
        
        if(!sessionToken){
            return res.sendStatus(400);
        }
        const owner= await getUserBySession(sessionToken);

        if(!owner){
            return res.sendStatus(400);
        }

        
        
        if(id != owner['_id'].toString() ){
            return res.sendStatus(400);
        }

        return next();

    }catch(error){
        console.log(error);
        res.sendStatus(400);
    }
}