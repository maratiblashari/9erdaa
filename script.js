document.addEventListener('DOMContentLoaded', function() {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');

    yesButton.addEventListener('click', function() {
        window.location.href = "yes.html";
    });


    noButton.addEventListener('mouseenter', function() {
        moveButton();
    });

    function moveButton() {
        const btn = document.getElementById('noButton');
        const x = Math.random() * (window.innerWidth - btn.offsetWidth);
        const y = Math.random() * (window.innerHeight - btn.offsetHeight);
        btn.style.left = `${x}px`;
        btn.style.top = `${y}px`;
    }
});

