
function carregar() {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas`
    if (hora >= 0 && hora < 12) {
        img.src = 'manha.png'
        document.body.style.background = 'rgb(230, 208, 83)'
        msg.innerHTML += ' da manhã'
    } else if (hora >= 12 && hora <= 18) {
        img.src = 'tarde.png'
        document.body.style.background = 'rgb(67, 173, 215)'
        msg.innerHTML += ' da tarde'
    } else {
        img.src = 'noite.png'
        document.body.style.background = 'rgb(42, 32, 45)'
        msg.innerHTML += ' da noite'
    }

}