document.addEventListener('DOMContentLoaded', function() {
    const cakeElement = document.getElementById('cake');
    
    if (cakeElement) {
        cakeElement.onclick = function() {
            //window.open('maqsood1.jpg', '_blank');
            window.open('maqsood2.jpg', '_blank');
            alert('🎂 Please cut the cake! 🔪');
        };
    }
});