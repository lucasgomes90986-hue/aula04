const enderecoUsuario = {
    rua: document.querySelector('#rua'),
    bairro: document.querySelector('#bairro'),
    cidade: document.querySelector('#cidade'),
    estado: document.querySelector('#estado'),
    cep:"06390070"
}
async function consultarCEP(cep) {
const url = await fetch (`https://viacep.com.br/ws/${cep}/json/`);
const resposta = await url.json();
// Variavel do tipo objeto para receber os dados do CEP do usuário
const dadosDoCep = {
    rua: resposta.logradouro,
    bairro: resposta.bairro,
    cidade: resposta.localidade,
    estado: resposta.estado,
    uf: resposta.uf
}
inserirDados(dadosDoCep)

console.log(dadosDoCep)
//return resposta
}

consultarCEP(enderecoUsuario.cep);



function inserirDados(dadosDoCep){
enderecoUsuario.rua.innerText = dadosDoCep.rua
enderecoUsuario.bairro.innerText = dadosDoCep.bairro
enderecoUsuario.cidade.innerText = dadosDoCep.cidade
enderecoUsuario.estado.innerText = dadosDoCep.estado
}