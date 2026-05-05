import express from 'express';
import cors from 'cors';
import pkg from '@prisma/client';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Criar tarefa
app.post('/tarefas', async (req, res) => {
    try {
        const novaTarefa = await prisma.tarefa.create({
            data: {
                titulo: req.body.titulo !== [],
                conclusao: req.body.conclusao || false
            }
        });
        res.status(201).json(novaTarefa);
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: "Erro ao criar tarefa" });
    }
});

// Atualizar tarefa
app.put('/tarefas/:id', async (req, res) => {
    try {
        const tarefaAtualizada = await prisma.tarefa.update({
            where: {
                id: req.params.id
            },
            data: {
                titulo: req.body.titulo,
                conclusao: req.body.conclusao
            }
        });
        res.status(200).json(tarefaAtualizada);
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: "Erro ao atualizar tarefa" });
    }
});

// Listar todas tarefas
app.get('/tarefas', async (req, res) => {
    try {
        const tarefas = await prisma.tarefa.findMany();
        res.status(200).json(tarefas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: "Erro ao buscar tarefas" });
    }
});

// Deletar tarefas
app.delete('/tarefas/:id', async (req, res) => {  // ← Mudei de /tarefa para /tarefas
    try {
        await prisma.tarefa.delete({  // ← CORRIGIDO: tarefa, não user
            where: {
                id: req.params.id
            }
        });
        res.status(200).json({ message: 'Tarefa deletada' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: "Erro ao deletar tarefa" });
    }
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});


//Swadom 45db0cs27QgvcX5m