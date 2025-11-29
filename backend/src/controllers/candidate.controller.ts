import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createCandidate = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, phone, address, education, workExperience } = req.body;

    // Validar que email, firstName y lastName existan
    if (!email) {
      return res.status(400).json({
        error: 'El campo email es requerido',
      });
    }

    if (!firstName) {
      return res.status(400).json({
        error: 'El campo firstName es requerido',
      });
    }

    if (!lastName) {
      return res.status(400).json({
        error: 'El campo lastName es requerido',
      });
    }

    // Verificar si el email ya existe en la base de datos
    const existingCandidate = await prisma.candidate.findUnique({
      where: { email },
    });

    if (existingCandidate) {
      return res.status(400).json({
        error: 'El email ya está registrado',
      });
    }

    // Crear el candidato usando Prisma
    const candidate = await prisma.candidate.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        address,
        education,
        workExperience,
      },
    });

    // Devuelve el candidato creado con status 201
    return res.status(201).json(candidate);
  } catch (error: any) {
    console.error('Error al crear candidato:', error);
    return res.status(500).json({
      error: 'Error interno del servidor al crear el candidato',
      details: error.message,
    });
  }
};

