import cursoController from '../controller/curso.controller.js';
import { Router } from 'express';

const cursoRouter = Router();

cursoRouter.post('/curso', cursoController.createCursoController);

cursoRouter.get('/cursos', cursoController.readAllCursosController);

cursoRouter.delete("/curso/:id_curso", cursoController.deleteCursoController);

cursoRouter.put('/curso/:id', cursoController.updateCursoController)

export default cursoRouter;