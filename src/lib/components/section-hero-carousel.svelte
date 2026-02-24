<script lang="ts">
	import * as Carousel from "$lib/components/ui/carousel/index.js";
	import * as Card from "$lib/components/ui/card/index.js";

	import LandingImage01 from '$lib/assets/AdobeStock_584171631.jpeg';
	import LandingImage02 from '$lib/assets/AdobeStock_637506025.jpeg';
	
	import { cn } from '$lib/utils';

	interface Props {
		class?: string;
	}

	const images = [LandingImage01, LandingImage02];

	let {
		class: className
	}: Props = $props();
</script>

<Carousel.Root class={cn('absolute h-full w-full overflow-hidden', className)}>
  <Carousel.Content>
    {#each images as src, i (src)}
      <Carousel.Item>
		<img {src} alt="Landing page image {i+1}">
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Previous class="absolute bottom-0 left-0 m-8" />
  <Carousel.Next class="absolute bottom-0 right-0 m-8" />
</Carousel.Root>

