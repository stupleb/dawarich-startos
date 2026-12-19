import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.25.0:2',
  releaseNotes: {
    en_US:
      'Dawarich clears a Confirm AirTrail Account task once nothing is left to confirm, and keeps reading photos, flights and trips when Connect Immich, AirTrail or TREK runs again while a connection is finishing.',
    es_ES:
      'Dawarich quita la tarea Confirmar cuenta de AirTrail cuando ya no queda nada que confirmar, y sigue leyendo fotos, vuelos y viajes cuando se vuelve a ejecutar Conectar Immich, AirTrail o TREK mientras una conexión se completa.',
    de_DE:
      'Dawarich entfernt die Aufgabe AirTrail-Konto bestätigen, sobald nichts mehr zu bestätigen ist, und liest weiter Fotos, Flüge und Reisen, wenn Immich, AirTrail oder TREK verbinden erneut läuft, während eine Verbindung noch abgeschlossen wird.',
    pl_PL:
      'Dawarich usuwa zadanie Potwierdź konto AirTrail, gdy nie ma już nic do potwierdzenia, i nadal odczytuje zdjęcia, loty i podróże, gdy Połącz Immich, AirTrail lub TREK zostanie uruchomione ponownie w trakcie kończenia połączenia.',
    fr_FR:
      'Dawarich retire la tâche Confirmer le compte AirTrail quand il ne reste rien à confirmer, et continue de lire photos, vols et voyages quand Connecter Immich, AirTrail ou TREK est relancé pendant qu’une connexion se termine.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
