// Le formulaire de contact n'existe que sur contact.html : sans ce test,
// le script levait "Cannot read properties of null" sur les autres pages.
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        alert('Merci pour votre message !');
    });
}
