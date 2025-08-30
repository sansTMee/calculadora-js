let aluno = "kaua filipe"
let provaCN = 7.8
let tarefaCN = 2.5

let mediaCN = (provaCN + tarefaCN) / 2;

let aprovacao;
if (mediaCN >= 7) {
  aprovacao = "aprovado"
} 

else if (mediaCN >= 5) {
    aprovacao = "recuperacao"

}
else {
    aprovacao = "reprovado"
}

document.write("<h1>BOLETIM DO ALUNO</h1>");
document.write("<p><strong> aluno: </strong>" + aluno )
document.write("<p><strong> prova: </strong>" + provaCN )
document.write("<p><strong> atividade: </strong>" + tarefaCN )
document.write('<p><strong> média: </strong>' + mediaCN  )
document.write('<p><strong> Status: </strong>' + aprovacao )


console.log(" aluno: " + aluno )
console.log(" prova: " + provaCN  )
console.log(" tarefa: " + tarefaCN  )
console.log(" media: " + mediaCN  )
console.log(" Status: " + aprovacao  )