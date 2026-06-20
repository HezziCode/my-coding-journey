'use client';

import { useState, useEffect } from 'react';

interface Review {
  productId: string; // ID to identify the product
  text: string;      // Review text
}

export default function ProductReviews({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]); // List of reviews
  const [newReview, setNewReview] = useState('');       // New review text

  // Load reviews for this product from local storage
  useEffect(() => {
    const savedReviews = JSON.parse(localStorage.getItem('productReviews') || '[]');
    const productReviews = savedReviews.filter((review: Review) => review.productId === productId);
    setReviews(productReviews);
  }, [productId]);

  // Save reviews to local storage whenever they change
  useEffect(() => {
    const allReviews = JSON.parse(localStorage.getItem('productReviews') || '[]');
    const updatedReviews = [...allReviews.filter((r: Review) => r.productId !== productId), ...reviews];
    localStorage.setItem('productReviews', JSON.stringify(updatedReviews));
  }, [reviews, productId]);

  // Add a new review for this product
  const handleAddReview = () => {
    if (newReview.trim() === '') return; // Ignore empty reviews
    setReviews([...reviews, { productId, text: newReview }]); // Add review
    setNewReview(''); // Clear input
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Product Reviews</h1>

      {/* Add New Review */}
      <textarea
        placeholder="Write your review here..."
        value={newReview}
        onChange={(e) => setNewReview(e.target.value)}
        style={{
          width: '100%',
          height: '80px',
          marginBottom: '10px',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '5px',
        }}
      ></textarea>

      <button
        onClick={handleAddReview}
        style={{
          padding: '10px 20px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Submit Review
      </button>

      {/* Display Reviews */}
      <div style={{ marginTop: '20px' }}>
        <h2>All Reviews for This Product</h2>
        {reviews.length === 0 ? (
          <p>No reviews yet. Be the first to write one!</p>
        ) : (
          reviews.map((review, index) => (
            <div
              key={index}
              style={{
                background: 'white',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                marginBottom: '10px',
              }}
            >
              {review.text}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
