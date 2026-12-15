// Worker entry: serves eng.traineddata.gz from a base64 text file (the host cannot serve .gz), then loads Tesseract's worker.
const B=self.location.href.replace(/[^/]*$/,''),_f=self.fetch.bind(self);
self.fetch=async(u,o)=>{if(String(u).indexOf('eng.traineddata')>=0){const t=(await (await _f(B+'eng_traineddata_gz.b64.txt')).text()).trim(),s=atob(t),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Response(a)}return _f(u,o)};
importScripts(B+'worker.min.js');
