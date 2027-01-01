const PREFIX="diviner:";
export function getSetting(key,fallback){try{const value=localStorage.getItem(PREFIX+key);return value===null?fallback:JSON.parse(value);}catch{return fallback;}}
export function saveSetting(key,value){localStorage.setItem(PREFIX+key,JSON.stringify(value));}
export function saveLocalEntry(key,value){localStorage.setItem(key,JSON.stringify(value));}