<script lang="ts">
    import { goto} from "$app/navigation";
    import { authClient } from "./auth.client";

    async function handleLogout() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: async () => {
                    await goto("/", { invalidateAll: true });
                },
            },
        });
    }
</script>

<button onclick={handleLogout}>
  Log Out
</button>