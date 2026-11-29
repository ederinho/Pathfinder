if ('serviceWorker' in navigator && !window.Capacitor?.isNativePlatform?.()) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./offline-worker.js',{updateViaCache:'none'}).catch(error=>{
      console.warn('Nie udało się zapisać plików do trybu offline.',error);
    });
  });
}
