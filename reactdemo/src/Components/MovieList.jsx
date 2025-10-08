// export default function MovieList() {
//     // collection of objects representing movies
// const movies = [
// {
// id: 1, // items in data collections need unique IDs
// title: "The Shawshank Redemption",
// year: 1994,
// synopsis: "Two imprisoned men find redemption.",
// },
// {
// id: 2, // unique ID
// title: "The Dark Knight",
// year: 2008,
// synopsis: "Batman fights the menace known as the Joker.",
// },
// {
// id: 3, // unique ID
// title: "Interstellar",
// year: 2014,
// synopsis: "Explorers travel through a wormhole in space.",
// },
// ];
// { 
// title: "Transformer",
// year: 2008,
// synopsis: "Explorers travel through a wormhole in space",
// },
// ];

import Movie from "./Movie";

// return (
//     <div className="MovieList componentBox ">
//         <ul>
//             {movies.map((movie) => (
//                 <li>{movie.title} {movie.year}</li>
                
//         </ul>
//     </div>

export default function MoviesList() {
  // collection of objects representing movies
  const movies = [
    {
        id: 1, // items in data collections need unique IDs
      title: "The Shawshank Redemption",
      year: 1994,
      synopsis: "Two imprisoned men find redemption.",
    },
    {
        id: 2, // unique ID
      title: "The Dark Knight",
      year: 2008,
      synopsis: "Batman fights the menace known as the Joker.",
    },
    {
        id: 3, // unique ID
      title: "Interstellar",
      year: 2014,
      synopsis: "Explorers travel through a wormhole in space.",
    },
    {
        id: 4, // unique ID
      title: "Transformer",
      year: 2008,
      synopsis: "Explorers travel through a wormhole in space.",
    },
  ];
  return (
    <div className="MoviesList componentBox">
      <ul>
        {movies.map((movie) => (
            <Movie key={movie.id} {...movie}>  </Movie>
        ))}
      </ul>
    </div>
  );
}