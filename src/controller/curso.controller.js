import cursoService from '../service/curso.service.js';
import { response } from 'express';

async function createCursoController(request, response) {
    const novoCurso = request.body;
    try {
        const curso = await cursoService.createCursoService(novoCurso);
        response.status(201).send(curso);
    } catch (error) {
        response.status(404).send(error.message);
    }
}

async function readAllCursoController(request, response) {
    try {
       const curso = await cursoService.readAllCursoService();
       
       response.status(200).send({curso});
    } catch(error) {
        response.status(404).send(error.message);
    }
}
async function deleteCursoController(request, response) {
    const { id_curso } = request.params;

    try {
        const retorno = await cursoService.deleteCursoService(id_curso);
        response.status(200).send(retorno);       
    } catch(error) {
       response.status(400).send(error.message); 
    }

}
async function updateCursoController(request, response){
    const {id} = request.params;
    const cursoAlterado = request.body;

    try{
        const retorno = await cursoService.createCursoService
        updateCursoService(id, cursoAlterado);
        response.status(200).send(cursoRetorno);

    } catch(error){
        response.status(400).send(error, message);
    }
}

export default {
    createCursoController,
    readAllCursoController,
    updateCursoController,
    deleteCursoController
}