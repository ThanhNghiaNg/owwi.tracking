
import express, { Request, Response } from 'express';
import { addEventController } from '../controllers/event';

const router = express.Router();

router.get('/add', (req: Request, res: Response) => {
    return addEventController(req, res);
});

export default router;