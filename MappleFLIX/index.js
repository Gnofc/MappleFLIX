window.onload = function() {
    
    const formulario = document.getElementById('meuFormulario');
    const emailInput = document.getElementById('Email');

    // Preenche automaticamente o e-mail se já tiver entrado antes
    const emailSalvo = localStorage.getItem('usuarioEmail');
    if (emailSalvo && emailInput) {
        emailInput.value = emailSalvo;
    }
    
    if (formulario) {
        // Bloqueia o envio acidental ao apertar Enter dentro dos inputs
        formulario.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault(); 
            }
        });

        formulario.addEventListener('submit', function(event) {
            // BLOQUEIO TOTAL: Impede a página de mudar antes de validarmos tudo
            event.preventDefault();
            
            const botao = document.getElementById('Login');
            const nameInput = document.getElementById('Name');
            const passwordInput = document.getElementById('Password');
            const dataInput = document.getElementById('Data');

            // =========================================================================
            // LISTA DE UTILIZADORES COM LIMITE DE DISPOSITIVOS SIMULADO
            // =========================================================================
            const utilizadoresPermitidos = [
                { email: "admin@iptv.com", user: "admin", senha: "123", maxDispositivos: 1 },
                { email: "cliente1@gmail.com", user: "joao", senha: "abc", maxDispositivos: 2 },
                { email: "cliente2@hotmail.com", user: "maria", senha: "999", maxDispositivos: 1 }
            ];
            // =========================================================================

            // Captura o que o utilizador digitou
            const emailDigitado = emailInput.value.trim();
            const userDigitado = nameInput.value.trim();
            const senhaDigitada = passwordInput.value.trim();

            // Procura na lista se os dados estão corretos
            const contaValida = utilizadoresPermitidos.find(conta => 
                conta.email === emailDigitado && 
                conta.user === userDigitado && 
                conta.senha === senhaDigitada
            );

            // Se dados estiverem incorretos, barra o acesso
            if (!contaValida) {
                alert("Acesso Negado! E-mail, Usuário ou Senha incorretos.");
                return false; 
            }
            
            // =========================================================================
            // [NOVO] TRAVA DE DISPOSITIVOS (Simulação via LocalStorage)
            // =========================================================================
            // Verifica quantos acessos este navegador específico registou para esta conta
            const acessosAtuais = parseInt(localStorage.getItem(`acessos_${emailDigitado}`)) || 0;

            if (acessosAtuais >= contaValida.maxDispositivos) {
                alert(`Limite de dispositivos atingido! Esta conta permite apenas ${contaValida.maxDispositivos} tela(s) ativa(s).`);
                return false; // Trava o login
            }

            // Se passou no limite, aumenta o contador de acessos do dispositivo
            localStorage.setItem(`acessos_${emailDigitado}`, acessosAtuais + 1);
            // =========================================================================

            // Guarda o e-mail para o preenchimento automático
            localStorage.setItem('usuarioEmail', emailDigitado);
            
            if (botao) {
                botao.classList.add('carregando');
            }
            
            // Redireciona para a página do IPTV após 2 segundos de animação
            setTimeout(function() {
                window.location.href = "MappleFLIX.html";
            }, 2000);
            
        });
    }
};

const emailLogado = localStorage.getItem('usuarioEmail');
        
        // Se encontrar o e-mail, atualiza o texto na tela
        if (emailLogado) {
            document.getElementById('boas-vindas').innerText = "Olá, " + emailLogado + "! Bem-vindo ao MappleFLIX.";
        }