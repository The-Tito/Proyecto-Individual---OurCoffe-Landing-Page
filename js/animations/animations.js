
export function animation() {
 
    
    const granosIzquierda = document.querySelectorAll('.hero-section__decoration--left, .hero-section__decoration--left-down');
    const granosDerecha = document.querySelectorAll('.hero-section__decoration--right-down, .hero-section__decoration--right-up');
    const granosCenterDown = document.querySelectorAll('.hero-section__decoration--center-left');
    const granosCenterUp = document.querySelectorAll('.hero-section__decoration--center-right');
    
    const producto = document.querySelector('.producto-inicial'); 
    const heroSection = document.querySelector('.hero-section');
    

    const cortina = document.querySelector('.bottom-img'); 

    function animarEntrada(elementos, claseInicial, ) {
 
        const elementosArray = elementos.length ? elementos : [elementos];
        
        setTimeout(() => {
            elementosArray.forEach(elemento => {
                if(elemento) { // Asegura que el elemento exista
                    elemento.classList.remove(claseInicial);
                }
            });
        }, );
    }
    
 
    


    setTimeout(() => {
        if (heroSection) {
            heroSection.classList.add('revelado'); 
        }
        

        animarEntrada(granosIzquierda, 'grano-inicial--izquierda');
        animarEntrada(granosDerecha, 'grano-inicial--derecha');
        animarEntrada(granosCenterDown, 'grano-inicial--abajo');
        animarEntrada(granosCenterUp, 'grano-inicial--arriba');
        
  
        animarEntrada(producto, 'producto-inicial');
        
    }, 500);
    animarEntrada(cortina, 'background-inicial');

    setTimeout(() => {
        document.body.style.overflowY = 'auto';
    }, 2000); 
}