// --- VARIÁVEIS INICIAIS ---
let saldo = parseFloat(localStorage.getItem("saldo")) || 0;
let etapa = 0;
let rendimentoMensal = 0.002; // 0,2% ao mês

// Pegando os elementos do HTML
const texto = document.getElementById("texto");
const opcoes = document.getElementById("opcoes");
const menu = document.getElementById("menu");
const jogo = document.getElementById("jogo");
const btnStart = document.getElementById("btnStart");
const spanSaldo = document.getElementById("saldo");
const musica = document.getElementById("musicaFundo");

// --- FUNÇÃO PARA ATUALIZAR SALDO ---
function atualizarSaldo() {
  spanSaldo.textContent = saldo.toFixed(2);
  localStorage.setItem("saldo", saldo);
}

// --- FUNÇÃO PARA MOSTRAR BOTÕES DE OPÇÃO ---
function mostrarOpcoes(lista) {
  opcoes.innerHTML = "";
  lista.forEach(op => {
    const btn = document.createElement("button");
    btn.textContent = op.texto;
    btn.title = op.dica || ""; // 💬 tooltip educativo
    btn.onclick = op.acao;
    opcoes.appendChild(btn);
  });
}

// --- RENDIMENTO DO COFRINHO ---
function aplicarRendimento() {
  const ganho = saldo * rendimentoMensal;
  saldo += ganho;
  atualizarSaldo();
  alert(`💸 Seu cofrinho rendeu R$${ganho.toFixed(2)} neste mês!`);
}

// --- HISTÓRIA PRINCIPAL ---
function proximaEtapa() {
  if (etapa === 0) {
    texto.textContent = "👶 Papai Fraldão: 'Filho, aqui está sua mesada de R$50. Use com sabedoria!'";
    
    // entrega da mesada
    setTimeout(() => {
      saldo += 50;
      atualizarSaldo();
    }, 1500); // aparece 1.5s depois

    mostrarOpcoes([
      { 
        texto: "Guardar tudo no cofrinho 💰", 
        dica: "Rende 0,2% ao mês", 
        acao: () => { aplicarRendimento(); etapa = 1; proximaEtapa(); } 
      },
      { 
        texto: "Comprar um doce 🍬", 
        dica: "Você pode gastar o quanto quiser (até o saldo disponível)", 
        acao: () => { 
          const gasto = parseFloat(prompt("Quanto quer gastar em doces?"));
          if (isNaN(gasto) || gasto <= 0) return alert("Valor inválido!");
          if (gasto > saldo) return alert("Saldo insuficiente!");
          saldo -= gasto;
          atualizarSaldo();
          alert(`🍭 Você gastou R$${gasto.toFixed(2)} em doces!`);
          etapa = 1; 
          proximaEtapa(); 
        } 
      },
      { 
        texto: "Ajudar a mamãe 🧹", 
        dica: "Ganha R$1,00 por tarefa feita!", 
        acao: () => { saldo += 1; atualizarSaldo(); etapa = 1; proximaEtapa(); } 
      },
    ]);
  } 
  else if (etapa === 1) {
    texto.textContent = `Seu saldo atual é R$${saldo.toFixed(2)}. O que Fraldinha fará agora?`;
    mostrarOpcoes([
      { texto: "Receber um boleto misterioso 🧾", dica: "Nova missão (em breve!)", acao: () => alert("(Em breve: Missão do Boleto!)") },
      { texto: "Voltar para o menu ↩️", dica: "Encerrar e voltar ao início", acao: voltarMenu },
    ]);
  }
}

// --- FUNÇÃO DO BOTÃO COMEÇAR ---
btnStart.onclick = () => {
  menu.classList.add("escondido");
  jogo.classList.remove("escondido");
  atualizarSaldo();
  etapa = 0;
  proximaEtapa();
  
  // 🔊 Tocar música
  musica.volume = 0.3; 
  musica.play().catch(() => {
    console.log("Autoplay bloqueado. Clique novamente para ativar o som.");
  });
};

// --- FUNÇÃO PARA VOLTAR AO MENU ---
function voltarMenu() {
  jogo.classList.add("escondido");
  menu.classList.remove("escondido");
}

// --- INICIALIZAÇÃO ---
atualizarSaldo();
