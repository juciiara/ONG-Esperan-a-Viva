document.addEventListener('DOMContentLoaded', () => {
 // Funções de Interação
/* 1. Smooth Scroll: Rola suavemente para as âncoras (links #) */
 document.querySelectorAll('a[href^="#"]').forEach(anchor => {
 anchor.addEventListener('click', function (e) {
 // Verifica se o link é apenas para a âncora interna
 if (this.pathname === window.location.pathname || this.pathname === '') {
 e.preventDefault();
 const targetId = this.getAttribute('href');
 const targetElement = document.querySelector(targetId);

 if (targetElement) {
 targetElement.scrollIntoView({
 behavior: 'smooth'
 });
 }
 }
 });
 });

 /* 2. Navbar Scroll: Adiciona a classe 'scrolled' após rolar 50px */
 const navbar = document.querySelector('.navbar');
 window.addEventListener('scroll', () => {
 if(window.scrollY > 50) {
 navbar.classList.add('scrolled');
 } else {
 navbar.classList.remove('scrolled');
 }
});

 /* 3. Fade-in Sections (Scroll Reveal) com IntersectionObserver */
 const sections = document.querySelectorAll('.secao');
 const observer = new IntersectionObserver((entries) => {
 entries.forEach(entry => {
 if (entry.isIntersecting) {
 entry.target.classList.add('animate');
 }
 });
 }, { 
 threshold: 0.2 // A animação dispara quando 20% da seção está visível
 });
 sections.forEach(section => observer.observe(section));

 /* 4. Cards Modal: Abre o modal ao clicar em um card */
 const modal = document.getElementById('modal');
 const modalTitle = document.getElementById('modal-title');
 const modalText = document.getElementById('modal-text');
 const closeBtn = document.querySelector('.modal .close');

 document.querySelectorAll('.card').forEach(card => {
 card.addEventListener('click', () => {
 // Pega o conteúdo dos atributos data- para o modal (Melhor prática)
 modalTitle.textContent = card.getAttribute('data-title') || card.querySelector('h3').textContent;
 modalText.textContent = card.getAttribute('data-text') || card.querySelector('p').textContent;
 
 modal.style.display = 'flex'; // Exibe o modal
 });
 });

 // Fecha o modal ao clicar no 'X'
 closeBtn.addEventListener('click', () => modal.style.display = 'none');
 
 // Fecha o modal ao clicar fora dele
 window.addEventListener('click', (e) => { 
 if(e.target === modal) {
 modal.style.display = 'none'; 
 }
 });

 /* 5. Form Validation: Valida o formulário de contato */
 const formContato = document.getElementById('formContato');
 
 // Função auxiliar para validar o formato do email
 function validateEmail(email) {
 const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
 return re.test(String(email).toLowerCase());
 }

 if (formContato) {
 formContato.addEventListener('submit', function(event) {
 event.preventDefault();
 
 const nome = document.getElementById('nome').value.trim();
 const email = document.getElementById('email').value.trim();
 const mensagem = document.getElementById('mensagem').value.trim();

 if (nome === '' || email === '' || mensagem === '') { 
 alert('Preencha todos os campos.'); 
 return; 
 }
 
 if (!validateEmail(email)) { 
 alert('Email inválido. Por favor, verifique o formato.'); 
 return; 
 }
 
 // Se a validação passar
 alert('✅ Mensagem enviada com sucesso! Em breve entraremos em contato.');
 this.reset(); // Limpa o formulário
 });
 }
});