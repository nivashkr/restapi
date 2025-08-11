import express from 'express';
import authentication from './authentication.js'
import users from './users.js';
// import {register} from '../controllers/authentication.js'
const router=express.Router();

export default () : express.Router => {
    
    authentication(router);
    users(router);
    return router;
}