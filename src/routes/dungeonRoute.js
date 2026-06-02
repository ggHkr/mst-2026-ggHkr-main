import { Router } from 'express';
// TODO: QUESTION 4-5 import accordingly
import * as dungeonController from '../controllers/dungeonController.js';

const router = Router();

// TODO: QUESTION 4 Route
router.get('/hardest', dungeonController.getHardest)
// TODO: QUESTION 5 Route
router.get('/clear', dungeonController.clear)

export default router