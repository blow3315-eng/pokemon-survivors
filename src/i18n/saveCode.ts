/**
 * The progress code's words (`ui/saveCode.ts`: Ajustes > Jogo, a guest's save
 * carried to another device as text), a table per language (`pt` is the reference).
 */
type Words = {
  /** The Ajustes row and the screen's title. */
  open: string
  title: string
  /** This device's code: what it is, and its buttons. */
  mine: string
  copy: string
  copied: string
  download: string
  /** Another device's code: what to do, the field's placeholder, its buttons. */
  theirs: string
  placeholder: string
  file: string
  load: string
  back: string
  /** A code that isn't one, the overwrite question and its answers. */
  bad: string
  confirm: string
  confirmNote: string
  yes: string
  no: string
}

export const SAVE_CODE_WORDS: Record<'pt' | 'en' | 'es' | 'fr' | 'zh', Words> = {
  pt: {
    open: 'Código do progresso',
    title: 'CÓDIGO DO PROGRESSO',
    mine: 'Este é o progresso deste aparelho. Copie ou salve o código e cole-o em outro aparelho para continuar de lá.',
    copy: 'Copiar',
    copied: 'Código copiado!',
    download: 'Salvar arquivo',
    theirs: 'Trouxe um código de outro aparelho? Cole aqui ou abra o arquivo.',
    placeholder: 'Cole o código aqui',
    file: 'Abrir arquivo',
    load: 'Carregar',
    back: 'Voltar',
    bad: 'Esse código não funcionou. Confira se copiou ele inteiro.',
    confirm: 'Trocar o progresso deste aparelho pelo do código?',
    confirmNote: 'O progresso atual deste aparelho será substituído.',
    yes: 'Trocar',
    no: 'Cancelar',
  },
  en: {
    open: 'Progress code',
    title: 'PROGRESS CODE',
    mine: "This is this device's progress. Copy or save the code and paste it on another device to carry on there.",
    copy: 'Copy',
    copied: 'Code copied!',
    download: 'Save file',
    theirs: 'Brought a code from another device? Paste it here or open the file.',
    placeholder: 'Paste the code here',
    file: 'Open file',
    load: 'Load',
    back: 'Back',
    bad: "That code didn't work. Check that you copied all of it.",
    confirm: "Replace this device's progress with the code's?",
    confirmNote: "This device's current progress will be replaced.",
    yes: 'Replace',
    no: 'Cancel',
  },
  es: {
    open: 'Código del progreso',
    title: 'CÓDIGO DEL PROGRESO',
    mine: 'Este es el progreso de este dispositivo. Copia o guarda el código y pégalo en otro dispositivo para seguir desde allí.',
    copy: 'Copiar',
    copied: '¡Código copiado!',
    download: 'Guardar archivo',
    theirs: '¿Traes un código de otro dispositivo? Pégalo aquí o abre el archivo.',
    placeholder: 'Pega el código aquí',
    file: 'Abrir archivo',
    load: 'Cargar',
    back: 'Volver',
    bad: 'Ese código no funcionó. Revisa que lo copiaste entero.',
    confirm: '¿Cambiar el progreso de este dispositivo por el del código?',
    confirmNote: 'El progreso actual de este dispositivo se reemplazará.',
    yes: 'Cambiar',
    no: 'Cancelar',
  },
  fr: {
    open: 'Code de progression',
    title: 'CODE DE PROGRESSION',
    mine: 'Voici la progression de cet appareil. Copiez ou enregistrez le code et collez-le sur un autre appareil pour continuer là-bas.',
    copy: 'Copier',
    copied: 'Code copié !',
    download: 'Enregistrer le fichier',
    theirs: "Un code venu d'un autre appareil ? Collez-le ici ou ouvrez le fichier.",
    placeholder: 'Collez le code ici',
    file: 'Ouvrir un fichier',
    load: 'Charger',
    back: 'Retour',
    bad: "Ce code n'a pas marché. Vérifiez que vous l'avez copié en entier.",
    confirm: 'Remplacer la progression de cet appareil par celle du code ?',
    confirmNote: 'La progression actuelle de cet appareil sera remplacée.',
    yes: 'Remplacer',
    no: 'Annuler',
  },
  zh: {
    open: '進度代碼',
    title: '進度代碼',
    mine: '這是此裝置的進度。複製或儲存代碼，貼到另一台裝置就能在那裡繼續。',
    copy: '複製',
    copied: '已複製代碼！',
    download: '儲存檔案',
    theirs: '帶來其他裝置的代碼了嗎？貼在這裡或開啟檔案。',
    placeholder: '在此貼上代碼',
    file: '開啟檔案',
    load: '載入',
    back: '返回',
    bad: '這個代碼無效。請確認有完整複製。',
    confirm: '要用代碼的進度取代此裝置的進度嗎？',
    confirmNote: '此裝置目前的進度將被取代。',
    yes: '取代',
    no: '取消',
  },
}
