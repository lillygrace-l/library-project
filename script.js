const myLibrary = [];

class Book {
    constructor(title, author, pages, read) {
        this.id = crypto.randomUUID(); // Generates a unique ID
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
    }

    toggleRead() {
        this.read = !this.read;
    }
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

function displayBooks() {
    const libraryContainer = document.getElementById('library-container');
    libraryContainer.innerHTML = '';
    myLibrary.forEach((book) => {
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.setAttribute('data-id', book.id);
        bookCard.innerHTML = `
            <h3>${book.title}</h3>
            <p>By ${book.author}</p>
            <p>${book.pages} pages</p>
            <p>Status: ${book.read ? 'Read' : 'Not read yet'}</p>
            <button class="toggle-read-btn">Toggle Read</button>
            <button class="remove-btn">Remove</button>
        `;
        libraryContainer.appendChild(bookCard);
    });
}

const dialog = document.getElementById('book-dialog');
const newBookBtn = document.getElementById('new-book-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Open the modal
newBookBtn.addEventListener('click', () => {
    dialog.showModal();
});

// Close the modal without submitting
cancelBtn.addEventListener('click', () => {
    dialog.close();
});

const bookForm = document.getElementById('book-form');

bookForm.addEventListener('submit', (e) => {
    // 1. Prevent the default form submission behavior
    e.preventDefault();

    // 2. Get the values from the form inputs
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const read = document.getElementById('read').checked;

    // 3. Add the book using our existing function
    addBookToLibrary(title, author, pages, read);

    // 4. Update the visual display on the page
    displayBooks();

    // 5. Reset the form fields and close the dialog
    bookForm.reset();
    dialog.close();
});

const libraryContainer = document.getElementById('library-container');

libraryContainer.addEventListener('click', (e) => {
    // Find the closest book card and grab its unique ID
    const card = e.target.closest('.book-card');
    if (!card) return;
    const bookId = card.getAttribute('data-id');

    // Handle Remove Button
    if (e.target.classList.contains('remove-btn')) {
        const bookIndex = myLibrary.findIndex(book => book.id === bookId);
        if (bookIndex !== -1) {
            myLibrary.splice(bookIndex, 1); // Remove from array
            displayBooks(); // Re-render
        }
    }

    // Handle Toggle Read Button
    if (e.target.classList.contains('toggle-read-btn')) {
        const book = myLibrary.find(book => book.id === bookId);
        if (book) {
            book.toggleRead(); // Calls the prototype method we made earlier!
            displayBooks(); // Re-render
        }
    }
});