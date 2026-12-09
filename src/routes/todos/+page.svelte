<script lang="ts">
	import ToDoItem from '../../lib/ToDoItem.svelte';
    let {data} = $props()
    const {todos} = data
    let contents=$state()
    let duedate=$state()
    let category=$state()
    // async function add() {
    //     const result = await fetch(`/todos}`, {
    //         method: "PATCH",
    //         headers: {"Content-Type": "application.json"},
    //         body: JSON.stringify({formData:{contents, duedate, category, id:crypto.randomUUID}})
    //     })
        
    // }

</script>

<h2>Add new</h2>
<form method="POST" action="?/add">
    <textarea bind:value={contents} name="contents"></textarea>
    <div>Category
    <input bind:value={category} type=text name='category'>
    </div>
    <div>
    Due date
    <input bind:value={duedate} type="date" name="duedate">
    </div>
    <button>Add</button>
</form>

{#if todos.length == 0}
    <div>Nothing to do yet.</div>
{:else}
<ul>
    {#each todos as todo (todo._id)}
    <li><a href="/todo/{todo._id['$oid']}">
        <ToDoItem contents={todo.contents} duedate={todo.duedate} category={todo.category}/>
    </a></li>        
    {/each}
</ul>

{/if}