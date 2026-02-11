function sendWhatsApp(msg){
window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`);
}