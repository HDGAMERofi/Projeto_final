document.addEventListener('DOMContentLoaded', () => {

    // 1. CONTROLES DE ACESSIBILIDADE
    const htmlEl = document.documentElement;
    const btnDiminuirFonte = document.getElementById('btn-diminuir-fonte');
    const btnResetarFonte = document.getElementById('btn-resetar-fonte');
    const btnAumentarFonte = document.getElementById('btn-aumentar-fonte');
    const btnContraste = document.getElementById('btn-contraste');
    const btnTema = document.getElementById('btn-tema');

    let tamanhoFonteAtual = parseInt(localStorage.getItem('f1apex-font-size')) || 16;

    function aplicarTamanhoFonte(novoTamanho) {
        // Limita entre 13px e 21px para não quebrar o layout
        tamanhoFonteAtual = Math.min(21, Math.max(13, novoTamanho));
        htmlEl.style.setProperty('--base-size', `${tamanhoFonteAtual}px`);
        localStorage.setItem('f1apex-font-size', tamanhoFonteAtual);
    }

    // Aplica o tamanho salvo ao carregar
    aplicarTamanhoFonte(tamanhoFonteAtual);

    if (btnDiminuirFonte) {
        btnDiminuirFonte.addEventListener('click', () => aplicarTamanhoFonte(tamanhoFonteAtual - 1));
    }
    if (btnResetarFonte) {
        btnResetarFonte.addEventListener('click', () => aplicarTamanhoFonte(16));
    }
    if (btnAumentarFonte) {
        btnAumentarFonte.addEventListener('click', () => aplicarTamanhoFonte(tamanhoFonteAtual + 1));
    }

    // Gerenciamento de Tema (Dark / Light / High-Contrast)
    let temaAnterior = 'dark';

    function aplicarTema(tema) {
        htmlEl.setAttribute('data-theme', tema);
        localStorage.setItem('f1apex-theme', tema);

        if (btnTema) {
            btnTema.textContent = tema === 'light' ? '🌙' : '☀️';
        }
    }

    const temaSalvo = localStorage.getItem('f1apex-theme');
    if (temaSalvo) {
        if (temaSalvo !== 'high-contrast') temaAnterior = temaSalvo;
        aplicarTema(temaSalvo);
    }

    if (btnTema) {
        btnTema.addEventListener('click', () => {
            const atual = htmlEl.getAttribute('data-theme');
            const proximo = atual === 'light' ? 'dark' : 'light';
            temaAnterior = proximo;
            aplicarTema(proximo);
        });
    }

    if (btnContraste) {
        btnContraste.addEventListener('click', () => {
            const atual = htmlEl.getAttribute('data-theme');
            if (atual === 'high-contrast') {
                aplicarTema(temaAnterior);
            } else {
                temaAnterior = atual === 'light' ? 'light' : 'dark';
                aplicarTema('high-contrast');
            }
        });
    }

    // 2. CONTAGEM REGRESSIVA DINÂMICA DO PRÓXIMO GP
    const calendarioF1 = [
        { pais: "ABU DHABI", circuito: "Yas Marina", dataTexto: "06 DEZ", dataISO: "2026-12-06T10:00:00-03:00" },
        { pais: "AUSTRÁLIA", circuito: "Albert Park", dataTexto: "14 MAR", dataISO: "2027-03-14T01:00:00-03:00" }
    ];

    function atualizarProximoGP() {
        const elPais = document.getElementById('gp-pais');
        const elCircuito = document.getElementById('gp-circuito');
        const elStatus = document.getElementById('gp-status');
        const elDias = document.getElementById('cd-dias');
        const elHoras = document.getElementById('cd-horas');
        const elMinutos = document.getElementById('cd-minutos');

        if (!elPais || !elDias) return;

        const agora = new Date();
        const proximo = calendarioF1.find(gp => new Date(gp.dataISO) > agora);

        if (!proximo) {
            elPais.textContent = "ENCERRADO";
            elCircuito.textContent = "Aguardando calendário";
            if (elStatus) elStatus.textContent = "● FINALIZADO";
            return;
        }

        elPais.textContent = proximo.pais;
        elCircuito.textContent = `${proximo.circuito} • ${proximo.dataTexto}`;

        const diff = new Date(proximo.dataISO) - agora;
        const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diff / (1000 * 60)) % 60);

        elDias.textContent = String(dias).padStart(2, '0');
        elHoras.textContent = String(horas).padStart(2, '0');
        elMinutos.textContent = String(minutos).padStart(2, '0');
    }

    atualizarProximoGP();
    setInterval(atualizarProximoGP, 1000);


    // 3. CARROSSEL DE DESTAQUES
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const btnAnterior = document.getElementById('btn-anterior');
    const btnProximo = document.getElementById('btn-proximo');
    let slideAtual = 0;
    let intervaloCarrossel;

    function atualizarCarrossel(indice) {
        if (!track || slides.length === 0) return;
        slideAtual = (indice + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === slideAtual);
        });

        // Calcula quanto deslocar para o card ativo ficar alinhado à esquerda
        // enquanto a borda do próximo aparece na direita
        const deslocamento = slides[slideAtual].offsetLeft;
        track.style.transform = `translateX(-${deslocamento}px)`;
    }

    function iniciarAutoPlay() {
        clearInterval(intervaloCarrossel);
        intervaloCarrossel = setInterval(() => {
            atualizarCarrossel(slideAtual + 1);
        }, 6000);
    }

    if (btnAnterior && btnProximo && slides.length > 0) {
        btnAnterior.addEventListener('click', () => {
            atualizarCarrossel(slideAtual - 1);
            iniciarAutoPlay();
        });

        btnProximo.addEventListener('click', () => {
            atualizarCarrossel(slideAtual + 1);
            iniciarAutoPlay();
        });

        // Clicar diretamente em um card lateral também traz ele para o destaque
        slides.forEach((slide, index) => {
            slide.addEventListener('click', () => {
                atualizarCarrossel(index);
                iniciarAutoPlay();
            });
        });

        // Pausa a rotação automática quando o mouse passa em cima
        track.addEventListener('mouseenter', () => clearInterval(intervaloCarrossel));
        track.addEventListener('mouseleave', iniciarAutoPlay);

        // Recalcula o alinhamento se a janela for redimensionada
        window.addEventListener('resize', () => atualizarCarrossel(slideAtual));

        atualizarCarrossel(0);
        iniciarAutoPlay();
    }

    // 4. TABELA DO CAMPEONATO
    const tabPilotos = document.getElementById('tab-pilotos');
    const tabEquipes = document.getElementById('tab-equipes');
    const tabelaPilotos = document.getElementById('tabela-pilotos');
    const tabelaEquipes = document.getElementById('tabela-equipes');

    if (tabPilotos && tabEquipes && tabelaPilotos && tabelaEquipes) {
        tabPilotos.addEventListener('click', () => {
            tabPilotos.classList.add('active');
            tabEquipes.classList.remove('active');
            tabelaPilotos.hidden = false;
            tabelaEquipes.hidden = true;
        });

        tabEquipes.addEventListener('click', () => {
            tabEquipes.classList.add('active');
            tabPilotos.classList.remove('active');
            tabelaEquipes.hidden = false;
            tabelaPilotos.hidden = true;
        });
    }

    // 5. BARRA DE PESQUISA EM TEMPO REAL
    const campoPesquisa = document.getElementById('campo-pesquisa');
    const cardsPilotos = document.querySelectorAll('.driver-card');
    const cardsEquipes = document.querySelectorAll('.team-card');

    if (campoPesquisa) {
        campoPesquisa.addEventListener('input', () => {
            const termo = campoPesquisa.value.trim().toLowerCase();

            // Filtra os cartões de pilotos
            cardsPilotos.forEach(card => {
                const textoPiloto = (card.getAttribute('data-name') || card.textContent).toLowerCase();
                card.style.display = textoPiloto.includes(termo) ? '' : 'none';
            });

            // Filtra os cartões de equipes
            cardsEquipes.forEach(card => {
                const textoEquipe = (card.getAttribute('data-team') || card.textContent).toLowerCase();
                card.style.display = textoEquipe.includes(termo) ? '' : 'none';
            });
        });
    }

    // 6. ÁREA DE ACESSO 
    const btnAbaLogin = document.getElementById('btn-aba-login');
    const btnAbaRegistro = document.getElementById('btn-aba-registro');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const btnEsqueciSenha = document.getElementById('btn-esqueci-senha');

    if (btnAbaLogin && btnAbaRegistro && loginForm && registerForm) {
        btnAbaLogin.addEventListener('click', () => {
            btnAbaLogin.classList.add('active');
            btnAbaLogin.setAttribute('aria-selected', 'true');
            btnAbaRegistro.classList.remove('active');
            btnAbaRegistro.setAttribute('aria-selected', 'false');

            loginForm.hidden = false;
            registerForm.hidden = true;
        });

        btnAbaRegistro.addEventListener('click', () => {
            btnAbaRegistro.classList.add('active');
            btnAbaRegistro.setAttribute('aria-selected', 'true');
            btnAbaLogin.classList.remove('active');
            btnAbaLogin.setAttribute('aria-selected', 'false');

            registerForm.hidden = false;
            loginForm.hidden = true;
        });
    }

    if (btnEsqueciSenha) {
        btnEsqueciSenha.addEventListener('click', () => {
            const emailInput = document.getElementById('usuario-login');
            const emailDigitado = emailInput ? emailInput.value.trim() : '';

            if (emailDigitado && emailDigitado.includes('@')) {
                alert(`Rádio Paddock: Enviamos um link de redefinição de senha para ${emailDigitado}.`);
            } else {
                alert('Digite um endereço de e-mail válido no campo acima antes de clicar em "Esqueci minha senha".');
                if (emailInput) emailInput.focus();
            }
        });
    }

    // 7. FEEDBACK DOS FORMULÁRIOS (CONTATO, LOGIN E CADASTRO)
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('nome').value.trim();
            alert(`Mensagem recebida no Rádio Paddock, ${nome}! Nossa equipe responderá em breve.`);
            contactForm.reset();
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('usuario-login').value.trim();
            alert(`Bem-vindo de volta ao Paddock, ${email}! Telemetria liberada.`);
            loginForm.reset();
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('nome-registro').value.trim();
            alert(`Cadastro concluído com sucesso, ${nome}! Você já pode acessar a Área do Fã.`);
            registerForm.reset();
            if (btnAbaLogin) btnAbaLogin.click();
        });
    }

    // 8. DESTAQUE DO LINK ATIVO NA BARRA DE NAVEGAÇÃO AO ROLAR A PÁGINA
    const secoes = document.querySelectorAll('main section[id]');
    const linksMenu = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let secaoAtual = '';
        secoes.forEach(secao => {
            const topoSecao = secao.offsetTop - 130;
            if (window.scrollY >= topoSecao) {
                secaoAtual = secao.getAttribute('id');
            }
        });

        linksMenu.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${secaoAtual}`) {
                link.classList.add('active');
            }
        });
    });

});