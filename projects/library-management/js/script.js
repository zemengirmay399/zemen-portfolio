// GET HTML ELEMENTS

const bookForm = document.getElementById("bookForm");
const bookTitle = document.getElementById("bookTitle");
const author = document.getElementById("author");
const category = document.getElementById("category");
const bookList = document.getElementById("bookList");
const searchBook = document.getElementById("searchBook");
const emptyMessage = document.getElementById("emptyMessage");

// STORE BOOKS

let books = [];

// DISPLAY BOOKS

function displayBooks(bookArray) {

    bookList.innerHTML = "";

    if (bookArray.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    bookArray.forEach(function(book) {

        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = book.title;

        const authorCell = document.createElement("td");
        authorCell.textContent = book.author;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = book.category;

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "btn btn-danger btn-sm";

        deleteButton.addEventListener("click", function() {
            deleteBook(book.id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(titleCell);
        row.appendChild(authorCell);
        row.appendChild(categoryCell);
        row.appendChild(actionCell);

        bookList.appendChild(row);

    });
}

// ADD A NEW BOOK

bookForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newBook = {
        id: Date.now(),
        title: bookTitle.value.trim(),
        author: author.value.trim(),
        category: category.value
    };

    books.push(newBook);

    displayBooks(books);

    bookForm.reset();

});

// DELETE A BOOK

function deleteBook(bookId) {

    books = books.filter(function(book) {
        return book.id !== bookId;
    });

    displayBooks(books);

}

// SEARCH BOOKS

searchBook.addEventListener("input", function() {

    const searchValue = searchBook.value.toLowerCase();

    const filteredBooks = books.filter(function(book) {

        return book.title.toLowerCase().includes(searchValue) ||
               book.author.toLowerCase().includes(searchValue);

    });

    displayBooks(filteredBooks);

});

// INITIAL DISPLAY

displayBooks(books);