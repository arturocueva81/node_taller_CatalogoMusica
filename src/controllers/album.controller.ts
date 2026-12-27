import { type Request, type Response } from "express";
import prisma from "../database/prisma.js"
import { Prisma } from "../generated/prisma/client.js"

export const getAlbumes = async (req: Request, res: Response) => {
    try {
        const albumes = await prisma.album.findMany();
        res.send(albumes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error de consulta" });
    }
}

export const getAlbumById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const album = await prisma.album.findUnique({ 
            where : {id: Number(id)}
        });
        if(!album){
            return res.status(404).json({error: "No existe el album con este Id"})
        }
        res.json(album);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error de consulta por id" });
    }
}

export const createAlbum = async (req: Request, res: Response) => {
    const { titulo, artista, anio } = req.body;
    try {
        const album = await prisma.album.create({

            data: {
                titulo, artista, anio
            }
        });
        res.status(201).json(album);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear" });
    }

}

export const updateAlbum = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { titulo, artista, anio } = req.body;
    try {
        const album = await prisma.album.update({
            where: { id: Number(id) },
            data: {
                titulo, artista, anio
            }
        });
        res.send(album);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return res.status(404).json({ error: "Album no encontrado con el id: " + id });
        }
        console.error(error);
        res.status(500).json({ error: "Error al actualizar el registro: " + id });
    }

}

export const deleteAlbum = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const album = await prisma.album.delete({
            where: { id: Number(id) }
        });
        res.send(album);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return res.status(404).json({ error: "Album no encontrado con el id: " + id });
        }
        console.error(error);
        res.status(500).json({ error: "Error al borrar el registro " });
    }

}