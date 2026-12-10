<script setup lang="ts">
import type { MascotSize, MascotState } from './mascot';

/**
 * O cubo do logo como assistente. É decorativo: o texto ao lado sempre diz o mesmo que o estado.
 * O movimento só roda com motion-safe, para respeitar "reduzir movimento" do sistema.
 */
const { state = 'calm', size = 'md' } = defineProps<{
    state?: MascotState;
    size?: MascotSize;
}>();

const sizes: Record<MascotSize, string> = { sm: 'size-8', md: 'size-12', lg: 'size-24' };
const body = () => (state === 'alert' ? '#F59E0B' : '#339989');
const eye = () => (state === 'alert' ? '#FCD34D' : '#7DE2D1');
</script>

<template>
    <svg
        viewBox="0 0 54 54"
        aria-hidden="true"
        :class="[
            sizes[size],
            'shrink-0',
            state === 'calm' || state === 'happy' ? 'motion-safe:animate-q-bob' : '',
            state === 'alert' ? 'motion-safe:animate-q-shake' : '',
        ]"
    >
        <!-- Q tail, tucked behind the cube -->
        <path d="M38 38 L50 50" stroke="#0F4D44" stroke-width="7" stroke-linecap="round" />

        <!-- Cube body -->
        <rect x="2.5" y="2.5" width="45" height="45" rx="12.5" :fill="body()" />
        <path
            d="M15 5 H33 C41 5 47 11 47 19 V22 C43 13 35 9 24 9 C20 9 17 8 15 5 Z"
            fill="#B8F4EA"
            opacity="0.3"
        />

        <rect
            v-if="state === 'working'"
            x="1"
            y="1"
            width="48"
            height="48"
            rx="14"
            fill="none"
            stroke="#7DE2D1"
            stroke-width="2.5"
            stroke-dasharray="10 38"
            class="origin-center motion-safe:animate-q-spin"
        />

        <!-- Face -->
        <rect x="12" y="13" width="30" height="30" rx="9" fill="#131515" />

        <g v-if="state === 'happy'" stroke="#7DE2D1" stroke-width="2.4" fill="none" stroke-linecap="round">
            <path d="M19 26 q3 -4 6 0" />
            <path d="M29 26 q3 -4 6 0" />
            <path d="M23 33 q4 4 8 0" />
        </g>
        <g v-else-if="state === 'calm' || state === 'working'" class="origin-center [transform-box:fill-box] motion-safe:animate-q-blink">
            <ellipse cx="22" cy="27" rx="2.8" ry="3.4" :fill="eye()" />
            <ellipse cx="32" cy="27" rx="2.8" ry="3.4" :fill="eye()" />
            <path d="M23 33 q4 4 8 0" stroke="#7DE2D1" stroke-width="2.2" fill="none" stroke-linecap="round" />
        </g>
        <g v-else class="origin-center [transform-box:fill-box] motion-safe:animate-q-blink">
            <path d="M18 25 l7 3 l-7 1z" :fill="eye()" />
            <path d="M36 25 l-7 3 l7 1z" :fill="eye()" />
            <path d="M23 35 h8" stroke="#FCD34D" stroke-width="2.2" fill="none" stroke-linecap="round" />
        </g>
    </svg>
</template>
