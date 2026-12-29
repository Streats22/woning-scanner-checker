type HuurmonitorEdition = {
  period: string
  source_name: string
  source_url: string
}

/**
 * De Huurmonitor-editie die nu in de analyse gebruikt wordt, of null als die uitstaat of verlopen is.
 * Laravel bepaalt dat, zodat de bronvermelding tegelijk met het blok "Actuele vraagprijzen" verdwijnt.
 */
export function useHuurmonitorEdition() {
  const config = useRuntimeConfig()
  const edition = useState<HuurmonitorEdition | null>('huurmonitor-edition', () => null)

  onMounted(async () => {
    if (edition.value)
      return
    const base = normalizeApiBase(String(config.public.apiBase ?? '').trim(), {
      allowHttp: config.public.apiAllowHttp === true,
    })
    try {
      const res = await $fetch<{ huurmonitor: HuurmonitorEdition | null }>(`${base.replace(/\/$/, '')}/api/market-sources`)
      edition.value = res.huurmonitor
    }
    catch {
      /* Zonder antwoord van de API tonen we geen bronvermelding. */
    }
  })

  return edition
}
