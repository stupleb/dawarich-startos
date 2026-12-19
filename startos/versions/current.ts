import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.25.0:1',
  releaseNotes: {
    en_US:
      'Connecting Immich, AirTrail or TREK now raises the approval task here, on Dawarich’s page, and for Immich and AirTrail it opens with the right account already selected. This needs the release of that service that supports it; with an older one the task still appears on that service’s page.',
    es_ES:
      'Conectar Immich, AirTrail o TREK crea ahora la tarea de aprobación aquí, en la página de Dawarich, y para Immich y AirTrail se abre con la cuenta correcta ya seleccionada. Requiere la versión de ese servicio que lo admite; con una anterior, la tarea sigue apareciendo en la página de ese servicio.',
    de_DE:
      'Beim Verbinden von Immich, AirTrail oder TREK entsteht die Genehmigungsaufgabe jetzt hier auf der Seite von Dawarich, und für Immich und AirTrail öffnet sie sich mit dem richtigen Konto als Auswahl. Dafür ist die Version des jeweiligen Dienstes nötig, die das unterstützt; mit einer älteren erscheint die Aufgabe weiterhin auf der Seite dieses Dienstes.',
    pl_PL:
      'Połączenie z Immich, AirTrail lub TREK tworzy teraz zadanie zatwierdzenia tutaj, na stronie Dawarich, a dla Immich i AirTrail otwiera się ono z już wybranym właściwym kontem. Wymaga to wersji danej usługi, która to obsługuje; przy starszej zadanie nadal pojawia się na stronie tej usługi.',
    fr_FR:
      'Connecter Immich, AirTrail ou TREK crée désormais la tâche d’approbation ici, sur la page de Dawarich, et pour Immich et AirTrail elle s’ouvre avec le bon compte déjà sélectionné. Il faut la version de ce service qui le prend en charge ; avec une version plus ancienne, la tâche apparaît toujours sur la page de ce service.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
