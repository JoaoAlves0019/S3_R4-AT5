const express = require("express");
const app = express();
const PORT = 8081
const fs = require("fs");

//MidLeware para interpretar JSON no corpo da requisição
app.use(express.json());

const CAMINHO_ARQUIVO = "./livros.json"

if(!fs.existsSync(CAMINHO_ARQUIVO)){
    fs.writeFileSync(CAMINHO_ARQUIVO, `[]`);
}

app.post("/livros", (req, res) =>{
    try{
        const {nomeLivro, anoProducao, autor} = req.body;
        if(nomeLivro == "" || nomeLivro === undefined || autor == "" || autor == undefined || anoProducao === undefined ){
            res.status(400).json({message: "Campos obrigatorios não preenchidos"});
        }
        const data = fs.readFileSync(CAMINHO_ARQUIVO, "utf-8");
        let livros = JSON.parse(data); 

        const novoLivro = {
            id: livros.length + 1,
            nomeLivro,
            autor,  
            anoProducao
        };

        livros.push(novoLivro);
        fs.writeFileSync(CAMINHO_ARQUIVO, JSON.stringify(livros, null, 4));
        res.status(201).json({
            message: "Produto ${nomeLivro} cadastrado com sucesso!",
            livros: novoLivro
        });
    } catch (error) {
      console.error(`Erro ao cadastrar produto:`, error);
      res.status(500).json({ message: "Erro interno no servidor!" , error});
    }
 });

    app.get ("/livros", (req, res) =>{

        try{
            const data = fs.fstatSync("./livros.json", "utf-8");

            let nomeLivro = JSON.parse(data);

            const   {nomeLivro} = req.query;

                if  (nomeLivro)     {
                    
            livros = livros.filter(livros=>livros.nomeLivro
            .toLowerCase()
            .includes(nomeLivro.toLowerCase())
                 )
        }   
         res.status(200).json(usuarios)
    } catch (error) {
    console.error("Erro ao ler arquivo JSON:", error);
    res.status(500).json({message: "Erro interno no servidor"});
     }
})

app.listen(PORT, ()=> {
  console.log(`Servidor esta sendo executado na porta http://localhost:${PORT}`);

});