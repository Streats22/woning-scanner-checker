<template>
  <Teleport to="body">
    <Transition name="wsc-cookie-backdrop">
      <div v-if="showDialog" class="cookie-backdrop" aria-hidden="true" />
    </Transition>
    <Transition name="wsc-cookie-panel">
      <div
        v-if="showDialog"
        class="cookie-root"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        :aria-describedby="descId"
      >
        <div class="cookie-panel">
          <h2 :id="titleId" class="cookie-panel__title font-display">{{ t('cookies.dialogTitle') }}</h2>
          <p :id="descId" class="cookie-panel__intro">{{ t('cookies.dialogIntro') }}</p>
          <p v-if="gaConfigured" class="cookie-panel__analytics-note">{{ t('cookies.analyticsNote') }}</p>
          <p class="cookie-panel__no-tracking">{{ t('cookies.noTrackingBanner') }}</p>

          <button
            type="button"
            class="cookie-panel__toggle"
            :aria-expanded="detailsOpen"
            @click="detailsOpen = !detailsOpen"
          >
            {{ detailsOpen ? t('cookies.detailsHide') : t('cookies.detailsToggle') }}
          </button>

          <Transition name="wsc-cookie-details">
          <div v-show="detailsOpen" class="cookie-panel__details">
            <div class="cookie-table-wrap">
              <table class="cookie-table">
                <caption class="cookie-table__caption">
                  {{ t('cookies.tableCaption') }}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{{ t('cookies.tableName') }}</th>
                    <th scope="col">{{ t('cookies.tableType') }}</th>
                    <th scope="col">{{ t('cookies.tablePurpose') }}</th>
                    <th scope="col">{{ t('cookies.tableDuration') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, i) in tableRows" :key="i">
                    <td :data-label="t('cookies.tableName')">
                      <code class="cookie-table__code">{{ row.name }}</code>
                    </td>
                    <td :data-label="t('cookies.tableType')">{{ row.type }}</td>
                    <td :data-label="t('cookies.tablePurpose')">{{ row.purpose }}</td>
                    <td :data-label="t('cookies.tableDuration')">{{ row.duration }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="cookie-panel__api-note">{{ t('cookies.apiNote') }}</p>
            <p class="cookie-panel__fonts-note">{{ t('cookies.fontsNote') }}</p>
            <p class="cookie-panel__legal">
              <NuxtLink :to="localePath('/privacy')" @click="settingsOpen = false">{{ t('footer.privacy') }}</NuxtLink>
            </p>
            <p class="cookie-panel__legal">{{ t('cookies.legalNote') }}</p>
          </div>
          </Transition>

          <div class="cookie-panel__actions">
            <button type="button" class="cookie-panel__btn cookie-panel__btn--secondary" @click="onNecessaryOnly">
              {{ t('cookies.necessaryOnly') }}
            </button>
            <button type="button" class="cookie-panel__btn cookie-panel__btn--primary" @click="onAcceptFunctional">
              {{ t('cookies.acceptFunctional') }}
            </button>
          </div>
          <p class="cookie-panel__hint">{{ t('cookies.necessaryOnlyHelp') }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { getCookieTableRows } from '~/utils/cookie-table-rows'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { showDialog, settingsOpen, acceptFunctional, necessaryOnly } = useCookieConsent()
const gaConfigured = computed(() => !!useRuntimeConfig().public.googleAnalyticsId?.trim())

const titleId = 'wsc-cookie-title'
const descId = 'wsc-cookie-desc'
const detailsOpen = ref(false)

/** Rows from raw locale JSON — getLocaleMessage/tm can return intlify AST for nested strings. */
const tableRows = computed(() => getCookieTableRows(locale.value))

function onAcceptFunctional() {
  acceptFunctional(locale.value)
}

function onNecessaryOnly() {
  necessaryOnly()
}

watch(showDialog, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})
</script>

<style scoped>
.font-display {
  font-family: var(--font-display), var(--font-sans);
}

.cookie-backdrop {
  position: fixed;
  inset: 0;
  z-index: 270;
  background: color-mix(in srgb, var(--text-primary) 35%, transparent);
  backdrop-filter: blur(2px);
}

.cookie-root {
  position: fixed;
  inset: 0;
  /* Boven mobiel menu (~255) en header (250); root zelf heeft geen pointer-events */
  z-index: 280;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1rem;
  pointer-events: none;
}

.cookie-panel {
  pointer-events: auto;
  width: 100%;
  max-width: 42rem;
  max-height: min(92vh, 40rem);
  overflow-y: auto;
  margin-bottom: env(safe-area-inset-bottom, 0);
  padding: 1.5rem 1.4rem 1.4rem;
  border-radius: var(--radius-xl);
  border: 0;
  border-top: 6px solid var(--brand);
  background: var(--surface-page);
  box-shadow: var(--shadow-lg);
}

.cookie-panel__title {
  margin: 0 0 0.35rem;
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.cookie-panel__intro,
.cookie-panel__no-tracking {
  margin: 0 0 0.65rem;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.cookie-panel__analytics-note {
  margin: 0 0 0.65rem;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.cookie-panel__no-tracking {
  padding: 0.55rem 0.65rem;
  border-radius: var(--radius-sm);
  background: var(--brand-soft);
  border: 0;
  color: var(--brand);
  font-size: 0.85rem;
  font-weight: 600;
}

.cookie-panel__toggle {
  margin: 0.25rem 0 0.75rem;
  padding: 0.35rem 0;
  border: none;
  background: none;
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.cookie-panel__details {
  margin-bottom: 1rem;
}

.cookie-table-wrap {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -0.25rem;
  padding: 0 0.25rem 0.15rem;
}

.cookie-table {
  width: 100%;
  min-width: min(100%, 36rem);
  border-collapse: collapse;
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.cookie-table__caption {
  caption-side: top;
  display: block;
  width: 100%;
  text-align: left;
  padding: 0 0 0.65rem;
  margin: 0 0 0.35rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.35;
}

.cookie-table th,
.cookie-table td {
  border: 1px solid var(--border-subtle);
  padding: 0.45rem 0.55rem;
  text-align: left;
  vertical-align: top;
}

.cookie-table th {
  background: var(--surface-muted);
  color: var(--text-primary);
  font-weight: 600;
  white-space: nowrap;
}

.cookie-table thead th {
  position: sticky;
  top: 0;
  z-index: 1;
  box-shadow: 0 1px 0 var(--border-subtle);
}

.cookie-table__code {
  font-size: 0.72rem;
  word-break: break-all;
  color: var(--text-primary);
}

/* Smalle schermen: rijen als kaarten met labels (geen geperste 4-kolommen-tabel) */
@media (max-width: 639px) {
  .cookie-table-wrap {
    overflow-x: visible;
    margin: 0;
    padding: 0;
  }

  .cookie-table {
    min-width: 0;
    border-collapse: separate;
    border-spacing: 0;
  }

  .cookie-table thead {
    position: static;
  }

  .cookie-table thead,
  .cookie-table thead tr {
    display: none;
  }

  .cookie-table tbody {
    display: block;
  }

  .cookie-table tbody tr {
    display: block;
    margin-bottom: 0.75rem;
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    overflow: hidden;
    background: var(--surface-muted);
  }

  .cookie-table tbody td {
    display: block;
    width: 100%;
    border: none;
    border-bottom: 1px solid var(--border-subtle);
    padding: 0.5rem 0.65rem;
    box-sizing: border-box;
  }

  .cookie-table tbody td:last-child {
    border-bottom: none;
  }

  .cookie-table tbody td::before {
    content: attr(data-label);
    display: block;
    font-size: 0.68rem;
    font-weight: 600;
    color: var(--text-tertiary);
    margin-bottom: 0.25rem;
    line-height: 1.3;
  }
}

.cookie-panel__api-note,
.cookie-panel__fonts-note,
.cookie-panel__legal {
  margin: 0.65rem 0 0;
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--text-tertiary);
}

.cookie-panel__actions {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.5rem;
}

@media (min-width: 480px) {
  .cookie-panel__actions {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
}

.cookie-panel__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0.55rem 1.25rem;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  border-radius: var(--radius-md);
  cursor: pointer;
  border: none;
  transition:
    background var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.cookie-panel__btn:active {
  transform: scale(0.97);
}

.cookie-panel__btn--primary {
  background: var(--action);
  color: var(--on-action);
}

.cookie-panel__btn--primary:hover {
  background: var(--action-hover);
}

.cookie-panel__btn--secondary {
  background: transparent;
  color: var(--accent);
  box-shadow: inset 0 0 0 1.5px currentColor;
}

.cookie-panel__btn--secondary:hover {
  background: var(--accent-muted);
}

.cookie-panel__hint {
  margin: 0.45rem 0 0;
  font-size: 0.75rem;
  color: var(--text-tertiary);
  line-height: 1.45;
}

.wsc-cookie-details-enter-active,
.wsc-cookie-details-leave-active {
  transition:
    opacity var(--duration-normal) var(--ease-out),
    transform var(--duration-normal) var(--ease-out);
}

.wsc-cookie-details-enter-from,
.wsc-cookie-details-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.wsc-cookie-backdrop-enter-active,
.wsc-cookie-backdrop-leave-active {
  transition: opacity var(--duration-normal) var(--ease-out);
}

.wsc-cookie-backdrop-enter-from,
.wsc-cookie-backdrop-leave-to {
  opacity: 0;
}

.wsc-cookie-panel-enter-active,
.wsc-cookie-panel-leave-active {
  transition:
    opacity var(--duration-normal) var(--ease-out),
    transform var(--duration-slow) var(--ease-out);
}

.wsc-cookie-panel-enter-from,
.wsc-cookie-panel-leave-to {
  opacity: 0;
  transform: translateY(0.75rem);
}

@media (prefers-reduced-motion: reduce) {
  .wsc-cookie-panel-enter-from,
  .wsc-cookie-panel-leave-to {
    transform: none;
  }
}
</style>
