class Rec extends AudioWorkletProcessor{
 constructor(){super();this.b=new Float32Array(2048);this.i=0}
 process(inp){const c=inp[0]&&inp[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.i++]=c[k];if(this.i===2048){this.port.postMessage(this.b.slice(0));this.i=0}}return true}
}
registerProcessor("rec",Rec);
