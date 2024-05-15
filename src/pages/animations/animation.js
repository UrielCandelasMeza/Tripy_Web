let card = document.getElementById('myCard');

card.addEventListener('mousemove', function(event) {
    let boundingRect = card.getBoundingClientRect();
    let centerY = boundingRect.top + boundingRect.height / 2;
    
    if (event.clientY > centerY - boundingRect.top && event.clientY < centerY + boundingRect.height - boundingRect.top) {
        card.classList.add('hovered');
    } else {
        card.classList.remove('hovered');
    }
});

card.addEventListener('mouseleave', function() {
    card.classList.remove('hovered');
});
