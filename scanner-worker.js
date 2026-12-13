importScripts('vision.js?v=5');
self.onmessage=e=>{const {pixels,angles,limit,id}=e.data;try{const c=FisKotVision.canvas(pixels.width,pixels.height);c.getContext('2d').putImageData(pixels,0,0);const matches=FisKotVision.scan(c,angles,limit);self.postMessage({id,matches});}catch(err){self.postMessage({id,error:String(err.message||err)});}};
