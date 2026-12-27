import { Router } from 'express';
import {
    createAlbum,
    getAlbumes,
    getAlbumById,
    updateAlbum,
    deleteAlbum,
} from '../controllers/album.controller.js';

const router = Router();

router.post('/', createAlbum);
router.get('/', getAlbumes);
router.get('/:id', getAlbumById);
router.put('/:id', updateAlbum);
router.delete('/:id', deleteAlbum);

export default router;