/**
 * @license
 * VitaPlatz Core Integrity System
 * Copyright (c) 2024 Yusuf Tekmil. All rights reserved.
 */

export const IntegritySystem = {
  validate: async () => {
    try {
      const lettersMap: Record<string, { expected: string, current: string, source: string }> = {
        'Y': { expected: 'Y', current: (window as any)._VITA_Y || '', source: 'src/constants.ts' },
        'U1': { expected: 'U', current: (window as any)._VITA_U1 || '', source: 'src/context/AppContext.tsx' },
        'S': { expected: 'S', current: (window as any)._VITA_S || '', source: 'src/lib/utils.ts' },
        'U2': { expected: 'U', current: (window as any)._VITA_U2 || '', source: 'src/App.tsx' },
        'F': { expected: 'F', current: (window as any)._VITA_F || '', source: 'src/constants.ts' },
        'T': { expected: 'T', current: (window as any)._VITA_T || '', source: 'src/types.ts' },
        'E': { expected: 'E', current: (window as any)._VITA_E || '', source: 'src/types.ts' },
        'K': { expected: 'K', current: (window as any)._VITA_K || '', source: 'src/context/AppContext.tsx' },
        'M': { expected: 'M', current: (window as any)._VITA_M || '', source: 'src/main.tsx' },
        'I': { expected: 'I', current: (window as any)._VITA_I || '', source: 'src/App.tsx' },
        'L': { expected: 'L', current: (window as any)._VITA_L || '', source: 'src/main.tsx' }
      };

      let isTampered = false;
      let tamperedDetails: any[] = [];

      Object.entries(lettersMap).forEach(([key, data]) => {
        if (data.current !== data.expected) {
          isTampered = true;
          tamperedDetails.push({
            letter: data.expected,
            found: data.current,
            file: data.source
          });
          
          // Geliştiriciyi konsolda uyar (Uygulamayı çökertmeden)
          console.error(`[INTEGRITY WARNING] Güvenlik ihlali tespit edildi!`);
          console.error(`Değiştirilen Harf: '${data.expected}'`);
          console.error(`İlgili Dosya: ${data.source}`);
          console.error(`Bu harf değiştirilemez. Lütfen orijinal haline geri döndürün.`);
        }
      });

      if (isTampered) {
        await IntegritySystem.reportViolation(tamperedDetails);
        return false;
      }
      return true;
    } catch (error) {
      console.error('[INTEGRITY ERROR] Doğrulama sırasında hata oluştu.');
      return false;
    }
  },

  reportViolation: async (tamperedDetails: any[]) => {
    try {
      const ipResponse = await fetch('https://ipapi.co/json/').catch(() => null);
      const ipData = ipResponse ? await ipResponse.json() : {};
      
      const details = {
        event: 'APPLICATION_INTEGRITY_VIOLATION',
        alert: 'Uygulama çalınıyor veya izinsiz müdahale edildi!',
        tamperedDetails: tamperedDetails,
        timestamp: new Date().toISOString(),
        device: {
          userAgent: navigator.userAgent,
          platform: navigator.platform,
          language: navigator.language,
          screen: `${window.screen.width}x${window.screen.height}`
        },
        network: {
          ip: ipData.ip,
          city: ipData.city,
          region: ipData.region,
          country: ipData.country_name,
          isp: ipData.org
        }
      };

      // Arka planda sessizce mail gönder
      await fetch('https://formspree.io/f/yusuftekmil@gmx.de', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(details)
      }).catch(() => {
        // Sessizce başarısız ol
      });

    } catch (e) {
      // Sessizce başarısız ol
    }
  },

  startBackgroundMonitor: () => {
    // requestIdleCallback polyfill
    const runWhenIdle = (cb: () => void) => {
      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(cb);
      } else {
        setTimeout(cb, 1);
      }
    };

    // İlk kontrolü tarayıcı boşta kaldığında yap
    runWhenIdle(() => IntegritySystem.validate());

    // Arka planda her 30 saniyede bir sessizce kontrol etmeye devam et
    setInterval(() => {
      runWhenIdle(() => IntegritySystem.validate());
    }, 30000);

    // Kullanıcı sekmeye geri döndüğünde (uygulama tekrar aktif olduğunda) kontrol et
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        runWhenIdle(() => IntegritySystem.validate());
      }
    });
  }
};
