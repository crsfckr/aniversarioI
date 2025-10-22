document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------
    // VARIÁVEIS PRINCIPAIS
    // -------------------------------------------------------------------
    const btnAbrir = document.getElementById('btn-abrir-cartao');
    const btnFinal = document.getElementById('btn-final-surpresa');
    const capa = document.getElementById('capa');
    const conteudo = document.getElementById('conteudo');
    const surpresaFinal = document.getElementById('surpresa-final');
    const glitterContainer1 = document.getElementById('glitter-container-1');
    const glitterContainer2 = document.getElementById('glitter-container-2');
    const carrossel3d = document.getElementById('carrossel-3d');
    const fotosCarrossel = document.querySelectorAll('.foto-carrossel');
    
    // Configuração do carrossel 3D
    const numFotos = fotosCarrossel.length;
    const raio = 200; // Raio do círculo em pixels
    const anguloIncremento = 360 / numFotos; // Ângulo entre cada foto

    // -------------------------------------------------------------------
    // FUNÇÕES DE ANIMAÇÃO
    // -------------------------------------------------------------------

    // 1. Posiciona as fotos no círculo 3D
    function configurarCarrossel() {
        fotosCarrossel.forEach((foto, index) => {
            const angulo = index * anguloIncremento;
            
            // CSS 3D: Rotaciona, depois translada (afasta) no eixo Z (profundidade)
            foto.style.transform = `
                rotateY(${angulo}deg) 
                translateZ(${raio}px)
            `;
            // Isso cria a ilusão de um círculo de fotos visto de cima
        });
    }

    // 2. Cria e anima partículas de glitter
    function explodirGlitter(container, quantidade = 50) {
        for (let i = 0; i < quantidade; i++) {
            const glitter = document.createElement('div');
            glitter.classList.add('glitter-particula');
            
            // Estilo da partícula (cor, tamanho e posição inicial aleatória)
            glitter.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`; // Cor aleatória
            glitter.style.width = `${Math.random() * 5 + 3}px`;
            glitter.style.height = `${Math.random() * 5 + 3}px`;
            glitter.style.borderRadius = '50%';
            glitter.style.position = 'absolute';
            
            // Posição inicial no centro do botão
            const btnRect = (container.id === 'glitter-container-1' ? btnAbrir.getBoundingClientRect() : btnFinal.getBoundingClientRect());
            glitter.style.left = `${btnRect.left + btnRect.width / 2}px`;
            glitter.style.top = `${btnRect.top + btnRect.height / 2}px`;

            container.appendChild(glitter);

            // Animação (destino final aleatório)
            const destinoX = Math.random() * window.innerWidth - window.innerWidth / 2;
            const destinoY = Math.random() * window.innerHeight * 1.5 - window.innerHeight / 2; // Pode cair fora da tela
            const duracao = 1 + Math.random() * 1.5; // Duração da explosão

            glitter.animate([
                { transform: 'translate(0, 0)', opacity: 1 },
                { 
                    transform: `translate(${destinoX}px, ${destinoY}px) rotate(${Math.random() * 720}deg)`, 
                    opacity: 0 
                }
            ], {
                duration: duracao * 1000,
                easing: 'ease-out',
                fill: 'forwards' // Mantém o estado final (opacidade 0)
            }).onfinish = () => {
                glitter.remove(); // Remove após a animação para limpar o DOM
            };
        }
    }

    // -------------------------------------------------------------------
    // EVENT LISTENERS (Onde a mágica acontece com o clique)
    // -------------------------------------------------------------------

    // Ação ao clicar no botão da CAPA (Transição para a Seção 2)
    btnAbrir.addEventListener('click', () => {
        // 1. Efeito visual: Explosão de Glitter!
        explodirGlitter(glitterContainer1, 100);

        // 2. Transição entre seções
        capa.classList.remove('secao-ativa');
        capa.classList.add('secao-inativa');

        // Espera um pouco para a animação do glitter começar
        setTimeout(() => {
            conteudo.classList.remove('secao-inativa');
            conteudo.classList.add('secao-ativa');
        }, 300); // 300ms de atraso
    });

    // Ação ao clicar no botão final (A Surpresa de Aniversário)
    btnFinal.addEventListener('click', () => {
        // 1. Efeito visual: Mais Glitter!
        explodirGlitter(glitterContainer2, 150);

        // 2. Revela a surpresa final (frase + GIF)
        btnFinal.style.display = 'none'; // Esconde o botão
        surpresaFinal.classList.remove('surpresa-final-oculta');
        surpresaFinal.classList.add('surpresa-final-ativa');

        // Opcional: Para o carrossel de fotos (opcional, pois o CSS já pode pausar no hover)
        // carrossel3d.style.animationPlayState = 'paused';
    });

    // -------------------------------------------------------------------
    // INICIALIZAÇÃO
    // -------------------------------------------------------------------
    configurarCarrossel();
});