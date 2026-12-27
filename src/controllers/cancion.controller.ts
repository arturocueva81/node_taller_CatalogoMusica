import { type Request, type Response } from "express";
import prisma from "../database/prisma.js"
import { Prisma } from "../generated/prisma/client.js"

export const getCanciones = async (req: Request, res: Response) => {
    try {
        const canciones = await prisma.cancion.findMany();
        res.send(canciones);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error de consulta de canciones" });
    }
}

export const getCancionById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const cancion = await prisma.cancion.findUnique({ 
            where : {id: Number(id)}
        });
        if(!cancion){
            return res.status(404).json({error: "No existe la cancion con este Id"})
        }
        res.json(cancion);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error de consulta por id" });
    }
}

export const createCancion = async (req: Request, res: Response) => {
    const { titulo, duracion, albumId } = req.body;
    try {
        const cancion = await prisma.cancion.create({

            data: {
                titulo, duracion, albumId
            }
        });
        res.status(201).json(cancion);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear la canción" });
    }

}

export const updateCancion = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { titulo, duracion, albumId } = req.body || {};
    try {
        if (!titulo || !duracion || !albumId) {
            return res.status(400).json({ error: "titulo, duracion y albumId son obligatorios" });
        }
        const cancion = await prisma.cancion.update({
            where: { id: Number(id) },
            data: {
                titulo, duracion, albumId
            }
        });
        res.send(cancion);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return res.status(404).json({ error: "Cancion no encontrada con el id: " + id });
        }
        console.error(error);
        res.status(500).json({ error: "Error al actualizar la cancion " });
    }
}

export const deleteCancion = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await prisma.cancion.delete({
            where: { id: Number(id) }
        });
        res.json({mensaje: "Cancion eliminada correctamente"});
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            return res.status(404).json({ error: "Cancion no encontrada con el id: " + id });
        }
        console.error(error);
        res.status(500).json({ error: "Error al borrar la cancion " });
    }

}