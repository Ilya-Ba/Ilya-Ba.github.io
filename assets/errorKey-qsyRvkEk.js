function s(o){return(e,r="errors.unknown")=>{if(typeof e!="object"||e===null)return r;const n=e.errorCode;return n&&o[n]?o[n]:e.messageKey??r}}export{s as e};
