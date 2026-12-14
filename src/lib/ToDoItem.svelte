<script lang="ts">
let {contents, duedate, category, _id} = $props()
let done = $state(false)
</script>


<a href="/todo/{_id['$oid']}"><div>{contents}</div></a>
<div>Due: {duedate}</div>
{#if category}
<div>Category: <a href="/todos/{category}">{category}</a></div>
{/if}

<style>

</style>