export function sendToWhatsapp(){
    let number = 5219611791022;
    
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let message = document.getElementById('message').value;

    var url = "https://wa.me/" + number + "?text=" + 
        "Hola, me gustaría más información sobre el café. Aquí están mis datos y mi consulta:" + "%0a" +
        "---" + "%0a" +
        "Nombre: " + name + "%0a" + 
        "Correo: " + email + "%0a" +
        "Mensaje: " + message + "%0a" +
        "---" + "%0a" +
        "¡Espero su respuesta!";
    
    window.open(url, '_blank').focus();
}