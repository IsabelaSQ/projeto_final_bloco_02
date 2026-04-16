import { CreateCategoriaDto } from '../dto/create.categoria.dto';
import { UpdateCategoriaDto } from '../dto/update.categoria.dto';
import { Categoria } from '../entities/categoria.entity';
import { Repository } from 'typeorm';
import { DeleteResult } from 'typeorm/browser';
export declare class CategoriaService {
    private categoriaRepository;
    constructor(categoriaRepository: Repository<Categoria>);
    findAll(): Promise<Categoria[]>;
    findById(id: number): Promise<Categoria>;
    findByNome(nome: string): Promise<Categoria[]>;
    create(createCategoriaDto: CreateCategoriaDto): Promise<Categoria>;
    update(id: number, updateCategoriaDto: UpdateCategoriaDto): Promise<Categoria>;
    remove(id: number): Promise<DeleteResult>;
}
