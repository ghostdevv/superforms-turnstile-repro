<script>
	import { page } from '$app/state';
	import 'ghostsui';

	const { children } = $props();
</script>

<main>
	<section>
		<ul>
			<li>
				<a
					href="/client-schema"
					class:active={page.url.pathname.startsWith(
						'/client-schema',
					)}
				>
					/client-schema - both server and client has the schema
				</a>
			</li>

			<li>
				<a
					href="/server-only-schema"
					class:active={page.url.pathname.startsWith(
						'/server-only-schema',
					)}
				>
					/server-only-schema - only server has the schema
				</a>
			</li>
		</ul>

		<hr />
	</section>

	{@render children()}
</main>

<style>
	main {
		padding: 8px 16px;

		a:not(.active):not(:hover) {
			color: var(--text);
		}
	}
</style>
