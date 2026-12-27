
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. CONFIGURAÇÕES
  // ==========================================

  const GITHUB_USERNAME = "Mickaellysilva";
  const EMAIL = "mickaellysrs@gmail.com";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const projectDetails = {
    vacinacao: {
      title: "Controle de Vacinação",
      category: "Projeto acadêmico · Sistema",
      about:
        "Projeto acadêmico voltado à organização e ao acompanhamento de informações relacionadas à vacinação.",
      problem:
        "A necessidade de organizar informações de vacinação de maneira estruturada, facilitando o registro e a consulta dos dados.",
      solution:
        "Desenvolvimento de uma solução de software com foco na organização das informações e na aplicação dos conhecimentos de programação e modelagem de sistemas.",
      technologies: ["Software", "Banco de dados", "Lógica de programação"],
      link: "https://github.com/ashaleyalcantara/SistemaDeControleDeVacinacao"
    },

    acessibilidade: {
      title: "Mapa de Acessibilidade",
      category: "Projeto acadêmico · Web",
      about:
        "Projeto desenvolvido com o objetivo de representar e facilitar a consulta de informações relacionadas à acessibilidade.",
      problem:
        "A dificuldade de encontrar informações organizadas sobre locais e condições de acessibilidade.",
      solution:
        "Desenvolvimento de uma aplicação web com foco na apresentação e consulta de informações de acessibilidade.",
      technologies: ["HTML", "CSS", "JavaScript", "Acessibilidade"],
      link: "https://github.com/jaqueline-silva4/Mapa-Acessibilidade"
    },

    roteiros: {
      title: "Criador de Roteiros para Vídeos",
      category: "Inteligência Artificial · LLM",
      about:
        "Projeto de estudo desenvolvido em Python para explorar a integração com modelos de linguagem na criação de roteiros para vídeos curtos.",
      problem:
        "A criação de roteiros para redes sociais pode exigir tempo e organização para estruturar ideias e transformá-las em conteúdos.",
      solution:
        "Implementação de um fluxo com modelo de linguagem para receber informações e gerar sugestões de roteiros para plataformas como TikTok e Instagram.",
      technologies: ["Python", "LLM", "Gemini"],
      link: "https://github.com/Mickaellysilva/P0---Primeiro-fluxo-com-LLM-"
    },

    viabilidade: {
      title: "Análise de Viabilidade de LLMs no Atendimento Educacional",
      category: "Estudo de caso · Inteligência Artificial",
      about:
        "Estudo técnico sobre a viabilidade do uso de modelos de linguagem no atendimento de uma instituição de educação digital.",
      problem:
        "A necessidade de avaliar se modelos de linguagem são adequados para apoiar processos de atendimento educacional, considerando limitações técnicas, riscos e requisitos de governança.",
      solution:
        "Análise de viabilidade técnica, experimentação com prompts e investigação de aspectos relacionados à LGPD, governança e adequação do uso de LLMs.",
      technologies: ["LLMs", "Engenharia de prompts", "LGPD", "Governança"],
      link: "https://github.com/Mickaellysilva/viabilidade-llm-atendimento-educacional"
    }
  };

  const techDetails = {
    java: {
      title: "Java",
      description:
        "Linguagem de programação utilizada nos meus estudos de orientação a objetos, lógica, estruturas de dados e desenvolvimento de aplicações."
    },

    python: {
      title: "Python",
      description:
        "Linguagem utilizada em estudos de programação, automação e experimentos com Inteligência Artificial e modelos de linguagem."
    },

    javascript: {
      title: "JavaScript",
      description:
        "Linguagem utilizada no desenvolvimento web, manipulação do DOM, interatividade e construção de aplicações."
    },

    node: {
      title: "Node.js",
      description:
        "Ambiente de execução JavaScript utilizado nos meus estudos de desenvolvimento back-end e construção de APIs."
    },

    sql: {
      title: "SQL",
      description:
        "Linguagem utilizada para consultar, organizar e manipular informações em bancos de dados relacionais."
    },

    react: {
      title: "React",
      description:
        "Biblioteca JavaScript que venho explorando para construção de interfaces baseadas em componentes."
    },

    git: {
      title: "Git",
      description:
        "Sistema de controle de versão utilizado para acompanhar alterações e organizar o desenvolvimento de projetos."
    },

    llm: {
      title: "LLMs",
      description:
        "Modelos de linguagem de grande escala que venho explorando por meio de experimentos, engenharia de prompts e integração com aplicações."
    }
  };

  // ==========================================
  // 2. ELEMENTOS DO DOM
  // ==========================================

  const body = document.body;

  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const typingEffect = document.getElementById("typing-effect");

  const scrollProgress = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");

  const projectModal = document.getElementById("project-modal");
  const techModal = document.getElementById("tech-modal");

  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const terminalOutput = document.getElementById("terminal-output");

  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  const copyEmailButton = document.getElementById("copy-email");
  const copyFeedback = document.getElementById("copy-feedback");

  const currentYear = document.getElementById("current-year");

  // ==========================================
  // 3. UTILITÁRIOS
  // ==========================================

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return entities[character];
    });
  }

  function scrollToElement(element) {
    if (!element) return;

    element.scrollIntoView({
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      block: "start"
    });
  }

  function getFocusableElements(container) {
    if (!container) return [];

    const selectors = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      "[tabindex]:not([tabindex='-1'])"
    ].join(",");

    return Array.from(container.querySelectorAll(selectors)).filter(
      (element) => {
        return (
          element.getAttribute("aria-hidden") !== "true" &&
          !element.closest("[inert]") &&
          element.getClientRects().length > 0
        );
      }
    );
  }

  // ==========================================
  // 4. MENU MOBILE ACESSÍVEL
  // ==========================================

  function openMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.add("open");
    navLinks.classList.add("open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu");
  }

  function closeMenu(restoreFocus = false) {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");

    if (restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    document.addEventListener("click", (event) => {
      const clickedInsideMenu =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInsideMenu) {
        closeMenu();
      }
    });

    menuToggle.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    });
  }

  // ==========================================
  // 5. TEMA CLARO E ESCURO
  // ==========================================

  function updateTheme(theme) {
    const isLight = theme === "light";

    body.classList.toggle("light-theme", isLight);

    if (themeIcon) {
      themeIcon.textContent = isLight ? "☾" : "☼";
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Ativar tema escuro" : "Ativar tema claro"
      );

      themeToggle.setAttribute(
        "aria-pressed",
        String(isLight)
      );
    }

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeColor) {
      themeColor.setAttribute(
        "content",
        isLight ? "#f7f4fb" : "#100d16"
      );
    }
  }

  function initializeTheme() {
    let savedTheme = "dark";

    try {
      savedTheme =
        localStorage.getItem("portfolio-theme") || "dark";
    } catch (error) {
      savedTheme = "dark";
    }

    updateTheme(savedTheme);
  }

  initializeTheme();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = body.classList.contains("light-theme");

      const nextTheme = isLight ? "dark" : "light";

      updateTheme(nextTheme);

      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (error) {
        // O tema continua funcionando mesmo sem armazenamento.
      }
    });
  }

  // ==========================================
  // 6. EFEITO DE DIGITAÇÃO
  // ==========================================

  function initializeTypingEffect() {
    if (!typingEffect) return;

    const phrases = [
      "Estudante de Ciência da Computação",
      "Desenvolvimento Back-end",
      "Engenharia de Software",
      "Inteligência Artificial"
    ];

    if (prefersReducedMotion.matches) {
      typingEffect.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function type() {
      const currentPhrase = phrases[phraseIndex];

      if (!deleting) {
        typingEffect.textContent = currentPhrase.substring(
          0,
          characterIndex + 1
        );

        characterIndex++;

        if (characterIndex === currentPhrase.length) {
          deleting = true;

          setTimeout(type, 1700);
          return;
        }

        setTimeout(type, 65);
      } else {
        typingEffect.textContent = currentPhrase.substring(
          0,
          characterIndex - 1
        );

        characterIndex--;

        if (characterIndex === 0) {
          deleting = false;

          phraseIndex = (phraseIndex + 1) % phrases.length;

          setTimeout(type, 400);
          return;
        }

        setTimeout(type, 30);
      }
    }

    type();
  }

  initializeTypingEffect();

  // ==========================================
  // 7. ANIMAÇÕES DE ENTRADA
  // ==========================================

  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion.matches) {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  } else if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // ==========================================
  // 8. PROGRESSO DA PÁGINA
  // ==========================================

  function updateScrollProgress() {
    const scrollTop =
      window.scrollY ||
      document.documentElement.scrollTop;

    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    const progress =
      scrollHeight > 0
        ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100))
        : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;

      scrollProgress.setAttribute(
        "aria-valuenow",
        String(Math.round(progress))
      );
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 400);
    }
  }

  window.addEventListener("scroll", updateScrollProgress, {
    passive: true
  });

  window.addEventListener("resize", updateScrollProgress);

  updateScrollProgress();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth"
      });
    });
  }

  // ==========================================
  // 9. NAVEGAÇÃO ATIVA
  // ==========================================

  const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  const navigationSections = Array.from(navigationLinks)
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));

      return target ? { link, target } : null;
    })
    .filter(Boolean);

  function setActiveNavigation(activeLink) {
    navigationLinks.forEach((link) => {
      const isActive = link === activeLink;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length === 0) return;

        const activeSection = visibleSections[0].target;

        const matchingItem = navigationSections.find(
          (item) => item.target === activeSection
        );

        if (matchingItem) {
          setActiveNavigation(matchingItem.link);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.2, 0.5, 0.8]
      }
    );

    navigationSections.forEach(({ target }) => {
      sectionObserver.observe(target);
    });
  }

  // ==========================================
  // 10. FILTROS DE PROJETOS
  // ==========================================

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;

        filterButton.classList.toggle("active", isActive);

        filterButton.setAttribute(
          "aria-pressed",
          String(isActive)
        );
      });

      projectCards.forEach((card) => {
        const categories = (
          card.dataset.categoria || ""
        ).split(" ");

        const shouldShow =
          selectedFilter === "todos" ||
          categories.includes(selectedFilter);

        card.hidden = !shouldShow;
      });
    });
  });

  // ==========================================
  // 11. CONTROLE DOS MODAIS
  // ==========================================

  const modalStates = new Map();

  const allModals = [projectModal, techModal].filter(Boolean);

  function getModalDialog(modal) {
    return modal?.querySelector(".modal-dialog");
  }

  function getModalCloseButton(modal) {
    return modal?.querySelector("[data-close-modal]");
  }

  function isAnyModalOpen() {
    return allModals.some((modal) =>
      modal.classList.contains("active")
    );
  }

  function openModal(modal, triggerElement) {
    if (!modal) return;

    const dialog = getModalDialog(modal);

    if (!dialog) return;

    modalStates.set(modal, {
      trigger: triggerElement || document.activeElement
    });

    allModals.forEach((otherModal) => {
      if (otherModal !== modal) {
        otherModal.classList.remove("active");
        otherModal.setAttribute("aria-hidden", "true");
        otherModal.setAttribute("inert", "");
      }
    });

    modal.removeAttribute("inert");
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    body.classList.add("modal-open");

    const closeButton = getModalCloseButton(modal);

    requestAnimationFrame(() => {
      if (closeButton) {
        closeButton.focus();
      } else {
        dialog.focus();
      }
    });
  }

  function closeModal(modal, restoreFocus = true) {
    if (!modal || !modal.classList.contains("active")) return;

    const previousState = modalStates.get(modal);

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    modal.setAttribute("inert", "");

    modalStates.delete(modal);

    if (!isAnyModalOpen()) {
      body.classList.remove("modal-open");
    }

    if (restoreFocus && previousState?.trigger?.isConnected) {
      requestAnimationFrame(() => {
        previousState.trigger.focus();
      });
    }
  }

  function closeAllModals() {
    allModals.forEach((modal) => {
      if (modal.classList.contains("active")) {
        closeModal(modal);
      }
    });
  }

  // ==========================================
  // 12. ACESSIBILIDADE DO FOCO NOS MODAIS
  // ==========================================

  document.addEventListener("keydown", (event) => {
    const activeModal = allModals.find((modal) =>
      modal.classList.contains("active")
    );

    if (!activeModal) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeModal(activeModal);
      return;
    }

    if (event.key === "Tab") {
      const dialog = getModalDialog(activeModal);
      const focusableElements = getFocusableElements(dialog);

      if (focusableElements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  });

  // Fechar modais pelos botões

  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      const modal = button.closest(".modal-overlay");
      closeModal(modal);
    });
  });

  // Fechar clicando fora do conteúdo

  allModals.forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  // ==========================================
  // 13. DETALHES DOS PROJETOS
  // ==========================================

  const projectTitle = document.getElementById("detalhe-titulo");
  const projectCategory = document.getElementById("detalhe-categoria");
  const projectAbout = document.getElementById("detalhe-sobre");
  const projectProblem = document.getElementById("detalhe-problema");
  const projectSolution = document.getElementById("detalhe-solucao");
  const projectTechnologies = document.getElementById("detalhe-tecnologias");
  const projectLink = document.getElementById("detalhe-link");

  function openProjectDetails(projectKey, triggerElement) {
    const project = projectDetails[projectKey];

    if (!project) return;

    if (
      !projectTitle ||
      !projectCategory ||
      !projectAbout ||
      !projectProblem ||
      !projectSolution ||
      !projectTechnologies ||
      !projectLink
    ) {
      return;
    }

    projectTitle.textContent = project.title;
    projectCategory.textContent = project.category;
    projectAbout.textContent = project.about;
    projectProblem.textContent = project.problem;
    projectSolution.textContent = project.solution;

    projectTechnologies.replaceChildren();

    project.technologies.forEach((technology) => {
      const tag = document.createElement("span");

      tag.textContent = technology;

      projectTechnologies.appendChild(tag);
    });

    projectLink.href = project.link;

    openModal(projectModal, triggerElement);
  }

  document.querySelectorAll("[data-project-open]").forEach((button) => {
    button.addEventListener("click", () => {
      openProjectDetails(
        button.dataset.projectOpen,
        button
      );
    });
  });

  // ==========================================
  // 14. MODAL DE TECNOLOGIAS
  // ==========================================

  const techTitle = document.getElementById("tech-dialog-titulo");
  const techDescription = document.getElementById(
    "tech-dialog-descricao"
  );

  document.querySelectorAll(".tech-item").forEach((button) => {
    button.addEventListener("click", () => {
      const technology = techDetails[button.dataset.tech];

      if (!technology || !techTitle || !techDescription) {
        return;
      }

      techTitle.textContent = technology.title;
      techDescription.textContent = technology.description;

      openModal(techModal, button);
    });
  });

  // ==========================================
  // 15. COPIAR E-MAIL
  // ==========================================

  async function copyEmail() {
    if (!copyFeedback) return;

    const email =
      copyEmailButton?.dataset.email || EMAIL;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temporaryInput = document.createElement("textarea");

        temporaryInput.value = email;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "absolute";
        temporaryInput.style.left = "-9999px";

        document.body.appendChild(temporaryInput);

        temporaryInput.select();

        const successful = document.execCommand("copy");

        temporaryInput.remove();

        if (!successful) {
          throw new Error("Não foi possível copiar.");
        }
      }

      copyFeedback.textContent = "E-mail copiado com sucesso!";

    } catch (error) {
      copyFeedback.textContent =
        "Não foi possível copiar automaticamente. E-mail: " + email;
    }

    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 4000);
  }

  if (copyEmailButton) {
    copyEmailButton.addEventListener("click", copyEmail);
  }

  // ==========================================
  // 16. ANO AUTOMÁTICO
  // ==========================================

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // ==========================================
  // 17. TERMINAL INTERATIVO
  // ==========================================

  const terminalCommands = {
    help: `
      <p><strong>Comandos disponíveis:</strong></p>
      <p>sobre — conhecer Mickaelly</p>
      <p>projetos — visualizar projetos</p>
      <p>skills — conhecer tecnologias</p>
      <p>contato — acessar informações de contato</p>
      <p>clear — limpar o terminal</p>
    `,

    sobre: `
      <p><strong>Mickaelly Silva</strong></p>
      <p>Estudante de Ciência da Computação no IFCE.</p>
      <p>Interesses: Engenharia de Software, Back-end e Inteligência Artificial.</p>
    `,

    projetos: `
      <p><strong>Projetos em destaque:</strong></p>
      <p>01 — Controle de Vacinação</p>
      <p>02 — Mapa de Acessibilidade</p>
      <p>03 — Criador de Roteiros para Vídeos</p>
      <p>04 — Análise de Viabilidade de LLMs</p>
    `,

    skills: `
      <p><strong>Tecnologias e ferramentas:</strong></p>
      <p>Java, Python, JavaScript, Node.js, SQL, React, Git e LLMs.</p>
    `,

    contato: `
      <p><strong>Vamos conversar!</strong></p>
      <p>E-mail: ${escapeHTML(EMAIL)}</p>
      <p>LinkedIn: linkedin.com/in/mickaellys</p>
      <p>GitHub: github.com/Mickaellysilva</p>
    `
  };

  function addTerminalMessage(content, isCommand = false) {
    if (!terminalOutput) return;

    const message = document.createElement("div");

    if (isCommand) {
      const paragraph = document.createElement("p");

      paragraph.textContent = `visitor@portfolio:~$ ${content}`;

      message.appendChild(paragraph);
    } else {
      message.innerHTML = content;
    }

    terminalOutput.appendChild(message);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function executeTerminalCommand(command) {
    const normalizedCommand = command.trim().toLowerCase();

    if (!normalizedCommand) return;

    addTerminalMessage(normalizedCommand, true);

    if (normalizedCommand === "clear") {
      terminalOutput.replaceChildren();
      return;
    }

    if (terminalCommands[normalizedCommand]) {
      addTerminalMessage(terminalCommands[normalizedCommand]);
    } else {
      addTerminalMessage(`
        <p>Comando não reconhecido.</p>
        <p>Digite <strong>help</strong> para ver os comandos disponíveis.</p>
      `);
    }
  }

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener("submit", (event) => {
      event.preventDefault();

      executeTerminalCommand(terminalInput.value);

      terminalInput.value = "";
    });
  }

  document.querySelectorAll("[data-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.dataset.command;

      executeTerminalCommand(command);

      if (terminalInput) {
        terminalInput.focus();
      }
    });
  });

  // ==========================================
  // 18. ASSISTENTE DO PORTFÓLIO
  // ==========================================

  function addChatMessage(message, sender = "assistant") {
    if (!chatMessages) return;

    const messageElement = document.createElement("div");

    messageElement.classList.add(
      "chat-message",
      sender === "user"
        ? "user-message"
        : "assistant-message"
    );

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getAssistantResponse(question) {
    const normalizedQuestion = question
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    if (
      normalizedQuestion.includes("projeto") ||
      normalizedQuestion.includes("portfolio")
    ) {
      return "O portfólio apresenta quatro projetos: Controle de Vacinação, Mapa de Acessibilidade, Criador de Roteiros para Vídeos e Análise de Viabilidade de LLMs no Atendimento Educacional.";
    }

    if (
      normalizedQuestion.includes("tecnologia") ||
      normalizedQuestion.includes("linguagem") ||
      normalizedQuestion.includes("ferramenta") ||
      normalizedQuestion.includes("skill")
    ) {
      return "Entre as tecnologias estudadas estão Java, Python, JavaScript, Node.js, SQL, React, Git e modelos de linguagem (LLMs).";
    }

    if (
      normalizedQuestion.includes("formacao") ||
      normalizedQuestion.includes("faculdade") ||
      normalizedQuestion.includes("curso") ||
      normalizedQuestion.includes("estuda")
    ) {
      return "Mickaelly é estudante de Ciência da Computação no IFCE — Campus Iguatu e possui formação técnica em Informática pela EEEP Doutor José Iran Costa.";
    }

    if (
      normalizedQuestion.includes("backend") ||
      normalizedQuestion.includes("back-end")
    ) {
      return "O desenvolvimento back-end é uma das áreas de interesse de Mickaelly. Seus estudos envolvem Java, Node.js, APIs, SQL e bancos de dados.";
    }

    if (
      normalizedQuestion.includes("inteligencia artificial") ||
      normalizedQuestion.includes("ia") ||
      normalizedQuestion.includes("llm")
    ) {
      return "Mickaelly tem interesse em Inteligência Artificial e vem explorando modelos de linguagem, engenharia de prompts e integração de LLMs com aplicações.";
    }

    if (
      normalizedQuestion.includes("viabilidade") ||
      normalizedQuestion.includes("educacional")
    ) {
      return "O estudo de viabilidade analisa o uso de LLMs no atendimento educacional, considerando aspectos técnicos, governança, LGPD e experimentação com prompts.";
    }

    if (
      normalizedQuestion.includes("video") ||
      normalizedQuestion.includes("roteiro")
    ) {
      return "O Criador de Roteiros para Vídeos é um experimento em Python que explora o uso de modelos de linguagem para apoiar a criação de roteiros para redes sociais.";
    }

    if (
      normalizedQuestion.includes("contato") ||
      normalizedQuestion.includes("email") ||
      normalizedQuestion.includes("e-mail")
    ) {
      return `Você pode entrar em contato pelo e-mail ${EMAIL}, pelo LinkedIn ou pelo GitHub.`;
    }

    if (
      normalizedQuestion.includes("objetivo") ||
      normalizedQuestion.includes("carreira")
    ) {
      return "O objetivo profissional de Mickaelly é fortalecer seus conhecimentos em Engenharia de Software, desenvolvimento back-end e Inteligência Artificial, buscando oportunidades para aplicar seus conhecimentos.";
    }

    if (
      normalizedQuestion.includes("ola") ||
      normalizedQuestion.includes("oi") ||
      normalizedQuestion.includes("bom dia") ||
      normalizedQuestion.includes("boa tarde") ||
      normalizedQuestion.includes("boa noite")
    ) {
      return "Olá! Que bom ter você por aqui. 😊 O que gostaria de saber sobre o portfólio?";
    }

    return "Ainda não tenho uma resposta para essa pergunta. Você pode perguntar sobre projetos, tecnologias, formação, desenvolvimento back-end, Inteligência Artificial ou contato.";
  }

  function sendChatMessage(question) {
    const cleanQuestion = question.trim();

    if (!cleanQuestion) return;

    addChatMessage(cleanQuestion, "user");

    const response = getAssistantResponse(cleanQuestion);

    setTimeout(() => {
      addChatMessage(response, "assistant");
    }, prefersReducedMotion.matches ? 0 : 350);
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();

      sendChatMessage(chatInput.value);

      chatInput.value = "";
    });
  }

  document.querySelectorAll("[data-question]").forEach((button) => {
    button.addEventListener("click", () => {
      sendChatMessage(button.dataset.question);
    });
  });

  // ==========================================
  // 19. INTEGRAÇÃO COM A API DO GITHUB
  // ==========================================

  const githubRepos = document.getElementById("github-repos");
  const githubFollowers = document.getElementById("github-followers");
  const githubStars = document.getElementById("github-stars");
  const githubStatus = document.getElementById("github-status");

  async function loadGitHubData() {
    if (!githubRepos || !githubFollowers || !githubStars) {
      return;
    }

    try {
      const userResponse = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}`
      );

      if (!userResponse.ok) {
        throw new Error("Não foi possível consultar o perfil.");
      }

      const userData = await userResponse.json();

      const reposResponse = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`
      );

      if (!reposResponse.ok) {
        throw new Error("Não foi possível consultar os repositórios.");
      }

      const reposData = await reposResponse.json();

      const totalStars = reposData.reduce((total, repository) => {
        return total + (repository.stargazers_count || 0);
      }, 0);

      githubRepos.textContent = userData.public_repos;
      githubFollowers.textContent = userData.followers;
      githubStars.textContent = totalStars;

      if (githubStatus) {
        githubStatus.textContent =
          "Informações públicas atualizadas com sucesso.";
      }

    } catch (error) {
      console.error("Erro ao carregar dados do GitHub:", error);

      githubRepos.textContent = "—";
      githubFollowers.textContent = "—";
      githubStars.textContent = "—";

      if (githubStatus) {
        githubStatus.textContent =
          "Não foi possível carregar os dados do GitHub no momento.";
      }
    }
  }

  loadGitHubData();

  // ==========================================
  // 20. ALTERAÇÕES NA PREFERÊNCIA DE MOVIMENTO
  // ==========================================

  function handleMotionPreferenceChange(event) {
    if (event.matches) {
      revealElements.forEach((element) => {
        element.classList.add("visible");
      });

      if (typingEffect) {
        typingEffect.textContent =
          "Estudante de Ciência da Computação";
      }
    }
  }

  if (typeof prefersReducedMotion.addEventListener === "function") {
    prefersReducedMotion.addEventListener(
      "change",
      handleMotionPreferenceChange
    );
  } else if (typeof prefersReducedMotion.addListener === "function") {
    prefersReducedMotion.addListener(
      handleMotionPreferenceChange
    );
  }

  // ==========================================
  // 21. TECLADO: FECHAR MENU COM ESCAPE
  // ==========================================

  document.addEventListener("keydown", (event) => {
    const menuIsOpen =
      menuToggle?.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && menuIsOpen) {
      closeMenu(true);
    }
  });

  // ==========================================
  // 22. INICIALIZAÇÃO
  // ==========================================

  console.info(
    "Portfólio de Mickaelly Silva carregado com sucesso."
  );
});
