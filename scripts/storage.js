const STORAGE_KEY="finance:records";

export const loadRecords=()=>JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");
export const saveRecords=(records)=>localStorage.setItem(STORAGE_KEY,JSON.stringify(records));
export const initRecords=(seedData)=>{if(!localStorage.getItem(STORAGE_KEY)) saveRecords(seedData);}
