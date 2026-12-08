<script lang="ts">
let contents = $state()
let duedate = $state()
let category = $state()
let done = $state(false)
</script>

<input bind:value={done} type="checkbox">
<div>{contents}</div>
<div>{duedate}</div>
<div>{category}</div>


<style>

</style>