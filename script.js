const container = document.getElementById('quotes-container');
const addBtn = document.querySelector('.add');

function loadQuotes() {
    const storedQuotes = JSON.parse(localStorage.getItem('myQuotes')) || [];
    storedQuotes.forEach(quoteText => {
        createQuoteElement(quoteText);
    });
}
function updateLocalStorage() {
    const allQuotes = document.querySelectorAll('.text');
    const quotesArray = [];
    allQuotes.forEach(quote => {
        if (quote.innerText.trim() !== "") {
            quotesArray.push(quote.innerText.trim());
        }
    });
    localStorage.setItem('myQuotes', JSON.stringify(quotesArray));
}
function createQuoteElement(text = "") {
    const card = document.createElement('div');
    card.classList.add('quote-card');
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('quote-content');
    const bullet = document.createElement('span');
    bullet.classList.add('bullet');
    bullet.innerHTML = "&bull;";
    const pText = document.createElement('p');
    pText.classList.add('text');
    pText.contentEditable = "true";
    pText.innerText = text;
    const delBtn = document.createElement('span');
    delBtn.classList.add('delete-btn');
    delBtn.innerHTML = "&#128465;";
    contentDiv.appendChild(bullet);
    contentDiv.appendChild(pText);
    card.appendChild(contentDiv);
    card.appendChild(delBtn);
    container.appendChild(card);
    if (text === "") {
        pText.focus();
    }
    pText.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            pText.blur();
            updateLocalStorage();
        }
    });
    pText.addEventListener('blur', () => {
        updateLocalStorage();
    });
    delBtn.addEventListener('click', () => {
        card.remove();
        updateLocalStorage();
    });
}
addBtn.addEventListener('click', () => {
    createQuoteElement();
});
loadQuotes();