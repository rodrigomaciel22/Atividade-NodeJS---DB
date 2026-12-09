import pool from '../config/db.js'

// SELECT base: traz o produto junto com o nome da categoria
const SELECT_PRODUTO = `
  SELECT p.codProd, p.nome, p.descricao, p.preco, p.estoque,
         p.codCat, c.nome_categoria
  FROM produto p
  JOIN categoria c ON c.codCat = p.codCat
`

// Valida os campos recebidos no corpo da requisição.
// Retorna uma mensagem de erro (string) ou null se estiver tudo certo.
function validarProduto(corpo) {
  const { nome, preco, estoque, codCat } = corpo || {}

  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return 'O campo "nome" é obrigatório.'
  }
  if (nome.length > 100) {
    return 'O campo "nome" deve ter no máximo 100 caracteres.'
  }
  if (corpo.descricao && String(corpo.descricao).length > 100) {
    return 'O campo "descricao" deve ter no máximo 100 caracteres.'
  }
  if (preco === undefined || preco === '' || isNaN(Number(preco)) || Number(preco) < 0) {
    return 'O campo "preco" é obrigatório e deve ser um número maior ou igual a zero.'
  }
  if (estoque === undefined || !Number.isInteger(Number(estoque)) || Number(estoque) < 0) {
    return 'O campo "estoque" é obrigatório e deve ser um número inteiro maior ou igual a zero.'
  }
  if (!codCat || !Number.isInteger(Number(codCat))) {
    return 'O campo "codCat" é obrigatório e deve ser o código de uma categoria.'
  }
  return null
}

// GET /produtos -> lista todos os registros
export async function listar(req, res) {
  try {
    const [linhas] = await pool.query(`${SELECT_PRODUTO} ORDER BY p.codProd`)
    return res.status(200).json(linhas)
  } catch (erro) {
    console.error(erro)
    return res.status(500).json({ erro: 'Erro interno ao listar os produtos.' })
  }
}

// GET /produtos/busca?nome=guitarra -> busca pelo nome
export async function buscarPorNome(req, res) {
  try {
    const { nome } = req.query

    if (!nome || String(nome).trim() === '') {
      return res.status(400).json({
        erro: 'Informe o parâmetro "nome" na busca. Ex.: /produtos/busca?nome=guitarra',
      })
    }

    const [linhas] = await pool.query(
      `${SELECT_PRODUTO} WHERE p.nome LIKE ? ORDER BY p.codProd`,
      [`%${nome}%`]
    )

    if (linhas.length === 0) {
      return res.status(404).json({ erro: 'Nenhum produto encontrado com esse nome.' })
    }

    return res.status(200).json(linhas)
  } catch (erro) {
    console.error(erro)
    return res.status(500).json({ erro: 'Erro interno ao buscar produtos pelo nome.' })
  }
}

// GET /produtos/:codigo -> busca um registro pelo código
export async function buscarPorCodigo(req, res) {
  try {
    const { codigo } = req.params

    const [linhas] = await pool.query(`${SELECT_PRODUTO} WHERE p.codProd = ?`, [codigo])

    if (linhas.length === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado.' })
    }

    return res.status(200).json(linhas[0])
  } catch (erro) {
    console.error(erro)
    return res.status(500).json({ erro: 'Erro interno ao buscar o produto.' })
  }
}

// POST /produtos -> cadastra um novo registro
export async function cadastrar(req, res) {
  try {
    const erroValidacao = validarProduto(req.body)
    if (erroValidacao) {
      return res.status(400).json({ erro: erroValidacao })
    }

    const { nome, descricao = null, preco, estoque, codCat } = req.body

    const [resultado] = await pool.query(
      'INSERT INTO produto (nome, descricao, preco, estoque, codCat) VALUES (?, ?, ?, ?, ?)',
      [nome.trim(), descricao, preco, estoque, codCat]
    )

    const [novo] = await pool.query(`${SELECT_PRODUTO} WHERE p.codProd = ?`, [resultado.insertId])

    return res.status(201).json({
      mensagem: 'Produto cadastrado com sucesso.',
      produto: novo[0],
    })
  } catch (erro) {
    // Categoria que não existe viola a chave estrangeira
    if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ erro: 'A categoria informada (codCat) não existe.' })
    }
    console.error(erro)
    return res.status(500).json({ erro: 'Erro interno ao cadastrar o produto.' })
  }
}

// PUT /produtos/:codigo -> atualiza um registro existente
export async function atualizar(req, res) {
  try {
    const { codigo } = req.params

    const erroValidacao = validarProduto(req.body)
    if (erroValidacao) {
      return res.status(400).json({ erro: erroValidacao })
    }

    const { nome, descricao = null, preco, estoque, codCat } = req.body

    const [resultado] = await pool.query(
      `UPDATE produto
       SET nome = ?, descricao = ?, preco = ?, estoque = ?, codCat = ?
       WHERE codProd = ?`,
      [nome.trim(), descricao, preco, estoque, codCat, codigo]
    )

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado.' })
    }

    const [atualizado] = await pool.query(`${SELECT_PRODUTO} WHERE p.codProd = ?`, [codigo])

    return res.status(200).json({
      mensagem: 'Produto atualizado com sucesso.',
      produto: atualizado[0],
    })
  } catch (erro) {
    if (erro.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ erro: 'A categoria informada (codCat) não existe.' })
    }
    console.error(erro)
    return res.status(500).json({ erro: 'Erro interno ao atualizar o produto.' })
  }
}

// DELETE /produtos/:codigo -> exclui um registro
export async function excluir(req, res) {
  try {
    const { codigo } = req.params

    const [resultado] = await pool.query('DELETE FROM produto WHERE codProd = ?', [codigo])

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Produto não encontrado.' })
    }

    return res.status(200).json({ mensagem: 'Produto excluído com sucesso.' })
  } catch (erro) {
    // Produto já usado em pedidos/carrinhos não pode ser apagado
    if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(400).json({
        erro: 'Não é possível excluir: o produto está sendo usado em outros registros.',
      })
    }
    console.error(erro)
    return res.status(500).json({ erro: 'Erro interno ao excluir o produto.' })
  }
}
