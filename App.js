import React, { useState } from 'react';


const App = () => {
  const [currentScreen, setCurrentScreen] = useState('form');
  const [bookData, setBookData] = useState({});

  
  const navigateToConfirmation = (data) => {
    setBookData(data);
    setCurrentScreen('confirmation');
  };

  
  const goBackToForm = () => {
    setCurrentScreen('form');
  };

  
  const renderScreen = () => {
    switch (currentScreen) {
      case 'form':
        return <BookFormScreen navigateToConfirmation={navigateToConfirmation} />;
      case 'confirmation':
        return <ConfirmationScreen bookData={bookData} goBack={goBackToForm} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      {renderScreen()}
    </div>
  );
};

// Book Form Screen Component
const BookFormScreen = ({ navigateToConfirmation }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      title,
      author,
      isbn,
      publishedDate,
      genre,
    };
    navigateToConfirmation(data);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Add New Book Record</h2>
      
      <input
        type="text"
        className="w-full px-4 py-3 mb-4 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
      <input
        type="text"
        className="w-full px-4 py-3 mb-4 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <input
        type="text"
        className="w-full px-4 py-3 mb-4 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="ISBN"
        value={isbn}
        onChange={(e) => setIsbn(e.target.value)}
      />

      <input
        type="date"
        className="w-full px-4 py-3 mb-4 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Published Date"
        value={publishedDate}
        onChange={(e) => setPublishedDate(e.target.value)}
      />

      <input
        type="text"
        className="w-full px-4 py-3 mb-6 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      
      <button
        type="submit"
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md transition-colors duration-200"
      >
        Submit
      </button>
    </form>
  );
};

// Confirmation Screen Component
const ConfirmationScreen = ({ bookData, goBack }) => {
  return (
    <div className="w-full max-w-sm p-6 bg-white rounded-xl shadow-lg text-center">
      <h2 className="text-3xl font-bold text-green-700 mb-2">Submission Successful! 🎉</h2>
      <p className="text-gray-600 mb-6">Review the details below.</p>
      
      <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
        <p className="text-gray-800 mb-2">
          <span className="font-semibold text-gray-900">Title:</span> {bookData.title}
        </p>
        <p className="text-gray-800 mb-2">
          <span className="font-semibold text-gray-900">Author:</span> {bookData.author}
        </p>
        <p className="text-gray-800 mb-2">
          <span className="font-semibold text-gray-900">ISBN:</span> {bookData.isbn}
        </p>
        <p className="text-gray-800 mb-2">
          <span className="font-semibold text-gray-900">Published Date:</span> {bookData.publishedDate}
        </p>
        <p className="text-gray-800">
          <span className="font-semibold text-gray-900">Genre:</span> {bookData.genre}
        </p>
      </div>
      
      <button
        onClick={goBack}
        className="w-full py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold rounded-lg shadow-md transition-colors duration-200"
      >
        Go Back
      </button>
    </div>
  );
};

export default App;
