<script lang="ts">
    let {data} = $props()
    const {todo} = data    

</script>

<div>{todo.contents} {todo.duedate} {todo.category}</div>

<form method="POST" action="?/check">
    <button disabled={todo.done}>Mark Complete</button>
</form>

<a href="/todos">To do</a>