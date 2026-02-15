import Hydra from 'hydra-synth';

class hydraVideoSynth extends Hydra{
    constructor (opts){
        super(opts)
        this.opts = opts
    }

    playHydraVideo(){

    }
    
}

// const opts = {
//     canvas: null,
//     autoLoop: true,
//     makeGlobal: true,
//     detectAudio: true,
//     numSources: 4,
//     numOutputs: 4,
//     extendTransforms: [],
//     pb: null
// }

// export function hydraVideo() {
//    const hydra = new Hydra({...opts});

//     osc()
//    .modulate(noise(3),()=>{
//     let processedTimeData = processTimeDomainData();
//     return processedTimeData[0] ? 0.01 * processedTimeData[0] : 0.01
//     })
//    .out(o0)

//     s1.initImage('./textures/img_1.png');
//     src(s1)
//     .modulateRepeatX(voronoi(4,0.5,0), ()=>{
//         let processedFrequencyData = processFrequencyDomainData();
//         return processedFrequencyData[0] ? 0.001 * processedFrequencyData[0] : 1;
//     })
//     .out(o1);

//     s2.initImage('./textures/img_2.png');
//     src(s2)
//     .modulateRotate(osc(3,0.5,0), ()=>modVal/10)
//     .out(o2);

//     s3.initImage('./textures/img_3.png');
//     src(s3)
//     .modulate(noise(() => (Math.pow(modVal, 2))))
//     .out(o3);
//     render();

// }



