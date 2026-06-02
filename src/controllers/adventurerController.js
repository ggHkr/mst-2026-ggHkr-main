// TODO: QUESTION 1-3 import accordingly
import * as adventurerModel from '../models/adventurerModel.js';

// TODO: QUESTION 1 Controller
export const newAdventurer = async (req, res) => {
    try {
        const { party_id, adventurer_name, strength, dexterity, intelligence } = req.body
        if (!Number.isInteger(party_id) || party_id <= 0) {
            return res.status(400).json({
                error: 'party_id must be positive integer'
            });
        }
        if (typeof adventurer_name !== 'string' || adventurer_name.trim === ' ') {
            return res.status(400).json({
                error: 'adventurer_name must be a non-empty string'
            });
        }
        if (!Number.isInteger(strength) || strength <= 0) {
            return res.status(400).json({
                error: 'strength must be positive integer'
            });
        }
        if (!Number.isInteger(dexterity) || dexterity <= 0) {
            return res.status(400).json({
                error: 'dexterity must be positive integer'
            });
        }
        if (!Number.isInteger(intelligence) || intelligence <= 0) {
            return res.status(400).json({
                error: 'intelligence must be positive integer'
            });
        }
        const adventurer = await adventurerModel.create({ party_id, adventurer_name, strength, dexterity, intelligence });
        return res.status(201).json({ message: 'Adventurer added', data: adventurer });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            error: 'Internal server error'
        });
    }
}
// TODO: QUESTION 2 Controller
export const deleteAdventurer = async (req, res) => {
    try {
        //validate  the id
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'Invalid Id'
            });
        }
        //delete
        const adventurer = await adventurerModel.remove(id);

        if (!adventurer) {
            return res.status(404).json({
                error: 'Adventurer Not found'
            });
        }
        // success
        return res.status(200).json({
            message: 'Adventurer removed'
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            error: 'Internal server error'
        });
    }
};
// TODO: QUESTION 3 Controller
export const updateAdventurer = async (req, res) => {
    try {

        // Validate the id
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid Id' });
        }

        // Validate and collect only the fields that were sent
        const { party_id, adventurer_name, strength, dexterity, intelligence } = req.body;

        const data = {};
        if (party_id !== undefined) {
            if (!Number.isInteger(party_id) || party_id <= 0) {
                return res.status(400).json({
                    error: 'party_id must be positive integer'
                });
            }
            data.party_id = party_id;
        }
        if (adventurer_name !== undefined) {
            if (typeof adventurer_name !== 'string' || !adventurer_name.trim()) {
                return res.status(400).json({
                    error: 'adventurer_name must be a non-empty string'
                });
            }
            data.adventurer_rname = adventurer_name;
        }
        if (strength !== undefined) {
            if (!Number.isInteger(strength) || strength <= 0) {
                return res.status(400).json({
                    error: 'strength must be positive integer'
                });
            }
            data.strength = strength;
        }
        if (dexterity !== undefined) {
            if (!Number.isInteger(dexterity) || dexterity <= 0) {
                return res.status(400).json({
                    error: 'dexterity must be positive integer'
                });
            }
            data.dexterity = dexterity;
        }
        if (intelligence !== undefined) {
            if (!Number.isInteger(intelligence) || intelligence <= 0) {
                return res.status(400).json({
                    error: 'intelligence must be positive integer'
                });
            }
            data.intelligence = intelligence;
        }

        // A partial update needs at least one field

        if (Object.keys(data).length === 0) {
            return res.status(400).json({ error: 'No Fields Provided' });
        }

        // Update — 404 if not found
        const adventurer = await adventurerModel.update(id, data);
        if (!adventurer) {
            return res.status(404).json({ error: 'adventurer not found' });
        }
        // Success
        return res.status(200).json({ message: 'adventurer updated', data: adventurer });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};
