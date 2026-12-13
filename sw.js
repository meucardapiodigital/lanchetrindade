/* Lanche Trindade: mostra os avisos de status do pedido no celular e, ao tocar, volta para o cardápio no pedido. Não guarda páginas nem arquivos. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./", base = self.registration.scope;
  e.waitUntil((async () => {
    const abas = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const aba = abas.find(c => c.url.startsWith(base) && !c.url.includes("painel"));
    if (aba) return aba.focus();
    return self.clients.openWindow(url);
  })());
});
