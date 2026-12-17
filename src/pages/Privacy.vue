<script setup lang="ts">
import LegalDocument from '@/components/LegalDocument.vue';
import ptBR from '@/i18n/pt-BR.json';
import MarketingLayout from '@/layouts/MarketingLayout.vue';
</script>

<template>
    <MarketingLayout home-href="/">
        <LegalDocument :doc="ptBR.legal.privacy" />
    </MarketingLayout>
</template>
