import { CategoriaService } from '../services/categoria.service';
import { Categoria } from '../entities/categoria.entity';
import { CreateCategoriaDto } from '../dto/create.categoria.dto';
import { UpdateCategoriaDto } from '../dto/update.categoria.dto';
export declare class CategoriaController {
    private readonly categoriaService;
    constructor(categoriaService: CategoriaService);
    findAll(): Promise<Categoria[]>;
    findById(id: number): Promise<Categoria>;
    create(categoriaDto: CreateCategoriaDto): Promise<Categoria>;
    findByNome(nome: string): Promise<Categoria[]>;
    delete(id: number): Promise<void>;
    update(id: number, categoriaDto: UpdateCategoriaDto): Promise<Categoria>;
}
