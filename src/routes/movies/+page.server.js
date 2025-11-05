import db from "$lib/db.js";

export async function load() {
  return {
    movies: await db.getMovies(),
  }
}

export const actions = {
    delete: async ({request}) => {
        const data = await request.formData();
        // console.log(data);
        await db.deleteArtist(data.get("id"));
    }
}