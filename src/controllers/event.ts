import { Request, Response } from "express"
import Event from '../models/event'

export const addEventController = async (req: Request, res: Response) => {
    try {
        const { data = {}, extra_data = {} } = req.body;
        const event = new Event({
            name: "string",
            user_agent: req.headers['user-agent'],
            user_ip: req.ip,
            location: req.headers['x-forwarded-for'] || req.connection.remoteAddress,
            origin: req.headers['origin'],
            data: data,
            extra_data: extra_data
        });
        event.save().then((event: any) => {
            res.send({ event });
        }).catch((error: unknown) => {
            console.log({ error })
            res.status(500).send("Internal Server Error");
        });
        res.send("Event added successfully");
    } catch (error) {
        console.log(error);
        res.status(500).send("Internal Server Error");
    }
};
