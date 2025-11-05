<script>
let { data, form } = $props();
</script>


<a href="/movies">Back</a>
<h1>{data.movie.title}</h1>

<div>
  <img class="img-fluid" src={data.movie.poster} alt="" width="200"/>
  <p>year: {data.movie.year}</p>
  <p>length: {data.movie.length} </p>
  Cast:
 <ul>
    {data.movie.actors}
 </ul>

</div>