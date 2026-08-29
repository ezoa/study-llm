import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { VisiteurRepository } from '../repository/visiteur.repository';
import { VisiteurMapper } from '../mapper/visiteur.mapper';
import { VisiteurDto, VisiteurLightDto } from '../dto/response/visiteur.dto';
import { CreateVisiteurDto } from '../dto/request/create-visiteur.dto';
import { UpdateVisiteurDto } from '../dto/request/update-visiteur.dto';
import { PasswordService } from 'src/common/service/password.service';
import { Pager } from 'src/common/objects/pager';

@Injectable()
export class VisiteurService {
  private readonly logger = new Logger(VisiteurService.name);

  constructor(
    private readonly visiteurRepository: VisiteurRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async create(createVisiteurDto: CreateVisiteurDto): Promise<VisiteurDto> {
    this.logger.log(
      `*** Visiteur Creation Process started with data: ${JSON.stringify(createVisiteurDto)} ***`,
    );

    // Vérifier si l'email existe déjà
    const existingVisiteurByEmail = await this.visiteurRepository.findByEmail(
      createVisiteurDto.email,
    );
    if (existingVisiteurByEmail) {
      throw new ConflictException('Un visiteur avec cet email existe déjà');
    }

    // Vérifier si le téléphone existe déjà
    const existingVisiteurByPhone = await this.visiteurRepository.findByPhone(
      createVisiteurDto.phone,
    );
    if (existingVisiteurByPhone) {
      throw new ConflictException('Un visiteur avec ce numéro de téléphone existe déjà');
    }

    // Hasher le mot de passe si fourni
    const visiteurData = { ...createVisiteurDto };
    if (visiteurData.password) {
      visiteurData.password = await this.passwordService.hashPassword(visiteurData.password);
    }

    const newVisiteur = await this.visiteurRepository.create(visiteurData);
    this.logger.log(`Visiteur created successfully with ID: ${newVisiteur.id}`);
    
    return VisiteurMapper.toDto(newVisiteur);
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ): Promise<Pager<VisiteurDto>> {
    this.logger.log(`Finding all visiteurs - Page: ${page}, Limit: ${limit}, Search: ${search}`);

    let visiteurs;
    let count;

    if (search) {
      visiteurs = await this.visiteurRepository.search(search, page, limit);
      // Pour la recherche, on compte manuellement (simplification)
      const allSearchResults = await this.visiteurRepository.search(search, 1, 1000);
      count = allSearchResults.length;
    } else {
      const query = { page, limit, enable: true };
      visiteurs = await this.visiteurRepository.findAll(query, { createdAt: -1 });
      count = await this.visiteurRepository.count({ enable: true });
    }

    const visiteurDtos = VisiteurMapper.toDtoArray(visiteurs);
    const pager: Pager<VisiteurDto> = {
      data: visiteurDtos,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };

    return pager;
  }

  async findOne(id: string): Promise<VisiteurDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const visiteur = await this.visiteurRepository.findOne(id);
    if (!visiteur || !visiteur.enable) {
      throw new NotFoundException(`Visiteur avec l'ID ${id} non trouvé`);
    }

    return VisiteurMapper.toDto(visiteur);
  }

  async findByEmail(email: string): Promise<VisiteurDto> {
    const visiteur = await this.visiteurRepository.findByEmail(email);
    if (!visiteur || !visiteur.enable) {
      throw new NotFoundException(`Visiteur avec l'email ${email} non trouvé`);
    }

    return VisiteurMapper.toDto(visiteur);
  }

  async update(id: string, updateVisiteurDto: UpdateVisiteurDto): Promise<VisiteurDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    // Vérifier que le visiteur existe
    const existingVisiteur = await this.visiteurRepository.findOne(id);
    if (!existingVisiteur) {
      throw new NotFoundException(`Visiteur avec l'ID ${id} non trouvé`);
    }

    // Vérifier l'unicité de l'email si modifié
    if (updateVisiteurDto.email && updateVisiteurDto.email !== existingVisiteur.email) {
      const visiteurWithSameEmail = await this.visiteurRepository.findByEmail(updateVisiteurDto.email);
      if (visiteurWithSameEmail) {
        throw new ConflictException('Un visiteur avec cet email existe déjà');
      }
    }

    // Vérifier l'unicité du téléphone si modifié
    if (updateVisiteurDto.phone && updateVisiteurDto.phone !== existingVisiteur.phone) {
      const visiteurWithSamePhone = await this.visiteurRepository.findByPhone(updateVisiteurDto.phone);
      if (visiteurWithSamePhone) {
        throw new ConflictException('Un visiteur avec ce numéro de téléphone existe déjà');
      }
    }

    // Hasher le nouveau mot de passe si fourni
    const updateData = { ...updateVisiteurDto };
    if (updateData.password) {
      updateData.password = await this.passwordService.hashPassword(updateData.password);
    }

    const updatedVisiteur = await this.visiteurRepository.update(id, updateData);
    return VisiteurMapper.toDto(updatedVisiteur);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const visiteur = await this.visiteurRepository.findOne(id);
    if (!visiteur) {
      throw new NotFoundException(`Visiteur avec l'ID ${id} non trouvé`);
    }

    await this.visiteurRepository.remove(id);
    this.logger.log(`Visiteur with ID ${id} has been disabled`);
  }

  async delete(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Format d\'ID invalide');
    }

    const visiteur = await this.visiteurRepository.findOne(id);
    if (!visiteur) {
      throw new NotFoundException(`Visiteur avec l'ID ${id} non trouvé`);
    }

    await this.visiteurRepository.delete(id);
    this.logger.log(`Visiteur with ID ${id} has been permanently deleted`);
  }

  async getStats(): Promise<any> {
    const total = await this.visiteurRepository.count({ enable: true });
    const totalDisabled = await this.visiteurRepository.count({ enable: false });
    
    return {
      total,
      enabled: total,
      disabled: totalDisabled,
      totalAll: total + totalDisabled,
    };
  }

  async search(searchTerm: string, page: number = 1, limit: number = 10): Promise<VisiteurLightDto[]> {
    const visiteurs = await this.visiteurRepository.search(searchTerm, page, limit);
    return VisiteurMapper.toLightDtoArray(visiteurs);
  }

  // Méthode pour l'authentification (si nécessaire)
  async validateVisiteur(email: string, password: string): Promise<VisiteurDto | null> {
    const visiteur = await this.visiteurRepository.findByEmail(email);
    if (!visiteur || !visiteur.enable || !visiteur.password) {
      return null;
    }

    const isPasswordValid = await this.passwordService.comparePasswords(password, visiteur.password);
    if (!isPasswordValid) {
      return null;
    }

    return VisiteurMapper.toDto(visiteur);
  }
}
