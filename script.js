
const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// Step 6.1: Toggle read status using prototype
Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

addBookToLibrary("JavaScript", "John", 300, true);
addBookToLibrary("HTML", "David", 200, false);
addBookToLibrary("CSS", "Robert", 250, true);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);
addBookToLibrary("Atomic Habits", "James Clear", 320, false);

console.log(myLibrary);

const libraryDiv = document.getElementById("library");

function displayBooks() {
    libraryDiv.innerHTML = "";

    myLibrary.forEach(function(book) {
        const card = document.createElement("div");

        card.classList.add("card");
        card.dataset.id = book.id;

        // Style read books
        if (book.read) {
            card.classList.add("read");
        }

        const title = document.createElement("h3");
        const author = document.createElement("p");
        const pages = document.createElement("p");
        const status = document.createElement("p");

        title.textContent = book.title;
        author.textContent = `by ${book.author}`;
        pages.textContent = `${book.pages} pages`;
        status.textContent = book.read ? "Read" : "Not read yet";

        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(pages);
        card.appendChild(status);

        // Remove button
        const removeBtn = document.createElement("button");

        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-btn");

        removeBtn.addEventListener("click", () => {

            const index = myLibrary.findIndex(function(currentBook) {
                return currentBook.id === book.id;
            });

            myLibrary.splice(index, 1);

            displayBooks();

        });

        card.appendChild(removeBtn);

        // Toggle Read button
        const toggleBtn = document.createElement("button");

        toggleBtn.textContent = "Toggle Read";
        toggleBtn.classList.add("toggle-btn");

        toggleBtn.addEventListener("click", () => {

            book.toggleRead();

            displayBooks();

        });

        card.appendChild(toggleBtn);

        libraryDiv.appendChild(card);
    });
}

displayBooks();

// Dialog functionality

const dialog = document.getElementById("book-dialog");
const form = document.getElementById("book-form");

const newBookBtn = document.getElementById("new-book-btn");
const cancelBtn = document.getElementById("cancel-btn");

newBookBtn.addEventListener("click", () => {
    dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
    dialog.close();
});

// Form submission

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = Number(document.getElementById("pages").value);
    const read = document.getElementById("read").checked;

    addBookToLibrary(title, author, pages, read);

    displayBooks();

    form.reset();

    dialog.close();

});
