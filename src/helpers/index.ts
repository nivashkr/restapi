import crypto from 'crypto';

export const random = () => crypto.randomBytes(128).toString('base64');

const SECRET='NIVASH-API'

export const authentication= (salt:string, password:string) =>
     crypto.createHmac('sha256', [salt, password].join('/'))
        .update(SECRET)
        .digest('hex')