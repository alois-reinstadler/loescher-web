<script lang="ts"> 
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import { Button, buttonVariants } from '$lib/components/ui/button';

    import FontIcon from "@lucide/svelte/icons/book-type";
    import SerifIcon from "@lucide/svelte/icons/signature";


    const fontOptions = [
        {
            label: 'Geist',
            class: 'font-sans'
        },
        {
            label: 'Montserrat',
            class: 'font-montserrat'
        },
        {
            label: 'Raleway',
            class: "font-raleway"
        },
    ] as const;

    type FontOption = (typeof fontOptions)[number]['label'];

    let currentFont = $state<FontOption>('Geist');
    let isSerif = $state(false);

    $effect(() => {
        fontOptions.forEach(({ label, class: className }) => {
            console.log({ label, className })

            if(label === currentFont)
                document.body.classList.add(className);
            else
                document.body.classList.remove(className);
        })
    });

    $effect(() => {
            if(isSerif)
                document.body.classList.add("font-noto-serif");
            else
                document.body.classList.remove("font-noto-serif");
    })

    function toggleSerif() {
        isSerif = !isSerif
    }
</script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger class={buttonVariants({ variant: 'outline', size: 'icon', class:"cursor-pointer" })}>
        <FontIcon class="h-[1.2rem] w-[1.2rem]" />
        <span class="sr-only">Switch language</span>
    </DropdownMenu.Trigger>

    <DropdownMenu.Content align="end" preventScroll={false}>
        {#each fontOptions as { label } (label)}
            <DropdownMenu.Item>
                {#snippet child({ props }: any)}
                    <Button
                        {...props}
                        variant="ghost"
                        onclick={() => {
                            currentFont = label;
                        }}
                    >
                        {label}
                    </Button>
                {/snippet}
            </DropdownMenu.Item>
        {/each}
    </DropdownMenu.Content>
</DropdownMenu.Root>

<Button onclick={toggleSerif} variant="outline" size="icon" class="cursor-pointer relative">
 <SerifIcon
  class="h-[1.2rem] w-[1.2rem]"
 />

    <span class="w-full h-[2px] absolute bg-red-500 rotate-135" class:opacity-0={isSerif}></span>
    <span class="sr-only">Toggle theme</span>
</Button>




<style>
    :global(.font-montserrat) {
        font-family: "Montserrat", sans-serif;
        font-optical-sizing: auto;
    }

    :global(.font-raleway) {
        font-family: "Raleway", sans-serif;
        font-optical-sizing: auto;
    }

    :global(.font-noto-serif h1, .font-noto-serif h2, .font-noto-serif h3, .font-noto-serif h4, .font-noto-serif h5, .font-noto-serif h6) {
        font-family: "Noto Serif Display", serif;
        font-optical-sizing: auto;
        font-variation-settings: "wdth" 100;
    }
</style>