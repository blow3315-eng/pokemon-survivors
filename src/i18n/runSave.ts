/**
 * Save and resume's words (`runSave.ts`: the pause menu's button, the dialog
 * Play opens over a saved run, the toasts), a table per language (`pt` is the
 * reference). The Pokémon's name and the run's clock come in as arguments.
 */
type Words = {
  /** The pause menu's button. */
  saveQuit: string
  /** Play with a saved run: the dialog's title, its note, and its three buttons. */
  ask: (name: string, clock: string) => string
  note: string
  resume: string
  fresh: string
  back: string
  /** Toasts: the run came back, or the save didn't fit. */
  resumed: string
  failed: string
}

export const RUN_SAVE_WORDS: Record<'pt' | 'en' | 'es' | 'fr' | 'zh', Words> = {
  pt: {
    saveQuit: 'Salvar e sair',
    ask: (name, clock) => `Continuar a partida salva com ${name} (${clock})?`,
    note: 'Começar uma nova apaga a partida salva.',
    resume: 'Continuar',
    fresh: 'Nova partida',
    back: 'Voltar',
    resumed: 'Partida carregada: pausada, continue quando quiser.',
    failed: 'Não deu para salvar a partida neste navegador.',
  },
  en: {
    saveQuit: 'Save & quit',
    ask: (name, clock) => `Continue your saved run with ${name} (${clock})?`,
    note: 'Starting a new run deletes the saved one.',
    resume: 'Continue',
    fresh: 'New run',
    back: 'Back',
    resumed: 'Run loaded: paused, resume when ready.',
    failed: "Couldn't save the run in this browser.",
  },
  es: {
    saveQuit: 'Guardar y salir',
    ask: (name, clock) => `¿Continuar la partida guardada con ${name} (${clock})?`,
    note: 'Empezar una nueva borra la partida guardada.',
    resume: 'Continuar',
    fresh: 'Nueva partida',
    back: 'Volver',
    resumed: 'Partida cargada: en pausa, continúa cuando quieras.',
    failed: 'No se pudo guardar la partida en este navegador.',
  },
  fr: {
    saveQuit: 'Sauver et quitter',
    ask: (name, clock) => `Reprendre la partie sauvegardée avec ${name} (${clock}) ?`,
    note: 'Commencer une nouvelle partie efface la sauvegarde.',
    resume: 'Reprendre',
    fresh: 'Nouvelle partie',
    back: 'Retour',
    resumed: 'Partie chargée : en pause, reprenez quand vous voulez.',
    failed: "Impossible de sauvegarder la partie dans ce navigateur.",
  },
  zh: {
    saveQuit: '儲存並離開',
    ask: (name, clock) => `要繼續與${name}的存檔對戰嗎（${clock}）？`,
    note: '開始新的對戰會刪除存檔。',
    resume: '繼續',
    fresh: '新對戰',
    back: '返回',
    resumed: '已載入存檔：目前暫停中，準備好就繼續。',
    failed: '無法在此瀏覽器儲存對戰。',
  },
}
