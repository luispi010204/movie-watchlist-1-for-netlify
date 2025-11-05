import db from "$lib/db.js"


export async function load( {params} ) {
  return {
    movie: await db.getMovie(params.movie_id),
  };
}

export const actions = {
  update: async ({ request }) => {
    const data = await request.formData();
    //console.log(data);
    let movie = {
      _id: data.get("_id"),
      year: data.get("year"),
      length: data.get("length"),
      actors: data.get("actors"),
    };
    await db.updateMovie(movie);
    return { success: true };
  },
   addToWatchlist: async (request) => {
     console.log("addToWatchlist")
     let id = formData.get("id");

     let formData = await request.formData();
      await db.updateMovie({
      _id:id,
      watchlist: true,
     })
  },
 removeFromWatchlist: async (request) => {
     console.log("removeFromWatchlist")
     await db.updateMovie({
      _id:id,
      watchlist: false,
     })
  },
};

/*
export const actions = {
  addToWatchlist: async (request) => {
     console.log("addToWatchlist")
     let id = formData.get("id");

     let formData = await request.formData();
      await db.updateMovie({
      _id:id,
      watchlist: true,
     })
  },
 removeFromWatchlist: async (request) => {
     console.log("removeFromWatchlist")
     await db.updateMovie({
      _id:id,
      watchlist: false,
     })
  },
};*/
