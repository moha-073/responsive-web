
const fetchDataAlternative = async () => {
  const movieInputEl = document.getElementById("movieSearch");
  const resultsDiv = document.getElementById("results");

  const movieInput = movieInputEl.value.trim();

  if (movieInput === "") {
    alert("Please enter a movie name");
    return;
  }

  try {
    const res = await fetch(`https://www.omdbapi.com/?i=tt3896198&apikey=485dd52a&s=${encodeURIComponent(movieInput)}`)
  ;
  const movieData = await res.json();

  console.log(movieData);

  if(movieData.Response === "False"){
    resultsDiv.innerHTML = `
    <p class="no-results">
    ${movieData.Error}
    </p>`;
    return;
  }

  resultsDiv.innerHTML = "";
  movieData.Search.forEach(movie => {
    const movieDiv = document.createElement("div");
    movieDiv.classList.add("movie-card");

    const movieImg = document.createElement("img");

    movieImg.src = 
      movie.Poster && movie.Poster !== "N/A" 
      ? movie.Poster 
      : "images/no-image.png";
      movieImg.alt = `${movie.Title} poster`;
      movieImg.onerror = () => {
        movieImg.src = "images/no-image.png"
      }
      

    const movieTitle = document.createElement("h3");
    movieTitle.textContent = movie.Title;

    const movieYear = document.createElement("p");
    movieYear.textContent = movie.Year;

    movieDiv.append(
      movieImg,
      movieTitle,
      movieYear
    );
    
movieDiv.addEventListener("click", () => {
    openMovieModal(movie);
});
    resultsDiv.appendChild(movieDiv);
    
    
  });
  movieInputEl.value = "";

}
catch (error) {
  console.log("Error fetching movie data:", error);

  resultsDiv.innerHTML = ` <p class="no-results">
  Something went wrong. Please try again.
  </p>`;
}
};

async function openMovieModal(movie) {
    
    const modal = document.getElementById("movieModal");
    
    if (!modal){
      console.error("movieModal was not found.")
      return;
    }
    //Show MODAL FIRST
    modal.style.display = "flex";

    const modalRuntime = document.getElementById("modalRuntime");

    const modalGenre = document.getElementById("modalGenre");
    const modalDirector = document.getElementById("modalDirector");
    const modalActors = document.getElementById("modalActors");

    const modalPoster = document.getElementById("modalPoster");
    const modalTitle = document.getElementById("modalTitle");
    const modalYear = document.getElementById("modalYear");
    const modalType = document.getElementById("modalType");
    const modalPlot = document.getElementById("modalPlot");
    const trailerBtn = document.getElementById("trailerBtn");
    const trailerContainer = document.getElementById("trailerContainer");
    const trailerVideo = document.getElementById("trailerVideo");

    // Check that the modal elements exist
    
    if (!modalPoster) {
      console.error("modalPoster was not found.")
      return;
    }
    if (!trailerContainer) {
      console.error("trailerContainer was not found.")
      return;
    }
    if (!trailerVideo) {
      console.error("trailerVideo was not found.")
      return;
    }
    //Reset trailer every time a new movie is opened
    trailerContainer.style.display = "none";
    trailerVideo.src = "";

    // Show basic information immediately
    modalPoster.src =
        movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "images/no-image.png";
            modalPoster.onerror = () => {
              modalPoster.src = "images/no-image.png";
            };

            modalTitle.textContent = movie.Title;
            modalYear.textContent = movie.Year;
            modalType.textContent = movie.Type;
            modalRuntime.textContent = "";
            modalGenre.textContent = "";
            modalDirector.textContent = "";
            modalActors.textContent = "";
            
            modalPlot.textContent = "Loading movie details...";
            

            // Trailer database
            const trailers = {
              "Dune: Part Two": "U2Qp5pL3ovA",
              "The Batman": "mqqft2x_Aa4",
              "Oppenheimer": "bK6ldnjE3Y0"
              };

              //Trailer button 
              trailerBtn.onclick = () => {
          const trailerId = trailers[movie.Title];

          if (!trailerId) {
            alert("Trailer is not available for this movie.");
            return;
          }
          trailerVideo.src = `https://www.youtube.com/embed/${trailerId}`;
          trailerContainer.style.display = "block";
          trailerContainer.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        };

        // Fetch full movie details
    try {

        const response = await fetch(
            `https://www.omdbapi.com/?apikey=485dd52a&i=${movie.imdbID}&plot=full`
        );

        const movieDetails = await response.json();

        console.log(movieDetails);

        if (movieDetails.Response === "False") {
            modalPlot.textContent = "Movie details could not be loaded.";
            return;
        }
        // Plot
        modalPlot.textContent =
            movieDetails.Plot !== "N/A"
                ? movieDetails.Plot
                : "No description available.";

                //Runtime
                modalRuntime.textContent =
                      movieDetails.Runtime !== "N/A"
                      ? movieDetails.Runtime
                      : "";
                  // Genre
                  modalGenre.textContent =
                      movieDetails.Genre !== "N/A"
                          ? movieDetails.Genre
                          : "";
                  // Director
                  modalDirector.textContent =
                      movieDetails.Director !== "N/A"
                          ? `Director: ${movieDetails.Director}`
                          : "";
                  // Actors
                  modalActors.textContent =
                      movieDetails.Actors !== "N/A"
                          ? `Cast: ${movieDetails.Actors}`
                          : "";


    } catch (error) {

        console.error("Error fetching movie details:", error);

        modalPlot.textContent =
            "Unable to load movie details.";

    }
}



const btn = document.getElementById("btn");
const btnSearch = document.getElementById("btn-Search");

function displaySearch () {
  const movieSearch = document.querySelector(".movie");
  if (movieSearch.style.display === "none"){
    movieSearch.style.display = "flex";
  }else{
    movieSearch.style.display = "none";
  }

  movieSearch.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
  document.getElementById("movieSearch").focus();
};
btnSearch.addEventListener("click", displaySearch)

btn.addEventListener("click", fetchDataAlternative)

const closeModal = document.getElementById("closeModal");

closeModal.addEventListener("click", () => {

    document.getElementById("movieModal").style.display = "none";

});

const movieModal = document.getElementById("movieModal");

movieModal.addEventListener("click", (event) => {

    if (event.target === movieModal) {
        movieModal.style.display = "none";
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        movieModal.style.display = "none";
    }

});

