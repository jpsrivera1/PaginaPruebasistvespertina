// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el slider de imágenes
    initSlider();
    
    // Inicializar la navegación responsiva
    initNavigation();
    
    // Inicializar los productos
    loadProducts();
    
    // Inicializar el filtro de productos
    initFilter();
    
    // Inicializar el formulario de contacto
    initContactForm();
});

// Función para inicializar el slider de imágenes
function initSlider() {
    const sliderContainer = document.querySelector('.slider');
    
    // Imágenes del slider (portadas)
    const slides = [
        { url: 'Imagenes Referencia/Portadas/Portada1.png' },
        { url: 'Imagenes Referencia/Portadas/Portada2.png' }
    ];
    
    // Crear slides
    slides.forEach((slide, index) => {
        const slideElement = document.createElement('div');
        slideElement.classList.add('slide');
        if (index === 0) slideElement.classList.add('active');
        slideElement.style.backgroundImage = `url('${slide.url}')`;
        sliderContainer.appendChild(slideElement);
    });
    
    // Automatizar el cambio de slides
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Cambiar slide cada 5 segundos
    setInterval(() => {
        const slides = document.querySelectorAll('.slide');
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Función para inicializar la navegación responsiva
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    
    menuToggle.addEventListener('click', () => {
        menu.classList.toggle('show');
    });
    
    // Cerrar el menú al hacer clic en un enlace
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('show');
        });
    });
    
    // Agregar clase activa al header al hacer scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Función para cargar productos
function loadProducts() {
    const productosGrid = document.querySelector('.productos-grid');
    
    // Datos de productos (simulados)
    const productos = [
        {
            name: "Gorra Deportiva",
            category: "deportivas",
            price: 175,
            image: "https://via.placeholder.com/300x200?text=Gorra+Deportiva"
        },
        {
            name: "Gorra Casual",
            category: "casuales",
            price: 149,
            image: "https://via.placeholder.com/300x200?text=Gorra+Casual"
        },
        {
            name: "Gorra Premium",
            category: "premium",
            price: 250,
            image: "https://via.placeholder.com/300x200?text=Gorra+Premium"
        },
        {
            name: "Gorra Vintage",
            category: "casuales",
            price: 185,
            image: "https://via.placeholder.com/300x200?text=Gorra+Vintage"
        },
        {
            name: "Gorra de Equipo",
            category: "deportivas",
            price: 195,
            image: "https://via.placeholder.com/300x200?text=Gorra+de+Equipo"
        },
        {
            name: "Gorra Edición Limitada",
            category: "premium",
            price: 275,
            image: "https://via.placeholder.com/300x200?text=Gorra+Edición+Limitada"
        },
        {
            name: "Gorra Urbana",
            category: "casuales",
            price: 160,
            image: "https://via.placeholder.com/300x200?text=Gorra+Urbana"
        },
        {
            name: "Gorra de Running",
            category: "deportivas",
            price: 180,
            image: "https://via.placeholder.com/300x200?text=Gorra+de+Running"
        }
    ];
    
    // Crear tarjetas de productos
    productos.forEach(producto => {
        const productoCard = document.createElement('div');
        productoCard.classList.add('producto-card');
        productoCard.dataset.category = producto.category;
        
        productoCard.innerHTML = `
            <div class="producto-img">
                <img src="${producto.image}" alt="${producto.name}">
            </div>
            <div class="producto-info">
                <span class="producto-category">${producto.category}</span>
                <h3>${producto.name}</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <div class="producto-price">Q${producto.price}</div>
            </div>
        `;
        
        productosGrid.appendChild(productoCard);
    });
}

// Función para inicializar el filtro de productos
function initFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productoCards = document.querySelectorAll('.producto-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover clase activa de todos los botones
            filterBtns.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase activa al botón seleccionado
            btn.classList.add('active');
            
            // Obtener el filtro seleccionado
            const filter = btn.dataset.filter;
            
            // Filtrar productos
            productoCards.forEach(card => {
                if (filter === 'todos' || card.dataset.category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Función para inicializar el formulario de contacto
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener los valores del formulario
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const telefono = document.getElementById('telefono').value;
        const mensaje = document.getElementById('mensaje').value;
        
        // Validar formulario (básico)
        if (!nombre || !email || !mensaje) {
            alert('Por favor completa todos los campos requeridos');
            return;
        }
        
        // Simulación de envío (en una aplicación real, esto se enviaría a un servidor)
        alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje y te contactaremos pronto.`);
        
        // Limpiar el formulario
        contactForm.reset();
    });
}

// Función para calcular precios de envío (simulada)
function calcularEnvio(total, departamento) {
    // Lógica para calcular costos de envío basados en el total y el departamento
    // Esta es una función de demostración y no se utiliza en este código básico
    
    if (total >= 300) {
        return 0; // Envío gratis
    }
    
    // Tarifas de envío simuladas por departamento
    const tarifas = {
        'guatemala': 25,
        'quetzaltenango': 40,
        'peten': 50,
        'default': 45
    };
    
    return tarifas[departamento.toLowerCase()] || tarifas.default;
}