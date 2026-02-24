<script lang="ts">
	import { Canvas } from '@threlte/core';
	import { cn } from '$lib/utils';

	import Silk from './section-hero-silk.svelte';

	interface Props {
		speed?: number;
		scale?: number;
		color?: string;
		noiseIntensity?: number;
		rotation?: number;
		class?: string;
	}

	let {
		speed = 5,
		scale = 1,
		color = '#7B7481',
		noiseIntensity = 1.5,
		rotation = 0,
		class: className
	}: Props = $props();
</script>

<div class={cn('absolute h-full w-full', className)}>
	<Canvas>
		<Silk {speed} {scale} {color} {noiseIntensity} {rotation} />
	</Canvas>
</div>
