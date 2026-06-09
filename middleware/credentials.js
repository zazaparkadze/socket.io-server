import { allowedOrigins } from '../config/allowedOrigins.js';

export const credentials = (req, res, next) => {
    
    if (allowedOrigins.includes(req.header.origin)) {
        res.header('Access-Control-Allow-Credentials', true);
        res.header('Access-Control-Allow-Origin', req.headers.origin);
    }
  
    next();
};