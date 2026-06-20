import streamlit as st
import mysql.connector
import pandas as pd

# Database Connection
def connect_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="@Huzaifa200gtr",
        database="codewithhezzi"
    )

# Function to Add Book
def add_book(title, author, genre, year, quantity):
    conn = connect_db()
    cursor = conn.cursor()
    sql = "INSERT INTO books (title, author, genre, year, quantity) VALUES (%s, %s, %s, %s, %s)"
    values = (title, author, genre, year, quantity)
    cursor.execute(sql, values)
    conn.commit()
    cursor.close()
    conn.close()
    st.success("✅ Book added successfully!")

# Function to Get Books (All/Search)
def get_books(search_query=""):
    conn = connect_db()
    cursor = conn.cursor()
    if search_query:
        cursor.execute("SELECT * FROM books WHERE title LIKE %s OR author LIKE %s OR genre LIKE %s",
                       (f"%{search_query}%", f"%{search_query}%", f"%{search_query}%"))
    else:
        cursor.execute("SELECT * FROM books")
    books = cursor.fetchall()
    cursor.close()
    conn.close()
    return books

# Function to Remove a Book
def remove_book(book_id):
    conn = connect_db()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM books WHERE book_id = %s", (book_id,))
    conn.commit()
    cursor.close()
    conn.close()
    st.success("❌ Book removed successfully!")

# Main App
def main():
    st.title("📚 Library Management System")

    menu = ["Add a new book", "View/Search books", "Remove a book"]
    choice = st.sidebar.selectbox("📌 Menu", menu)

    if choice == "Add a new book":
        st.subheader("📖 Add a New Book")
        title = st.text_input("📌 Enter the book title")
        author = st.text_input("✍️ Enter the author's name")
        genre = st.text_input("🏷️ Enter the genre of the book")
        year = st.number_input("📆 Enter the year of publication", min_value=0, max_value=9999, step=1)
        quantity = st.number_input("📦 Enter the quantity of the book", min_value=0, step=1)

        if st.button("➕ Add Book"):
            add_book(title, author, genre, year, quantity)

    elif choice == "View/Search books":
        st.subheader("📚 Books in the Library")
        search_query = st.text_input("🔍 Search by Title, Author, or Genre")
        books = get_books(search_query)

        if books:
            df = pd.DataFrame(books, columns=["ID", "Title", "Author", "Genre", "Year", "Quantity"])
            st.dataframe(df)  # Show in table format
        else:
            st.warning("⚠️ No books found.")

    elif choice == "Remove a book":
        st.subheader("❌ Remove a Book")
        books = get_books()
        book_options = {f"{book[1]} (ID: {book[0]})": book[0] for book in books}

        if books:
            selected_book = st.selectbox("📌 Select Book to Remove", list(book_options.keys()))
            if st.button("❌ Remove Book"):
                remove_book(book_options[selected_book])
        else:
            st.warning("⚠️ No books available to remove.")

# Run the App
if __name__ == "__main__":
    main()
