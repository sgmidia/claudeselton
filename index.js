// Claude Selton - Projeto Principal
console.log('Claude Selton está rodando!');

// Função principal
function main() {
  console.log('Bem-vindo ao projeto Claude Selton!');
  console.log('Este projeto está configurado para uso no Claude Web.');
}

// Exportar funções para uso no Claude Web
module.exports = {
  main,
  version: '1.0.0'
};

// Executar se for o arquivo principal
if (require.main === module) {
  main();
}
