<script setup lang="ts">
import { UiCard, UiCardImageHover } from '@guebbit/vue-ui';
</script>

<template>
    <UiCardImageHover
        height="380px"
        :image="{ src: '/art/card-foil-koi.svg', alt: 'Two koi circling in a pond' }"
        animate="hover"
        scrollable
        label="About the koi"
    >
        <UiCard title="Copper and Ash">
            <p>
                The pond was dug in the winter of 1911, by hand, by the gardener and his two sons.
                It is not deep: a tall man could stand in the middle and keep his hat dry.
            </p>
            <p>
                The koi came nine years later, forty of them in wooden tubs, on the night train. The
                two you see are the last of that line. They are called Copper and Ash, and nobody
                remembers which is which.
            </p>
            <p>
                They eat from April to October. When the water falls under ten degrees they sink to
                the bottom, side by side, and wait. Children knock on the ice to say good morning.
                The gardener asks them not to.
            </p>
            <p>
                In May the whole pond turns white for a week, when the old cherry drops its flowers.
                The koi come up then and swim with their backs out of the water, as if to look.
            </p>
            <p>
                You can sit here from sunrise to sunset. There is a bench on the north side, in the
                shade, and a tap with good water behind the hedge. Please do not feed the fish: they
                have already had breakfast.
            </p>
        </UiCard>
    </UiCardImageHover>
</template>
