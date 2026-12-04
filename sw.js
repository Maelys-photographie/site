/* Atelier — service worker : reçoit les notifications push et ouvre la bonne page quand on les touche.
   Il ne met rien en cache : l'application reste toujours celle publiée sur GitHub. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { titre: "Atelier", corps: e.data ? e.data.text() : "" }; }
  e.waitUntil((async () => {
    await self.registration.showNotification(d.titre || "Atelier", {
      body: d.corps || "",
      icon: "icone-192.png",
      badge: "icone-192.png",
      tag: d.id || undefined,
      data: { lien: d.lien || "#accueil", id: d.id || "" }
    });
    const fenetres = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    fenetres.forEach(f => f.postMessage({ type: "notification-recue" }));  // l'application ouverte met sa cloche à jour
  })());
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const d = e.notification.data || {}, lien = (d.lien || "#accueil").replace(/^#?/, "#");
  e.waitUntil((async () => {
    const fenetres = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const f of fenetres) {
      if ("focus" in f) { f.postMessage({ type: "ouvrir-notification", lien, id: d.id }); return f.focus(); }
    }
    const url = new URL(self.registration.scope);
    if (d.id) url.searchParams.set("notif", d.id);  // marquée comme lue à l'ouverture
    url.hash = lien;
    return self.clients.openWindow(url.href);
  })());
});
