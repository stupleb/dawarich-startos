import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.26.4:0',
  releaseNotes: {
    en_US:
      'Updated Dawarich to 1.26.4, which includes security fixes and adds Dawarich Wrapped, a travel passport for your year; Map matching, which compares a track with the roads and paths it followed; merging the trips Dawarich detects; Bulgarian cities and a Balkans set in Achievements; and walks that stay in one track. [Release notes](https://github.com/Freika/dawarich/releases)\n\nAfter the update, Dawarich repairs the last 12 months of tracks and recalculates achievements in the background, which can keep it busy for a while on a long history.',
    es_ES:
      'Dawarich actualizado a 1.26.4, que incluye correcciones de seguridad y añade Dawarich Wrapped, un pasaporte de viaje de tu año; Map matching, que compara un trayecto con las carreteras y caminos que siguió; la fusión de los viajes que detecta Dawarich; ciudades de Bulgaria y un conjunto de los Balcanes en los logros; y paseos que se mantienen en un solo trayecto. [Notas de la versión](https://github.com/Freika/dawarich/releases)\n\nTras la actualización, Dawarich repara en segundo plano los trayectos de los últimos 12 meses y recalcula los logros, lo que puede tenerlo ocupado un buen rato si el historial es largo.',
    de_DE:
      'Dawarich auf 1.26.4 aktualisiert. Die Version enthält Sicherheitskorrekturen und bringt Dawarich Wrapped, einen Reisepass für dein Jahr; Map matching, das eine Strecke mit den Straßen und Wegen vergleicht, denen sie folgte; das Zusammenführen der Reisen, die Dawarich erkennt; bulgarische Städte und ein Balkan-Set bei den Erfolgen; und Spaziergänge, die in einer Strecke bleiben. [Versionshinweise](https://github.com/Freika/dawarich/releases)\n\nNach dem Update repariert Dawarich im Hintergrund die Strecken der letzten 12 Monate und berechnet die Erfolge neu, was es bei einem langen Verlauf eine Weile beschäftigen kann.',
    pl_PL:
      'Zaktualizowano Dawarich do wersji 1.26.4, która zawiera poprawki bezpieczeństwa i dodaje Dawarich Wrapped, paszport podróży z Twojego roku; Map matching, które porównuje trasę z drogami i ścieżkami, którymi przebiegała; łączenie podróży wykrytych przez Dawarich; bułgarskie miasta i zestaw bałkański w osiągnięciach; oraz spacery, które pozostają jedną trasą. [Informacje o wydaniu](https://github.com/Freika/dawarich/releases)\n\nPo aktualizacji Dawarich w tle naprawia trasy z ostatnich 12 miesięcy i ponownie przelicza osiągnięcia, co przy długiej historii może go zająć na dłuższy czas.',
    fr_FR:
      'Dawarich mis à jour vers 1.26.4, qui inclut des correctifs de sécurité et ajoute Dawarich Wrapped, un passeport de voyage de votre année ; Map matching, qui compare un trajet aux routes et chemins qu’il a suivis ; la fusion des voyages que Dawarich détecte ; des villes bulgares et un ensemble Balkans dans les succès ; et des promenades qui restent d’un seul tenant. [Notes de version](https://github.com/Freika/dawarich/releases)\n\nAprès la mise à jour, Dawarich répare en arrière-plan les trajets des 12 derniers mois et recalcule les succès, ce qui peut l’occuper un moment sur un long historique.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
