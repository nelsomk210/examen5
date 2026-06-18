let miSwiper;

// Guardar en LocalStorage
const guardarNota = () => {
    const titulo = document.getElementById("titulo").value;
    const contenido = CKEDITOR.instances.editor.getData();

    if (titulo && contenido) {
        localStorage.setItem(titulo, contenido);
        alert("✅ Hoja guardada en tu cuaderno.");
    } else {
        alert("⚠️ Necesitas un título y contenido.");
    }
};

// Cargar desde LocalStorage
const cargarNota = () => {
    const titulo = document.getElementById("titulo").value;
    const contenido = localStorage.getItem(titulo);

    if (contenido) {
        CKEDITOR.instances.editor.setData(contenido);
        alert("📂 Nota cargada.");
    } else {
        alert("❌ No existe una nota con ese título.");
    }
};

// Generar PDF
const generarPDF = async () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'pt', 'a4'); 
    const titulo = document.getElementById("titulo").value || "Sin_Titulo";
    const contenido = CKEDITOR.instances.editor.getData();

    if (!contenido) return alert("Nada que exportar.");

    const element = document.createElement('div');
    element.innerHTML = `<h1 style="text-align:center; color:green;">${titulo}</h1><hr>` + contenido;
    element.style.padding = '40px';
    element.style.width = '520px';

    doc.html(element, {
        callback: (doc) => doc.save(`${titulo}.pdf`),
        margin: [40, 40, 40, 40],
        autoPaging: 'text',
        x: 0, y: 0, width: 520, windowWidth: 650
    });
};

// Lógica del Libro Animado
const abrirlibro = () => {
    const contenedor = document.getElementById("contenedor-slides");
    const seccionLibro = document.getElementById("seccion-libro");
    
    contenedor.innerHTML = "";

    if (localStorage.length === 0) {
        alert("El cuaderno está vacío.");
        return;
    }

    // Llenar el libro con lo guardado
    for (let i = 0; i < localStorage.length; i++) {
        let titulo = localStorage.key(i);
        let contenido = localStorage.getItem(titulo);

        const slide = document.createElement("div");
        slide.classList.add("swiper-slide");
        slide.innerHTML = `
            <div class="hoja-libro">
                <h1>${titulo}</h1>
                <hr>
                <div class="contenido-hoja">${contenido}</div>
            </div>`;
        contenedor.appendChild(slide);
    }

    seccionLibro.style.display = "block";
    
    if (miSwiper) miSwiper.destroy();

    // Inicializar Swiper con efecto 3D
    miSwiper = new Swiper('.swiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 40,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });

    seccionLibro.scrollIntoView({ behavior: "smooth" });
};

const cerrarLibro = () => {
    document.getElementById("seccion-libro").style.display = "none";
}; 