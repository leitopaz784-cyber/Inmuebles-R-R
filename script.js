// ===== R R Bienes Inmuebles - Script =====

// ════════════════════════════════════════════════════════════════════════════════
// CONFIGURACIÓN DE WHATSAPP
// ════════════════════════════════════════════════════════════════════════════════
const WHATSAPP_NUMBER = '59163607712';
const WHATSAPP_SECUNDARIO = '59178436269';
const WHATSAPP_CATALOGO_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20me%20interesa%20ver%20el%20cat%C3%A1logo%20completo%20de%20propiedades%20de%20la%20inmobiliaria`;

// Contraseña del panel de administración (cámbiala aquí si lo deseas)
const ADMIN_PASSWORD = 'admin123';

// Imagen por defecto (Unsplash - más confiable que rutas locales rotas)
const IMG_DEFAULT = 'https://images.unsplash.com/photo-1560518889-ce09df69a3d4?w=800&q=80';

// ═════════════════════════════════════════════════════════════════════════════════
// PROPIEDADES POR DEFECTO (catálogo inicial)
// ════════════════════════════════════════════════════════════════════════════════
const PROPIEDADES_POR_DEFECTO = [
  {
    tipo: 'renta',
    precio: 'Bs 1.200',
    titulo: 'Local en alquiler - Centro Comercial Montero',
    detalles: 'A 1 cuadra de la plaza principal de Montero · Centro comercial (interior) · Pieza de 23 m² · Blindex en 2 caras · 2 puertas de ingreso',
    extras: 'Comisión inmobiliaria: Bs 1.200 · Garantía: Bs 1.200',
    imagen: 'img/local-alquiler.jpg',
    galeria: ['img/local-alquiler.jpg'],
    categoria: 'renta',
  },
  {
    tipo: 'renta',
    precio: 'Bs 400',
    titulo: 'Cuartos en alquiler - Montero',
    detalles: 'Sobre el primer anillo de circunvalación · Dormitorio de 3 x 3 (9 m²) · Baño privado · Lavandería compartida · Áreas comunes · Garaje para moto · Luz incluida · Agua incluida',
    extras: 'Garantía: Bs 200 · Comisión inmobiliaria: Bs 400',
    imagen: 'img/cuartos-alquiler.jpg',
    galeria: ['img/cuartos-alquiler.jpg'],
    categoria: 'renta',
  },
  {
    tipo: 'renta',
    precio: 'Bs 850',
    titulo: 'Cuartos amoblados en alquiler - Montero',
    detalles: 'A pocos pasos de la calle Pastor Díaz · Zona céntrica · Dormitorio mediano (3 x 4) · Baño privado · Incluye luz, agua y WiFi',
    extras: 'Garantía: Bs 850 (se puede programar a pagos) · Comisión inmobiliaria: Bs 850',
    imagen: 'img/cuartos-amoblados.jpg',
    galeria: ['img/cuartos-amoblados.jpg', 'img/cuartos-amoblados-2.jpg'],
    categoria: 'renta',
  },
  {
    tipo: 'venta',
    precio: 'Bs 800.000',
    titulo: 'Casa en venta - Montero',
    detalles: 'A 1 cuadra del pavimento · A 3 cuadras del colegio · A 2 cuadras del centro de salud · Terreno de 560 m² · 120 m² construidos · 3 dormitorios · Cocina comedor con mesones · Galería muy amplia · 2 Baños · Garaje para 4 vehículos',
    extras: 'Precio avalúo: 130.000 USD · Precio venta (plata en mano): 800.000 Bs',
    imagen: 'img/casa-venta.jpg',
    galeria: ['img/casa-venta.jpg', 'img/casa-venta-2.jpg', 'img/casa-venta-3.jpg', 'img/casa-venta-4.jpg', 'img/casa-venta-5.jpg', 'img/casa-venta-6.jpg', 'img/casa-venta-7.jpg'],
    categoria: 'venta',
  },
  {
    tipo: 'renta',
    precio: 'Bs 1.500',
    titulo: 'Casa en alquiler - Montero',
    detalles: 'Barrio 27 de agosto · A 1 cuadra de la Av. Yomomal · Galería amplia · 3 dormitorios · Cocina · Baño y ducha (separados) · Lavandería techada · Garaje para 4 vehículos',
    extras: 'Garantía: Bs 1.500 · Comisión inmobiliaria: Bs 1.500',
    imagen: 'img/patio-casa-alquiler.jpg',
    galeria: [
      'img/patio-casa-alquiler.jpg',
      'img/casa-alquiler.jpg',
      'img/casa-alquiler-1.jpg',
      'img/casa-alquiler -2.jpg',
      'img/casa-alquiler -3.jpg',
      'img/casa-alquiler -4.jpg'
    ],
    categoria: 'renta',
  },
  {
    tipo: 'anticreto',
    precio: 'Bs 80.000',
    titulo: 'Casa en anticrético - Guabirá',
    detalles: 'Zona de Guabirá - Todos Santos · Sobre avenida (próximamente pavimentada) · Campos deportivos cerca · Colegios cerca · Líneas de transporte a 1 cuadra · Terreno de 300 m² · 2 dormitorios · Living comedor cocina · Baño · Lavandería techada · Garaje amplio',
    extras: 'Comisión inmobiliaria: Bs 2.400',
    imagen: 'img/casa-anticreto.jpg',
    galeria: ['img/casa-anticreto.jpg'],
    categoria: 'anticreto',
  },
  {
    tipo: 'renta',
    precio: 'Bs 1.100',
    titulo: 'Monoambiente en alquiler - Guabirá',
    detalles: 'Zona muy transitada · Transporte público (líneas) pasan por la puerta · Cuarto de 6 x 4 · Cocina comedor · Baño privado · Lavandería compartida',
    extras: 'Luz: De acuerdo a consumo · Agua: De acuerdo a consumo · Garantía: Bs 1.100 (se puede programar en cuotas) · Comisión inmobiliaria: Bs 1.100',
    imagen: 'img/monoambiente-alquiler.jpg',
    galeria: ['img/monoambiente-alquiler.jpg'],
    categoria: 'renta',
  },
];

// ═════════════════════════════════════════════════════════════════════════════════
// ALMACENAMIENTO (localStorage) - compartido entre index.html y admin.html
// ════════════════════════════════════════════════════════════════════════════════
const STORAGE_KEY = 'rr_bienes_inmuebles_propiedades';

function cargarPropiedades() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  if (guardado) {
    try {
      return JSON.parse(guardado);
    } catch (e) {
      console.error('Error leyendo propiedades guardadas:', e);
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(PROPIEDADES_POR_DEFECTO));
  return [...PROPIEDADES_POR_DEFECTO];
}

function guardarPropiedades(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

let propiedades = cargarPropiedades();

// ════════════════════════════════════════════════════════════════════════════════
// CRUD - Funciones para agregar / editar / eliminar (usadas por admin.html)
// ════════════════════════════════════════════════════════════════════════════════

function agregarPropiedad(nueva) {
  propiedades.push(nueva);
  guardarPropiedades(propiedades);
}

function editarPropiedad(index, datosActualizados) {
  propiedades[index] = { ...propiedades[index], ...datosActualizados };
  guardarPropiedades(propiedades);
}

function eliminarPropiedad(index) {
  propiedades.splice(index, 1);
  guardarPropiedades(propiedades);
}

// ════════════════════════════════════════════════════════════════════════════════
// PÁGINA PÚBLICA (index.html) - Renderizado y filtros
// ════════════════════════════════════════════════════════════════════════════════
const grid = document.getElementById('grid-propiedades');
const filtroTipo = document.getElementById('filtro-tipo');
const filtroPrecio = document.getElementById('filtro-precio');
const buscadorTexto = document.getElementById('buscador-texto');

let indicePropiedadAbierta = 0;
let indiceImagenActual = 0;

// Referencias del modal
const modal = document.getElementById('modal-fotos');
const btnCerrar = document.getElementById('cerrar-modal');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const imgModal = document.getElementById('modal-img');
const tituloModal = document.getElementById('modal-titulo');
const precioModal = document.getElementById('modal-precio');
const detallesModal = document.getElementById('modal-detalles');
const contenedorMiniaturas = document.getElementById('modal-miniaturas');

function renderPropiedades(lista) {
  if (!grid) return; // No hace nada si no estamos en index.html

  grid.innerHTML = '';

  if (lista.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align:center; color:var(--texto-suave); padding: 60px 20px;">
        <p style="font-size: 1.1rem;">No se encontraron propiedades con esos filtros.</p>
        <p style="margin-top: 12px; opacity: 0.8;">Puedes ver el catálogo completo por WhatsApp:</p>
        <a href="${WHATSAPP_CATALOGO_LINK}" target="_blank" class="btn-whatsapp" style="margin-top: 18px; display: inline-block;">Ver catálogo en WhatsApp</a>
      </div>
    `;
    return;
  }

  try {
    lista.forEach((p, index) => {
      const card = document.createElement('article');
      card.className = 'card';
      const galeria = p.galeria.length > 0 ? p.galeria : [p.imagen];
      const primeraImagen = galeria[0];
      const extrasHTML = p.extras ? `<div class="card-extras">${p.extras}</div>` : '';

      const delay = index * 0.12;
      card.style.animationDelay = `${delay}s`;
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';

      card.innerHTML = `
        <div class="card-img">
          <img src="${primeraImagen}" alt="${p.titulo}" class="card-imagen" />
          <span class="badge">${p.tipo.charAt(0).toUpperCase() + p.tipo.slice(1)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-titulo">${p.titulo}</h3>
          <div class="card-precio">${p.precio}</div>
          ${extrasHTML}
          <div class="card-detalles">${p.detalles}</div>
          <div class="card-actions">
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20me%20interesa%20la%20propiedad%20%22${encodeURIComponent(p.titulo)}%22" target="_blank" class="btn-whatsapp" style="width:100%; justify-content:center;">💬 Consultar por WhatsApp</a>
          </div>
        </div>
      `;

      setTimeout(() => {
        card.style.transition = 'all 0.6s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, delay * 1000);

      const imgEl = card.querySelector('.card-imagen');
      imgEl.addEventListener('error', () => {
        imgEl.src = IMG_DEFAULT;
      });
      imgEl.addEventListener('load', () => {
        imgEl.classList.add('cargada');
      });

      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-whatsapp')) return;
        abrirModal(index);
      });

      grid.appendChild(card);
    });
  } catch (error) {
    console.error('Error renderizando propiedades:', error);
    grid.innerHTML = `<p style="color:red; text-align:center; padding: 40px;">Error cargando el catálogo. Revisa la consola del navegador (F12).</p>`;
  }
}

function abrirModal(index) {
  indicePropiedadAbierta = index;
  const p = propiedades[index];
  const galeria = p.galeria.length > 0 ? p.galeria : [p.imagen];
  indiceImagenActual = 0;

  actualizarModal();
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
}

function cerrarModal() {
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function actualizarModal() {
  if (!modal) return;
  const p = propiedades[indicePropiedadAbierta];
  const galeria = p.galeria.length > 0 ? p.galeria : [p.imagen];
  const imagenActual = galeria[indiceImagenActual];

  imgModal.src = imagenActual;
  imgModal.alt = p.titulo;
  tituloModal.textContent = p.titulo;
  precioModal.textContent = p.precio;
  detallesModal.textContent = p.detalles;

  contenedorMiniaturas.innerHTML = '';
  galeria.forEach((img, i) => {
    const miniatura = document.createElement('img');
    miniatura.src = img;
    miniatura.className = 'miniatura' + (i === indiceImagenActual ? ' active' : '');
    miniatura.alt = `Miniatura ${i + 1}`;
    miniatura.addEventListener('click', () => {
      indiceImagenActual = i;
      actualizarModal();
    });
    contenedorMiniaturas.appendChild(miniatura);
  });

  if (btnPrev) btnPrev.style.display = galeria.length <= 1 ? 'none' : 'flex';
  if (btnNext) btnNext.style.display = galeria.length <= 1 ? 'none' : 'flex';
}

function cambiarImagen(direccion) {
  const p = propiedades[indicePropiedadAbierta];
  const galeria = p.galeria.length > 0 ? p.galeria : [p.imagen];
  indiceImagenActual += direccion;

  if (indiceImagenActual < 0) indiceImagenActual = galeria.length - 1;
  if (indiceImagenActual >= galeria.length) indiceImagenActual = 0;

  actualizarModal();
}

// Filtrar
function filtrar() {
  if (!filtroTipo || !filtroPrecio || !buscadorTexto) return;

  const tipo = filtroTipo.value;
  const precioFiltro = filtroPrecio.value;
  const texto = buscadorTexto.value.toLowerCase();

  const resultado = propiedades.filter((p) => {
    const coincideTipo = tipo === 'todos' || p.categoria === tipo;

    let coincidePrecio = true;
    if (precioFiltro === 'menor' || precioFiltro === 'mayor') {
      const precioNumero = parseInt(p.precio.replace(/[^0-9]/g, ''));
      if (isNaN(precioNumero)) {
        coincidePrecio = true;
      } else if (precioFiltro === 'menor') {
        coincidePrecio = precioNumero < 2000000;
      } else if (precioFiltro === 'mayor') {
        coincidePrecio = precioNumero > 2000000;
      }
    }

    const coincideTexto = p.titulo.toLowerCase().includes(texto) || p.detalles.toLowerCase().includes(texto);
    return coincideTipo && coincidePrecio && coincideTexto;
  });

  renderPropiedades(resultado);
}

if (filtroTipo) filtroTipo.addEventListener('change', filtrar);
if (filtroPrecio) filtroPrecio.addEventListener('change', filtrar);
if (buscadorTexto) buscadorTexto.addEventListener('input', filtrar);

// Inicializar catálogo público
renderPropiedades(propiedades);

// ════════════════════════════════════════════════════════════════════════════════
// MODAL: eventos (index.html)
// ════════════════════════════════════════════════════════════════════════════════
if (btnCerrar) btnCerrar.addEventListener('click', cerrarModal);
if (btnPrev) btnPrev.addEventListener('click', () => cambiarImagen(-1));
if (btnNext) btnNext.addEventListener('click', () => cambiarImagen(1));

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) cerrarModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') cerrarModal();
  if (e.key === 'ArrowLeft') cambiarImagen(-1);
  if (e.key === 'ArrowRight') cambiarImagen(1);
});

// ════════════════════════════════════════════════════════════════════════════════
// ENLACES DE WHATSAPP (catálogo completo)
// ════════════════════════════════════════════════════════════════════════════════
document.querySelectorAll('a[href="#whatsapp"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.open(WHATSAPP_CATALOGO_LINK, '_blank');
  });
});

const btnFlotante = document.getElementById('btn-watsapp-flotante');
if (btnFlotante) {
  btnFlotante.href = WHATSAPP_CATALOGO_LINK;
  btnFlotante.setAttribute('target', '_blank');
}

// ════════════════════════════════════════════════════════════════════════════════
// NAVBAR SCROLL Y MÓVIL (index.html)
// ════════════════════════════════════════════════════════════════════════════════
const navbar = document.getElementById('navbar');
const toggle = document.getElementById('nav-toggle');
const links = document.querySelector('.nav-links');

if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('active');
  });

  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('active');
    });
  });
}

// ════════════════════════════════════════════════════════════════════════════════
// FORMULARIO CONTACTO - Abre WhatsApp con los datos (index.html)
// ════════════════════════════════════════════════════════════════════════════════
const form = document.getElementById('form-contacto');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombreInput = form.querySelector('input[type="text"]');
    const interesInput = form.querySelectorAll('input[type="text"]')[1];
    const telefonoInput = form.querySelector('input[type="tel"]');

    const nombre = nombreInput ? nombreInput.value : '';
    const interes = interesInput ? interesInput.value : '';
    const telefono = telefonoInput ? telefonoInput.value : '';

    const mensaje = `Hola, me llamo ${nombre}. Me interesa la propiedad: ${interes}. Mi WhatsApp es ${telefono}.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
    form.reset();
  });
}

// ════════════════════════════════════════════════════════════════════════════════
// PANEL DE ADMINISTRACIÓN (admin.html) - Login y CRUD
// ════════════════════════════════════════════════════════════════════════════════
const adminLogin = document.getElementById('admin-login');
const adminPanel = document.getElementById('admin-panel');
const adminPasswordInput = document.getElementById('admin-password');
const btnLoginAdmin = document.getElementById('btn-login-admin');
const btnLogoutAdmin = document.getElementById('btn-logout-admin');
const errorLogin = document.getElementById('error-login');

const formAdmin = document.getElementById('form-admin');
const listaAdmin = document.getElementById('lista-admin');
const adminIndex = document.getElementById('admin-index');
const btnLimpiarAdmin = document.getElementById('btn-limpiar-admin');

// Solo ejecuta esto si estamos en admin.html
if (adminLogin || adminPanel) {
  // Verificar si ya hay sesión activa
  if (localStorage.getItem('rr_admin_logueado') === 'true') {
    mostrarPanelAdmin();
  }

  if (btnLoginAdmin) {
    btnLoginAdmin.addEventListener('click', () => {
      if (adminPasswordInput.value === ADMIN_PASSWORD) {
        localStorage.setItem('rr_admin_logueado', 'true');
        mostrarPanelAdmin();
      } else {
        if (errorLogin) errorLogin.style.display = 'block';
        adminPasswordInput.value = '';
      }
    });
  }

  if (adminPasswordInput) {
    adminPasswordInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') btnLoginAdmin.click();
    });
  }

  if (btnLogoutAdmin) {
    btnLogoutAdmin.addEventListener('click', () => {
      localStorage.removeItem('rr_admin_logueado');
      location.reload();
    });
  }
}

function mostrarPanelAdmin() {
  if (adminLogin) adminLogin.style.display = 'none';
  if (adminPanel) adminPanel.style.display = 'block';
  actualizarListaAdmin();
}

// Actualizar listado en el panel de admin
function actualizarListaAdmin() {
  if (!listaAdmin) return;
  listaAdmin.innerHTML = '';
  propiedades.forEach((p, i) => {
    const item = document.createElement('div');
    item.className = 'admin-item';
    item.innerHTML = `
      <div class="admin-info">
        <strong>${p.titulo}</strong><br>
        <small>${p.tipo} · ${p.precio} · ${p.imagen || 'sin imagen'}</small>
      </div>
      <div class="admin-actions">
        <button class="btn-editar" onclick="editarDesdeAdmin(${i})">Editar</button>
        <button class="btn-eliminar" onclick="eliminarDesdeAdmin(${i})">Eliminar</button>
      </div>
    `;
    listaAdmin.appendChild(item);
  });
}

// Editar desde el panel (carga datos en el formulario)
window.editarDesdeAdmin = (i) => {
  const p = propiedades[i];
  document.getElementById('admin-tipo').value = p.tipo;
  document.getElementById('admin-titulo').value = p.titulo;
  document.getElementById('admin-precio').value = p.precio;
  document.getElementById('admin-detalles').value = p.detalles;
  document.getElementById('admin-extras').value = p.extras || '';
  document.getElementById('admin-imagen').value = p.imagen || '';
  adminIndex.value = i;
  formAdmin.scrollIntoView({ behavior: 'smooth' });
};

// Eliminar desde el panel
window.eliminarDesdeAdmin = (i) => {
  if (!confirm('¿Estás seguro de que quieres eliminar esta propiedad?')) return;
  eliminarPropiedad(i);
  renderPropiedades(propiedades); // actualiza también si hay una grid abierta
  actualizarListaAdmin();
};

// Guardar / actualizar propiedad desde el formulario de admin
if (formAdmin) {
  btnLimpiarAdmin.addEventListener('click', () => {
    formAdmin.reset();
    adminIndex.value = '';
  });

  formAdmin.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = {
      tipo: document.getElementById('admin-tipo').value,
      titulo: document.getElementById('admin-titulo').value,
      precio: document.getElementById('admin-precio').value,
      detalles: document.getElementById('admin-detalles').value,
      extras: document.getElementById('admin-extras').value,
      imagen: document.getElementById('admin-imagen').value,
      galeria: [document.getElementById('admin-imagen').value],
      categoria: document.getElementById('admin-tipo').value,
    };

    const idx = adminIndex.value;
    if (idx !== '') {
      editarPropiedad(parseInt(idx), datos);
      adminIndex.value = '';
      formAdmin.reset();
      alert('Propiedad actualizada correctamente.');
    } else {
      agregarPropiedad(datos);
      formAdmin.reset();
      alert('Propiedad agregada correctamente.');
    }
    renderPropiedades(propiedades);
    actualizarListaAdmin();
  });
}
