import { Router } from 'express'
import {
  listar,
  buscarPorNome,
  buscarPorCodigo,
  cadastrar,
  atualizar,
  excluir,
} from '../controllers/produtoController.js'

const router = Router()

router.get('/', listar)
// IMPORTANTE: /busca precisa vir antes de /:codigo, senão "busca" seria lido como um código
router.get('/busca', buscarPorNome)
router.get('/:codigo', buscarPorCodigo)
router.post('/', cadastrar)
router.put('/:codigo', atualizar)
router.delete('/:codigo', excluir)

export default router
