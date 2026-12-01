import cursoRepository from "../repository/curso.repository.js";

async function createCursoService(novoCurso) {
    const curso = await cursoRepository.createCursoRepository(novoCurso);
    if (!curso) {
        throw new Error('Erro na criação do curso!');
    }
    return curso;
}

async function readAllCursoService() {
    const cursos = await cursoRepository.readAllCursoRepository();
    
    return cursos;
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
async function updateCursoService(id, cursoAlterado) {
    const cursoRetorno = await cursoRepository.
    updateCursoService(id, cursoAlterado);

    if(!cursoRetorno){
        throw new Error("Error ao atualizar o curso");

    
    }
    return cursoRetorno;
}

export default {
    createCursoService,
    readAllCursoService,
    updateCursoService,
    deleteCursoController
};