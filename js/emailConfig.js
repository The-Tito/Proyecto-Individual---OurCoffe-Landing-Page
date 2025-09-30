
export function formSubmit(){
    
    const form = document.getElementById('my-form');
    if (form) {
        form.addEventListener('submit', handleSubmit);
    } else {
        console.error("Error: Formulario con ID 'my-form' no encontrado.");
    }
    
    
    async function handleSubmit(event){
        event.preventDefault()
        const newForm = new FormData(this)
        const response = await fetch(this.action, {
            method: this.method,
            body: newForm,
            headers: {
                'Accept': 'application/json'
            }
        })
        if (response.ok){
            this.reset()
            alert('Gracias por contactarme, te escribire pronto')
        }
    }

}