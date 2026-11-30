<template>
  <Transition name="wsc-locale" mode="out-in">
    <div :key="locale" class="main main--apply">
      <section class="wsc-hero" aria-labelledby="apply-title">
        <div class="wsc-container wsc-hero__inner">
          <Transition name="wsc-nav-back" appear>
            <p class="apply-nav">
              <NuxtLink class="wsc-back-link wsc-back-link--on-brand" :to="localePath('/huursites')">
                <span class="wsc-back-link__arrow" aria-hidden="true">←</span>
                <span>{{ t('apply.back') }}</span>
              </NuxtLink>
            </p>
          </Transition>
          <h1 id="apply-title" class="wsc-hero__title">{{ t('apply.title') }}</h1>
          <p class="wsc-hero__lead">{{ t('apply.intro') }}</p>
        </div>
      </section>

      <div class="wsc-container apply-body">
        <div class="apply-layout">
          <div class="apply-panel">
            <Transition name="apply-swap" mode="out-in">
              <div v-if="sent" key="sent" class="apply-done" role="status" tabindex="-1" ref="doneEl">
                <span class="apply-done__mark" aria-hidden="true">✓</span>
                <h2 class="apply-done__title">{{ t('apply.successTitle') }}</h2>
                <p class="apply-done__text">{{ t('apply.successText') }}</p>
                <NuxtLink class="wsc-btn wsc-btn--brand" :to="localePath('/huursites')">{{ t('apply.successBack') }}</NuxtLink>
              </div>

              <form v-else key="form" class="apply-form" novalidate @submit.prevent="onSubmit">
                <fieldset class="apply-group">
                  <legend class="apply-group__title">{{ t('apply.groupPlatform') }}</legend>

                  <div class="apply-field">
                    <label class="apply-label" for="ap-name">{{ t('apply.fields.platform_name') }}</label>
                    <input id="ap-name" v-model.trim="form.platform_name" class="apply-input" :class="{ 'apply-input--err': errors.platform_name }" type="text" maxlength="120" autocomplete="organization" required :aria-invalid="!!errors.platform_name" :aria-describedby="errors.platform_name ? 'ap-name-err' : undefined">
                    <Transition name="apply-err"><p v-if="errors.platform_name" id="ap-name-err" class="apply-err">{{ errors.platform_name }}</p></Transition>
                  </div>

                  <div class="apply-field">
                    <label class="apply-label" for="ap-web">{{ t('apply.fields.website_url') }}</label>
                    <input id="ap-web" v-model.trim="form.website_url" class="apply-input" :class="{ 'apply-input--err': errors.website_url }" type="url" inputmode="url" maxlength="255" placeholder="https://" autocomplete="url" required :aria-invalid="!!errors.website_url" :aria-describedby="errors.website_url ? 'ap-web-err' : undefined">
                    <Transition name="apply-err"><p v-if="errors.website_url" id="ap-web-err" class="apply-err">{{ errors.website_url }}</p></Transition>
                  </div>

                  <div class="apply-field">
                    <label class="apply-label" for="ap-safety">{{ t('apply.fields.safety_url') }} <span class="apply-optional">{{ t('apply.optional') }}</span></label>
                    <input id="ap-safety" v-model.trim="form.safety_url" class="apply-input" :class="{ 'apply-input--err': errors.safety_url }" type="url" inputmode="url" maxlength="255" placeholder="https://" aria-describedby="ap-safety-hint" :aria-invalid="!!errors.safety_url">
                    <p id="ap-safety-hint" class="apply-hint">{{ t('apply.hints.safety_url') }}</p>
                    <Transition name="apply-err"><p v-if="errors.safety_url" class="apply-err">{{ errors.safety_url }}</p></Transition>
                  </div>

                  <div class="apply-field">
                    <label class="apply-label" for="ap-desc">{{ t('apply.fields.description') }}</label>
                    <textarea id="ap-desc" v-model.trim="form.description" class="apply-input apply-input--area" :class="{ 'apply-input--err': errors.description }" rows="4" maxlength="1000" required aria-describedby="ap-desc-hint" :aria-invalid="!!errors.description" />
                    <p id="ap-desc-hint" class="apply-hint">{{ t('apply.hints.description') }} <span class="apply-count">{{ form.description.length }}/1000</span></p>
                    <Transition name="apply-err"><p v-if="errors.description" class="apply-err">{{ errors.description }}</p></Transition>
                  </div>
                </fieldset>

                <fieldset class="apply-group">
                  <legend class="apply-group__title">{{ t('apply.groupContact') }}</legend>

                  <div class="apply-row">
                    <div class="apply-field">
                      <label class="apply-label" for="ap-contact">{{ t('apply.fields.contact_name') }}</label>
                      <input id="ap-contact" v-model.trim="form.contact_name" class="apply-input" :class="{ 'apply-input--err': errors.contact_name }" type="text" maxlength="120" autocomplete="name" required :aria-invalid="!!errors.contact_name">
                      <Transition name="apply-err"><p v-if="errors.contact_name" class="apply-err">{{ errors.contact_name }}</p></Transition>
                    </div>
                    <div class="apply-field">
                      <label class="apply-label" for="ap-role">{{ t('apply.fields.contact_role') }} <span class="apply-optional">{{ t('apply.optional') }}</span></label>
                      <input id="ap-role" v-model.trim="form.contact_role" class="apply-input" type="text" maxlength="120" autocomplete="organization-title">
                    </div>
                  </div>

                  <div class="apply-field">
                    <label class="apply-label" for="ap-email">{{ t('apply.fields.contact_email') }}</label>
                    <input id="ap-email" v-model.trim="form.contact_email" class="apply-input" :class="{ 'apply-input--err': errors.contact_email }" type="email" maxlength="190" autocomplete="email" required :aria-invalid="!!errors.contact_email">
                    <Transition name="apply-err"><p v-if="errors.contact_email" class="apply-err">{{ errors.contact_email }}</p></Transition>
                  </div>

                  <div class="apply-field">
                    <label class="apply-label" for="ap-msg">{{ t('apply.fields.message') }} <span class="apply-optional">{{ t('apply.optional') }}</span></label>
                    <textarea id="ap-msg" v-model.trim="form.message" class="apply-input apply-input--area" rows="3" maxlength="2000" />
                  </div>
                </fieldset>

                <!-- Honeypot: onzichtbaar voor mensen, bots vullen het in. -->
                <div class="apply-hp" aria-hidden="true">
                  <label for="ap-ref">Laat dit veld leeg</label>
                  <input id="ap-ref" v-model="honeypot" type="text" name="referentie_code" tabindex="-1" autocomplete="off" data-lpignore="true" data-1p-ignore>
                </div>

                <div class="apply-consent">
                  <label class="apply-check">
                    <input v-model="form.consent" class="apply-check__box" type="checkbox" required :aria-invalid="!!errors.consent">
                    <span>{{ t('apply.consent') }}</span>
                  </label>
                  <Transition name="apply-err"><p v-if="errors.consent" class="apply-err">{{ errors.consent }}</p></Transition>
                  <p class="apply-privacy">{{ t('apply.privacy') }}</p>
                </div>

                <button type="submit" class="wsc-btn wsc-btn--action apply-submit" :disabled="pending" :aria-busy="pending">
                  <span v-if="pending" class="apply-spinner" aria-hidden="true" />
                  {{ pending ? t('apply.submitting') : t('apply.submit') }}
                </button>
                <Transition name="apply-err"><p v-if="generalError" class="apply-err apply-err--general" role="alert">{{ generalError }}</p></Transition>
              </form>
            </Transition>
          </div>

          <aside v-reveal="1" class="apply-aside" aria-labelledby="apply-how">
            <h2 id="apply-how" class="apply-aside__title">{{ t('apply.howTitle') }}</h2>
            <ol class="apply-steps">
              <li v-for="n in 3" :key="n" class="apply-steps__item">
                <span class="apply-steps__num" aria-hidden="true">{{ n }}</span>
                <span>{{ t('apply.howStep' + n) }}</span>
              </li>
            </ol>
            <p class="apply-aside__note">
              {{ t('apply.questions') }}
              <a href="mailto:info@streatsdesign.nl">info@streatsdesign.nl</a>
            </p>
          </aside>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { normalizeApiBase } from '~/utils/wscApiBase'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const config = useRuntimeConfig()

type FieldKey = 'platform_name' | 'website_url' | 'safety_url' | 'description' | 'contact_name' | 'contact_role' | 'contact_email' | 'message' | 'consent'

const form = reactive({
  platform_name: '',
  website_url: '',
  safety_url: '',
  description: '',
  contact_name: '',
  contact_role: '',
  contact_email: '',
  message: '',
  consent: false,
})
const honeypot = ref('')
const errors = reactive<Partial<Record<FieldKey, string>>>({})
const generalError = ref('')
const pending = ref(false)
const sent = ref(false)
const doneEl = ref<HTMLElement | null>(null)
const formToken = ref('')
let tokenTimer: ReturnType<typeof setInterval> | undefined

/** Servertoken tegen spam: zonder token (of te snel na laden) neemt de server niets aan. */
async function loadToken() {
  try {
    const res = await $fetch<{ token: string }>(apiUrl('/api/platform-aanmelding/token'))
    formToken.value = res.token
  }
  catch {
    formToken.value = ''
  }
}

onMounted(() => {
  loadToken()
  // Token verloopt na 2 uur; ververs elk uur zolang de pagina open staat.
  tokenTimer = setInterval(loadToken, 60 * 60 * 1000)
})

onBeforeUnmount(() => {
  if (tokenTimer)
    clearInterval(tokenTimer)
})

function apiUrl(path: string): string {
  const base = normalizeApiBase(String(config.public.apiBase ?? '').trim(), {
    allowHttp: config.public.apiAllowHttp === true,
  })
  return base ? `${base.replace(/\/$/, '')}${path}` : path
}

function isUrl(v: string): boolean {
  try {
    const u = new URL(v)
    return u.protocol === 'https:' || u.protocol === 'http:'
  }
  catch {
    return false
  }
}

function validate(): boolean {
  for (const k of Object.keys(errors) as FieldKey[])
    delete errors[k]

  if (!form.platform_name)
    errors.platform_name = t('apply.errors.required')
  if (!isUrl(form.website_url))
    errors.website_url = t('apply.errors.url')
  if (form.safety_url && !isUrl(form.safety_url))
    errors.safety_url = t('apply.errors.url')
  if (form.description.length < 20)
    errors.description = t('apply.errors.description')
  if (!form.contact_name)
    errors.contact_name = t('apply.errors.required')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact_email))
    errors.contact_email = t('apply.errors.email')
  if (!form.consent)
    errors.consent = t('apply.errors.consent')

  return Object.keys(errors).length === 0
}

function focusFirstError() {
  nextTick(() => {
    const el = document.querySelector<HTMLElement>('.apply-form [aria-invalid="true"]')
    el?.focus()
  })
}

async function onSubmit() {
  generalError.value = ''
  if (!validate()) {
    focusFirstError()
    return
  }

  pending.value = true
  if (!formToken.value)
    await loadToken()
  try {
    await $fetch(apiUrl('/api/platform-aanmelding'), {
      method: 'POST',
      body: {
        ...form,
        locale: locale.value === 'en' ? 'en' : 'nl',
        referentie_code: honeypot.value,
        form_token: formToken.value,
      },
    })
    sent.value = true
    nextTick(() => setTimeout(() => doneEl.value?.focus(), 320))
  }
  catch (e: unknown) {
    const err = e as { status?: number; statusCode?: number; data?: { errors?: Record<string, string[]> } }
    const status = err?.statusCode ?? err?.status
    const serverErrors = err?.data?.errors
    if (status === 422 && serverErrors?.form_token) {
      // Verlopen of ontbrekend token: nieuw token halen en de bezoeker opnieuw laten versturen.
      await loadToken()
      generalError.value = t('apply.errors.expired')
    }
    else if (status === 422 && serverErrors) {
      for (const key of Object.keys(serverErrors) as FieldKey[]) {
        errors[key] = key === 'website_url' || key === 'safety_url'
          ? t('apply.errors.url')
          : key === 'contact_email'
            ? t('apply.errors.email')
            : key === 'consent'
              ? t('apply.errors.consent')
              : t('apply.errors.invalid')
      }
      focusFirstError()
    }
    else if (status === 429) {
      generalError.value = t('apply.errors.tooMany')
    }
    else {
      generalError.value = t('apply.errors.generic')
    }
  }
  finally {
    pending.value = false
  }
}

useWscSeo({
  title: () => t('apply.metaTitle'),
  description: () => t('apply.metaDescription'),
  path: '/aanmelden-huurplatform',
})
</script>

<style scoped>
.main--apply {
  padding-bottom: 4rem;
}

.apply-nav {
  margin: 0 0 0.5rem;
}

.apply-body {
  margin-top: clamp(1.5rem, 4vw, 2.5rem);
}

.apply-layout {
  display: grid;
  gap: 1.25rem;
  align-items: start;
}

@media (min-width: 960px) {
  .apply-layout {
    grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  }

  .apply-aside {
    position: sticky;
    top: 5.5rem;
  }
}

.apply-panel,
.apply-aside {
  background: var(--surface-elevated);
  border-radius: var(--radius-lg);
  padding: clamp(1.25rem, 3vw, 2rem);
}

.apply-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.apply-group {
  margin: 0;
  padding: 0;
  border: 0;
  display: grid;
  gap: 1rem;
  min-width: 0;
}

.apply-group__title {
  margin: 0 0 0.25rem;
  padding: 0;
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.apply-row {
  display: grid;
  gap: 1rem;
}

@media (min-width: 640px) {
  .apply-row {
    grid-template-columns: 1fr 1fr;
  }
}

.apply-field {
  display: grid;
  gap: 0.4rem;
  min-width: 0;
}

.apply-label {
  font-weight: 700;
  font-size: 0.98rem;
  color: var(--text-primary);
}

.apply-optional {
  font-weight: 500;
  color: var(--text-tertiary);
}

.apply-input {
  width: 100%;
  min-height: 48px;
  padding: 0.7rem 0.95rem;
  border: 1.5px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background: var(--surface-input);
  color: var(--text-primary);
  font: inherit;
  font-size: 1rem;
  line-height: 1.5;
  transition:
    border-color var(--duration-normal) var(--ease-out),
    box-shadow var(--duration-normal) var(--ease-out);
}

.apply-input--area {
  resize: vertical;
  min-height: 7rem;
}

.apply-input::placeholder {
  color: var(--text-tertiary);
}

.apply-input:hover {
  border-color: var(--border-strong);
}

.apply-input:focus-visible {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-muted);
}

.apply-input--err,
.apply-input--err:hover {
  border-color: var(--risk-high);
}

.apply-hint {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.apply-count {
  float: right;
  color: var(--text-tertiary);
  font-variant-numeric: tabular-nums;
}

.apply-err {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--risk-high);
}

.apply-err--general {
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  background: var(--risk-high-bg);
}

.apply-hp {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.apply-consent {
  display: grid;
  gap: 0.5rem;
  padding: 1rem;
  border-radius: var(--radius-md);
  background: var(--surface-page);
}

.apply-check {
  display: flex;
  gap: 0.7rem;
  align-items: flex-start;
  font-weight: 600;
  line-height: 1.45;
  color: var(--text-primary);
  cursor: pointer;
}

.apply-check__box {
  flex: 0 0 auto;
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.1rem;
  accent-color: var(--brand);
}

.apply-privacy {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.apply-submit {
  align-self: flex-start;
  min-height: 56px;
  padding: 0 1.75rem;
  font-weight: 800;
}

.apply-submit:disabled {
  cursor: progress;
  opacity: 0.85;
}

.apply-spinner {
  width: 1.05rem;
  height: 1.05rem;
  border-radius: 50%;
  border: 2.5px solid currentColor;
  border-right-color: transparent;
  animation: apply-spin 0.8s linear infinite;
}

@keyframes apply-spin {
  to {
    transform: rotate(360deg);
  }
}

.apply-done {
  display: grid;
  justify-items: start;
  gap: 0.75rem;
  outline: none;
}

.apply-done__mark {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: var(--risk-low-bg);
  color: var(--risk-low);
  font-size: 1.4rem;
  font-weight: 800;
}

.apply-done__title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.apply-done__text {
  margin: 0 0 0.5rem;
  max-width: 55ch;
  line-height: 1.55;
  color: var(--text-secondary);
}

.apply-aside__title {
  margin: 0 0 1rem;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.apply-steps {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.85rem;
}

.apply-steps__item {
  display: flex;
  gap: 0.75rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.apply-steps__num {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 10px;
  background: var(--brand);
  color: var(--brand-soft);
  font-weight: 800;
  font-size: 0.95rem;
}

.apply-aside__note {
  margin: 1.25rem 0 0;
  font-size: 0.92rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.apply-aside__note a {
  font-weight: 700;
  color: var(--accent);
}

/* Formulier naar bedankt: zacht vervagen en omhoog schuiven */
.apply-swap-enter-active,
.apply-swap-leave-active {
  transition:
    opacity 0.25s var(--ease-out),
    transform 0.3s var(--ease-out);
}

.apply-swap-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.apply-swap-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* Foutmeldingen schuiven in plaats van te verspringen */
.apply-err-enter-active,
.apply-err-leave-active {
  transition:
    opacity 0.2s var(--ease-out),
    transform 0.2s var(--ease-out);
}

.apply-err-enter-from,
.apply-err-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .apply-swap-enter-active,
  .apply-swap-leave-active,
  .apply-err-enter-active,
  .apply-err-leave-active {
    transition: opacity 0.15s linear;
  }

  .apply-swap-enter-from,
  .apply-swap-leave-to,
  .apply-err-enter-from,
  .apply-err-leave-to {
    transform: none;
  }

  .apply-spinner {
    animation-duration: 2s;
  }
}
</style>
