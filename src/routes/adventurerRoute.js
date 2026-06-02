import { Router } from 'express';
// TODO: QUESTION 1-3 import accordingly
import * as adventureController from '../controllers/adventurerController.js';

const router = Router();

// TODO: QUESTION 1 Route
router.post('/', adventureController.newAdventurer);

// TODO: QUESTION 2 Route
router.delete('/:id', adventureController.deleteAdventurer);

// TODO: QUESTION 3 Route
router.put('/:id', adventureController.updateAdventurer);


export default router