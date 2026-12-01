import db from '../config/database.js';

db.run(`
CREATE TABLE IF NOT EXISTS curso (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    nome  TEXT NOT NULL,
    area TEXT NOT NULL,
    nivel TEXT NOT NULL,
    modalidade TEXT NOT NULL
);`);

function createCursoRepository(novoCurso) {
    return new Promise((resolve, reject) => {
        const { 
            nome, 
            area, 
            nivel,
            modalidade 
        } = novoCurso;
        db.run(
            `INSERT INTO Curso (nome, area, nivel, modalidade)
            VALUES (?, ?, ?, ?)`,
            [ nome, area, nivel, modalidade],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({ 
                        id: this.lastID 
                    });
                }
            }
        );
    });
}

function readAllCursoRepository(){
    return new Promise((resolve, reject)=> {
        db.all(
            'SELECT * FROM curso',
            [],
            (error, rows)=> {
                if(error){
                    reject(error);
                } else {
                    resolve(rows);
                }
            }
        )
    });
}
function deleteCursoRepository(id) {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM curso WHERE id_curso = ?`,
            [id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        message: "Curso excluído com sucesso!"
                    });
                }
            }
        );
    });
}

function updateCursoRepository(id, cursoAlterado){
    return new Promise((resolve, reject) => {
        const{
            nome,
            area,
            nivel,
            modalidade

        } = cursoAlterado;

       db.run(
      `UPDATE curso
       SET nome = ?,
           area = ?,
           nivel = ?,
           modalidade = ?
       WHERE id = ?`,
      [nome, area, nivel, modalidade, id],
      (error) => {
        if (error) {
          reject(error);
        } else {
          resolve(cursoAlterado);
        }
      }
    );
  });
}


export default {
    createCursoRepository,
    readAllCursoRepository,
    updateCursoRepository,
    deleteCursoRepository

    }