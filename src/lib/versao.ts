// Auto-atualização: no iPhone (tela de início) o app fica preso numa versão
// antiga em cache. Aqui buscamos o version.json do servidor (sem cache) e, se
// o id for diferente do embutido neste build, recarregamos furando o cache —
// ao abrir e sempre que o app volta do segundo plano.
const CHAVE = 'donna-onca:recarga-versao'

async function checar() {
  try {
    const resp = await fetch(`${import.meta.env.BASE_URL}version.json?_=${Date.now()}`, {
      cache: 'no-store',
    })
    if (!resp.ok) return
    const { id } = (await resp.json()) as { id?: string }
    if (!id || id === __BUILD_ID__) return // já está na versão do servidor

    // evita laço de recarga (ex.: se o index.html continuar vindo do cache)
    const agora = Date.now()
    if (agora - Number(sessionStorage.getItem(CHAVE) || 0) < 20000) return
    try {
      sessionStorage.setItem(CHAVE, String(agora))
    } catch {
      /* sem storage — segue */
    }

    // recarrega com ?v=<id>: URL nova fura o cache do index.html e traz o
    // bundle novo. Na PWA não há barra de endereço, então o ?v fica invisível.
    const url = new URL(location.href)
    url.searchParams.set('v', id)
    location.replace(url.toString())
  } catch {
    /* offline — ok, tenta na próxima vez */
  }
}

export function vigiarVersao() {
  checar()
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checar()
  })
  // iOS dispara pageshow (persisted) ao restaurar o app do segundo plano
  window.addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted) checar()
  })
}
