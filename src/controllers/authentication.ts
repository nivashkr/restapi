import express from 'express';
import {createUser, getUserByEmail} from '../db/users.js';
import {random, authentication} from '../helpers/index.js'

export const login= async (req:express.Request, res: express.Response) => {
    try{
        const {email, password} =req.body;

        if (!email || !password){
            return res.sendStatus(400);
        }

        const user = await getUserByEmail(email).select('+authentication.salt +authentication.password');

        if(!user) {
            return res.sendStatus(400)
        }

        if(!user.authentication?.salt || !user.authentication?.password) {
            return res.sendStatus(400);
        }
        const expectedHash= authentication(user.authentication.salt, password) ;

        if(user.authentication.password != expectedHash){
            return res.sendStatus(403)
        }

        if (!user.authentication.sessionToken) {
            const salt = random();
            user.authentication.sessionToken = authentication(salt, user._id.toString());
            await user.save();
        }


        res.cookie('session-token', user.authentication.sessionToken, {path: "/", maxAge: 24*60*60*1000})
        
        return res.status(200).json(user).end();

    }catch(error){
        console.log(error);
        res.sendStatus(400);
    }
}

export const register= async (req: express.Request, res: express.Response) =>
    {
        try{
            const {username, email, password} = req.body;

            if(!username || !email || !password){
                return res.sendStatus(400);
            }
            
            const existingUser= await getUserByEmail(email);

            if(existingUser){
                return res.sendStatus(400);
            }


            const salt= random();

            const user = await createUser({
                username: username, 
                email: email, 
                authentication : {salt: salt, password: authentication(salt, password)}
            });

            return res.status(200).json({'owner' : 'nivash', user}).end();


        }catch(error){
            console.log(error);
            return(res.sendStatus(400))
        }

    }