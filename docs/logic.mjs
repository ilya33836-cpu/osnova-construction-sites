const rates={apartment:{standard:12000,comfort:18000,design:26000},commercial:{standard:12000,comfort:16000,design:22000},building:{standard:14000,comfort:20000,design:28000},facade:{standard:3500,comfort:5500,design:8500}};
export function estimate({area,type,level,materials=false}){
  const size=Number(area),rate=rates[type]?.[level];
  if(!Number.isFinite(size)||size<1||size>10000||!rate)throw new RangeError('Укажите площадь от 1 до 10 000 м² и выберите тип работ.');
  const work=Math.round(size*rate),supplies=materials?Math.round(work*.5):0;
  return {work,materials:supplies,total:work+supplies,min:Math.round((work+supplies)*.9),max:Math.round((work+supplies)*1.15)};
}
export function validateLead({name,phone,consent}){
  const errors={};
  if(typeof name!=='string'||name.trim().length<2)errors.name='Укажите имя: минимум 2 символа.';
  if(!/^[78]\d{10}$/.test(String(phone||'').replace(/\D/g,'')))errors.phone='Введите российский номер: +7 и ещё 10 цифр.';
  if(consent!==true)errors.consent='Подтвердите ознакомление с политикой.';
  return {ok:Object.keys(errors).length===0,errors};
}
