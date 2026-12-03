// The fixed words the engine adds around the user's text, per language.
// Any other language falls back to English. These are headings and column
// names only; the engine never adds a sentence of promise, price or law.

const en = {
  proposal: 'Proposal', preparedFor: 'Prepared for', preparedBy: 'Prepared by', date: 'Date', validUntil: 'Valid until',
  reference: 'Reference', contents: 'Contents', atAGlance: 'At a glance', summary: 'Summary', goals: 'Goals',
  scope: 'Scope', inScope: 'In scope', outScope: 'Out of scope', deliverables: 'Deliverables', timeline: 'Timeline',
  investment: 'Investment', options: 'Options', compare: 'Compare the options', included: 'Included', price: 'Price',
  subtotal: 'Subtotal', discount: 'Discount', total: 'Total', extras: 'Optional extras', payment: 'Payment schedule',
  due: 'Due', assumptions: 'Assumptions', terms: 'Terms', acceptance: 'Acceptance', signature: 'Signature', name: 'Name',
  page: 'Page', of: 'of', recommended: 'Recommended', item: 'Item', qty: 'Qty', unitPrice: 'Unit price', amount: 'Amount',
  from: 'From', choose: 'Choose your option', selection: 'Your selection', milestone: 'Milestone', contact: 'Contact',
  selectedOption: 'Selected option', share: 'Share of total', yes: 'Included', no: 'Not included', web: 'Interactive proposal',
  addExtras: 'Add extras', yourTotal: 'Your total', phase: 'Phase', duration: 'Duration', print: 'Print this proposal',
  percent: 'Share', acceptTo: 'To accept, tick one option and sign below', skip: 'Skip to content',
};

const pt = {
  proposal: 'Proposta', preparedFor: 'Preparada para', preparedBy: 'Preparada por', date: 'Data', validUntil: 'Válida até',
  reference: 'Referência', contents: 'Índice', atAGlance: 'Em resumo', summary: 'Resumo', goals: 'Objetivos',
  scope: 'Âmbito', inScope: 'Incluído', outScope: 'Não incluído', deliverables: 'Entregáveis', timeline: 'Calendário',
  investment: 'Investimento', options: 'Opções', compare: 'Comparar as opções', included: 'Inclui', price: 'Preço',
  subtotal: 'Subtotal', discount: 'Desconto', total: 'Total', extras: 'Extras opcionais', payment: 'Plano de pagamento',
  due: 'Prazo', assumptions: 'Pressupostos', terms: 'Condições', acceptance: 'Aceitação', signature: 'Assinatura', name: 'Nome',
  page: 'Página', of: 'de', recommended: 'Recomendada', item: 'Item', qty: 'Qtd.', unitPrice: 'Preço unitário', amount: 'Valor',
  from: 'Desde', choose: 'Escolha a sua opção', selection: 'A sua seleção', milestone: 'Marco', contact: 'Contacto',
  selectedOption: 'Opção escolhida', share: 'Parte do total', yes: 'Incluído', no: 'Não incluído', web: 'Proposta interativa',
  addExtras: 'Adicionar extras', yourTotal: 'O seu total', phase: 'Fase', duration: 'Duração', print: 'Imprimir esta proposta',
  percent: 'Parte', acceptTo: 'Para aceitar, marque uma opção e assine abaixo', skip: 'Saltar para o conteúdo',
};

const es = {
  ...en, proposal: 'Propuesta', preparedFor: 'Preparada para', preparedBy: 'Preparada por', date: 'Fecha', validUntil: 'Válida hasta',
  reference: 'Referencia', contents: 'Contenido', atAGlance: 'De un vistazo', summary: 'Resumen', goals: 'Objetivos',
  scope: 'Alcance', inScope: 'Incluido', outScope: 'No incluido', deliverables: 'Entregables', timeline: 'Calendario',
  investment: 'Inversión', options: 'Opciones', compare: 'Comparar las opciones', included: 'Incluye', price: 'Precio',
  extras: 'Extras opcionales', payment: 'Calendario de pagos', due: 'Vence', assumptions: 'Supuestos', terms: 'Condiciones',
  acceptance: 'Aceptación', signature: 'Firma', name: 'Nombre', page: 'Página', of: 'de', recommended: 'Recomendada',
  qty: 'Cant.', unitPrice: 'Precio unitario', amount: 'Importe', from: 'Desde', choose: 'Elija su opción',
  selection: 'Su selección', milestone: 'Hito', contact: 'Contacto', selectedOption: 'Opción elegida', web: 'Propuesta interactiva',
  addExtras: 'Añadir extras', yourTotal: 'Su total', phase: 'Fase', duration: 'Duración', print: 'Imprimir esta propuesta',
  acceptTo: 'Para aceptar, marque una opción y firme abajo', skip: 'Saltar al contenido',
};

const de = {
  ...en, proposal: 'Angebot', preparedFor: 'Erstellt für', preparedBy: 'Erstellt von', date: 'Datum', validUntil: 'Gültig bis',
  reference: 'Referenz', contents: 'Inhalt', atAGlance: 'Auf einen Blick', summary: 'Zusammenfassung', goals: 'Ziele',
  scope: 'Leistungsumfang', inScope: 'Enthalten', outScope: 'Nicht enthalten', deliverables: 'Lieferumfang', timeline: 'Zeitplan',
  investment: 'Investition', options: 'Varianten', compare: 'Varianten im Vergleich', included: 'Enthalten', price: 'Preis',
  subtotal: 'Zwischensumme', discount: 'Rabatt', total: 'Gesamt', extras: 'Optionale Extras', payment: 'Zahlungsplan',
  due: 'Fällig', assumptions: 'Annahmen', terms: 'Bedingungen', acceptance: 'Annahme', signature: 'Unterschrift', name: 'Name',
  page: 'Seite', of: 'von', recommended: 'Empfohlen', qty: 'Menge', unitPrice: 'Einzelpreis', amount: 'Betrag', from: 'Ab',
  choose: 'Variante wählen', selection: 'Ihre Auswahl', milestone: 'Meilenstein', contact: 'Kontakt',
  selectedOption: 'Gewählte Variante', web: 'Interaktives Angebot', addExtras: 'Extras hinzufügen', yourTotal: 'Ihre Summe',
  phase: 'Phase', duration: 'Dauer', print: 'Angebot drucken', acceptTo: 'Zur Annahme eine Variante ankreuzen und unten unterschreiben',
  skip: 'Zum Inhalt springen',
};

const ar = {
  ...en, proposal: 'عرض', preparedFor: 'مُعَدّ لـ', preparedBy: 'إعداد', date: 'التاريخ', validUntil: 'صالح حتى',
  reference: 'المرجع', contents: 'المحتويات', atAGlance: 'نظرة سريعة', summary: 'الملخص', goals: 'الأهداف',
  scope: 'النطاق', inScope: 'ضمن النطاق', outScope: 'خارج النطاق', deliverables: 'المخرجات', timeline: 'الجدول الزمني',
  investment: 'الاستثمار', options: 'الخيارات', compare: 'مقارنة الخيارات', included: 'يشمل', price: 'السعر',
  subtotal: 'المجموع الفرعي', discount: 'خصم', total: 'الإجمالي', extras: 'إضافات اختيارية', payment: 'جدول الدفع',
  due: 'الاستحقاق', assumptions: 'الافتراضات', terms: 'الشروط', acceptance: 'القبول', signature: 'التوقيع', name: 'الاسم',
  page: 'صفحة', of: 'من', recommended: 'موصى به', qty: 'الكمية', unitPrice: 'سعر الوحدة', amount: 'المبلغ', from: 'ابتداءً من',
  choose: 'اختر خيارك', selection: 'اختيارك', milestone: 'مرحلة', contact: 'التواصل', selectedOption: 'الخيار المختار',
  web: 'عرض تفاعلي', addExtras: 'أضف إضافات', yourTotal: 'إجماليك', phase: 'المرحلة', duration: 'المدة', print: 'اطبع هذا العرض',
  acceptTo: 'للقبول، حدّد خيارًا ووقّع أدناه', skip: 'انتقل إلى المحتوى',
};

const SETS = { en, pt, es, de, ar };

/** The label set for a BCP 47 language tag; English when the language has none. */
export function labelsFor(lang) {
  return SETS[String(lang || 'en').toLowerCase().split('-')[0]] || en;
}

export const LABEL_LANGS = Object.keys(SETS);
