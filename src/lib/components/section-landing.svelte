<script lang="ts">
	import { Supports3D } from '$lib/hooks/supports-3d';
	import { useTranslations } from '$lib/hooks/i18n';
	import { Button } from '$lib/components/ui/button';
	import Section from '$lib/components/section.svelte';
	import { mode } from 'mode-watcher';

	import HeroCarousel from './section-hero-carousel.svelte';

	import * as Carousel from "$lib/components/ui/carousel/index.js";
	import * as Card from "$lib/components/ui/card/index.js";
    
    
	import LandingImage01 from '$lib/assets/AdobeStock_584171631.jpeg';
	import LandingImage02 from '$lib/assets/AdobeStock_637506025.jpeg';
    import LandingImage03 from '$lib/assets/c3eef1f1-788f-4b53-ba61-3aaa12b7928d.png';
    
    import type { CarouselAPI } from "$lib/components/ui/carousel/context.js";
	import { cn } from '$lib/utils';

	const { t } = useTranslations();

    const heroImages: HeroItem[] = [
        {
            src: LandingImage01,
            mode: 'dark'
        },
        {
            src: LandingImage02,
            mode: 'light'
        },
        {
            src: LandingImage03,
            mode: 'dark',
        }
    ];

    type HeroItem = {
        src: string;
        mode: 'dark' | 'light'
        class?: string;
    }

    let api = $state<CarouselAPI>();
    let proxyApi = $state<CarouselAPI>();
    
    const count = $derived(api ? api.scrollSnapList().length : 0);
    
    let current = $state(0);
    let currentMode = $derived(heroImages[current].mode);
    let modeClasses = $derived(currentMode === 'dark' ? 'text-white' : 'text-black');

    $effect(() => {
        let interval = setInterval(() => {
            api?.scrollNext()
        }, 10*1000);

        return () => {
            if(interval)
            clearInterval(interval);
        }
    })

    $effect(() => {
        if (api) {
            current = api.selectedScrollSnap();

            api.on("select", () => {
                current = api!.selectedScrollSnap();
            });
        }
    });
</script>

<Section id="home" class={cn("relative grid h-dvh w-full place-items-center overflow-hidden transition-colors duration-250 border-b", modeClasses)}>
    <Carousel.Root class="absolute h-full w-full overflow-hidden" setApi={(emblaApi) => (api = emblaApi)} opts={{ loop: true }}>
        <Carousel.Content>
            {#each heroImages as {src, class: className}, i (src)}
            <Carousel.Item>
                <img {src} alt="Landing page image {i+1}" class={cn('w-full bg-cover',  className)}>
            </Carousel.Item>
            {/each}
        </Carousel.Content>
    </Carousel.Root>

	<div class="relative">
		<div class="mx-auto max-w-7xl px-6">
			<div class="text-center sm:mx-auto lg:mt-0 lg:mr-auto">
				<h1 class="mt-8 text-6xl font-bold text-balance md:text-7xl lg:mt-16 xl:text-[5.25rem]">
					{t('hero_title')}
				</h1>
				<p class="mx-auto mt-8 max-w-2xl text-lg text-balance">
					{t('hero_description')}
				</p>
				<div class="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row">
					<div
						class="border bg-foreground/10 p-0.5"
						style="border-radius: calc(0.5rem + 0.125rem + 4px);"
					>
						<Button href="/#contact" size="lg" class="rounded-xl px-5 text-base">
							<span class="text-nowrap">{t('hero_button_text')}</span>
						</Button>
					</div>
                    <div class="py-2 text-center text-sm">
                            Slide {current + 1} of {count}; Mode: {currentMode}
                    </div>
				</div>
			</div>
		</div>
	</div>

    <Carousel.Root class="absolute bottom-0 left-0 max-w-xs m-8 cursor-grab active:cursor-grabbing" setApi={(emblaApi) => (proxyApi = emblaApi)} opts={{ loop: true }}>
        <Carousel.Content>
            {#each heroImages as {src, class: className}, i (src)}
            <Carousel.Item>
                <Card.Root class="bg-background/60 backdrop-blur-sm aspect-video p-0 overflow-hidden">
                    <Card.Content class="flex items-center justify-center p-0" >
                        <img {src} alt="Landing page image {i+1}" class={cn('w-full bg-cover',  className)}>
                    </Card.Content>
                </Card.Root>
            </Carousel.Item>
            {/each}
        </Carousel.Content>
    </Carousel.Root>


</Section>

<div class="w-full">
    <Carousel.Root class="w-full container mx-auto my-6" opts={{ loop: true }}>
        <Carousel.Content class="-m-1">
            {#each heroImages as {src, class: className}, i (src)}
                <Carousel.Item class="ps-1 md:basis-1/2 lg:basis-1/3">
                    <div class="p-1">
                    <Card.Root class="p-0 overflow-hidden aspect-video">
                        <Card.Content class="flex items-center justify-center p-0">
                            <img {src} alt="Landing page image {i+1}" class={cn('w-full bg-cover',  className)}>
                        </Card.Content>
                    </Card.Root>
                    </div>
                </Carousel.Item>
            {/each}
        </Carousel.Content>
    <Carousel.Previous />
    <Carousel.Next />
    </Carousel.Root>
</div>