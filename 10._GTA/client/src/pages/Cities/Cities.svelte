<script>
    import { onMount } from "svelte";

    import { fetchGet } from "../../util/fetch.js";

    let cities = $state([]);

    console.log(import.meta.env.VITE_BASE_URL);

    onMount(async () => {
        /* const result = await fetchGet("/api/cities")
        cities = result.data; */

        // ONE-LINER af det ovenover
        cities = (await fetchGet("/api/cities")).data
    });
</script>


<h1>Cities</h1>


{#each cities as city}
    <h4>{city}</h4>
{/each}