const myLibrary=[]; 
function Book(title, author, pages, read) {
   this.id = crypto.randomUUID();
   this.title = title;
   this.author = author ; 
   this.pages = pages ; 
   this.read = read ;
}
function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}
addBookToLibrary("JavaScript", "John", 300, true);

addBookToLibrary("HTML", "David", 200, false);
addBookToLibrary("CSS", "Robert", 250, true);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);
addBookToLibrary("Atomic Habits", "James Clear", 320, false)
console.log(myLibrary);
