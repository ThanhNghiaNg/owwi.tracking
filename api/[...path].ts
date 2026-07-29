import type {Request,Response} from 'express';
import {app,connectDatabase} from '../server/index.js';

export default async function handler(req:Request,res:Response){
  try{await connectDatabase();return app(req,res)}
  catch(error){console.error('API bootstrap failed',error);return res.status(500).json({error:'API_UNAVAILABLE'})}
}
