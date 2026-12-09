<script>
	import { page } from '$app/state';
    import { goto } from '$app/navigation';
    $effect(() => {
		if (page.status === 404) {
			goto('/404', { replaceState: true });
		}
	});
</script>
