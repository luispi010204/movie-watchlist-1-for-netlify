<script>
  import MovieCard from "$lib/components/MovieCard.svelte";
  let { data } = $props()

  let filterByWatchlist = $state(true);

  let movies = $derived.by( () => {
    if (filterByWatchlist) {
      return data.movies.filter(m => m.watchlist);
    }
      return data.movies;
    
  });
  
</script>

<p><i>Daten und Bilder generiert mit ChatGPT und DALL-E</i></p>
<a href="/movies/create">Add New Movie</a>
<div class="form-check">
  <input bind:checked={filterByWatchlist} class="" type="checkbox">
  <label class="form-check-label" for="filter">Show lony movies on watchlist</label> TODO
</div>
<div class="row">
  {#each data.movies as movie}
    <div class="col-sm-6 col-md-4 col-lg-3 mb-2 gx-2">
      <MovieCard movie={movie}></MovieCard>

    </div>
  {/each}
</div>
