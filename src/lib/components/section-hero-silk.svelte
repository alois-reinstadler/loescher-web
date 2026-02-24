<script lang="ts" module>
	import { type IUniform } from 'three';

	function hexToNormalizedRGB(hex: string): NormalizedRGB {
		const clean = hex.replace('#', '');
		const r = parseInt(clean.slice(0, 2), 16) / 255;
		const g = parseInt(clean.slice(2, 4), 16) / 255;
		const b = parseInt(clean.slice(4, 6), 16) / 255;

		return [r, g, b];
	}

	export type NormalizedRGB = [number, number, number];

	interface SilkUniforms {
		uSpeed: IUniform<number>;
		uScale: IUniform<number>;
		uNoiseIntensity: IUniform<number>;
		uColor: IUniform<Color>;
		uRotation: IUniform<number>;
		uTime: IUniform<number>;
		[uniform: string]: IUniform;
	}
</script>

<script lang="ts">
	import { T, useTask, useThrelte } from '@threlte/core';
	import { ShaderMaterial, Color } from 'three';

	// import shaders as raw strings
	import vertexShader from '$lib/assets/hero-vertex-shader.glsl?raw';
	import fragmentShader from '$lib/assets/hero-fragment-shader.glsl?raw';

	interface Props {
		speed?: number;
		scale?: number;
		color?: string;
		noiseIntensity?: number;
		rotation?: number;
	}

	let {
		speed = 5,
		scale = 1,
		color = '#7B7481',
		noiseIntensity = 1.5,
		rotation = 0
	}: Props = $props();

	// Reference to the material for animation
	let material: ShaderMaterial | undefined = $state();

	// Create uniforms object once - not reactive - we update values directly
	const uniforms: SilkUniforms = {
		// svelte-ignore state_referenced_locally
		uSpeed: { value: speed },
		// svelte-ignore state_referenced_locally
		uScale: { value: scale },
		// svelte-ignore state_referenced_locally
		uNoiseIntensity: { value: noiseIntensity },
		// svelte-ignore state_referenced_locally
		uColor: { value: new Color(...hexToNormalizedRGB(color)) },
		// svelte-ignore state_referenced_locally
		uRotation: { value: rotation },
		uTime: { value: 0 }
	};

	// Get viewport from Threlte context
	const { size } = useThrelte();

	// Calculate scale based on viewport
	const meshScale = $derived.by(() => {
		const aspect = size.current.width / size.current.height;

		const height = 12;
		const width = height * aspect;

		return [width, height, 1] as [number, number, number];
	});

	// Update uniforms when props change (update values directly, don't replace the object)
	$effect(() => {
		if (material) {
			material.uniforms.uSpeed.value = speed;
			material.uniforms.uScale.value = scale;
			material.uniforms.uNoiseIntensity.value = noiseIntensity;
			material.uniforms.uColor.value.set(...hexToNormalizedRGB(color));
			material.uniforms.uRotation.value = rotation;
		}
	});

	// Animation loop using Threlte's useTask
	useTask((delta) => {
		if (material) {
			material.uniforms.uTime.value += 0.1 * delta;
		}
	});
</script>

<T.Mesh scale={meshScale}>
	<T.PlaneGeometry args={[1, 1, 1, 1]} />
	<T.ShaderMaterial bind:ref={material} {uniforms} {vertexShader} {fragmentShader} />
</T.Mesh>
