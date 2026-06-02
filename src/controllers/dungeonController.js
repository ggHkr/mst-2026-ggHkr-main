// TODO: QUESTION 4-5 import accordingly
import * as dungeonModel from '../models/dungeonModel.js';
import * as adventurerModel from '../models/adventurerModel.js';

// TODO: QUESTION 4 Controller
export const getHardest = async (req, res) => {
    try {
        const hardDungeons = await dungeonModel.hardest()
        return res.status(200).json({ hardDungeons });

    } catch (err) {
        console.log(err)
        return res.status(500).json({
            'error': 'Internal Server Error'
        })
    }
}

// TODO: QUESTION 5 Controller
export const clear = async (req, res) => {
    try {
        const id = Number(req.params.party_id)
        if (!Number.isInteger(id) || id <= 0)
            return res.status(400).json({ error: 'party_id must be a positive integer' })
    } catch (err) {
        console.log(err)
        return res.status(500).json({
            'error': 'Internal Server Error'
        })
    }
}