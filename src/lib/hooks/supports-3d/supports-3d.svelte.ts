import { prefersReducedMotion } from "svelte/motion";

let canvas = $state<HTMLCanvasElement | null>(null);

export class Supports3D {
    current: boolean;

    constructor() {
        this.current = $derived(!prefersReducedMotion.current && this.supportsWebGL() && !this.isMobileDevice() && !this.isLowEndDevice());
    }

    supportsWebGL() {
            if(typeof document === 'undefined') return false;
            if(!canvas) canvas = document.createElement('canvas');
        
            return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    }

    isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
        );
    }

    isLowEndDevice() {
        return navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    }
}



