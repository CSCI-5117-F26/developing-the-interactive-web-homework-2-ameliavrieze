<script lang="ts">
let {contents, duedate, category} = $props()
let done = $state(false)
</script>

<!-- <input bind:value={done} type="checkbox"> -->
<div>{contents}</div>
<div>Due: {duedate}</div>
<div>Category: {category}</div>


<style>

</style>