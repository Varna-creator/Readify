console.log("JS file is linked correctly");

/* --- 1. Mobile Menu Animation & Toggle --- */
const hamburger = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        // Toggle the 'open' class for the X animation
        hamburger.classList.toggle('open');
        // Toggle the 'active' class to slide the menu in
        navMenu.classList.toggle('active');
    });
}

/* --- 2. Auto-Rotating Quotes (Hero Section) --- */
const quotes = [
    '"Books are a uniquely portable magic."',
    '"There is no friend as loyal as a book."',
    '"Reading is a discount ticket to everywhere."',
    '"So many books, so little time."'
];

const quoteElement = document.getElementById('rotating-quote');
let quoteIndex = 0;

if (quoteElement) {
    setInterval(() => {
        // Fade out
        quoteElement.style.opacity = 0;
        
        setTimeout(() => {
            // Change text
            quoteIndex = (quoteIndex + 1) % quotes.length;
            quoteElement.innerText = quotes[quoteIndex];
            // Fade in
            quoteElement.style.opacity = 1;
        }, 500); // Wait 0.5s for fade out to finish
    }, 4000); // Rotate every 4 seconds
}

/* --- 3. Author of the Day (Date-Based Logic) --- */
const authors = [
    { name: "Oscar Wilde", bio: "Irish poet and playwright." },
    { name: "Jane Austen", bio: "Known for social commentary in novels." },
    { name: "George Orwell", bio: "Famous for 1984 and Animal Farm." },
    { name: "J.K. Rowling", bio: "Creator of the Harry Potter universe." },
    { name: "Agatha Christie", bio: "The queen of mystery novels." }
];

function updateAuthorOfDay() {
    const display = document.getElementById('author-display');
    if (!display) return;

    const today = new Date();
    // Use the day of the month (1-31) to pick an author index
    // The modulo (%) operator ensures we loop back to the start if we run out of authors
    const index = today.getDate() % authors.length;
    const author = authors[index];

    display.innerHTML = `
        <h3 style="color: var(--brand-cyan); font-family: var(--font-heading); font-size: 1.5rem;">${author.name}</h3>
        <p>${author.bio}</p>
        <small style="color: #666;">Featured for ${today.toDateString()}</small>
    `;
}

// Run on page load
window.addEventListener('DOMContentLoaded', updateAuthorOfDay);

/* --- 4. Newsletter (LocalStorage) --- */
const form = document.getElementById('newsletterForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        localStorage.setItem('readify_email', email);
        alert('Saved ' + email + ' to LocalStorage!');
        form.reset();
    });
}