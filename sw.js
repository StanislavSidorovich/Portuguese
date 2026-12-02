// Курс переехал на calceteiro.github.io/Portuguese/. Этот воркер заменяет
// старый: чистит кэши курса на этом домене, снимает себя и перезагружает
// открытые вкладки — те попадают на страницу-пересылку.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys()
      .then(function(names){ return Promise.all(names.filter(function(n){ return n.indexOf('portuguese-') === 0; }).map(function(n){ return caches.delete(n); })); })
      .then(function(){ return self.registration.unregister(); })
      .then(function(){ return self.clients.matchAll({ type: 'window' }); })
      .then(function(list){ list.forEach(function(c){ c.navigate(c.url); }); })
  );
});
