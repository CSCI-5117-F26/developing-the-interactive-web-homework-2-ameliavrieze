<script lang="ts">
	import LogOut from '#lib/LogOut.svelte';

    let {data} = $props()
    const {todo} = data    
    let editing = $state(false)
    function edit(){
        editing = true
    }
    function save() {
        editing = false
    }

</script>

{#if editing}
<form method="POST" action="?/edit">
<textarea bind:value={todo.contents} name="contents"></textarea>
<button onclick={save}>Save</button>
</form>
{:else}

<div>{todo.contents} {todo.duedate} {todo.category}</div>

<button onclick={edit}>Edit</button>
{/if}

<form method="POST" action="?/check">
    <button disabled={todo.done}>Mark Complete</button>
</form>

<a href="/todos">To do</a>

<div>
<LogOut/>
</div>