import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import produtoRoutes from './routes/produtoRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors()) // permite que o front-end React (outra porta) acesse a API
app.use(express.json())

app.get('/', (req, res) => {
  res.status(200).json({ mensagem: 'API da Classic & Rock Music Store funcionando.' })
})

app.use('/produtos', produtoRoutes)

// Rota inexistente
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada.' })
})

// JSON inválido no corpo da requisição e outros erros não tratados
app.use((erro, req, res, next) => {
  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido no corpo da requisição.' })
  }
  console.error(erro)
  res.status(500).json({ erro: 'Erro interno do servidor.' })
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})
