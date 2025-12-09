/* app.js
   - Traducción EN/ES (usa data-translate & data-translate-placeholder)
   - Carruseles: projects, awards, testimonials (un slide visible)
   - Toggle menu (en mobile)
*/

(function () {
  /* ====== TRADUCCIONES ====== */
  const DICT = {
    es: {
      logo: "Luis Rivera",
      nav_inicio: "Inicio",
      nav_sobre: "Sobre mí",
      nav_proyectos: "Proyectos",
      nav_marca: "Marca personal",
      nav_premios: "Premios",
      nav_testimonios: "Testimonios",
      nav_intereses: "Intereses",
      nav_contacto: "Contacto",

      inicio_titulo: 'Hola, soy <span class="resaltado">Luis Roberto Rivera</span>',
      inicio_parrafo: 'Estudiante de Técnico en Ingeniería en Sistemas y Redes Informáticas, apasionado por la programación, innovación y tecnología.',
      inicio_contacto: 'Contáctame',

      sobre_titulo: 'Sobre mí',
      sobre_texto: 'Me considero una persona responsable, autodidacta y apasionada por el aprendizaje de nuevas tecnologías.',

      proyectos_titulo: 'Mis proyectos',
      proj1_titulo: 'Proyecto 1 — Nombre del proyecto',
      proj2_titulo: 'Proyecto 2 — Nombre del proyecto',
      proj_obj_label: 'Objetivo:',
      proj_proc_label: 'Descripción general del proceso:',
      proj_rol_label: 'Rol y responsabilidades:',
      proj_langs_label: 'Lenguajes:',
      proj_btn_github: 'Ver en GitHub',

      marca_titulo: 'Marca Personal',
      marca_sub: 'Mi identidad profesional',
      marca_p1: 'Soy un programador enfocado en crear soluciones reales, con disciplina y pasión por mejorar continuamente.',
      marca_p2: 'Mis valores: disciplina, innovación accesible y compromiso con la calidad.',

      premios_titulo: 'Premios y Reconocimientos',
      award1_title: 'Premio 1',
      award1_desc: 'Descripción del reconocimiento o premio.',
      award2_title: 'Premio 2',
      award2_desc: 'Descripción del reconocimiento o premio.',

      testimonios_titulo: 'Testimonios',
      intereses_titulo: 'Intereses y Publicaciones',
      intereses_sub: 'Intereses',
      int_1: 'Programación en C y C#',
      int_2: 'Desarrollo web',
      int_3: 'Redes Cisco Packet Tracer',
      int_4: 'Investigación tecnológica',
      int_5: 'Fútbol',
      pubs_sub: 'Publicaciones',

      contacto_titulo: 'Contacto',
      placeholder_name: 'Tu nombre',
      placeholder_email: 'Tu correo',
      placeholder_message: 'Tu mensaje',
      contact_send: 'Enviar',
      contact_mail: 'También puedes escribirme a:'
    },
    en: {
      logo: "Luis Rivera",
      nav_inicio: "Home",
      nav_sobre: "About me",
      nav_proyectos: "Projects",
      nav_marca: "Personal Brand",
      nav_premios: "Awards",
      nav_testimonios: "Testimonials",
      nav_intereses: "Interests",
      nav_contacto: "Contact",

      inicio_titulo: 'Hi, I’m <span class="resaltado">Luis Roberto Rivera</span>',
      inicio_parrafo: 'Student of Systems and Network Engineering, passionate about programming, innovation and technology.',
      inicio_contacto: 'Contact me',

      sobre_titulo: 'About me',
      sobre_texto: 'I consider myself responsible, self-taught and passionate about learning new technologies.',

      proyectos_titulo: 'My projects',
      proj1_titulo: 'Project 1 — Project name',
      proj2_titulo: 'Project 2 — Project name',
      proj_obj_label: 'Objective:',
      proj_proc_label: 'Process description:',
      proj_rol_label: 'Role and responsibilities:',
      proj_langs_label: 'Languages:',
      proj_btn_github: 'View on GitHub',

      marca_titulo: 'Personal Brand',
      marca_sub: 'My professional identity',
      marca_p1: 'I am a developer focused on creating real solutions, with discipline and a passion for continuous improvement.',
      marca_p2: 'My values: discipline, accessible innovation and commitment to quality.',

      premios_titulo: 'Awards & Recognitions',
      award1_title: 'Award 1',
      award1_desc: 'Description of the recognition or award.',
      award2_title: 'Award 2',
      award2_desc: 'Description of the recognition or award.',

      testimonios_titulo: 'Testimonials',
      intereses_titulo: 'Interests & Publications',
      intereses_sub: 'Interests',
      int_1: 'Programming in C and C#',
      int_2: 'Web development',
      int_3: 'Cisco Packet Tracer networks',
      int_4: 'Technology research',
      int_5: 'Football',
      pubs_sub: 'Publications',

      contacto_titulo: 'Contact',
      placeholder_name: 'Your name',
      placeholder_email: 'Your email',
      placeholder_message: 'Your message',
      contact_send: 'Send',
      contact_mail: 'You can also write to me at:'
    }
  };

  const STORAGE_KEY = 'portfolio_lang';
  function getSavedLang() {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      if (s && DICT[s]) return s;
    } catch (e) {}
    // detect browser default
    const nav = (navigator.language || navigator.userLanguage || '').slice(0,2);
    if (DICT[nav]) return nav;
    return 'es';
  }

  function containsHTML(str) {
    return /<\/?[a-z][\s\S]*>/i.test(str);
  }

  function translate(lang) {
    const dict = DICT[lang] || DICT['es'];
    // data-translate (text)
    document.querySelectorAll('[data-translate]').forEach(el => {
      const key = el.getAttribute('data-translate');
      const v = dict[key];
      if (typeof v === 'undefined') return;
      if (containsHTML(v)) el.innerHTML = v; else el.textContent = v;
    });
    // placeholders
    document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
      const key = el.getAttribute('data-translate-placeholder');
      const v = dict[key];
      if (typeof v === 'undefined') return;
      el.placeholder = v;
    });
    // update translate button label (shows target language)
    const btn = document.getElementById('translateBtn');
    if (btn) btn.textContent = (lang === 'es') ? 'EN' : 'ES';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  // init translation on load
  const initialLang = getSavedLang();
  translate(initialLang);

  // toggle button
  const translateBtn = document.getElementById('translateBtn');
  if (translateBtn) {
    translateBtn.addEventListener('click', () => {
      const cur = getSavedLang();
      const next = (cur === 'es') ? 'en' : 'es';
      translate(next);
    });
  }

  /* ====== MENU TOGGLE (mobile) ====== */
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      // toggle nav visibility
      const nav = sidebar.querySelector('.sidebar-nav');
      if (nav) nav.style.display = expanded ? 'none' : 'block';
    });
  }

  /* ====== CARRUSELES GENERICO ====== */
  function Carousel(rootSelector, opts = {}) {
    this.root = rootSelector instanceof Element ? rootSelector : document.querySelector(rootSelector);
    if (!this.root) return;
    this.track = this.root.querySelector('[data-carousel-track]');
    this.slides = Array.from(this.track ? this.track.children : []);
    this.prevBtn = this.root.querySelector('.carousel-btn.prev');
    this.nextBtn = this.root.querySelector('.carousel-btn.next');
    this.index = 0;
    const self = this;

    function update() {
      self.slides.forEach((s, i) => {
        if (i === self.index) {
          s.setAttribute('aria-hidden', 'false');
        } else {
          s.setAttribute('aria-hidden', 'true');
        }
      });
    }
    update();

    if (this.prevBtn) this.prevBtn.addEventListener('click', () => {
      self.index = (self.index - 1 + self.slides.length) % self.slides.length;
      update();
    });
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => {
      self.index = (self.index + 1) % self.slides.length;
      update();
    });

    // optional keyboard navigation
    rootSelector.addEventListener && rootSelector.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { self.index = (self.index - 1 + self.slides.length) % self.slides.length; update(); }
      if (e.key === 'ArrowRight') { self.index = (self.index + 1) % self.slides.length; update(); }
    });
  }

  // instantiate carousels
 const carrusel = document.getElementById("carrusel-proyectos");
let index = 0;
const slides = carrusel.querySelectorAll(".slide");
const total = slides.length;

function mostrarSlide(i){
    const widthSlide = slides[0].offsetWidth;
    carrusel.style.transform = `translateX(${-i * widthSlide}px)`;
}

document.querySelector(".btn-next").onclick = ()=>{
    index = (index + 1) % total; 
    mostrarSlide(index);
};
document.querySelector(".btn-prev").onclick = ()=>{
    index = (index - 1 + total) % total; 
    mostrarSlide(index);
};

mostrarSlide(0);
{

}})
