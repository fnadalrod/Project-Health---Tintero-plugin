// Project Health: where the project is saved, which chapters look wrong, and the raw data behind it.
// Read only: it never changes the project. Restoring is done from Tintero's own View > History.
//
// The first half (`core`) is plain logic with no access to Tintero, so `npm test` runs it in Node.
// The second half is the sidebar panel, and only boots inside Tintero.

(function () {
  'use strict';

  const PLUGIN_VERSION = '1.1.0';

  // ═══════════════════════════════════════════════════════════════════════
  // STRINGS
  // ═══════════════════════════════════════════════════════════════════════

  const STRINGS = {
    en: {
      'header.title': 'Project Health',
      'header.refresh': 'Refresh',
      'tab.health': 'Health',
      'tab.advanced': 'Advanced',
      'error.noProject': 'Open a project to check it.',
      'error.load': 'Could not load {what}.',

      'location.title': 'Where this project is saved',
      'location.copy': 'Copy',
      'location.copied': 'Folder copied.',
      'location.copyManual': 'Selected. Press Ctrl+C (Cmd+C on a Mac) to copy it.',
      'location.none': 'This project has no folder on this device: it is opened from Tintero Cloud or from the browser.',
      'location.lastSaved': 'Last saved {when}.',
      'location.expected': 'Is this the folder you expected? If not, you are working on another copy. On the start screen, turn on Show path in Recent projects to see the folder of every project you have opened.',
      'location.cloud': 'This folder is inside {provider}. If {provider} pauses, or keeps files online only, Tintero may not be able to read them. Set this folder to always keep its files on this device.',
      'location.external': 'This folder is on an external drive. If the drive is unplugged while Tintero is open, your chapters cannot be read.',
      'location.network': 'This folder is on a network drive. If the connection drops, your chapters cannot be read.',
      'location.otherDrive': 'This folder is on drive {drive}. If that is a removable drive, keep it plugged in while Tintero is open.',

      'chapters.title': 'Chapters and documents',
      'chapters.intro': 'Checks that every chapter and document still has its text, without changing anything.',
      'chapters.check': 'Check now',
      'chapters.checking': 'Checking {done} of {total}…',
      'chapters.summary': 'Checked: {chapters}, {docs}.',
      'chapters.count.one': '{count} chapter',
      'chapters.count.other': '{count} chapters',
      'docs.count.one': '{count} document',
      'docs.count.other': '{count} documents',
      'chapters.allGood': 'All of them have their text.',
      'chapters.problems.one': '1 needs your attention.',
      'chapters.problems.other': '{count} need your attention.',
      'chapters.emptyCount.one': '1 is empty and never had text, which is normal for a new one.',
      'chapters.emptyCount.other': '{count} are empty and never had text, which is normal for new ones.',
      'chapters.checkedAt': 'Checked {when}.',

      'status.lostText': 'It was saved with {words} words, but now it reads empty.',
      'status.editorBlank': 'The saved file has about {words} words, but Tintero shows it empty.',
      'status.unreadable': 'Tintero could not read it.',
      'status.emptiedWithHistory': 'It is empty now, but it had text before.',
      'disk.missing': 'The saved file is missing or cannot be read.',
      'restore.hint': 'To get it back, open it and go to View > History (Ctrl+H). The version from {when} has {words} words.',
      'restore.reopen': 'Close its tab and open it again. If it is still empty, write to support and send them the report below.',
      'restore.noVersion': 'History has no version with text. Look for a backup, or write to support and send them the report below.',

      'report.title': 'Report for support',
      'report.intro': 'If something looks wrong, send this to Tintero support.',
      'report.privacy': 'It has no text from your book. It does include the project name, its folder, the names of the chapters it flags and the latest errors from the app log.',
      'report.create': 'Create report',
      'report.copy': 'Copy report',
      'report.copied': 'Report copied.',

      'advanced.title': 'Raw data',
      'advanced.intro': 'Everything Tintero keeps for this project, as raw data. Useful for support and for plugin developers.',
      'advanced.open': 'Open',
      'advanced.history': 'History of a chapter or document',
      'advanced.pick': 'Choose one',
      'advanced.noEntries': 'No versions yet.',
      'advanced.entryWords': '{words} words',
      'advanced.entryDetail': '{words} words, {letters} letters · {by}',

      'summary.title': 'Summary',
      'summary.created': 'Created',
      'summary.changed': 'Last change',
      'summary.saved': 'Project saved',
      'summary.chapterWords': 'Words in chapters',
      'summary.docWords': 'Words in documents',
      'summary.notRecorded': 'not recorded',
      'summary.partialWords': '{words} (only {known} of {total} have a count)',
      'summary.chapters': 'Chapters',
      'summary.docs': 'Documents',
      'summary.folders': 'Folders',
      'summary.characters': 'Characters',
      'summary.worldbuilding': 'World elements',
      'summary.notes': 'Notes',
      'summary.id': 'Project id',
      'explorer.open': 'Open the project explorer',
      'explorer.loading': 'Reading {done} of {total}…',
      'explorer.title': 'Project explorer',

      'activity.title': 'Writing, last 14 days',
      'activity.line': '{words} words logged on {days} days. Streak: {streak} days. {minutes} minutes writing.',
      'activity.none': 'No writing logged yet.',
      'activity.dayTitle': '{date}: {words} words',
      'activity.goals': 'Goals',
      'activity.noGoals': 'No goals set.',
      'goal.line': '{target} {type} {cadence}',
      'goal.archived': '(archived)',
      'goal.type.words': 'words',
      'goal.type.chapters': 'chapters written',
      'goal.type.chaptersCreated': 'chapters created',
      'goal.type.characters': 'characters',
      'goal.type.worldbuilding': 'world elements',
      'goal.type.streak': 'days in a row',
      'goal.type.minutes': 'minutes',
      'goal.cadence.daily': 'a day',
      'goal.cadence.weekly': 'a week',
      'goal.cadence.monthly': 'a month',
      'goal.cadence.total': 'in total',

      'local.title': 'Local history',
      'local.backups': 'Backups',
      'local.noBackups': 'No backups yet.',
      'local.backupCount.one': '1 backup.',
      'local.backupCount.other': '{count} backups, the latest {when}.',
      'local.recent': 'Recent changes',
      'local.unavailable': 'Not available: {reason}',
      'backup.automatic': 'automatic',
      'backup.manual': 'manual',

      'ex.items': 'Chapters and documents',
      'ex.backups': 'Backups',
      'ex.activity': 'Activity',
      'ex.search': 'Search',
      'ex.copyAll': 'Copy all as JSON',
      'ex.copied': 'Copied',
      'ex.copyManual': 'Selected: press Ctrl+C',
      'ex.col.name': 'Name',
      'ex.col.kind': 'Type',
      'ex.col.words': 'Words',
      'ex.col.created': 'Created',
      'ex.col.modified': 'Modified',
      'ex.col.versions': 'Versions',
      'ex.col.snapshots': 'Snapshots',
      'ex.col.status': 'Check',
      'ex.col.date': 'Date',
      'ex.col.type': 'Type',
      'ex.col.label': 'Label',
      'ex.col.notes': 'Notes',
      'ex.col.objective': 'Goal',
      'ex.col.minutes': 'Minutes',
      'ex.metadata': 'Metadata',
      'ex.history': 'Local history (View > History)',
      'ex.snapshots': 'Snapshots',
      'ex.goals': 'Goals',
      'ex.none': 'None.',
      'ex.noMatch': 'Nothing matches.',
      'ex.current': 'Shows now',
      'ex.currentValue': '{chars} characters, read from the {source}',
      'ex.unsaved': 'with changes not saved yet',
      'ex.disk': 'Saved file',
      'ex.diskWords': '{words} words',
      'ex.diskMissing': 'missing',
      'ex.agentSession': 'in this session',
      'ex.letters': 'letters',
      'ex.status.ok': 'OK',
      'ex.status.empty': 'Empty, new',
      'ex.status.lostText': 'Lost its text',
      'ex.status.editorBlank': 'Shows blank',
      'ex.status.unreadable': 'Unreadable',
      'ex.status.emptiedWithHistory': 'Emptied',
      'ex.status.unchecked': 'Not checked',

      'by.author': 'you',
      'by.app': 'Tintero',
      'by.agent': 'an AI agent',
      'by.plugin': 'a plugin',

      'kind.chapter': 'Chapter',
      'kind.doc': 'Document',

      'section.metadata': 'Project',
      'section.files': 'Chapters',
      'section.docs': 'Documents',
      'section.characters': 'Characters',
      'section.worldbuilding': 'World',
      'section.notes': 'Notes',
      'section.plotGrids': 'Plot grids',
      'section.cardboards': 'Boards',
      'section.collections': 'Collections',
      'section.tags': 'Tags',
      'section.images': 'Images',
      'section.folders': 'Folders',
      'section.bookmarks': 'Bookmarks',
      'section.writingGoals': 'Writing goals',
      'section.wordCountLog': 'Words per day',
      'section.writingMinutesLog': 'Minutes per day',
      'section.timelines': 'Timelines',
      'section.flowMaps': 'Flow maps',
      'section.sources': 'Sources',
      'section.media': 'Audio and PDFs',
      'section.templates': 'World templates',
      'section.backups': 'Backups',
      'ex.source.editor': 'open tab',
      'ex.source.disk': 'saved file',

      'dialog.search': 'Search',
      'dialog.copy': 'Copy JSON',
      'dialog.copied': 'Copied',
      'dialog.copyManual': 'Selected: press Ctrl+C',
      'dialog.empty': 'Nothing here.',
      'dialog.noMatch': 'Nothing matches.',

      'tab.debug': 'Debug',
      'safety.title': 'Safety net',
      'safety.unsaved.one': '1 open tab has changes not saved to disk yet.',
      'safety.unsaved.other': '{count} open tabs have changes not saved to disk yet.',
      'safety.unsavedHint': 'If Tintero closes now, those changes are lost. They are saved on their own in a few seconds; if they stay here, save by hand.',
      'safety.unprotected.one': '1 item has no local history and no word count.',
      'safety.unprotected.other': '{count} items have no local history and no word count.',
      'safety.unprotectedHint': 'If one of them goes blank, nothing will notice and there is no version to restore. Make a backup, or edit and save them once so they get a version.',
      'safety.noHistory': 'Without local history: {count} of {total}.',
      'safety.allCovered': 'Every item with text has at least one version in its history.',
      'safety.backupNone': 'This project has no local backup.',
      'safety.backupLatest': 'Latest backup {when} ({type}).',
      'safety.changedSince.one': '1 item changed after it.',
      'safety.changedSince.other': '{count} items changed after it.',
      'safety.nothingSince': 'Nothing changed after it.',
      'safety.backupStale': 'That backup is {days} or more days old and there are changes after it. Make one now in File > Restore Points.',
      'safety.previous': 'Since the previous check ({when}):',
      'safety.wentEmpty': 'Went empty: {names}',
      'safety.disappeared': 'Disappeared: {names}',
      'safety.added': 'New: {count}',
      'safety.noChange': 'Nothing went empty or disappeared.',
      'safety.showList': 'Show list',
      'status.title': 'Progress by status',
      'status.none': 'No status',
      'status.line.one': '1 chapter · {words} words',
      'status.line.other': '{count} chapters · {words} words',
      'status.lineNoWords.one': '1 chapter',
      'status.lineNoWords.other': '{count} chapters',
      'status.linePartial.one': '1 chapter · {words} words in {known}',
      'status.linePartial.other': '{count} chapters · {words} words in {known}',
      'status.empty': 'No chapter has a status.',
      'debug.intro': 'What Tintero does behind the scenes, for when something does not add up. Read only.',
      'debug.saves.title': 'Saving, live',
      'debug.saves.intro': 'Saves and changes Tintero announces while this panel is open.',
      'debug.saves.last': 'Last save {when}.',
      'debug.saves.never': 'No save seen since this panel opened.',
      'debug.saves.pending.one': '1 change announced after the last save.',
      'debug.saves.pending.other': '{count} changes announced after the last save.',
      'debug.saves.none': 'Nothing yet. Write something and it will show up here.',
      'debug.saves.clear': 'Clear',
      'debug.event.project.saved': 'Project saved',
      'debug.event.file.saved': 'File saved',
      'debug.event.project.changed': 'Project changed',
      'debug.event.project.loaded': 'Project loaded',
      'debug.event.file.opened': 'File opened',
      'debug.event.file.closed': 'File closed',
      'debug.event.editor.activeDocumentChanged': 'Active tab changed',
      'debug.log.title': 'App log',
      'debug.log.intro': 'The last lines Tintero wrote to its console. Errors here usually explain a failed save or load.',
      'debug.log.load': 'Read the log',
      'debug.log.reload': 'Read again',
      'debug.log.copy': 'Copy log',
      'debug.log.copied': 'Log copied.',
      'debug.log.summary': '{errors} errors and {warnings} warnings in {total} lines.',
      'debug.log.clean': 'No errors or warnings.',
      'debug.log.showAll': 'Show every line',
      'debug.log.showProblems': 'Errors and warnings only',
      'debug.history.title': 'Check history',
      'debug.history.intro': 'Each check is kept on this device, so you can tell when something broke.',
      'debug.history.none': 'No checks stored yet.',
      'debug.history.line': 'Problems: {problems} · Warnings: {warnings} · Chapters: {chapters} · Documents: {docs}',
      'debug.cloud.title': 'Cloud',
      'debug.cloud.intro': 'Compares the project with its latest cloud backup: what changed and what has not been uploaded yet.',
      'debug.cloud.compare': 'Compare with the cloud',
      'debug.cloud.loading': 'Comparing…',
      'debug.cloud.unavailable': 'No cloud backups for this project: {reason}',
      'debug.cloud.none': 'This project has no cloud backup yet.',
      'debug.cloud.needsNewer': 'this needs Tintero 0.10.14 or later.',
      'debug.cloud.latest': 'Latest cloud backup {when}. {count} kept.',
      'debug.cloud.locked': 'The project is encrypted and locked: names and contents cannot be read until you unlock it.',
      'debug.cloud.totals': '{changed} changed, {onlyBackup} deleted since, {onlyCurrent} created since.',
      'debug.cloud.pending.one': '1 change is not uploaded yet.',
      'debug.cloud.pending.other': '{count} changes are not uploaded yet.',
      'debug.cloud.inSync': 'Everything written here is already in the cloud.',
      'debug.cloud.family': '{family}: {changed} changed, {onlyBackup} deleted, {onlyCurrent} new',
      'section.settings': 'App settings',
      'section.openDocuments': 'Open tabs',
    },
    es: {
      'header.title': 'Salud del proyecto',
      'header.refresh': 'Actualizar',
      'tab.health': 'Salud',
      'tab.advanced': 'Avanzado',
      'error.noProject': 'Abre un proyecto para revisarlo.',
      'error.load': 'No se ha podido cargar {what}.',

      'location.title': 'Dónde se guarda este proyecto',
      'location.copy': 'Copiar',
      'location.copied': 'Carpeta copiada.',
      'location.copyManual': 'Seleccionada. Pulsa Ctrl+C (Cmd+C en Mac) para copiarla.',
      'location.none': 'Este proyecto no tiene carpeta en este dispositivo: está abierto desde la nube de Tintero o desde el navegador.',
      'location.lastSaved': 'Guardado por última vez {when}.',
      'location.expected': '¿Es la carpeta que esperabas? Si no, estás trabajando en otra copia. En la pantalla de inicio, activa Mostrar ruta en Proyectos recientes para ver la carpeta de cada proyecto que has abierto.',
      'location.cloud': 'Esta carpeta está dentro de {provider}. Si {provider} se pausa o deja los ficheros solo en línea, Tintero puede no poder leerlos. Configura la carpeta para que sus ficheros estén siempre en este dispositivo.',
      'location.external': 'Esta carpeta está en un disco externo. Si lo desconectas con Tintero abierto, tus capítulos no se podrán leer.',
      'location.network': 'Esta carpeta está en una unidad de red. Si se corta la conexión, tus capítulos no se podrán leer.',
      'location.otherDrive': 'Esta carpeta está en la unidad {drive}. Si es un disco extraíble, mantenlo conectado mientras Tintero esté abierto.',

      'chapters.title': 'Capítulos y documentos',
      'chapters.intro': 'Comprueba que cada capítulo y documento conserva su texto, sin cambiar nada.',
      'chapters.check': 'Revisar ahora',
      'chapters.checking': 'Revisando {done} de {total}…',
      'chapters.summary': 'Revisados: {chapters}, {docs}.',
      'chapters.count.one': '{count} capítulo',
      'chapters.count.other': '{count} capítulos',
      'docs.count.one': '{count} documento',
      'docs.count.other': '{count} documentos',
      'chapters.allGood': 'Todos tienen su texto.',
      'chapters.problems.one': '1 necesita tu atención.',
      'chapters.problems.other': '{count} necesitan tu atención.',
      'chapters.emptyCount.one': '1 está vacío y nunca ha tenido texto, lo normal en uno nuevo.',
      'chapters.emptyCount.other': '{count} están vacíos y nunca han tenido texto, lo normal en los nuevos.',
      'chapters.checkedAt': 'Revisado {when}.',

      'status.lostText': 'Se guardó con {words} palabras, pero ahora se lee vacío.',
      'status.editorBlank': 'El fichero guardado tiene unas {words} palabras, pero Tintero lo muestra vacío.',
      'status.unreadable': 'Tintero no ha podido leerlo.',
      'status.emptiedWithHistory': 'Ahora está vacío, pero antes tenía texto.',
      'disk.missing': 'El fichero guardado no está o no se puede leer.',
      'restore.hint': 'Para recuperarlo, ábrelo y ve a Ver > Historial (Ctrl+H). La versión del {when} tiene {words} palabras.',
      'restore.reopen': 'Cierra su pestaña y vuelve a abrirlo. Si sigue vacío, escribe a soporte y mándales el informe de abajo.',
      'restore.noVersion': 'El historial no tiene ninguna versión con texto. Busca una copia de seguridad, o escribe a soporte y mándales el informe de abajo.',

      'report.title': 'Informe para soporte',
      'report.intro': 'Si algo no cuadra, manda esto al soporte de Tintero.',
      'report.privacy': 'No lleva texto de tu libro. Sí lleva el nombre del proyecto, su carpeta, los nombres de los capítulos que señala y los últimos errores del registro de la app.',
      'report.create': 'Crear informe',
      'report.copy': 'Copiar informe',
      'report.copied': 'Informe copiado.',

      'advanced.title': 'Datos en crudo',
      'advanced.intro': 'Todo lo que Tintero guarda de este proyecto, en crudo. Útil para soporte y para quien desarrolla plugins.',
      'advanced.open': 'Abrir',
      'advanced.history': 'Historial de un capítulo o documento',
      'advanced.pick': 'Elige uno',
      'advanced.noEntries': 'Todavía no hay versiones.',
      'advanced.entryWords': '{words} palabras',
      'advanced.entryDetail': '{words} palabras, {letters} letras · {by}',

      'summary.title': 'Resumen',
      'summary.created': 'Creado',
      'summary.changed': 'Último cambio',
      'summary.saved': 'Proyecto guardado',
      'summary.chapterWords': 'Palabras en capítulos',
      'summary.docWords': 'Palabras en documentos',
      'summary.notRecorded': 'sin registrar',
      'summary.partialWords': '{words} (solo {known} de {total} tienen recuento)',
      'summary.chapters': 'Capítulos',
      'summary.docs': 'Documentos',
      'summary.folders': 'Carpetas',
      'summary.characters': 'Personajes',
      'summary.worldbuilding': 'Elementos del mundo',
      'summary.notes': 'Notas',
      'summary.id': 'Id del proyecto',
      'explorer.open': 'Abrir el explorador del proyecto',
      'explorer.loading': 'Leyendo {done} de {total}…',
      'explorer.title': 'Explorador del proyecto',

      'activity.title': 'Escritura, últimos 14 días',
      'activity.line': '{words} palabras registradas en {days} días. Racha: {streak} días. {minutes} minutos escribiendo.',
      'activity.none': 'Todavía no hay escritura registrada.',
      'activity.dayTitle': '{date}: {words} palabras',
      'activity.goals': 'Metas',
      'activity.noGoals': 'No hay metas.',
      'goal.line': '{target} {type} {cadence}',
      'goal.archived': '(archivada)',
      'goal.type.words': 'palabras',
      'goal.type.chapters': 'capítulos escritos',
      'goal.type.chaptersCreated': 'capítulos creados',
      'goal.type.characters': 'personajes',
      'goal.type.worldbuilding': 'elementos del mundo',
      'goal.type.streak': 'días seguidos',
      'goal.type.minutes': 'minutos',
      'goal.cadence.daily': 'al día',
      'goal.cadence.weekly': 'a la semana',
      'goal.cadence.monthly': 'al mes',
      'goal.cadence.total': 'en total',

      'local.title': 'Historial local',
      'local.backups': 'Copias de seguridad',
      'local.noBackups': 'Todavía no hay copias de seguridad.',
      'local.backupCount.one': '1 copia de seguridad.',
      'local.backupCount.other': '{count} copias de seguridad, la última {when}.',
      'local.recent': 'Cambios recientes',
      'local.unavailable': 'No disponible: {reason}',
      'backup.automatic': 'automática',
      'backup.manual': 'manual',

      'ex.items': 'Capítulos y documentos',
      'ex.backups': 'Copias de seguridad',
      'ex.activity': 'Actividad',
      'ex.search': 'Buscar',
      'ex.copyAll': 'Copiar todo en JSON',
      'ex.copied': 'Copiado',
      'ex.copyManual': 'Seleccionado: pulsa Ctrl+C',
      'ex.col.name': 'Nombre',
      'ex.col.kind': 'Tipo',
      'ex.col.words': 'Palabras',
      'ex.col.created': 'Creado',
      'ex.col.modified': 'Modificado',
      'ex.col.versions': 'Versiones',
      'ex.col.snapshots': 'Instantáneas',
      'ex.col.status': 'Revisión',
      'ex.col.date': 'Fecha',
      'ex.col.type': 'Tipo',
      'ex.col.label': 'Etiqueta',
      'ex.col.notes': 'Notas',
      'ex.col.objective': 'Meta',
      'ex.col.minutes': 'Minutos',
      'ex.metadata': 'Metadatos',
      'ex.history': 'Historial local (Ver > Historial)',
      'ex.snapshots': 'Instantáneas',
      'ex.goals': 'Metas',
      'ex.none': 'Ninguno.',
      'ex.noMatch': 'Nada coincide.',
      'ex.current': 'Se ve ahora',
      'ex.currentValue': '{chars} caracteres, leído de {source}',
      'ex.unsaved': 'con cambios sin guardar',
      'ex.disk': 'Fichero guardado',
      'ex.diskWords': '{words} palabras',
      'ex.diskMissing': 'no está',
      'ex.agentSession': 'en esta sesión',
      'ex.letters': 'letras',
      'ex.status.ok': 'Bien',
      'ex.status.empty': 'Vacío, nuevo',
      'ex.status.lostText': 'Perdió el texto',
      'ex.status.editorBlank': 'Sale en blanco',
      'ex.status.unreadable': 'Ilegible',
      'ex.status.emptiedWithHistory': 'Vaciado',
      'ex.status.unchecked': 'Sin revisar',

      'by.author': 'tú',
      'by.app': 'Tintero',
      'by.agent': 'un agente de IA',
      'by.plugin': 'un plugin',

      'kind.chapter': 'Capítulo',
      'kind.doc': 'Documento',

      'section.metadata': 'Proyecto',
      'section.files': 'Capítulos',
      'section.docs': 'Documentos',
      'section.characters': 'Personajes',
      'section.worldbuilding': 'Mundo',
      'section.notes': 'Notas',
      'section.plotGrids': 'Rejillas de trama',
      'section.cardboards': 'Tableros',
      'section.collections': 'Colecciones',
      'section.tags': 'Etiquetas',
      'section.images': 'Imágenes',
      'section.folders': 'Carpetas',
      'section.bookmarks': 'Marcadores',
      'section.writingGoals': 'Metas de escritura',
      'section.wordCountLog': 'Palabras por día',
      'section.writingMinutesLog': 'Minutos por día',
      'section.timelines': 'Líneas de tiempo',
      'section.flowMaps': 'Mapas de flujo',
      'section.sources': 'Fuentes',
      'section.media': 'Audio y PDF',
      'section.templates': 'Plantillas de mundo',
      'section.backups': 'Copias de seguridad',
      'ex.source.editor': 'la pestaña abierta',
      'ex.source.disk': 'el fichero guardado',

      'dialog.search': 'Buscar',
      'dialog.copy': 'Copiar JSON',
      'dialog.copied': 'Copiado',
      'dialog.copyManual': 'Seleccionado: pulsa Ctrl+C',
      'dialog.empty': 'No hay nada.',
      'dialog.noMatch': 'Nada coincide.',

      'tab.debug': 'Depuración',
      'safety.title': 'Protección',
      'safety.unsaved.one': '1 pestaña abierta tiene cambios sin guardar en disco.',
      'safety.unsaved.other': '{count} pestañas abiertas tienen cambios sin guardar en disco.',
      'safety.unsavedHint': 'Si Tintero se cierra ahora, esos cambios se pierden. Se guardan solos en unos segundos; si siguen aquí, guarda a mano.',
      'safety.unprotected.one': '1 elemento no tiene historial local ni recuento de palabras.',
      'safety.unprotected.other': '{count} elementos no tienen historial local ni recuento de palabras.',
      'safety.unprotectedHint': 'Si uno se queda en blanco, nada lo detectará y no habrá versión que restaurar. Haz una copia de seguridad, o edítalos y guárdalos una vez para que tengan versión.',
      'safety.noHistory': 'Sin historial local: {count} de {total}.',
      'safety.allCovered': 'Todo lo que tiene texto tiene al menos una versión en su historial.',
      'safety.backupNone': 'Este proyecto no tiene copias de seguridad locales.',
      'safety.backupLatest': 'Última copia {when} ({type}).',
      'safety.changedSince.one': '1 elemento ha cambiado después.',
      'safety.changedSince.other': '{count} elementos han cambiado después.',
      'safety.nothingSince': 'No ha cambiado nada después.',
      'safety.backupStale': 'Esa copia tiene {days} días o más y hay cambios posteriores. Haz una ahora en Fichero > Puntos de Restauración.',
      'safety.previous': 'Desde la revisión anterior ({when}):',
      'safety.wentEmpty': 'Se han quedado vacíos: {names}',
      'safety.disappeared': 'Han desaparecido: {names}',
      'safety.added': 'Nuevos: {count}',
      'safety.noChange': 'Nada se ha vaciado ni ha desaparecido.',
      'safety.showList': 'Ver la lista',
      'status.title': 'Avance por estado',
      'status.none': 'Sin estado',
      'status.line.one': '1 capítulo · {words} palabras',
      'status.line.other': '{count} capítulos · {words} palabras',
      'status.lineNoWords.one': '1 capítulo',
      'status.lineNoWords.other': '{count} capítulos',
      'status.linePartial.one': '1 capítulo · {words} palabras en {known}',
      'status.linePartial.other': '{count} capítulos · {words} palabras en {known}',
      'status.empty': 'Ningún capítulo tiene estado.',
      'debug.intro': 'Lo que Tintero hace por detrás, para cuando algo no cuadra. Solo lectura.',
      'debug.saves.title': 'Guardado en vivo',
      'debug.saves.intro': 'Los guardados y cambios que Tintero anuncia mientras este panel está abierto.',
      'debug.saves.last': 'Último guardado {when}.',
      'debug.saves.never': 'Ningún guardado desde que se abrió el panel.',
      'debug.saves.pending.one': '1 cambio anunciado después del último guardado.',
      'debug.saves.pending.other': '{count} cambios anunciados después del último guardado.',
      'debug.saves.none': 'Nada todavía. Escribe algo y aparecerá aquí.',
      'debug.saves.clear': 'Vaciar',
      'debug.event.project.saved': 'Proyecto guardado',
      'debug.event.file.saved': 'Fichero guardado',
      'debug.event.project.changed': 'Proyecto cambiado',
      'debug.event.project.loaded': 'Proyecto cargado',
      'debug.event.file.opened': 'Fichero abierto',
      'debug.event.file.closed': 'Fichero cerrado',
      'debug.event.editor.activeDocumentChanged': 'Cambio de pestaña',
      'debug.log.title': 'Registro de la app',
      'debug.log.intro': 'Las últimas líneas que Tintero ha escrito en su consola. Los errores de aquí suelen explicar un guardado o una carga fallidos.',
      'debug.log.load': 'Leer el registro',
      'debug.log.reload': 'Volver a leer',
      'debug.log.copy': 'Copiar registro',
      'debug.log.copied': 'Registro copiado.',
      'debug.log.summary': '{errors} errores y {warnings} avisos en {total} líneas.',
      'debug.log.clean': 'Ni errores ni avisos.',
      'debug.log.showAll': 'Ver todas las líneas',
      'debug.log.showProblems': 'Solo errores y avisos',
      'debug.history.title': 'Historial de revisiones',
      'debug.history.intro': 'Cada revisión se guarda en este equipo, para saber cuándo se rompió algo.',
      'debug.history.none': 'Aún no hay revisiones guardadas.',
      'debug.history.line': 'Problemas: {problems} · Avisos: {warnings} · Capítulos: {chapters} · Documentos: {docs}',
      'debug.cloud.title': 'Nube',
      'debug.cloud.intro': 'Compara el proyecto con su última copia en la nube: qué ha cambiado y qué falta por subir.',
      'debug.cloud.compare': 'Comparar con la nube',
      'debug.cloud.loading': 'Comparando…',
      'debug.cloud.unavailable': 'Este proyecto no tiene copias en la nube: {reason}',
      'debug.cloud.none': 'Este proyecto aún no tiene copias en la nube.',
      'debug.cloud.needsNewer': 'hace falta Tintero 0.10.14 o posterior.',
      'debug.cloud.latest': 'Última copia en la nube {when}. Hay {count}.',
      'debug.cloud.locked': 'El proyecto está cifrado y bloqueado: no se pueden leer nombres ni contenidos hasta que lo desbloquees.',
      'debug.cloud.totals': '{changed} cambiados, {onlyBackup} borrados desde entonces, {onlyCurrent} creados desde entonces.',
      'debug.cloud.pending.one': '1 cambio aún no se ha subido.',
      'debug.cloud.pending.other': '{count} cambios aún no se han subido.',
      'debug.cloud.inSync': 'Todo lo escrito aquí ya está en la nube.',
      'debug.cloud.family': '{family}: {changed} cambiados, {onlyBackup} borrados, {onlyCurrent} nuevos',
      'section.settings': 'Ajustes de la app',
      'section.openDocuments': 'Pestañas abiertas',
    },
  };

  /**
   * `translate(key, params)` fills `{name}` placeholders. A key with `.one` and `.other` variants is
   * picked by `params.count`, with the plural rules of the language.
   */
  function translator(language) {
    const base = String(language || 'en').toLowerCase().split(/[-_]/)[0];
    const table = STRINGS[base] || STRINGS.en;
    const rules = new Intl.PluralRules(STRINGS[base] ? base : 'en');
    const pluralKey = (key, params) => {
      if (!params || typeof params.count !== 'number' || STRINGS.en[key + '.other'] === undefined) return key;
      return key + (rules.select(params.count) === 'one' ? '.one' : '.other');
    };
    return function translate(requestedKey, params) {
      const key = pluralKey(requestedKey, params);
      const template = table[key] !== undefined ? table[key] : (STRINGS.en[key] !== undefined ? STRINGS.en[key] : key);
      return template.replace(/\{(\w+)\}/g, (match, name) => (params && params[name] !== undefined ? String(params[name]) : match));
    };
  }

  // ═══════════════════════════════════════════════════════════════════════
  // WHERE THE FOLDER IS
  // ═══════════════════════════════════════════════════════════════════════

  const CLOUD_PROVIDERS = [
    { name: 'iCloud Drive', pattern: /[\\/](Mobile Documents|iCloud ?Drive|iCloudDrive)[\\/]/i },
    { name: 'OneDrive', pattern: /[\\/]OneDrive( - [^\\/]+)?[\\/]|[\\/]OneDrive-[^\\/]+[\\/]/i },
    { name: 'Dropbox', pattern: /[\\/]Dropbox( \([^)]+\))?[\\/]|[\\/]Dropbox-[^\\/]+[\\/]/i },
    { name: 'Google Drive', pattern: /Google ?Drive|[\\/]GoogleDrive-[^\\/]+[\\/]|[\\/](My Drive|Mi unidad|Mon Drive|Meine Ablage)[\\/]/i },
    { name: 'Box', pattern: /[\\/]Box( Sync)?[\\/]|[\\/]Box-Box[\\/]/ },
    { name: 'pCloud', pattern: /pCloud ?Drive|[\\/]pCloud[\\/]/i },
    { name: 'MEGA', pattern: /[\\/]MEGA( ?sync)?[\\/]|MEGAsync/i },
    { name: 'Nextcloud', pattern: /[\\/]Nextcloud[\\/]/i },
    { name: 'ownCloud', pattern: /[\\/]ownCloud[\\/]/i },
    { name: 'Synology Drive', pattern: /SynologyDrive/i },
  ];

  /** The cloud service whose synced folder holds `path`, or null. Read from the path alone. */
  function detectCloudProvider(path) {
    if (!path) return null;
    const withTrailingSeparator = path + '/';
    const match = CLOUD_PROVIDERS.find((provider) => provider.pattern.test(withTrailingSeparator));
    return match ? match.name : null;
  }

  /** `external`, `network`, `otherDrive` (a Windows letter other than C) or null for the system disk. */
  function detectDriveKind(path) {
    if (!path) return null;
    if (/^(\\\\|\/\/)/.test(path)) return 'network';
    if (/^\/Volumes\//.test(path)) return 'external';
    if (/^\/(media|run\/media|mnt)\//.test(path)) return 'external';
    const letter = /^([a-z]):[\\/]/i.exec(path);
    if (letter && letter[1].toUpperCase() !== 'C') return 'otherDrive';
    return null;
  }

  /**
   * A folder on this device is an absolute path: `/…`, `C:\…` or `\\server\…`. The host
   * sometimes hands a marker such as `cloud` for a project opened from Tintero Cloud.
   */
  function isFolderPath(path) {
    return typeof path === 'string' && /^(\/|[a-z]:[\\/]|\\\\)/i.test(path);
  }

  function driveLetter(path) {
    const letter = /^([a-z]):/i.exec(path || '');
    return letter ? letter[1].toUpperCase() + ':' : '';
  }

  // ═══════════════════════════════════════════════════════════════════════
  // TEXT OF A CHAPTER
  // ═══════════════════════════════════════════════════════════════════════

  /**
   * The plain text of a stored chapter: a ProseMirror JSON string, an already parsed document,
   * or text that is not JSON (a Markdown file), which is returned as it is.
   */
  function documentText(content) {
    if (content === null || content === undefined) return '';
    if (typeof content === 'object') return collectText(content);
    try {
      return collectText(JSON.parse(content));
    } catch {
      return String(content);
    }
  }

  function collectText(node) {
    if (!node || typeof node !== 'object') return '';
    if (typeof node.text === 'string') return node.text;
    if (!Array.isArray(node.content)) return '';
    return node.content.map(collectText).join('') + '\n';
  }

  function countWords(content) {
    return documentText(content).split(/\s+/).filter(Boolean).length;
  }

  /** Characters of text in a `ContentRead`: the host counts them when the content is a document. */
  function charsOf(read) {
    if (!read || read.content === null || read.content === undefined) return 0;
    if (typeof read.totalChars === 'number') return read.totalChars;
    return documentText(read.content).trim().length;
  }

  // ═══════════════════════════════════════════════════════════════════════
  // ASSESSMENT
  // ═══════════════════════════════════════════════════════════════════════

  function latestWithText(history) {
    const entries = history && Array.isArray(history.entries) ? history.entries : [];
    const withText = entries.filter((entry) => entry.words > 0);
    if (!withText.length) return null;
    const latest = withText.reduce((best, entry) => (entry.timestamp > best.timestamp ? entry : best));
    return { timestamp: latest.timestamp, words: latest.words, by: latest.by };
  }

  /**
   * What is wrong with one chapter or document, from what it shows now (`current`), what is saved
   * on disk (`disk`) and its local history. Only an empty item needs `disk` and `history`.
   * A chapter is expected to have text when the project recorded words for it (`wordNumber`):
   * that is the case of the bug where a failed read opened a chapter as a blank page.
   */
  function assessItem(input) {
    const current = input.current || {};
    const restorable = latestWithText(input.history);
    const verdict = (status, severity) => ({ status, severity, restorable });

    if (current.error) return verdict('unreadable', 'problem');
    if (current.chars > 0) return verdict('ok', 'ok');
    if (input.disk && input.disk.words > 0) return verdict('editorBlank', 'problem');
    if (input.kind === 'chapter' && input.meta && input.meta.wordNumber > 0) return verdict('lostText', 'problem');
    if (restorable) return verdict('emptiedWithHistory', 'warning');
    return verdict('empty', 'ok');
  }

  function summarize(results) {
    const count = (predicate) => results.filter(predicate).length;
    return {
      chapters: count((result) => result.kind === 'chapter'),
      docs: count((result) => result.kind === 'doc'),
      problems: count((result) => result.severity === 'problem'),
      warnings: count((result) => result.severity === 'warning'),
      empty: count((result) => result.status === 'empty'),
    };
  }

  // ═══════════════════════════════════════════════════════════════════════
  // PROJECT FIGURES
  // ═══════════════════════════════════════════════════════════════════════

  /** `null` when no item carries a word count: the host leaves it out for documents, and that is not zero. */
  function sumWords(list) {
    const known = list.filter((meta) => meta && typeof meta.wordNumber === 'number');
    if (list.length && !known.length) return null;
    return known.reduce((total, meta) => total + meta.wordNumber, 0);
  }

  function countKnownWords(list) {
    return list.filter((meta) => meta && typeof meta.wordNumber === 'number').length;
  }

  const TIME_FIELDS = ['createdAt', 'lastModified'];

  /** Some projects keep their dates in seconds; read as milliseconds they land in January 1970. */
  function toMillis(timestamp) {
    if (typeof timestamp !== 'number' || timestamp <= 0) return timestamp;
    return timestamp < 1e11 ? timestamp * 1000 : timestamp;
  }

  function normalizeTimes(meta) {
    if (!meta || typeof meta !== 'object') return meta;
    const copy = Object.assign({}, meta);
    TIME_FIELDS.forEach((field) => { copy[field] = toMillis(copy[field]); });
    return copy;
  }

  function timesOf(list, field) {
    return list.map((meta) => meta && meta[field]).filter((value) => typeof value === 'number' && value > 0);
  }

  /** Counts, words and the first and last dates of the chapters and documents. */
  function projectTotals(files, docs) {
    const chapters = files || [];
    const documents = docs || [];
    const all = chapters.concat(documents);
    const created = timesOf(all, 'createdAt');
    const changed = timesOf(all, 'lastModified');
    return {
      chapters: chapters.length,
      docs: documents.length,
      chapterWords: sumWords(chapters),
      chapterWordsKnown: countKnownWords(chapters),
      docWords: sumWords(documents),
      docWordsKnown: countKnownWords(documents),
      firstCreated: created.length ? Math.min.apply(null, created) : null,
      lastChanged: changed.length ? Math.max.apply(null, changed) : null,
    };
  }

  function startOfDay(timestamp) {
    const day = new Date(timestamp);
    day.setHours(0, 0, 0, 0);
    return day.getTime();
  }

  /** Midnight `offset` calendar days before `today`: counted by the calendar, so a DST change cannot skip a day. */
  function daysBefore(today, offset) {
    const day = new Date(today);
    day.setDate(day.getDate() - offset);
    return startOfDay(day.getTime());
  }

  function byDay(log, valueOf) {
    const days = new Map();
    (log || []).forEach((entry) => {
      if (!entry || typeof entry.dayTimestamp !== 'number') return;
      const day = startOfDay(entry.dayTimestamp);
      days.set(day, (days.get(day) || 0) + Math.max(0, Number(valueOf(entry)) || 0));
    });
    return days;
  }

  /** Consecutive days with words, counted back from today, or from yesterday when today has none yet. */
  function streakOf(wordsByDay, today) {
    let offset = wordsByDay.get(today) ? 0 : 1;
    let streak = 0;
    while (wordsByDay.get(daysBefore(today, offset))) {
      streak++;
      offset++;
    }
    return streak;
  }

  /**
   * The writing logged per day (`getWordCountLog`, `getWritingMinutesLog`): the last `days` days as a
   * series for a chart, and totals over the whole log.
   */
  function activitySummary(wordLog, minutesLog, now, days) {
    const span = days || 14;
    const today = startOfDay(now);
    const wordsByDay = byDay(wordLog, (entry) => entry.count);
    const minutesByDay = byDay(minutesLog, (entry) => entry.minutes);
    const objectives = new Map((wordLog || []).filter(Boolean).map((entry) => [startOfDay(entry.dayTimestamp), Number(entry.objective) || 0]));
    const series = Array.from({ length: span }, (unused, index) => {
      const day = daysBefore(today, span - 1 - index);
      return { day, words: wordsByDay.get(day) || 0, objective: objectives.get(day) || 0, minutes: minutesByDay.get(day) || 0 };
    });
    const sum = (map) => Array.from(map.values()).reduce((total, value) => total + value, 0);
    return {
      series,
      maxWords: Math.max.apply(null, series.map((point) => point.words).concat([0])),
      totalWords: sum(wordsByDay),
      activeDays: Array.from(wordsByDay.values()).filter((value) => value > 0).length,
      totalMinutes: sum(minutesByDay),
      streak: streakOf(wordsByDay, today),
    };
  }

  /** The most recently changed chapters and documents, newest first. */
  function recentChanges(items, limit) {
    return (items || [])
      .filter((item) => item && item.meta && typeof item.meta.lastModified === 'number')
      .sort((first, second) => second.meta.lastModified - first.meta.lastModified)
      .slice(0, limit || 6);
  }

  // ═══════════════════════════════════════════════════════════════════════
  // SAFETY AND DEBUGGING
  // ═══════════════════════════════════════════════════════════════════════

  const DAY_MS = 86400000;
  const STALE_BACKUP_DAYS = 7;

  function hasText(result) {
    return !!(result && result.current && result.current.chars > 0);
  }

  function hasNoHistory(result) {
    return hasText(result) && result.historyCount === 0;
  }

  /**
   * An item with text and no local version has nothing to restore if it goes blank; without a
   * recorded word count, nothing even notices that it lost its text.
   */
  function safetyNet(results) {
    const noHistory = (results || []).filter(hasNoHistory);
    return {
      noHistory,
      unprotected: noHistory.filter((result) => typeof result.meta.wordNumber !== 'number'),
    };
  }

  function latestBackup(backups) {
    const dated = (backups || []).filter((backup) => backup && typeof backup.timestamp === 'number');
    if (!dated.length) return null;
    return dated.reduce((best, backup) => (backup.timestamp > best.timestamp ? backup : best));
  }

  /** What changed after the newest local backup, and whether that backup is too old to trust. */
  function backupGap(metas, backups, now) {
    const latest = latestBackup(backups);
    const since = latest ? latest.timestamp : -Infinity;
    const changed = (metas || [])
      .filter((meta) => meta && typeof meta.lastModified === 'number' && meta.lastModified > since)
      .sort((first, second) => second.lastModified - first.lastModified);
    const ageDays = latest ? Math.floor((now - latest.timestamp) / DAY_MS) : null;
    const stale = latest ? ageDays >= STALE_BACKUP_DAYS && changed.length > 0 : changed.length > 0;
    return { latest, ageDays, changed, stale };
  }

  function unsavedItems(results) {
    return (results || []).filter((result) => result.current && result.current.unsavedChanges);
  }

  /** Chapters grouped by their status, the biggest group first and those without one last. */
  function statusBreakdown(files) {
    const groups = new Map();
    (files || []).forEach((meta) => {
      const status = meta && meta.status ? meta.status : null;
      const group = groups.get(status) || { status, count: 0, words: 0, wordsKnown: 0 };
      group.count++;
      if (typeof meta.wordNumber === 'number') {
        group.words += meta.wordNumber;
        group.wordsKnown++;
      }
      groups.set(status, group);
    });
    return Array.from(groups.values()).sort((first, second) => {
      if ((first.status === null) !== (second.status === null)) return first.status === null ? 1 : -1;
      return second.count - first.count;
    });
  }

  function clipText(text, max) {
    const value = String(text || '');
    return value.length > max ? value.slice(0, max - 1) + '…' : value;
  }

  function logText(entry) {
    return (entry && Array.isArray(entry.args) ? entry.args : []).join(' ');
  }

  /** The app keeps its last 500 console lines; errors and warnings are what explain a failure. */
  function logSummary(entries) {
    const list = Array.isArray(entries) ? entries : [];
    const recent = list
      .filter((entry) => entry && (entry.level === 'error' || entry.level === 'warn'))
      .sort((first, second) => second.timestamp - first.timestamp);
    const errors = recent.filter((entry) => entry.level === 'error');
    return {
      total: list.length,
      errors: errors.length,
      warnings: recent.length - errors.length,
      recent,
      latestError: errors[0] || null,
    };
  }

  /** The host wraps its errors as `[SomeWrapper] Error executing "call": reason`; the reader only needs the reason. */
  function cleanError(message) {
    return String(message || '').replace(/^\[[^\]]+\] Error executing "[^"]+": /, '');
  }

  function pushLimited(list, item, max) {
    return [item].concat(list || []).slice(0, max);
  }

  function itemKey(result) {
    return result.kind + ':' + result.meta.id;
  }

  function itemLabel(result) {
    const meta = result.meta || {};
    return meta.treePath || meta.title || meta.name || meta.id;
  }

  /** What a check found, small enough to keep in the plugin's storage and compare with the next one. */
  function checkSnapshot(results, at) {
    const list = results || [];
    const totals = summarize(list);
    const items = {};
    list.forEach((result) => {
      items[itemKey(result)] = { name: itemLabel(result), chars: hasText(result) ? result.current.chars : 0 };
    });
    return { at, problems: totals.problems, warnings: totals.warnings, chapters: totals.chapters, docs: totals.docs, items };
  }

  function compareChecks(previous, current) {
    if (!previous || !previous.items || !current) return null;
    const before = previous.items;
    const now = current.items;
    const keysBefore = Object.keys(before);
    return {
      since: previous.at,
      wentEmpty: keysBefore.filter((key) => now[key] && before[key].chars > 0 && now[key].chars === 0).map((key) => now[key].name),
      disappeared: keysBefore.filter((key) => !now[key]).map((key) => before[key].name),
      added: Object.keys(now).filter((key) => !before[key]).length,
    };
  }

  /** The last check whole (to compare the next one with) and the totals of the previous ones. */
  function recordCheck(store, snapshot, max) {
    const totals = { at: snapshot.at, problems: snapshot.problems, warnings: snapshot.warnings, chapters: snapshot.chapters, docs: snapshot.docs };
    return { last: snapshot, log: pushLimited(store && store.log, totals, max || 30) };
  }

  /** Changes the cloud comparison marks as `pending`: written here and not uploaded yet. */
  function cloudPending(comparison) {
    const families = comparison && Array.isArray(comparison.families) ? comparison.families : [];
    return families.reduce((total, family) => total + (family.items || []).filter((item) => item.reason === 'pending').length, 0);
  }

  // ═══════════════════════════════════════════════════════════════════════
  // REPORT (always in English: it is read by support)
  // ═══════════════════════════════════════════════════════════════════════

  function plural(count, noun) {
    return count + ' ' + noun + (count === 1 ? '' : 's');
  }

  function isoDate(timestamp) {
    if (!timestamp) return 'unknown';
    return new Date(timestamp).toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
  }

  function reportLocationLines(metadata) {
    const path = metadata && metadata.path;
    if (!isFolderPath(path)) return ['Folder: none on this device (opened from the cloud or the browser)'];
    const lines = ['Folder: ' + path];
    const provider = detectCloudProvider(path);
    const drive = detectDriveKind(path);
    if (provider) lines.push('Cloud folder: ' + provider);
    if (drive) lines.push('Drive: ' + drive);
    return lines;
  }

  function reportItemLines(result) {
    const meta = result.meta || {};
    const current = result.current || {};
    const lines = ['- [' + result.severity + '] ' + result.kind + ': ' + (meta.treePath || meta.name || meta.id) + ' (' + result.status + ')'];
    if (typeof meta.wordNumber === 'number') lines.push('  recorded words: ' + meta.wordNumber);
    lines.push('  shows now: ' + (current.error ? 'error: ' + current.error : current.chars + ' characters, read from ' + (current.source || 'unknown')));
    lines.push('  saved file: ' + describeDisk(result.disk));
    if (typeof result.historyCount === 'number') lines.push('  history versions: ' + result.historyCount);
    if (result.restorable) lines.push('  latest version with text: ' + isoDate(result.restorable.timestamp) + ', ' + result.restorable.words + ' words, by ' + result.restorable.by);
    return lines;
  }

  function describeDisk(disk) {
    if (!disk) return 'not checked';
    if (disk.error) return 'error: ' + disk.error;
    if (disk.missing) return 'missing';
    return disk.words + ' words';
  }

  function buildReport(input) {
    const results = input.results || [];
    const totals = summarize(results);
    const flagged = results.filter((result) => result.severity !== 'ok');
    const lines = [
      'Tintero Project Health report',
      'Plugin version: ' + input.pluginVersion,
      'Platform: ' + (input.platform || 'unknown'),
      'Created: ' + isoDate(input.generatedAt),
      '',
      'Project: ' + ((input.metadata && input.metadata.name) || 'unknown'),
      'Last saved: ' + isoDate(input.metadata && input.metadata.lastModified),
    ].concat(reportLocationLines(input.metadata), [
      '',
      'Checked: ' + results.length + ' (' + plural(totals.problems, 'problem') + ', ' + plural(totals.warnings, 'warning') + ', ' + totals.empty + ' empty)',
    ]);
    flagged.forEach((result) => lines.push.apply(lines, reportItemLines(result)));
    return lines.concat(
      [''],
      reportSafetyLines(results),
      reportBackupLines(input, results),
      reportCheckDiffLines(input.previousCheck, checkSnapshot(results, input.generatedAt)),
      reportLogLines(input.logs),
    ).join('\n');
  }

  const REPORT_LIST_LIMIT = 20;

  function listedItems(title, items) {
    const lines = [title + ': ' + items.length];
    items.slice(0, REPORT_LIST_LIMIT).forEach((result) => lines.push('  - ' + result.kind + ': ' + itemLabel(result)));
    if (items.length > REPORT_LIST_LIMIT) lines.push('  … and ' + (items.length - REPORT_LIST_LIMIT) + ' more');
    return lines;
  }

  function reportSafetyLines(results) {
    const safety = safetyNet(results);
    return listedItems('No history and no word count', safety.unprotected)
      .concat(['No local history: ' + safety.noHistory.length], listedItems('Unsaved tabs', unsavedItems(results)));
  }

  function reportBackupLines(input, results) {
    const metas = input.files || input.docs
      ? (input.files || []).concat(input.docs || [])
      : results.map((result) => result.meta);
    if (!input.backups) return ['Last local backup: not read'];
    const gap = backupGap(metas, input.backups, input.generatedAt);
    const changed = plural(gap.changed.length, 'item') + ' changed since';
    if (!gap.latest) return ['Last local backup: none, ' + changed.replace(' since', '')];
    return ['Last local backup: ' + isoDate(gap.latest.timestamp) + ' (' + (gap.latest.type || 'unknown') + '), ' + changed];
  }

  function reportCheckDiffLines(previous, current) {
    const diff = compareChecks(previous, current);
    if (!diff) return ['Previous check: none stored'];
    const names = (list) => (list.length ? list.slice(0, REPORT_LIST_LIMIT).join(', ') : 'none');
    return [
      'Previous check: ' + isoDate(diff.since),
      'Went empty since previous check: ' + names(diff.wentEmpty),
      'Disappeared since previous check: ' + names(diff.disappeared),
      'New since previous check: ' + diff.added,
    ];
  }

  const REPORT_LOG_LIMIT = 15;

  function reportLogLines(logs) {
    if (!logs) return ['App log: not read'];
    const summary = logSummary(logs);
    const lines = ['App log: ' + plural(summary.errors, 'error') + ', ' + plural(summary.warnings, 'warning') + ' (of ' + summary.total + ' lines)'];
    summary.recent.slice(0, REPORT_LOG_LIMIT).forEach((entry) => {
      lines.push('  [' + entry.level + '] ' + isoDate(entry.timestamp) + ' ' + entry.source + ': ' + clipText(logText(entry), 300));
    });
    return lines;
  }

  // ═══════════════════════════════════════════════════════════════════════
  // CALLING THE HOST POLITELY
  // ═══════════════════════════════════════════════════════════════════════

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /** The host allows 100 calls a second: when it refuses one, wait out the second and try again. */
  async function withRetry(operation, options) {
    const waitMs = options && options.waitMs !== undefined ? options.waitMs : 1100;
    const attempts = options && options.attempts ? options.attempts : 4;
    for (let attempt = 1; ; attempt++) {
      try {
        return await operation();
      } catch (error) {
        if (!error || error.code !== 'RATE_LIMITED' || attempt >= attempts) throw error;
        await sleep(waitMs);
      }
    }
  }

  /**
   * Spaces the calls so they stay under the host limit. Being refused still works thanks to
   * withRetry, but every refusal writes a warning to the app log this plugin shows.
   */
  /** Cloud backup calls arrived in Tintero 0.10.14; 0.10.13 runs the rest of the plugin. */
  function hasCloudBackups(backupApi) {
    return !!backupApi && typeof backupApi.listCloud === 'function' && typeof backupApi.compareCloud === 'function';
  }

  function createPacer(maxCalls, windowMs) {
    const stamps = [];
    const forget = (now) => {
      while (stamps.length && stamps[0] <= now - windowMs) stamps.shift();
    };
    return async function acquire() {
      forget(Date.now());
      while (stamps.length >= maxCalls) {
        await sleep(stamps[0] + windowMs - Date.now() + 1);
        forget(Date.now());
      }
      stamps.push(Date.now());
    };
  }

  async function mapLimited(items, limit, worker) {
    const results = new Array(items.length);
    let next = 0;
    const lane = async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await worker(items[index], index);
      }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, lane));
    return results;
  }

  const core = {
    PLUGIN_VERSION,
    STRINGS,
    translator,
    detectCloudProvider,
    detectDriveKind,
    driveLetter,
    isFolderPath,
    toMillis,
    normalizeTimes,
    documentText,
    countWords,
    charsOf,
    assessItem,
    summarize,
    projectTotals,
    activitySummary,
    recentChanges,
    safetyNet,
    backupGap,
    unsavedItems,
    statusBreakdown,
    clipText,
    logText,
    logSummary,
    pushLimited,
    cleanError,
    checkSnapshot,
    compareChecks,
    recordCheck,
    cloudPending,
    buildReport,
    withRetry,
    createPacer,
    hasCloudBackups,
    mapLimited,
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = core;
  }

  if (typeof registerPlugin === 'function' && typeof tintero === 'object') {
    bootPanel(core);
  }

  // ═══════════════════════════════════════════════════════════════════════
  // PANEL
  // ═══════════════════════════════════════════════════════════════════════

  function bootPanel(core) {
    const SECTIONS = [
      { key: 'metadata', fetch: () => tintero.project.getMetadata() },
      { key: 'files', fetch: () => tintero.project.getFiles() },
      { key: 'docs', fetch: () => tintero.project.getDocs() },
      { key: 'characters', fetch: () => tintero.project.getCharacters() },
      { key: 'worldbuilding', fetch: () => tintero.project.getWorldbuilding() },
      { key: 'notes', fetch: () => tintero.project.getNotes() },
      { key: 'plotGrids', fetch: () => tintero.project.getPlotGrids() },
      { key: 'cardboards', fetch: () => tintero.project.getCardboards() },
      { key: 'collections', fetch: () => tintero.project.getCollections() },
      { key: 'tags', fetch: () => tintero.project.getTags() },
      { key: 'images', fetch: () => tintero.project.getImages() },
      { key: 'folders', fetch: () => tintero.project.getFolders() },
      { key: 'bookmarks', fetch: () => tintero.project.getBookmarks() },
      { key: 'writingGoals', fetch: () => tintero.project.getWritingGoals() },
      { key: 'wordCountLog', fetch: () => tintero.project.getWordCountLog() },
      { key: 'writingMinutesLog', fetch: () => tintero.project.getWritingMinutesLog() },
      { key: 'timelines', fetch: () => tintero.project.getTimelines() },
      { key: 'flowMaps', fetch: () => tintero.project.getFlowMaps() },
      { key: 'sources', fetch: () => tintero.citations.getSources() },
      { key: 'media', fetch: () => tintero.project.getMediaAssets() },
      { key: 'templates', fetch: () => tintero.project.getCustomWorldbuildingTemplates() },
      { key: 'backups', fetch: () => tintero.backup.list() },
      { key: 'settings', fetch: () => tintero.app.getSettings() },
      { key: 'openDocuments', fetch: () => tintero.editor.getOpenDocuments() },
    ];

    /** Events the save monitor listens to while the panel is alive, whatever the project. */
    const WATCHED_EVENTS = ['project.saved', 'file.saved', 'project.changed', 'project.loaded', 'file.opened', 'file.closed', 'editor.activeDocumentChanged'];
    const SAVE_EVENTS = ['project.saved', 'file.saved'];
    const EVENT_LIMIT = 60;
    const CHECK_LOG_LIMIT = 30;

    const root = document.getElementById('plugin-root');
    const state = {
      language: 'en',
      translate: core.translator('en'),
      tab: 'health',
      loading: true,
      metadata: null,
      platform: '',
      check: null,
      report: '',
      sections: null,
      explorer: null,
      historyItems: null,
      historyTarget: '',
      history: null,
      backups: null,
      checkStore: null,
      previousCheck: null,
      events: [],
      logs: null,
      logMode: 'problems',
      cloud: null,
      openLists: {},
    };
    let progressFrame = 0;
    let eventFrame = 0;

    const SEVERITY_ORDER = { problem: 0, warning: 1, ok: 2 };
    const pace = core.createPacer(80, 1000);
    const call = (operation) => core.withRetry(async () => {
      await pace();
      return operation();
    });
    const t = (key, params) => state.translate(key, params);

    // ── Formatting ──────────────────────────────────────────────────────

    function escapeHtml(value) {
      return String(value === null || value === undefined ? '' : value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function relativeTime(timestamp) {
      if (!timestamp) return '';
      const seconds = Math.round((timestamp - Date.now()) / 1000);
      const units = [['year', 31536000], ['month', 2592000], ['day', 86400], ['hour', 3600], ['minute', 60]];
      const format = new Intl.RelativeTimeFormat(state.language, { numeric: 'auto' });
      const unit = units.find(([, size]) => Math.abs(seconds) >= size);
      if (!unit) return format.format(0, 'second');
      return format.format(Math.round(seconds / unit[1]), unit[0]);
    }

    function dateTime(timestamp) {
      if (!timestamp) return '';
      return new Date(timestamp).toLocaleString(state.language, { dateStyle: 'medium', timeStyle: 'short' });
    }

    function dayLabel(timestamp) {
      return new Date(timestamp).toLocaleDateString(state.language, { day: 'numeric', month: 'short' });
    }

    /** When only some items carry a word count, the sum says how many it covers. */
    function wordFigure(value, known, total) {
      if (value === null) return t('summary.notRecorded');
      if (known < total) return t('summary.partialWords', { words: formatNumber(value), known, total });
      return formatNumber(value);
    }

    function formatNumber(value) {
      return Number(value || 0).toLocaleString(state.language);
    }

    function messageOf(error) {
      return core.cleanError((error && (error.message || error.code)) || String(error));
    }

    // ── Loading ─────────────────────────────────────────────────────────

    async function loadLanguage() {
      try {
        const language = await call(() => tintero.app.getSettingsField('generalSettings.languageIsoCode'));
        state.language = language || 'en';
      } catch {
        state.language = 'en';
      }
      state.translate = core.translator(state.language);
    }

    async function loadProject() {
      state.loading = true;
      render();
      const [metadata, platform] = await Promise.all([
        call(() => tintero.project.getMetadata()).catch(() => null),
        call(() => tintero.fs.getPlatform()).catch(() => ''),
      ]);
      state.metadata = core.normalizeTimes(metadata);
      state.platform = platform;
      state.loading = false;
      state.check = null;
      state.checkRun = null;
      state.report = '';
      state.sections = null;
      state.sectionsRequested = false;
      state.explorer = null;
      state.historyItems = null;
      state.historyItemsRequested = false;
      state.history = null;
      state.historyTarget = '';
      state.cloud = null;
      state.openLists = {};
      await loadSafetyData();
      render();
    }

    /** The backups and the stored checks the safety card compares the new check with. */
    async function loadSafetyData() {
      const [backups, checkStore] = await Promise.all([
        call(() => tintero.backup.list()).catch(() => null),
        state.metadata ? call(() => tintero.storage.get(checkStoreKey())).catch(() => null) : null,
      ]);
      state.backups = backups;
      state.checkStore = checkStore;
      state.previousCheck = checkStore ? checkStore.last : null;
    }

    function checkStoreKey() {
      return 'checks:' + state.metadata.id;
    }

    /** The check just finished becomes the "previous" one of the next; the one it is compared with stays in `previousCheck`. */
    async function storeCheck(check) {
      const snapshot = core.checkSnapshot(check.results, check.checkedAt);
      const store = core.recordCheck(state.checkStore, snapshot, CHECK_LOG_LIMIT);
      state.checkStore = store;
      try {
        await call(() => tintero.storage.set(checkStoreKey(), store));
      } catch (error) {
        console.warn('[Project Health] could not store the check', messageOf(error));
      }
    }

    // ── The check ───────────────────────────────────────────────────────

    async function listItems() {
      const [files, docs] = await Promise.all([
        call(() => tintero.project.getFiles()).catch(() => []),
        call(() => tintero.project.getDocs({ kind: 'document' })).catch(() => []),
      ]);
      return (files || []).map((meta) => ({ kind: 'chapter', meta: core.normalizeTimes(meta) }))
        .concat((docs || []).map((meta) => ({ kind: 'doc', meta: core.normalizeTimes(meta) })));
    }

    async function readCurrent(item) {
      const options = { withSource: true, blockCount: 1 };
      try {
        const read = await call(() => (item.kind === 'chapter'
          ? tintero.project.getFileContent(item.meta.id, options)
          : tintero.project.getDocContent(item.meta.id, options)));
        return { chars: core.charsOf(read), source: read && read.source, unsavedChanges: !!(read && read.unsavedChanges) };
      } catch (error) {
        return { error: messageOf(error) };
      }
    }

    async function readDisk(meta) {
      if (!meta.location) return undefined;
      try {
        const raw = await call(() => tintero.fs.readProjectFile(meta.location));
        if (raw === null || raw === undefined) return { missing: true };
        return { words: core.countWords(raw) };
      } catch (error) {
        return { error: messageOf(error) };
      }
    }

    async function readHistory(item) {
      const target = item.kind === 'chapter' ? { fileId: item.meta.id } : { docId: item.meta.id };
      try {
        return await call(() => tintero.project.listFileHistory(target));
      } catch (error) {
        return { error: messageOf(error), entries: [] };
      }
    }

    /**
     * Only an empty item is worth reading from disk. The history is read for every item: an item
     * with text and no version is one that could not be restored if it went blank.
     */
    async function inspectItem(item) {
      const current = await readCurrent(item);
      const isEmpty = !!current.error || current.chars === 0;
      const disk = isEmpty ? await readDisk(item.meta) : undefined;
      const history = await readHistory(item);
      const assessment = core.assessItem({ kind: item.kind, meta: item.meta, current, disk, history });
      const historyCount = history && !history.error ? history.entries.length : undefined;
      return Object.assign({}, item, { current, disk, historyCount }, assessment);
    }

    /** One check at a time: whoever asks while one runs waits for that same one. */
    function runCheck() {
      if (state.checkRun) return state.checkRun;
      const run = performCheck().finally(() => {
        if (state.checkRun === run) state.checkRun = null;
      });
      state.checkRun = run;
      return run;
    }

    /**
     * Works on its own `check` object: a project change resets `state.check` while this runs, and
     * then the result belongs to a project that is no longer open, so it is dropped.
     */
    async function performCheck() {
      const check = { running: true, done: 0, total: 0, results: [] };
      state.check = check;
      state.report = '';
      render();
      const items = await listItems();
      check.total = items.length;
      const results = await core.mapLimited(items, 4, async (item) => {
        const result = await inspectItem(item);
        check.done++;
        scheduleProgress();
        return result;
      });
      if (state.check !== check) return;
      state.check = { running: false, done: items.length, total: items.length, results, checkedAt: Date.now() };
      state.previousCheck = state.checkStore ? state.checkStore.last : null;
      render();
      await storeCheck(state.check);
    }

    function scheduleProgress() {
      if (progressFrame) return;
      progressFrame = requestAnimationFrame(() => {
        progressFrame = 0;
        const progress = root.querySelector('[data-role="progress"]');
        if (progress && state.check) progress.textContent = t('chapters.checking', { done: state.check.done, total: state.check.total });
      });
    }

    // ── Report and copy ─────────────────────────────────────────────────

    async function createReport() {
      if (!state.check || state.check.running) await runCheck();
      if (!state.check) return;
      await loadLogs();
      state.report = core.buildReport({
        pluginVersion: core.PLUGIN_VERSION,
        platform: state.platform,
        generatedAt: Date.now(),
        metadata: state.metadata,
        results: state.check.results,
        backups: state.backups,
        logs: state.logs && !state.logs.error ? state.logs.entries : null,
        previousCheck: state.previousCheck,
      });
      render();
      const area = root.querySelector('[data-role="report"]');
      if (area) area.scrollIntoView({ block: 'nearest' });
    }

    /**
     * The panel runs in a sandboxed frame without the clipboard permission, so the modern API can fail.
     * Then the old copy command is tried, and as a last resort the text is left selected for the user.
     */
    async function copyText(text, selectable) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // falls through to the copy command
      }
      if (selectable) {
        selectable.focus();
        selectable.select();
        try {
          if (document.execCommand('copy')) return true;
        } catch {
          // left selected for the user
        }
      }
      return false;
    }

    /** When nothing could copy, the visible text is selected so that Ctrl+C works. */
    async function copyFrom(role, copiedKey) {
      const field = root.querySelector('[data-role="' + role + '"]');
      if (!field) return;
      const copied = await copyText(field.value, field);
      if (!copied) selectVisible(root.querySelector('[data-role="' + role + '-text"]') || field);
      const message = copied ? t(copiedKey) : t('location.copyManual');
      tintero.ui.showNotification(message, copied ? 'success' : 'info').catch(() => {});
    }

    function selectVisible(element) {
      if (element.select) {
        element.focus();
        element.select();
        return;
      }
      const range = document.createRange();
      range.selectNodeContents(element);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }

    // ── Advanced ────────────────────────────────────────────────────────

    /** Every section is read once per project load: the summary, the activity and the raw data share it. */
    async function loadSections() {
      state.sectionsRequested = true;
      const entries = await core.mapLimited(SECTIONS, 6, async (section) => {
        try {
          return [section.key, { data: normalizedSection(section.key, await call(section.fetch)) }];
        } catch (error) {
          return [section.key, { error: messageOf(error) }];
        }
      });
      state.sections = Object.fromEntries(entries);
      render();
    }

    function normalizedSection(key, data) {
      if ((key !== 'files' && key !== 'docs') || !Array.isArray(data)) return data;
      return data.map(core.normalizeTimes);
    }

    function sectionData(key) {
      const section = state.sections && state.sections[key];
      return section && !section.error ? section.data : null;
    }

    function listOf(key) {
      const data = sectionData(key);
      return Array.isArray(data) ? data : [];
    }

    /** `undefined` while loading, `null` when the section could not be read. */
    function sectionCount(key) {
      if (!state.sections) return undefined;
      const section = state.sections[key];
      if (!section || section.error) return null;
      if (Array.isArray(section.data)) return section.data.length;
      return section.data ? 1 : 0;
    }

    async function loadHistoryItems() {
      state.historyItemsRequested = true;
      state.historyItems = await listItems();
      render();
    }

    async function showHistory(value) {
      state.historyTarget = value;
      state.history = null;
      render();
      if (!value) return;
      const [kind, id] = value.split(':');
      const item = (state.historyItems || []).find((candidate) => candidate.kind === kind && candidate.meta.id === id);
      if (!item) return;
      state.history = await readHistory(item);
      render();
    }

    async function openSection(key) {
      const section = SECTIONS.find((candidate) => candidate.key === key);
      if (!section) return;
      try {
        const cached = state.sections && state.sections[key];
        const data = cached && !cached.error ? cached.data : await call(section.fetch);
        await tintero.ui.openDialog({ title: t('section.' + key), width: 760, height: 580 });
        await tintero.ui.render(dialogHtml(key, data));
      } catch (error) {
        tintero.ui.showNotification(t('error.load', { what: t('section.' + key) }) + ' ' + messageOf(error), 'error').catch(() => {});
      }
    }

    function projectItems() {
      return listOf('files').map((meta) => ({ kind: 'chapter', meta }))
        .concat(listOf('docs').map((meta) => ({ kind: 'doc', meta })));
    }

    async function readSnapshots(item) {
      if (item.kind !== 'chapter') return undefined;
      try {
        return (await call(() => tintero.project.getFileSnapshots(item.meta.id))) || [];
      } catch {
        return null;
      }
    }

    /** What the explorer shows of one item: its card, its history and snapshots, and what the check found. */
    function explorerRow(item, history, snapshots, result) {
      return {
        kind: item.kind,
        meta: item.meta,
        history: history.error ? null : history.entries,
        historyError: history.error || null,
        snapshots,
        status: result ? result.status : 'unchecked',
        severity: result ? result.severity : 'ok',
        current: result ? result.current : null,
        disk: result ? result.disk : null,
      };
    }

    async function collectExplorerRows() {
      if (!state.sections) await loadSections();
      const items = projectItems();
      const checked = new Map(((state.check && state.check.results) || []).map((result) => [result.kind + ':' + result.meta.id, result]));
      state.explorer = { loading: true, done: 0, total: items.length };
      render();
      return core.mapLimited(items, 4, async (item) => {
        const [history, snapshots] = await Promise.all([readHistory(item), readSnapshots(item)]);
        state.explorer.done++;
        scheduleExplorerProgress();
        return explorerRow(item, history, snapshots, checked.get(item.kind + ':' + item.meta.id));
      });
    }

    /** The history and snapshots of every item are read when the explorer opens, not before: they are one or two calls per item. */
    async function openExplorer() {
      if (state.explorer && state.explorer.loading) return;
      try {
        const rows = await collectExplorerRows();
        state.explorer = null;
        render();
        await tintero.ui.openDialog({ title: t('explorer.title'), width: 1040, height: 720 });
        await tintero.ui.render(explorerHtml(rows));
      } catch (error) {
        state.explorer = null;
        render();
        tintero.ui.showNotification(t('error.load', { what: t('explorer.title') }) + ' ' + messageOf(error), 'error').catch(() => {});
      }
    }

    function scheduleExplorerProgress() {
      requestAnimationFrame(() => {
        const progress = root.querySelector('[data-role="explorer-progress"]');
        if (progress && state.explorer) progress.textContent = t('explorer.loading', { done: state.explorer.done, total: state.explorer.total });
      });
    }

    // ── Rendering ───────────────────────────────────────────────────────

    function render() {
      const activeElement = document.activeElement;
      const scroll = root.scrollTop;
      root.innerHTML = '<div class="ph">' + headerHtml() + bodyHtml() + '</div>';
      root.scrollTop = scroll;
      if (activeElement && activeElement.dataset && activeElement.dataset.action) {
        const again = root.querySelector('[data-action="' + activeElement.dataset.action + '"]');
        if (again) again.focus();
      }
    }

    function headerHtml() {
      const tab = (key) => '<button class="ph-tab' + (state.tab === key ? ' is-active' : '') + '" role="tab" aria-selected="' + (state.tab === key) + '" data-action="tab" data-value="' + key + '">' + escapeHtml(t('tab.' + key)) + '</button>';
      return '<div class="ph-header">'
        + '<div class="ph-title">' + escapeHtml(t('header.title')) + '</div>'
        + '<button class="ph-icon-button" data-action="refresh" title="' + escapeHtml(t('header.refresh')) + '" aria-label="' + escapeHtml(t('header.refresh')) + '">↻</button>'
        + '</div>'
        + '<div class="ph-tabs" role="tablist">' + tab('health') + tab('advanced') + tab('debug') + '</div>';
    }

    const TAB_BODIES = { health: () => healthHtml(), advanced: () => advancedHtml(), debug: () => debugHtml() };

    function bodyHtml() {
      if (state.loading) return '<div class="ph-muted ph-pad">…</div>';
      if (!state.metadata) return '<div class="ph-muted ph-pad">' + escapeHtml(t('error.noProject')) + '</div>';
      return (TAB_BODIES[state.tab] || TAB_BODIES.health)();
    }

    function card(title, content) {
      return '<section class="ph-card"><h3 class="ph-card-title">' + escapeHtml(title) + '</h3>' + content + '</section>';
    }

    function notice(kind, text) {
      return '<p class="ph-notice ph-notice-' + kind + '">' + escapeHtml(text) + '</p>';
    }

    function healthHtml() {
      return card(t('location.title'), locationHtml())
        + card(t('chapters.title'), checkHtml())
        + (state.check && !state.check.running ? card(t('safety.title'), safetyHtml(state.check)) : '')
        + card(t('report.title'), reportHtml());
    }

    // ── Safety ──────────────────────────────────────────────────────────

    function safetyHtml(check) {
      return unsavedHtml(check.results)
        + historyCoverageHtml(check.results)
        + backupGapHtml(check.results)
        + checkDiffHtml(check);
    }

    function unsavedHtml(results) {
      const unsaved = core.unsavedItems(results);
      if (!unsaved.length) return '';
      return notice('warning', t('safety.unsaved', { count: unsaved.length }))
        + namesHtml(unsaved.map(itemName))
        + '<p class="ph-hint">' + escapeHtml(t('safety.unsavedHint')) + '</p>';
    }

    function historyCoverageHtml(results) {
      const safety = core.safetyNet(results);
      const withText = results.filter((result) => result.current && result.current.chars > 0).length;
      if (!safety.noHistory.length) return notice('ok', t('safety.allCovered'));
      const lines = [];
      if (safety.unprotected.length) {
        lines.push(notice('warning', t('safety.unprotected', { count: safety.unprotected.length })));
        lines.push(foldedListHtml('unprotected', safety.unprotected.map(itemName)));
        lines.push('<p class="ph-hint">' + escapeHtml(t('safety.unprotectedHint')) + '</p>');
      }
      lines.push(muted(t('safety.noHistory', { count: safety.noHistory.length, total: withText })));
      return lines.join('');
    }

    function backupGapHtml(results) {
      if (!Array.isArray(state.backups)) return '';
      const gap = core.backupGap(results.map((result) => result.meta), state.backups, Date.now());
      if (!gap.latest) return notice('warning', t('safety.backupNone'));
      const lines = [muted(t('safety.backupLatest', { when: relativeTime(gap.latest.timestamp), type: t('backup.' + gap.latest.type) }))
        + muted(gap.changed.length ? t('safety.changedSince', { count: gap.changed.length }) : t('safety.nothingSince'))];
      if (gap.stale) lines.push(notice('warning', t('safety.backupStale', { days: STALE_BACKUP_DAYS })));
      if (gap.changed.length) lines.push(foldedListHtml('changedSince', gap.changed.map((meta) => meta.treePath || meta.title || meta.name)));
      return lines.join('');
    }

    function checkDiffHtml(check) {
      const diff = core.compareChecks(state.previousCheck, core.checkSnapshot(check.results, check.checkedAt));
      if (!diff) return '';
      const lines = [subtitleText(t('safety.previous', { when: relativeTime(diff.since) }))];
      if (diff.wentEmpty.length) lines.push(notice('problem', t('safety.wentEmpty', { names: diff.wentEmpty.join(', ') })));
      if (diff.disappeared.length) lines.push(notice('problem', t('safety.disappeared', { names: diff.disappeared.join(', ') })));
      if (!diff.wentEmpty.length && !diff.disappeared.length) lines.push(muted(t('safety.noChange')));
      if (diff.added) lines.push(muted(t('safety.added', { count: diff.added })));
      return lines.join('');
    }

    function itemName(result) {
      return result.meta.treePath || result.meta.title || result.meta.name;
    }

    function namesHtml(names) {
      return '<ul class="ph-names">' + names.map((name) => '<li>' + escapeHtml(name) + '</li>').join('') + '</ul>';
    }

    /** Long lists stay folded until asked for; the choice survives the next render. */
    function foldedListHtml(key, names) {
      if (state.openLists[key]) return namesHtml(names);
      return '<button class="ph-link" data-action="open-list" data-value="' + key + '">' + escapeHtml(t('safety.showList')) + ' (' + names.length + ')</button>';
    }

    function subtitleText(text) {
      return '<h4 class="ph-subtitle">' + escapeHtml(text) + '</h4>';
    }

    function locationHtml() {
      const metadata = state.metadata;
      if (!core.isFolderPath(metadata.path)) return notice('info', t('location.none'));
      const provider = core.detectCloudProvider(metadata.path);
      const drive = core.detectDriveKind(metadata.path);
      const warnings = [];
      if (provider) warnings.push(notice('warning', t('location.cloud', { provider })));
      if (drive) warnings.push(notice('warning', t('location.' + drive, { drive: core.driveLetter(metadata.path) })));
      return '<div class="ph-project-name">' + escapeHtml(metadata.name) + '</div>'
        + '<div class="ph-copy-row">'
        + '<div class="ph-path" data-role="path-text">' + escapeHtml(metadata.path) + '</div>'
        + '<textarea class="ph-offscreen" data-role="path" readonly tabindex="-1" aria-hidden="true">' + escapeHtml(metadata.path) + '</textarea>'
        + '<button class="ph-button" data-action="copy-path">' + escapeHtml(t('location.copy')) + '</button>'
        + '</div>'
        + (metadata.lastModified ? '<p class="ph-muted">' + escapeHtml(t('location.lastSaved', { when: relativeTime(metadata.lastModified) })) + '</p>' : '')
        + warnings.join('')
        + '<p class="ph-hint">' + escapeHtml(t('location.expected')) + '</p>';
    }

    function checkHtml() {
      const check = state.check;
      if (!check) {
        return '<p class="ph-muted">' + escapeHtml(t('chapters.intro')) + '</p>'
          + '<button class="ph-button ph-button-primary" data-action="check">' + escapeHtml(t('chapters.check')) + '</button>';
      }
      if (check.running) {
        return '<p class="ph-progress" data-role="progress" aria-live="polite">' + escapeHtml(t('chapters.checking', { done: check.done, total: check.total })) + '</p>';
      }
      return checkResultHtml(check);
    }

    function checkResultHtml(check) {
      const totals = core.summarize(check.results);
      const flagged = check.results
        .filter((result) => result.severity !== 'ok')
        .sort((first, second) => SEVERITY_ORDER[first.severity] - SEVERITY_ORDER[second.severity]);
      const summary = t('chapters.summary', { chapters: t('chapters.count', { count: totals.chapters }), docs: t('docs.count', { count: totals.docs }) });
      const lines = ['<p>' + escapeHtml(summary) + '</p>'];
      if (!flagged.length) lines.push(notice('ok', t('chapters.allGood')));
      if (flagged.length) lines.push(notice('problem', t('chapters.problems', { count: flagged.length })));
      lines.push('<ul class="ph-issues">' + flagged.map(issueHtml).join('') + '</ul>');
      if (totals.empty) lines.push('<p class="ph-muted">' + escapeHtml(t('chapters.emptyCount', { count: totals.empty })) + '</p>');
      lines.push('<div class="ph-row"><span class="ph-muted">' + escapeHtml(t('chapters.checkedAt', { when: relativeTime(check.checkedAt) })) + '</span>'
        + '<button class="ph-button" data-action="check">' + escapeHtml(t('chapters.check')) + '</button></div>');
      return lines.join('');
    }

    function issueHtml(result) {
      const meta = result.meta;
      const statusText = t('status.' + result.status, { words: result.status === 'editorBlank' ? result.disk.words : meta.wordNumber });
      const details = [statusText];
      if (result.disk && result.disk.missing) details.push(t('disk.missing'));
      details.push(remedyText(result));
      return '<li class="ph-issue ph-issue-' + result.severity + '">'
        + '<div class="ph-issue-name">' + escapeHtml(meta.title || meta.name) + ' <span class="ph-kind">' + escapeHtml(t('kind.' + result.kind)) + '</span></div>'
        + (meta.treePath ? '<div class="ph-muted ph-small">' + escapeHtml(meta.treePath) + '</div>' : '')
        + details.map((text) => '<p class="ph-issue-text">' + escapeHtml(text) + '</p>').join('')
        + '</li>';
    }

    function remedyText(result) {
      if (result.restorable) return t('restore.hint', { when: dateTime(result.restorable.timestamp), words: result.restorable.words });
      if (result.status === 'editorBlank') return t('restore.reopen');
      return t('restore.noVersion');
    }

    function reportHtml() {
      const intro = '<p class="ph-muted">' + escapeHtml(t('report.intro')) + '</p><p class="ph-hint">' + escapeHtml(t('report.privacy')) + '</p>';
      if (!state.report) return intro + '<button class="ph-button" data-action="report">' + escapeHtml(t('report.create')) + '</button>';
      return intro
        + '<textarea class="ph-report" data-role="report" readonly rows="10">' + escapeHtml(state.report) + '</textarea>'
        + '<button class="ph-button ph-button-primary" data-action="copy-report">' + escapeHtml(t('report.copy')) + '</button>';
    }

    function advancedHtml() {
      if (!state.sectionsRequested) loadSections();
      if (!state.historyItemsRequested) loadHistoryItems();
      return card(t('summary.title'), summaryHtml())
        + card(t('activity.title'), activityHtml())
        + card(t('local.title'), localHtml())
        + card(t('advanced.history'), historyHtml())
        + card(t('advanced.title'), '<p class="ph-muted">' + escapeHtml(t('advanced.intro')) + '</p>' + sectionsHtml());
    }

    // ── Debug ───────────────────────────────────────────────────────────

    function debugHtml() {
      if (!state.logs && !state.logsRequested) {
        state.logsRequested = true;
        refreshLogs();
      }
      return muted(t('debug.intro'))
        + card(t('debug.saves.title'), savesHtml())
        + card(t('debug.log.title'), logHtml())
        + card(t('debug.history.title'), checkHistoryHtml())
        + card(t('debug.cloud.title'), cloudHtml());
    }

    function timeOfDay(timestamp) {
      return new Date(timestamp).toLocaleTimeString(state.language, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    function savesHtml() {
      const events = state.events;
      const lastSave = events.find((entry) => SAVE_EVENTS.includes(entry.event));
      const pending = events.filter((entry) => entry.event === 'project.changed' && (!lastSave || entry.at > lastSave.at)).length;
      const lines = [muted(t('debug.saves.intro'))];
      lines.push('<p>' + escapeHtml(lastSave ? t('debug.saves.last', { when: relativeTime(lastSave.at) }) : t('debug.saves.never')) + '</p>');
      if (pending) lines.push(notice('warning', t('debug.saves.pending', { count: pending })));
      if (!events.length) return lines.join('') + muted(t('debug.saves.none'));
      lines.push('<ul class="ph-events">' + events.map((entry) => '<li class="' + (SAVE_EVENTS.includes(entry.event) ? 'is-save' : '') + '">'
        + '<span class="ph-time">' + escapeHtml(timeOfDay(entry.at)) + '</span>'
        + '<span>' + escapeHtml(t('debug.event.' + entry.event)) + (entry.name ? ' <span class="ph-muted">' + escapeHtml(entry.name) + '</span>' : '') + '</span>'
        + '</li>').join('') + '</ul>');
      lines.push('<button class="ph-button ph-button-small" data-action="clear-events">' + escapeHtml(t('debug.saves.clear')) + '</button>');
      return lines.join('');
    }

    function eventName(data) {
      if (!data || typeof data !== 'object') return '';
      return data.fileName || data.name || data.title || data.fileId || data.documentId || data.id || '';
    }

    function recordEvent(event, data) {
      state.events = core.pushLimited(state.events, { event, at: Date.now(), name: String(eventName(data)) }, EVENT_LIMIT);
      if (state.tab !== 'debug' || eventFrame) return;
      eventFrame = requestAnimationFrame(() => {
        eventFrame = 0;
        if (state.tab === 'debug') render();
      });
    }

    let watching = false;

    function watchEvents() {
      if (watching) return;
      watching = true;
      WATCHED_EVENTS.forEach((event) => tintero.events.on(event, (data) => recordEvent(event, data)));
      tintero.events.on('project.loaded', onProjectChange);
    }

    async function loadLogs() {
      try {
        state.logs = { entries: await call(() => tintero.debug.getLogs()), at: Date.now() };
      } catch (error) {
        state.logs = { error: messageOf(error) };
      }
    }

    async function refreshLogs() {
      await loadLogs();
      render();
    }

    const LOG_SHOWN_LIMIT = 120;

    function logLine(entry) {
      return '[' + entry.level + '] ' + new Date(entry.timestamp).toISOString() + ' ' + entry.source + ': ' + core.logText(entry);
    }

    function logHtml() {
      const intro = muted(t('debug.log.intro'));
      if (!state.logs) return intro + '<button class="ph-button ph-button-primary" data-action="load-log">' + escapeHtml(t('debug.log.load')) + '</button>';
      if (state.logs.error) return intro + notice('problem', t('local.unavailable', { reason: state.logs.error }));
      const entries = state.logs.entries || [];
      const summary = core.logSummary(entries);
      const shown = state.logMode === 'all' ? entries.slice().reverse() : summary.recent;
      const toggle = state.logMode === 'all' ? 'problems' : 'all';
      return intro
        + (summary.errors + summary.warnings
          ? notice(summary.errors ? 'problem' : 'warning', t('debug.log.summary', { errors: summary.errors, warnings: summary.warnings, total: summary.total }))
          : notice('ok', t('debug.log.clean')))
        + '<ul class="ph-log">' + shown.slice(0, LOG_SHOWN_LIMIT).map(logEntryHtml).join('') + '</ul>'
        + '<textarea class="ph-offscreen" data-role="log" readonly tabindex="-1" aria-hidden="true">' + escapeHtml(entries.map(logLine).join('\n')) + '</textarea>'
        + '<div class="ph-row">'
        + '<button class="ph-button ph-button-small" data-action="log-mode" data-value="' + toggle + '">' + escapeHtml(t(toggle === 'all' ? 'debug.log.showAll' : 'debug.log.showProblems')) + '</button>'
        + '<button class="ph-button ph-button-small" data-action="load-log">' + escapeHtml(t('debug.log.reload')) + '</button>'
        + '<button class="ph-button ph-button-small" data-action="copy-log">' + escapeHtml(t('debug.log.copy')) + '</button>'
        + '</div>';
    }

    function logEntryHtml(entry) {
      return '<li class="ph-log-' + entry.level + '">'
        + '<div class="ph-log-head"><span>' + escapeHtml(entry.level) + ' · ' + escapeHtml(entry.source) + '</span><span>' + escapeHtml(timeOfDay(entry.timestamp)) + '</span></div>'
        + '<div class="ph-log-text">' + escapeHtml(core.clipText(core.logText(entry), 600)) + '</div></li>';
    }

    function checkHistoryHtml() {
      const log = state.checkStore && Array.isArray(state.checkStore.log) ? state.checkStore.log : [];
      const intro = muted(t('debug.history.intro'));
      if (!log.length) return intro + muted(t('debug.history.none'));
      return intro + '<ul class="ph-list">' + log.map((entry) => '<li class="' + (entry.problems ? 'has-problems' : '') + '"><span>' + escapeHtml(dateTime(entry.at)) + '</span>'
        + '<span class="ph-small ph-muted">' + escapeHtml(t('debug.history.line', entry)) + '</span></li>').join('') + '</ul>';
    }

    async function compareCloud() {
      if (!core.hasCloudBackups(tintero.backup)) {
        state.cloud = { error: t('debug.cloud.needsNewer') };
        render();
        return;
      }
      state.cloud = { loading: true };
      render();
      try {
        const list = await call(() => tintero.backup.listCloud());
        const latest = list && list.backups && list.backups[0];
        const comparison = latest && !list.locked ? await call(() => tintero.backup.compareCloud(latest.id)) : null;
        state.cloud = { list, latest, comparison };
      } catch (error) {
        state.cloud = { error: messageOf(error) };
      }
      render();
    }

    function cloudHtml() {
      const cloud = state.cloud;
      const intro = muted(t('debug.cloud.intro'));
      const button = '<button class="ph-button ph-button-primary" data-action="cloud">' + escapeHtml(t('debug.cloud.compare')) + '</button>';
      if (!cloud) return intro + button;
      if (cloud.loading) return intro + '<p class="ph-progress">' + escapeHtml(t('debug.cloud.loading')) + '</p>';
      if (cloud.error) return intro + notice('info', t('debug.cloud.unavailable', { reason: cloud.error })) + button;
      if (!cloud.latest) return intro + notice('info', t('debug.cloud.none')) + button;
      const lines = [intro, muted(t('debug.cloud.latest', { when: relativeTime(Date.parse(cloud.latest.createdAt)), count: cloud.list.backups.length }))];
      if (cloud.list.locked) lines.push(notice('warning', t('debug.cloud.locked')));
      if (cloud.comparison) lines.push(cloudComparisonHtml(cloud.comparison));
      return lines.join('') + button;
    }

    function cloudComparisonHtml(comparison) {
      const pending = core.cloudPending(comparison);
      const families = (comparison.families || []).filter((family) => family.changed + family.onlyBackup + family.onlyCurrent > 0);
      return '<p>' + escapeHtml(t('debug.cloud.totals', comparison.totals)) + '</p>'
        + (pending ? notice('warning', t('debug.cloud.pending', { count: pending })) : notice('ok', t('debug.cloud.inSync')))
        + '<ul class="ph-names">' + families.map((family) => '<li>' + escapeHtml(t('debug.cloud.family', family)) + '</li>').join('') + '</ul>';
    }

    function muted(text) {
      return '<p class="ph-muted">' + escapeHtml(text) + '</p>';
    }

    function subtitle(key) {
      return '<h4 class="ph-subtitle">' + escapeHtml(t(key)) + '</h4>';
    }

    function summaryHtml() {
      const metadata = state.metadata;
      const totals = core.projectTotals(listOf('files'), listOf('docs'));
      const figure = (value) => (state.sections ? formatNumber(value) : '…');
      const words = (value, known, total) => (state.sections ? wordFigure(value, known, total) : '…');
      const count = (key) => countLabel(sectionCount(key));
      const rows = [
        ['summary.created', dateTime(metadata.createdAt || totals.firstCreated)],
        ['summary.saved', dateTime(metadata.lastModified)],
        ['summary.changed', state.sections ? dateTime(totals.lastChanged) : '…'],
        ['summary.chapters', figure(totals.chapters)],
        ['summary.chapterWords', words(totals.chapterWords, totals.chapterWordsKnown, totals.chapters)],
        ['summary.docs', figure(totals.docs)],
        ['summary.docWords', words(totals.docWords, totals.docWordsKnown, totals.docs)],
        ['summary.folders', count('folders')],
        ['summary.characters', count('characters')],
        ['summary.worldbuilding', count('worldbuilding')],
        ['summary.notes', count('notes')],
        ['summary.id', metadata.id],
      ];
      return '<dl class="ph-facts">' + rows.map(([key, text]) => '<dt>' + escapeHtml(t(key)) + '</dt><dd>' + escapeHtml(text) + '</dd>').join('') + '</dl>'
        + subtitle('status.title') + statusHtml()
        + explorerButtonHtml();
    }

    function statusLine(group) {
      const params = { count: group.count, words: formatNumber(group.words), known: group.wordsKnown };
      if (!group.wordsKnown) return t('status.lineNoWords', params);
      if (group.wordsKnown < group.count) return t('status.linePartial', params);
      return t('status.line', params);
    }

    function statusHtml() {
      if (!state.sections) return muted('…');
      const groups = core.statusBreakdown(listOf('files'));
      if (!groups.some((group) => group.status !== null)) return muted(t('status.empty'));
      const total = Math.max(listOf('files').length, 1);
      return '<ul class="ph-status">' + groups.map((group) => {
        const name = group.status === null ? t('status.none') : group.status;
        const width = Math.max(2, Math.round((group.count / total) * 100));
        return '<li><div class="ph-status-row"><span>' + escapeHtml(name) + '</span>'
          + '<span class="ph-small ph-muted">' + escapeHtml(statusLine(group)) + '</span></div>'
          + '<span class="ph-status-bar" style="width:' + width + '%"></span></li>';
      }).join('') + '</ul>';
    }

    function explorerButtonHtml() {
      if (state.explorer && state.explorer.loading) {
        return '<p class="ph-progress" data-role="explorer-progress" aria-live="polite">' + escapeHtml(t('explorer.loading', { done: state.explorer.done, total: state.explorer.total })) + '</p>';
      }
      return '<button class="ph-button ph-button-primary ph-button-wide" data-action="explorer">' + escapeHtml(t('explorer.open')) + '</button>';
    }

    function activityHtml() {
      if (!state.sections) return muted('…');
      const log = state.sections.wordCountLog;
      if (!log || log.error) return muted(t('local.unavailable', { reason: log ? log.error : '' }));
      const activity = core.activitySummary(listOf('wordCountLog'), listOf('writingMinutesLog'), Date.now(), 14);
      const summary = activity.totalWords
        ? chartHtml(activity) + '<p class="ph-small ph-muted">' + escapeHtml(t('activity.line', { words: formatNumber(activity.totalWords), days: activity.activeDays, streak: activity.streak, minutes: formatNumber(activity.totalMinutes) })) + '</p>'
        : muted(t('activity.none'));
      return summary + subtitle('activity.goals') + goalsHtml();
    }

    function chartHtml(activity) {
      const peak = Math.max(activity.maxWords, 1);
      const bars = activity.series.map((point) => {
        const height = point.words ? Math.max(4, Math.round((point.words / peak) * 100)) : 0;
        const met = point.objective && point.words >= point.objective ? ' is-met' : '';
        const title = escapeHtml(t('activity.dayTitle', { date: dayLabel(point.day), words: formatNumber(point.words) }));
        return '<span class="ph-bar' + met + '" style="height:' + height + '%" title="' + title + '"></span>';
      });
      const first = activity.series[0].day;
      const last = activity.series[activity.series.length - 1].day;
      return '<div class="ph-chart" role="img" aria-label="' + escapeHtml(t('activity.title')) + '">' + bars.join('') + '</div>'
        + '<div class="ph-chart-axis"><span>' + escapeHtml(dayLabel(first)) + '</span><span>' + escapeHtml(dayLabel(last)) + '</span></div>';
    }

    function goalsHtml() {
      const goals = listOf('writingGoals');
      if (!goals.length) return muted(t('activity.noGoals'));
      return '<ul class="ph-list">' + goals.map((goal) => '<li><span>'
        + escapeHtml((goal.title ? goal.title + ': ' : '') + t('goal.line', { target: formatNumber(goal.target), type: t('goal.type.' + goal.type), cadence: t('goal.cadence.' + goal.cadence) }))
        + (goal.archivedAt ? ' <span class="ph-muted">' + escapeHtml(t('goal.archived')) + '</span>' : '')
        + '</span></li>').join('') + '</ul>';
    }

    function localHtml() {
      if (!state.sections) return muted('…');
      return subtitle('local.backups') + backupsHtml() + subtitle('local.recent') + recentHtml();
    }

    function backupsHtml() {
      const section = state.sections.backups;
      if (!section || section.error) return muted(t('local.unavailable', { reason: section ? section.error : '' }));
      const backups = listOf('backups').slice().sort((first, second) => second.timestamp - first.timestamp);
      if (!backups.length) return muted(t('local.noBackups'));
      return muted(t('local.backupCount', { count: backups.length, when: relativeTime(backups[0].timestamp) }))
        + '<ul class="ph-list">' + backups.slice(0, 4).map((backup) => '<li><span>' + escapeHtml(dateTime(backup.timestamp)) + '</span>'
        + '<span class="ph-small ph-muted">' + escapeHtml(t('backup.' + backup.type) + (backup.label ? ' · ' + backup.label : '')) + '</span></li>').join('') + '</ul>';
    }

    function recentHtml() {
      const recent = core.recentChanges(projectItems(), 6);
      if (!recent.length) return muted(t('ex.none'));
      return '<ul class="ph-list">' + recent.map((item) => '<li><span>' + escapeHtml(item.meta.treePath || item.meta.title || item.meta.name) + '</span>'
        + '<span class="ph-small ph-muted">' + escapeHtml(recentDetail(item.meta)) + '</span></li>').join('') + '</ul>';
    }

    function recentDetail(meta) {
      const when = relativeTime(meta.lastModified);
      if (typeof meta.wordNumber !== 'number') return when;
      return when + ' · ' + t('advanced.entryWords', { words: formatNumber(meta.wordNumber) });
    }

    function sectionsHtml() {
      const rows = SECTIONS.map((section) => {
        const count = sectionCount(section.key);
        return '<li class="ph-section">'
          + '<span class="ph-section-name">' + escapeHtml(t('section.' + section.key)) + '</span>'
          + '<span class="ph-count">' + escapeHtml(countLabel(count)) + '</span>'
          + '<button class="ph-button ph-button-small" data-action="open-section" data-value="' + section.key + '"' + (count === null ? ' disabled' : '') + '>' + escapeHtml(t('advanced.open')) + '</button>'
          + '</li>';
      });
      return '<ul class="ph-sections">' + rows.join('') + '</ul>';
    }

    /** `undefined` while loading, `null` when the section could not be read. */
    function countLabel(count) {
      if (count === undefined) return '…';
      if (count === null) return '?';
      return String(count);
    }

    function historyHtml() {
      const items = state.historyItems || [];
      const options = items.map((item) => {
        const value = item.kind + ':' + item.meta.id;
        const label = (item.meta.treePath || item.meta.title || item.meta.name) + ' (' + t('kind.' + item.kind) + ')';
        return '<option value="' + escapeHtml(value) + '"' + (value === state.historyTarget ? ' selected' : '') + '>' + escapeHtml(label) + '</option>';
      });
      const select = '<select class="ph-select" data-action="history" aria-label="' + escapeHtml(t('advanced.history')) + '">'
        + '<option value="">' + escapeHtml(t('advanced.pick')) + '</option>' + options.join('') + '</select>';
      return select + historyEntriesHtml();
    }

    function historyEntriesHtml() {
      if (!state.historyTarget) return '';
      if (!state.history) return '<p class="ph-muted">…</p>';
      if (state.history.error) return notice('problem', state.history.error);
      const entries = state.history.entries.slice().reverse();
      if (!entries.length) return '<p class="ph-muted">' + escapeHtml(t('advanced.noEntries')) + '</p>';
      return '<ol class="ph-history">' + entries.map((entry) => '<li>'
        + '<span>' + escapeHtml(dateTime(entry.timestamp)) + '</span>'
        + '<span class="ph-muted">' + escapeHtml(t('advanced.entryDetail', { words: formatNumber(entry.words), letters: formatNumber(entry.letters), by: t('by.' + entry.by) })) + '</span>'
        + (entry.label ? '<span class="ph-small">' + escapeHtml(entry.label) + '</span>' : '')
        + '</li>').join('') + '</ol>';
    }

    // ── Dialog with the raw data ────────────────────────────────────────

    /** The dialog is its own frame, without this script: the data and the code it needs travel inside the HTML. */
    function dialogHtml(key, data) {
      const labels = { search: t('dialog.search'), copy: t('dialog.copy'), copied: t('dialog.copied'), copyManual: t('dialog.copyManual'), empty: t('dialog.empty'), noMatch: t('dialog.noMatch') };
      const payload = JSON.stringify({ key, data: data === undefined ? null : data, labels }).replace(/</g, '\\u003c');
      return DIALOG_STYLE
        + '<div class="dv">'
        + '<div class="dv-bar"><input class="dv-search" type="search" placeholder="' + escapeHtml(labels.search) + '" aria-label="' + escapeHtml(labels.search) + '">'
        + '<button class="dv-button" data-copy>' + escapeHtml(labels.copy) + '</button></div>'
        + '<div class="dv-list" role="list"></div>'
        + '<textarea class="dv-clip" aria-hidden="true" tabindex="-1"></textarea>'
        + '</div>'
        + '<script>window.__PROJECT_HEALTH__ = ' + payload + ';<\/script>'
        + '<script>(' + dialogScript.toString() + ')();<\/script>';
    }

    /** Like the raw-data dialog, the explorer is its own frame: everything it shows travels inside its HTML. */
    function explorerHtml(rows) {
      const labels = Object.fromEntries(Object.keys(core.STRINGS.en)
        .filter((key) => /^(ex|by|kind|backup|goal)\./.test(key))
        .map((key) => [key, t(key)]));
      const payload = JSON.stringify({
        language: state.language,
        labels,
        project: state.metadata,
        platform: state.platform,
        rows,
        backups: listOf('backups'),
        wordLog: listOf('wordCountLog'),
        minutesLog: listOf('writingMinutesLog'),
        goals: listOf('writingGoals'),
      }).replace(/</g, '\\u003c');
      return EXPLORER_STYLE
        + '<div class="ex">'
        + '<div class="ex-bar"><div class="ex-tabs" role="tablist"></div>'
        + '<input class="ex-search" type="search" placeholder="' + escapeHtml(t('ex.search')) + '" aria-label="' + escapeHtml(t('ex.search')) + '">'
        + '<button class="ex-button" data-copy>' + escapeHtml(t('ex.copyAll')) + '</button></div>'
        + '<div class="ex-body"></div>'
        + '<textarea class="ex-clip" aria-hidden="true" tabindex="-1"></textarea>'
        + '</div>'
        + '<script>window.__PROJECT_EXPLORER__ = ' + payload + ';<\/script>'
        + '<script>(' + explorerScript.toString() + ')();<\/script>';
    }

    // ── Events ──────────────────────────────────────────────────────────

    const ACTIONS = {
      tab: (value) => { state.tab = value; render(); },
      refresh: () => reload(),
      check: () => runCheck(),
      report: () => createReport(),
      'copy-path': () => copyFrom('path', 'location.copied'),
      'copy-report': () => copyFrom('report', 'report.copied'),
      'open-section': (value) => openSection(value),
      explorer: () => openExplorer(),
      'open-list': (value) => { state.openLists[value] = true; render(); },
      'clear-events': () => { state.events = []; render(); },
      'load-log': () => refreshLogs(),
      'log-mode': (value) => { state.logMode = value; render(); },
      'copy-log': () => copyFrom('log', 'debug.log.copied'),
      cloud: () => compareCloud(),
    };

    root.addEventListener('click', (event) => {
      const target = event.target.closest('[data-action]');
      if (!target || target.tagName === 'SELECT' || !ACTIONS[target.dataset.action]) return;
      ACTIONS[target.dataset.action](target.dataset.value);
    });

    root.addEventListener('change', (event) => {
      const target = event.target;
      if (target.dataset && target.dataset.action === 'history') showHistory(target.value);
    });

    // ── Lifecycle ───────────────────────────────────────────────────────

    const plugin = new TinteroPlugin();

    async function reload() {
      await loadProject();
      if (state.metadata) await runCheck();
    }

    plugin.onActivate = async function () {
      watchEvents();
      await loadLanguage();
      await reload();
    };

    let projectChangeTimer = 0;

    /**
     * The host calls this on every `project.changed`, that is on every edit: only another project
     * (another id) starts the panel again; an edit to the same one keeps its check, its log and its comparison.
     */
    function onProjectChange() {
      clearTimeout(projectChangeTimer);
      projectChangeTimer = setTimeout(reloadIfAnotherProject, 800);
    }

    async function reloadIfAnotherProject() {
      const metadata = await call(() => tintero.project.getMetadata()).catch(() => null);
      const openId = metadata ? metadata.id : null;
      const shownId = state.metadata ? state.metadata.id : null;
      if (openId === shownId) return;
      await reload();
    }

    plugin.onProjectChange = onProjectChange;

    registerPlugin(plugin);
  }

  // ═══════════════════════════════════════════════════════════════════════
  // DIALOG (serialised into the dialog frame: it may only use what it declares)
  // ═══════════════════════════════════════════════════════════════════════

  const DIALOG_STYLE = '<style>'
    + 'body{margin:0;padding:0;overflow:hidden}'
    + '.dv{display:flex;flex-direction:column;height:100dvh;font-family:var(--interface-font,inherit);font-size:13px;color:var(--text-primary,#e6d7c2)}'
    + '.dv-bar{display:flex;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border-color,rgba(255,255,255,.08))}'
    + '.dv-search{flex:1;min-width:0;padding:6px 10px;border-radius:6px;border:1px solid var(--border-color,rgba(255,255,255,.12));background:var(--dark-tertiary,rgba(255,255,255,.04));color:inherit;font:inherit}'
    + '.dv-button{padding:6px 12px;border-radius:6px;border:1px solid var(--border-color,rgba(255,255,255,.12));background:var(--dark-tertiary,rgba(255,255,255,.04));color:inherit;font:inherit;cursor:pointer}'
    + '.dv-button:hover{border-color:var(--accent-color,#c98a48)}'
    + '.dv-list{flex:1;overflow:auto;padding:10px 14px}'
    + '.dv-item{border:1px solid var(--border-color,rgba(255,255,255,.08));border-radius:6px;margin-bottom:6px;overflow:hidden}'
    + '.dv-item>summary{cursor:pointer;padding:7px 10px;background:var(--dark-tertiary,rgba(255,255,255,.03));font-weight:600}'
    + '.dv-id{font-weight:400;opacity:.6;margin-left:6px;font-size:11px}'
    + '.dv-json{margin:0;padding:8px 10px;font-family:var(--mono-font,ui-monospace,monospace);font-size:11.5px;white-space:pre-wrap;word-break:break-word}'
    + '.dv-empty{padding:30px;text-align:center;opacity:.7}'
    + '.dv-clip{position:fixed;left:-9999px;top:0;opacity:0}'
    + '</style>';

  function dialogScript() {
    var input = window.__PROJECT_HEALTH__;
    var data = input.data;
    var labels = input.labels;
    var items = Array.isArray(data) ? data : (data === null ? [] : [data]);
    var list = document.querySelector('.dv-list');
    var search = document.querySelector('.dv-search');
    var copyButton = document.querySelector('[data-copy]');
    var clip = document.querySelector('.dv-clip');

    function escapeHtml(value) {
      return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function nameOf(item, index) {
      if (item === null || typeof item !== 'object') return String(item);
      return item.title || item.name || item.label || item.id || ('#' + (index + 1));
    }

    function draw(query) {
      var needle = query.trim().toLowerCase();
      var shown = items
        .map(function (item, index) { return { item: item, index: index, json: JSON.stringify(item, null, 2) }; })
        .filter(function (entry) { return !needle || entry.json.toLowerCase().indexOf(needle) !== -1; });
      if (!items.length) { list.innerHTML = '<div class="dv-empty">' + escapeHtml(labels.empty) + '</div>'; return; }
      if (!shown.length) { list.innerHTML = '<div class="dv-empty">' + escapeHtml(labels.noMatch) + '</div>'; return; }
      list.innerHTML = shown.map(function (entry) {
        var id = entry.item && typeof entry.item === 'object' && entry.item.id ? '<span class="dv-id">' + escapeHtml(entry.item.id) + '</span>' : '';
        var open = shown.length === 1 ? ' open' : '';
        return '<details class="dv-item" role="listitem"' + open + '><summary>' + escapeHtml(nameOf(entry.item, entry.index)) + id + '</summary>'
          + '<pre class="dv-json">' + escapeHtml(entry.json) + '</pre></details>';
      }).join('');
    }

    function copyAll() {
      var text = JSON.stringify(data, null, 2);
      clip.value = text;
      clip.focus();
      clip.select();
      var copied = false;
      try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
      copyButton.textContent = copied ? labels.copied : labels.copyManual;
      setTimeout(function () { copyButton.textContent = labels.copy; }, 1800);
    }

    search.addEventListener('input', function () { draw(search.value); });
    copyButton.addEventListener('click', copyAll);
    draw('');
    search.focus();
  }

  // ═══════════════════════════════════════════════════════════════════════
  // EXPLORER (serialised into its own dialog frame, like the one above)
  // ═══════════════════════════════════════════════════════════════════════

  const EXPLORER_STYLE = '<style>'
    + 'body{margin:0;padding:0;overflow:hidden}'
    + '.ex{display:flex;flex-direction:column;height:100dvh;font-family:var(--interface-font,inherit);font-size:13px;color:var(--text-primary,#e6d7c2)}'
    + '.ex-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border-color,rgba(255,255,255,.08))}'
    + '.ex-tabs{display:flex;gap:4px;flex-wrap:wrap}'
    + '.ex-tab{padding:6px 10px;border-radius:6px;border:1px solid transparent;background:none;color:inherit;font:inherit;cursor:pointer;opacity:.75}'
    + '.ex-tab.is-active{opacity:1;border-color:var(--accent-color,#c98a48);color:var(--accent-color,#c98a48)}'
    + '.ex-search{flex:1;min-width:140px;padding:6px 10px;border-radius:6px;border:1px solid var(--border-color,rgba(255,255,255,.12));background:var(--dark-tertiary,rgba(255,255,255,.04));color:inherit;font:inherit}'
    + '.ex-button{padding:6px 12px;border-radius:6px;border:1px solid var(--border-color,rgba(255,255,255,.12));background:var(--dark-tertiary,rgba(255,255,255,.04));color:inherit;font:inherit;cursor:pointer}'
    + '.ex-button:hover,.ex-tab:hover{border-color:var(--accent-color,#c98a48)}'
    + '.ex-body{flex:1;overflow:auto;padding:10px 14px}'
    + '.ex-table{width:100%;border-collapse:collapse}'
    + '.ex-table th{position:sticky;top:-10px;background:var(--dark-secondary,#25211e);text-align:left;font-weight:600;padding:7px 8px;border-bottom:1px solid var(--border-color,rgba(255,255,255,.12));white-space:nowrap;cursor:pointer;user-select:none}'
    + '.ex-table th[aria-sort]{color:var(--accent-color,#c98a48)}'
    + '.ex-table td{padding:7px 8px;border-bottom:1px solid var(--border-color,rgba(255,255,255,.06));vertical-align:top}'
    + '.ex-num,.ex-table th.ex-num,.ex-table td:has(>.ex-num){text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}'
    + '.ex-date{white-space:nowrap}'
    + '.ex-row{cursor:pointer}.ex-row:hover td{background:rgba(255,255,255,.03)}'
    + '.ex-row.is-open td{background:rgba(255,255,255,.05)}'
    + '.ex-name{font-weight:600}.ex-path{opacity:.6;font-size:11.5px}'
    + '.ex-chip{display:inline-block;font-size:11px;padding:1px 6px;border-radius:999px;margin:2px 3px 0 0;background:rgba(255,255,255,.07)}'
    + '.ex-pill{display:inline-block;font-size:11.5px;padding:2px 8px;border-radius:999px;white-space:nowrap;background:var(--badge-success-bg,rgba(107,201,107,.12));color:var(--badge-success-text,#8fd18f)}'
    + '.ex-pill.problem{background:var(--badge-danger-bg,rgba(224,107,107,.14));color:var(--badge-danger-text,#ec8f8f)}'
    + '.ex-pill.warning{background:var(--badge-warning-bg,rgba(230,160,78,.14));color:var(--badge-warning-text,#e6b06e)}'
    + '.ex-pill.unchecked{background:rgba(255,255,255,.07);color:inherit}'
    + '.ex-detail{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;padding:6px 4px 14px}'
    + '.ex-detail h4{margin:4px 0 6px;font-size:12px;opacity:.75;font-weight:600}'
    + '.ex-meta{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:3px 12px;margin:0}'
    + '.ex-meta dt{opacity:.6;font-family:var(--mono-font,ui-monospace,monospace);font-size:11.5px}'
    + '.ex-meta dd{margin:0;word-break:break-word}'
    + '.ex-mini{width:100%;border-collapse:collapse;font-size:12px}'
    + '.ex-mini td{padding:4px 6px;border-bottom:1px solid var(--border-color,rgba(255,255,255,.06))}'
    + '.ex-muted{opacity:.6}'
    + '.ex-empty{padding:30px;text-align:center;opacity:.7}'
    + '.ex-goals{margin:0 0 12px;padding-left:18px}'
    + '.ex-clip{position:fixed;left:-9999px;top:0;opacity:0}'
    + '</style>';

  function explorerScript() {
    const input = window.__PROJECT_EXPLORER__;
    const labels = input.labels;
    const language = input.language;
    const app = document.querySelector('.ex');
    const tabs = app.querySelector('.ex-tabs');
    const body = app.querySelector('.ex-body');
    const search = app.querySelector('.ex-search');
    const copyButton = app.querySelector('[data-copy]');
    const clip = app.querySelector('.ex-clip');
    const view = { tab: 'items', query: '', sort: null, direction: 1, open: new Set() };

    const escapeHtml = (value) => String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const label = (key) => (labels[key] !== undefined ? labels[key] : key);
    const fill = (key, params) => label(key).replace(/\{(\w+)\}/g, (match, name) => (params[name] !== undefined ? params[name] : match));
    const dateTime = (timestamp) => (timestamp ? new Date(timestamp).toLocaleString(language, { dateStyle: 'medium', timeStyle: 'short' }) : '');
    const dateOnly = (timestamp) => (timestamp ? new Date(timestamp).toLocaleDateString(language, { dateStyle: 'medium' }) : '');
    const number = (value) => (typeof value === 'number' ? value.toLocaleString(language) : '');
    const matches = (value) => !view.query || JSON.stringify(value).toLowerCase().indexOf(view.query) !== -1;
    const empty = (key) => '<div class="ex-empty">' + escapeHtml(label(key)) + '</div>';

    const COLUMNS = [
      { key: 'name', value: (row) => (row.meta.treePath || row.meta.title || row.meta.name || '').toLowerCase() },
      { key: 'kind', value: (row) => row.kind },
      { key: 'words', value: (row) => (typeof row.meta.wordNumber === 'number' ? row.meta.wordNumber : -1), numeric: true },
      { key: 'created', value: (row) => row.meta.createdAt || 0, numeric: true },
      { key: 'modified', value: (row) => row.meta.lastModified || 0, numeric: true },
      { key: 'versions', value: (row) => (row.history ? row.history.length : -1), numeric: true },
      { key: 'snapshots', value: (row) => (row.snapshots ? row.snapshots.length : -1), numeric: true },
      { key: 'status', value: (row) => ({ problem: 0, warning: 1 }[row.severity] !== undefined ? { problem: 0, warning: 1 }[row.severity] : 2) },
    ];

    function sortedRows() {
      const rows = input.rows.filter(matches);
      const column = COLUMNS.find((candidate) => candidate.key === view.sort);
      if (!column) return rows;
      return rows.slice().sort((first, second) => {
        const a = column.value(first);
        const b = column.value(second);
        return (a < b ? -1 : a > b ? 1 : 0) * view.direction;
      });
    }

    function countOf(list) {
      return list === undefined ? '' : (list === null ? '?' : String(list.length));
    }

    function nameCell(row) {
      const meta = row.meta;
      const keywords = (meta.keywords || []).map((keyword) => '<span class="ex-chip">' + escapeHtml(keyword) + '</span>').join('');
      return '<div class="ex-name">' + escapeHtml(meta.title || meta.name) + '</div>'
        + (meta.treePath ? '<div class="ex-path">' + escapeHtml(meta.treePath) + '</div>' : '') + keywords;
    }

    function itemRowHtml(row) {
      const id = row.kind + ':' + row.meta.id;
      const open = view.open.has(id);
      const pillClass = row.status === 'unchecked' ? 'unchecked' : row.severity;
      const cells = [
        nameCell(row),
        escapeHtml(label('kind.' + row.kind)),
        '<span class="ex-num">' + (typeof row.meta.wordNumber === 'number' ? number(row.meta.wordNumber) : '') + '</span>',
        '<span class="ex-date" title="' + escapeHtml(dateTime(row.meta.createdAt)) + '">' + escapeHtml(dateOnly(row.meta.createdAt)) + '</span>',
        '<span class="ex-date" title="' + escapeHtml(dateTime(row.meta.lastModified)) + '">' + escapeHtml(dateOnly(row.meta.lastModified)) + '</span>',
        '<span class="ex-num">' + countOf(row.history) + '</span>',
        '<span class="ex-num">' + countOf(row.snapshots) + '</span>',
        '<span class="ex-pill ' + pillClass + '">' + escapeHtml(label('ex.status.' + row.status)) + '</span>',
      ];
      const line = '<tr class="ex-row' + (open ? ' is-open' : '') + '" data-row="' + escapeHtml(id) + '" tabindex="0" aria-expanded="' + open + '">'
        + cells.map((cell) => '<td>' + cell + '</td>').join('') + '</tr>';
      return line + (open ? '<tr><td colspan="8">' + detailHtml(row) + '</td></tr>' : '');
    }

    function valueText(key, value) {
      if (typeof value === 'number' && /(At|Modified)$/.test(key)) return dateTime(value) + ' (' + value + ')';
      if (Array.isArray(value)) return value.length && typeof value[0] !== 'object' ? value.join(', ') : JSON.stringify(value);
      if (value && typeof value === 'object') return JSON.stringify(value);
      return String(value);
    }

    function stateLines(row) {
      const lines = [];
      if (row.current) {
        const current = row.current.error ? row.current.error
          : fill('ex.currentValue', { chars: number(row.current.chars), source: label('ex.source.' + row.current.source) }) + (row.current.unsavedChanges ? ', ' + label('ex.unsaved') : '');
        lines.push([label('ex.current'), current]);
      }
      if (row.disk) {
        const disk = row.disk.error ? row.disk.error : (row.disk.missing ? label('ex.diskMissing') : fill('ex.diskWords', { words: number(row.disk.words) }));
        lines.push([label('ex.disk'), disk]);
      }
      return lines;
    }

    function metadataHtml(row) {
      const pairs = Object.keys(row.meta)
        .filter((key) => row.meta[key] !== undefined && row.meta[key] !== null && row.meta[key] !== '')
        .map((key) => [key, valueText(key, row.meta[key])])
        .concat(stateLines(row));
      return '<dl class="ex-meta">' + pairs.map((pair) => '<dt>' + escapeHtml(pair[0]) + '</dt><dd>' + escapeHtml(pair[1]) + '</dd>').join('') + '</dl>';
    }

    function historyHtml(row) {
      if (row.historyError) return '<p class="ex-muted">' + escapeHtml(row.historyError) + '</p>';
      const entries = (row.history || []).slice().reverse();
      if (!entries.length) return '<p class="ex-muted">' + escapeHtml(label('ex.none')) + '</p>';
      return '<table class="ex-mini">' + entries.map((entry) => '<tr>'
        + '<td class="ex-date">' + escapeHtml(dateTime(entry.timestamp)) + '</td>'
        + '<td class="ex-num">' + number(entry.words) + '</td>'
        + '<td class="ex-num ex-muted">' + number(entry.letters) + ' ' + escapeHtml(label('ex.letters')) + '</td>'
        + '<td>' + escapeHtml(label('by.' + entry.by)) + (entry.inAgentSession ? ' <span class="ex-muted">(' + escapeHtml(label('ex.agentSession')) + ')</span>' : '') + '</td>'
        + '<td class="ex-muted">' + escapeHtml(entry.label) + '</td>'
        + '</tr>').join('') + '</table>';
    }

    function snapshotsHtml(row) {
      if (row.snapshots === null) return '<p class="ex-muted">?</p>';
      const snapshots = (row.snapshots || []).slice().sort((first, second) => second.createdAt - first.createdAt);
      if (!snapshots.length) return '<p class="ex-muted">' + escapeHtml(label('ex.none')) + '</p>';
      return '<table class="ex-mini">' + snapshots.map((snapshot) => '<tr><td class="ex-date">' + escapeHtml(dateTime(snapshot.createdAt)) + '</td><td>' + escapeHtml(snapshot.name) + '</td></tr>').join('') + '</table>';
    }

    function detailHtml(row) {
      const block = (titleKey, content) => '<div><h4>' + escapeHtml(label(titleKey)) + '</h4>' + content + '</div>';
      return '<div class="ex-detail">' + block('ex.metadata', metadataHtml(row)) + block('ex.history', historyHtml(row))
        + (row.kind === 'chapter' ? block('ex.snapshots', snapshotsHtml(row)) : '') + '</div>';
    }

    function itemsHtml() {
      const rows = sortedRows();
      if (!input.rows.length) return empty('ex.none');
      if (!rows.length) return empty('ex.noMatch');
      const head = COLUMNS.map((column) => {
        const sorted = view.sort === column.key ? ' aria-sort="' + (view.direction > 0 ? 'ascending' : 'descending') + '"' : '';
        const arrow = view.sort === column.key ? (view.direction > 0 ? ' ▲' : ' ▼') : '';
        return '<th data-sort="' + column.key + '"' + sorted + (column.numeric ? ' class="ex-num"' : '') + '>' + escapeHtml(label('ex.col.' + column.key)) + arrow + '</th>';
      }).join('');
      return '<table class="ex-table"><thead><tr>' + head + '</tr></thead><tbody>' + rows.map(itemRowHtml).join('') + '</tbody></table>';
    }

    function backupsHtml() {
      const backups = input.backups.filter(matches).sort((first, second) => second.timestamp - first.timestamp);
      if (!input.backups.length) return empty('ex.none');
      if (!backups.length) return empty('ex.noMatch');
      const head = ['date', 'type', 'label', 'notes'].map((key) => '<th>' + escapeHtml(label('ex.col.' + key)) + '</th>').join('') + '<th>id</th>';
      return '<table class="ex-table"><thead><tr>' + head + '</tr></thead><tbody>' + backups.map((backup) => '<tr>'
        + '<td class="ex-date">' + escapeHtml(dateTime(backup.timestamp)) + '</td>'
        + '<td>' + escapeHtml(label('backup.' + backup.type)) + '</td>'
        + '<td>' + escapeHtml(backup.label) + '</td>'
        + '<td>' + escapeHtml(backup.observations) + '</td>'
        + '<td class="ex-muted">' + escapeHtml(backup.id) + '</td></tr>').join('') + '</tbody></table>';
    }

    function activityDays() {
      const days = new Map();
      const dayOf = (timestamp) => {
        if (!days.has(timestamp)) days.set(timestamp, { day: timestamp, words: 0, objective: 0, minutes: 0 });
        return days.get(timestamp);
      };
      input.wordLog.forEach((entry) => { const day = dayOf(entry.dayTimestamp); day.words += entry.count || 0; day.objective = entry.objective || day.objective; });
      input.minutesLog.forEach((entry) => { dayOf(entry.dayTimestamp).minutes += entry.minutes || 0; });
      return Array.from(days.values()).sort((first, second) => second.day - first.day);
    }

    function goalsListHtml() {
      if (!input.goals.length) return '';
      return '<h4>' + escapeHtml(label('ex.goals')) + '</h4><ul class="ex-goals">' + input.goals.map((goal) => '<li>'
        + escapeHtml((goal.title ? goal.title + ': ' : '') + fill('goal.line', { target: number(goal.target), type: label('goal.type.' + goal.type), cadence: label('goal.cadence.' + goal.cadence) }))
        + (goal.archivedAt ? ' <span class="ex-muted">' + escapeHtml(label('goal.archived')) + '</span>' : '')
        + ' <span class="ex-muted">' + escapeHtml(dateOnly(goal.createdAt)) + '</span></li>').join('') + '</ul>';
    }

    function activityHtml() {
      const days = activityDays().filter(matches);
      const table = days.length
        ? '<table class="ex-table"><thead><tr>' + ['date', 'words', 'objective', 'minutes'].map((key) => '<th' + (key === 'date' ? '' : ' class="ex-num"') + '>' + escapeHtml(label('ex.col.' + key)) + '</th>').join('') + '</tr></thead><tbody>'
          + days.map((day) => '<tr><td class="ex-date">' + escapeHtml(dateOnly(day.day)) + '</td><td class="ex-num">' + number(day.words) + '</td><td class="ex-num ex-muted">' + (day.objective ? number(day.objective) : '') + '</td><td class="ex-num">' + (day.minutes ? number(day.minutes) : '') + '</td></tr>').join('')
          + '</tbody></table>'
        : empty('ex.none');
      return goalsListHtml() + table;
    }

    const VIEWS = {
      items: { title: 'ex.items', count: () => input.rows.length, html: itemsHtml },
      backups: { title: 'ex.backups', count: () => input.backups.length, html: backupsHtml },
      activity: { title: 'ex.activity', count: () => activityDays().length, html: activityHtml },
    };

    function draw() {
      tabs.innerHTML = Object.keys(VIEWS).map((key) => '<button class="ex-tab' + (view.tab === key ? ' is-active' : '') + '" role="tab" aria-selected="' + (view.tab === key) + '" data-tab="' + key + '">'
        + escapeHtml(label(VIEWS[key].title)) + ' (' + VIEWS[key].count() + ')</button>').join('');
      body.innerHTML = VIEWS[view.tab].html();
    }

    function toggleRow(id) {
      if (view.open.has(id)) view.open.delete(id);
      else view.open.add(id);
      draw();
    }

    function sortBy(key) {
      view.direction = view.sort === key ? -view.direction : 1;
      view.sort = key;
      draw();
    }

    async function copyAll() {
      const everything = Object.assign({}, input);
      delete everything.labels;
      const text = JSON.stringify(everything, null, 2);
      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (error) {
        clip.value = text;
        clip.focus();
        clip.select();
        try { copied = document.execCommand('copy'); } catch (ignored) { copied = false; }
      }
      copyButton.textContent = copied ? label('ex.copied') : label('ex.copyManual');
      setTimeout(() => { copyButton.textContent = label('ex.copyAll'); }, 1800);
    }

    app.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-tab]');
      if (tab) { view.tab = tab.dataset.tab; draw(); return; }
      const header = event.target.closest('[data-sort]');
      if (header) { sortBy(header.dataset.sort); return; }
      const row = event.target.closest('[data-row]');
      if (row) toggleRow(row.dataset.row);
    });
    app.addEventListener('keydown', (event) => {
      const row = event.target.closest && event.target.closest('[data-row]');
      if (row && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); toggleRow(row.dataset.row); }
    });
    search.addEventListener('input', () => { view.query = search.value.trim().toLowerCase(); draw(); });
    copyButton.addEventListener('click', copyAll);
    draw();
  }
})();
