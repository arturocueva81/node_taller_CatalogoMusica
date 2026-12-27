import { Router } from 'express';
import {
    createCancion,
    getCanciones,
    getCancionById,
    updateCancion,
    deleteCancion,
} from '../controllers/cancion.controller.js';

const router = Router();

router.post('/', createCancion);
router.get('/', getCanciones);
router.get('/:id', getCancionById);
router.put('/:id', updateCancion);
router.delete('/:id', deleteCancion);

export default router;