// Sample movies data
const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "sci-fi",
    rating: 4.8,
    image: "./image1.jfif"
  },  {
    id: 2,
    title: "The Dark Knight",
    genre: "action",
    rating: 4.9,
    image: "./image2.jfif"
  },
  {
    id: 3,
    title: "Forrest Gump",
    genre: "drama",
    rating: 4.7,
    image: "./image3.jfif"
  },
  {
    id: 4,
    title: "The Hangover",
    genre: "comedy",
    rating: 4.1,
    image: "./image4.jfif"
  },
  {
    id: 5,
    title: "Interstellar",
    genre: "sci-fi",
    rating: 4.6,
    image: "./image5.jfif"
  },
  {
    id: 6,
    title: "Gladiator",
    genre: "action",
    rating: 4.5,
    image: "./image6.jfif"
  }
];

// Render movies in the list container, optionally filtered by genre
function renderMovies(filterGenre = 'all') {
  const container = document.getElementById('movie-list');
  container.innerHTML = '';

  let filteredMovies = movies;
  if (filterGenre !== 'all') {
    filteredMovies = movies.filter(movie => movie.genre === filterGenre);
  }

  filteredMovies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';

    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}" />
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>Genre: ${capitalize(movie.genre)}</p>
        <p>Rating: ${renderStars(movie.rating)}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

// Capitalize first letter helper
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Render stars based on rating (out of 5)
function renderStars(rating) {
  let stars = '';
  const fullStars = Math.floor(rating);
  const halfStar = rating - fullStars >= 0.5;

  for(let i = 1; i <= 5; i++) {
    if(i <= fullStars) {
      stars += '★';
    } else if (i === fullStars + 1 && halfStar) {
      stars += '☆'; // half star - we don't have a half star so use empty star
    } else {
      stars += '☆';
    }
  }
  return stars;
}

// Filter movies by genre select dropdown
function filterMovies() {
  const genre = document.getElementById('genre-filter').value;
  renderMovies(genre);
}

// Navigation: show only one section at a time
function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });

  document.getElementById(sectionId).classList.add('active');

  // Highlight nav link
  document.querySelectorAll('nav a').forEach(a => {
    a.classList.remove('active');
  });
  document.querySelector(`nav a[onclick="showSection('${sectionId}')"]`).classList.add('active');

  // Render movies for home or top rated sections when shown
  if(sectionId === 'home') {
    renderMovies();
  }
  if(sectionId === 'toprated') {
    renderTopRated();
  }
}

// Review form rating stars
let selectedRating = 0;

function setRating(value) {
  selectedRating = value;
  const stars = document.querySelectorAll('#star-rating span');
  stars.forEach(star => {
    star.classList.toggle('selected', Number(star.dataset.value) <= value);
  });
}

// Submit review form
function submitReview(e) {
  e.preventDefault();

  const title = document.getElementById('movie-title').value.trim();
  const review = document.getElementById('review-text').value.trim();

  if(selectedRating === 0) {
    alert('Please select a rating.');
    return;
  }

  // For demo, just show a success message and reset form
  const response = document.getElementById('review-response');
  response.textContent = `Thank you for reviewing "${title}" with a rating of ${selectedRating} stars!`;

  e.target.reset();
  selectedRating = 0;
  document.querySelectorAll('#star-rating span').forEach(star => star.classList.remove('selected'));
}

// Show top rated movies (rating >= 4.7)
function renderTopRated() {
  const container = document.getElementById('top-rated-list');
  container.innerHTML = '';

  const topRated = movies.filter(m => m.rating >= 4.7);

  topRated.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';

    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}" />
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>Genre: ${capitalize(movie.genre)}</p>
        <p>Rating: ${renderStars(movie.rating)}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

// Initial render
renderMovies();
showSection('home');




// submit review
let currentRating = 0;

function setRating(value) {
  currentRating = value;
  const stars = document.querySelectorAll('#star-rating span');
  stars.forEach((star, index) => {
    star.textContent = index < value ? '★' : '☆';
  });
}

function submitReview(event) {
  event.preventDefault();
  
  const title = document.getElementById('movie-title').value;
  const review = document.getElementById('review-text').value;

  fetch('http://localhost:3000/submit-review', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ title, review, rating: currentRating })
  })
  .then(res => res.json())
  .then(data => {
    document.getElementById('review-response').textContent = data.message;
    document.getElementById('reviewForm').reset();
    setRating(0); // Reset stars
  })
  .catch(err => {
    console.error('Error submitting review:', err);
  });
}
