import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { ApiError } from '@/middleware/errorHandler';
import { UseCaseDTO } from '@/types';

const prisma = new PrismaClient();

export class UseCaseController {
  /**
   * Get all available use cases for the authenticated user
   * Filters based on user's brand, region, and role
   */
  static async listUseCases(req: Request, res: Response): Promise<void> {
    const user = req.user;

    if (!user) {
      throw new ApiError(401, 'Authentication required');
    }

    // Get use cases where user has access
    const useCases = await prisma.useCase.findMany({
      where: {
        OR: [
          {
            allowedBrands: {
              hasSome: [user.brand],
            },
          },
          {
            allowedBrands: {
              isEmpty: true,
            },
          },
        ],
      },
    });

    // Filter by role and region
    const filtered = useCases.filter((useCase) => {
      // Check role access
      if (
        useCase.allowedRoles.length > 0 &&
        !useCase.allowedRoles.includes(user.role)
      ) {
        return false;
      }

      // Check region access
      if (
        useCase.allowedRegions.length > 0 &&
        !useCase.allowedRegions.includes(user.region)
      ) {
        return false;
      }

      return true;
    });

    const dtos: UseCaseDTO[] = filtered.map((useCase) => ({
      id: useCase.id,
      title: useCase.title,
      description: useCase.description,
      icon: useCase.icon,
      dataSources: useCase.dataSources,
      tools: useCase.tools,
    }));

    res.json({
      success: true,
      data: dtos,
    });
  }

  /**
   * Get a specific use case
   */
  static async getUseCase(req: Request, res: Response): Promise<void> {
    const { useCaseId } = req.params;
    const user = req.user;

    if (!user) {
      throw new ApiError(401, 'Authentication required');
    }

    const useCase = await prisma.useCase.findUnique({
      where: { id: useCaseId },
    });

    if (!useCase) {
      throw new ApiError(404, 'Use case not found');
    }

    // Check access
    if (useCase.allowedBrands.length > 0 && !useCase.allowedBrands.includes(user.brand)) {
      throw new ApiError(403, 'You do not have access to this use case');
    }

    if (useCase.allowedRoles.length > 0 && !useCase.allowedRoles.includes(user.role)) {
      throw new ApiError(403, 'You do not have access to this use case');
    }

    if (
      useCase.allowedRegions.length > 0 &&
      !useCase.allowedRegions.includes(user.region)
    ) {
      throw new ApiError(403, 'You do not have access to this use case');
    }

    const dto: UseCaseDTO = {
      id: useCase.id,
      title: useCase.title,
      description: useCase.description,
      icon: useCase.icon,
      dataSources: useCase.dataSources,
      tools: useCase.tools,
    };

    res.json({
      success: true,
      data: dto,
    });
  }

  /**
   * Create a new use case (admin only)
   */
  static async createUseCase(req: Request, res: Response): Promise<void> {
    const user = req.user;

    if (!user || user.role !== 'admin') {
      throw new ApiError(403, 'Only admins can create use cases');
    }

    const {
      title,
      description,
      icon,
      dataSources,
      tools,
      allowedBrands,
      allowedRoles,
      allowedRegions,
    } = req.body;

    if (!title || !description || !icon) {
      throw new ApiError(400, 'Title, description, and icon are required');
    }

    const useCase = await prisma.useCase.create({
      data: {
        title,
        description,
        icon,
        dataSources: dataSources || [],
        tools: tools || [],
        allowedBrands: allowedBrands || [],
        allowedRoles: allowedRoles || [],
        allowedRegions: allowedRegions || [],
      },
    });

    const dto: UseCaseDTO = {
      id: useCase.id,
      title: useCase.title,
      description: useCase.description,
      icon: useCase.icon,
      dataSources: useCase.dataSources,
      tools: useCase.tools,
    };

    res.status(201).json({
      success: true,
      data: dto,
    });
  }

  /**
   * Update a use case (admin only)
   */
  static async updateUseCase(req: Request, res: Response): Promise<void> {
    const user = req.user;
    const { useCaseId } = req.params;

    if (!user || user.role !== 'admin') {
      throw new ApiError(403, 'Only admins can update use cases');
    }

    const useCase = await prisma.useCase.findUnique({
      where: { id: useCaseId },
    });

    if (!useCase) {
      throw new ApiError(404, 'Use case not found');
    }

    const updated = await prisma.useCase.update({
      where: { id: useCaseId },
      data: req.body,
    });

    const dto: UseCaseDTO = {
      id: updated.id,
      title: updated.title,
      description: updated.description,
      icon: updated.icon,
      dataSources: updated.dataSources,
      tools: updated.tools,
    };

    res.json({
      success: true,
      data: dto,
    });
  }

  /**
   * Delete a use case (admin only)
   */
  static async deleteUseCase(req: Request, res: Response): Promise<void> {
    const user = req.user;
    const { useCaseId } = req.params;

    if (!user || user.role !== 'admin') {
      throw new ApiError(403, 'Only admins can delete use cases');
    }

    const useCase = await prisma.useCase.findUnique({
      where: { id: useCaseId },
    });

    if (!useCase) {
      throw new ApiError(404, 'Use case not found');
    }

    await prisma.useCase.delete({
      where: { id: useCaseId },
    });

    res.json({
      success: true,
      message: 'Use case deleted',
    });
  }
}
