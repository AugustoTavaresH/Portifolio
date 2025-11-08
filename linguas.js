document.addEventListener("DOMContentLoaded", () => {
    const translations = {
        en: {
            inicio: "HOME",
            inicio2: "HOME",
            sbrm: "ABOUT ME",
            sbrm2: "ABOUT ME",
            hab: "SKILLS",
            hab2: "SKILLS",
            contato: "CONTACT",
            contato2: "CONTACT",
            mc: "My Curriculum",
            mc2: "My Curriculum",
            ola: "Hi",
            souo: ", i'm",
            ds: "DEVELOPER",
            sobremim: "ABOUT ME",
            textoSobreMim: "Hello, my name is Augusto, I am 17 years old and I am studying Web Development at COTEMIG. I am currently in my second year of the course and I have a great interest in creating high-quality websites, paying attention to detail and focusing on both front-end and back-end development. I have experience in HTML, CSS, JavaScript and Figma for interface development, as well as familiarity with C#. I am dedicated, I enjoy learning new technologies and I constantly seek to improve my skills in the area of ​​web development.",
            minhasRedes: "MY NETWORKS",
            habilidades: "SKILLS",

            name:"Name:",
            subject: "Subject:",
            msg: "Message:",
            sd: "Send message",
            txtContato: "Contact Me"
        },
        pt: {
            inicio: "INICIO",
            inicio2: "INICIO",
            sbrm: "SOBRE MIM",
            sbrm2: "SOBRE MIM",
            hab: "HABILIDADES",
            hab2: "HABILIDADES",
            contato: "CONTATO",
            contato2: "CONTATO",
            mc: "Meu Currículo",
            mc2: "Meu Currículo",
            ola: "Olá",
            souo: ", sou o",
            ds: "DESENVOLVEDOR",
            sobremim: "SOBRE MIM",
            textoSobreMim: "Olá, meu nome é Augusto, tenho 17 anos e estou cursando o Ensino Médio Técnico no COTEMIG, onde aprendo Desenvolvimento Web. Atualmente estou no 2º ano do curso e tenho grande interesse em criar sites de alta qualidade, com atenção aos detalhes e foco tanto no front-end quanto no back-end. Tenho experiência em HTML, CSS, JavaScript e Figma para desenvolvimento de interfaces, além de familiaridade com C#. Sou dedicado, gosto de aprender novas tecnologias e busco constantemente aprimorar minhas habilidades na área de desenvolvimento web.",
            minhasRedes:"MINHAS REDES",
            habilidades: "HABILIDADES",

            name: "Nome:",
            subject: "Assunto:",
            msg: "Mensagem:",
            sd: "Enviar mensagem",
            txtContato: "Entre em Contato"
        }
    }

    const languageSelectop = document.querySelector("select");
    const inicio = document.getElementById("inicio");
    const inicio2 = document.getElementById("inicio2");
    const sbrm = document.getElementById("sbrm");
    const sbrm2 = document.getElementById("sbrm2");
    const hab = document.getElementById("hab");
    const hab2 = document.getElementById("hab2");
    const contato = document.getElementById("contato");
    const contato2 = document.getElementById("contato2");
    const mc = document.getElementById("mc");
    const mc2 = document.getElementById("mc2");
    const ola = document.getElementById("ola");
    const souo = document.getElementById("souo");
    const ds = document.getElementById("ds");
    const sobremim = document.getElementById("sobremim");
    const textoSobreMim = document.getElementById("textoSobreMim");
    const minhasRedes = document.getElementById("minhasRedes");
    const habilidades = document.getElementById("habilidades");

    const txtContato = document.getElementById("txtContato");
    const name = document.getElementById("name");
    const subject = document.getElementById("subject");
    const msg = document.getElementById("msg");
    const sd = document.getElementById("sd");

    if (!languageSelectop) return; // previne erro se o select não existir

    languageSelectop.addEventListener("change", (event) => {
        setLanguage(event.target.value);
    });

    function setLanguage(language) {
        const lang = translations[language];
        if (!lang) return;

        if (inicio) inicio.innerText = lang.inicio;
        if (inicio2) inicio2.innerText = lang.inicio2;
        if (sbrm) sbrm.innerText = lang.sbrm;
        if (sbrm2) sbrm2.innerText = lang.sbrm2;
        if (hab) hab.innerText = lang.hab;
        if (hab2) hab2.innerText = lang.hab2;
        if (contato) contato.innerText = lang.contato;
        if (contato2) contato2.innerText = lang.contato2;
        if (mc) mc.innerText = lang.mc;
        if (mc2) mc2.innerText = lang.mc2;
        if (ola) ola.innerText = lang.ola;
        if (souo) souo.innerText = lang.souo;
        if (ds) ds.innerText = lang.ds;
        if (sobremim) sobremim.innerText = lang.sobremim;
        if (textoSobreMim) textoSobreMim.innerText = lang.textoSobreMim;
        if (minhasRedes) minhasRedes.innerText = lang.minhasRedes;
        if (habilidades) habilidades.innerText = lang.habilidades;
        if (name) name.innerText = lang.name;
        if (subject) subject.innerText = lang.subject;
        if (msg) msg.innerText = lang.msg;
        if (sd) sd.innerText = lang.sd;
        if (txtContato) txtContato.innerText = lang.txtContato;
    }
});