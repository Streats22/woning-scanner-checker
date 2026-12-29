<template>
  <i18n-t v-if="edition" keypath="huurmonitorCredit.text" tag="p" class="huurmonitor-credit" scope="global">
    <template #source>
      <a
        class="huurmonitor-credit__link"
        :href="edition.source_url"
        target="_blank"
        rel="noopener noreferrer"
      >{{ edition.source_name }}, {{ period }}</a>
    </template>
  </i18n-t>
</template>

<script setup lang="ts">
const { locale } = useI18n()
const edition = useHuurmonitorEdition()

const period = computed(() => {
  if (!edition.value)
    return ''
  return new Intl.DateTimeFormat(locale.value === 'nl' ? 'nl-NL' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${edition.value.period}-01T00:00:00Z`))
})
</script>

<style scoped>
.huurmonitor-credit {
  margin: 0.75rem 0 0;
}

.huurmonitor-credit__link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
