export const NAV = [
  { href:'/dashboard', label:'الرئيسية', en:'Dashboard', icon:'⌂' }, { href:'/study', label:'الدراسة', en:'Study', icon:'◷' },
  { href:'/prayers', label:'الصلوات', en:'Prayers', icon:'✦' }, { href:'/habits', label:'العادات', en:'Habits', icon:'↗' },
  { href:'/tasks', label:'المهام', en:'Tasks', icon:'☷' }, { href:'/calendar', label:'التقويم', en:'Calendar', icon:'▦' },
  { href:'/analytics', label:'التحليلات', en:'Analytics', icon:'⌁' }, { href:'/settings', label:'الإعدادات', en:'Settings', icon:'⚙' }
];
export const MODULES: Record<string,{table:string;title:string;description:string;fields:{key:string;label:string;type?:string;options?:string[]}[]}> = {
 study:{table:'study_sessions',title:'سجل الدراسة',description:'تابع جلساتك وساعات التركيز.',fields:[{key:'subject_id',label:'المادة'},{key:'duration_minutes',label:'المدة بالدقائق',type:'number'},{key:'notes',label:'ملاحظات'}]},
 habits:{table:'habits',title:'عاداتك',description:'خطوات صغيرة تصنع فرقاً كبيراً.',fields:[{key:'name',label:'اسم العادة'},{key:'description',label:'الوصف'}]},
 tasks:{table:'tasks',title:'مهامك',description:'حوّل خططك إلى إنجازات.',fields:[{key:'title',label:'عنوان المهمة'},{key:'due_date',label:'تاريخ الاستحقاق',type:'date'},{key:'priority',label:'الأولوية',options:['low','medium','high']},{key:'category',label:'التصنيف'}]},
 prayers:{table:'prayer_completions',title:'سجل الصلوات',description:'حافظ على صلاتك وسجّل إنجازك اليومي.',fields:[{key:'prayer_name',label:'الصلاة',options:['Fajr','Dhuhr','Asr','Maghrib','Isha']},{key:'prayer_date',label:'التاريخ',type:'date'}]}
};
