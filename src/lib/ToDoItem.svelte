<script lang="ts">
let {contents, duedate, category, _id} = $props()
let done = $state(false)
</script>


<a href="/todo/{_id['$oid']}"><div>{contents}</div></a>
<div>Due: {duedate}</div>
<div>Category: {category}</div>


<style>

</style>