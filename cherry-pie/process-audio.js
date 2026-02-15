
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
const analyzer = audioContext.createAnalyser();
analyzer.fftSize = 2048;
const bufferLength = analyzer.frequencyBinCount;
const frequencyDomainArray = new Float32Array(bufferLength);
const timeDomainArray = new Float32Array(bufferLength);

export function attachAudioToButton() {
    
    const startButton = document.getElementById('startButton')
    startButton.addEventListener('click', () => {
        if(audioContext.state === 'suspended'){
            audioContext.resume();
        }

        fetch('https://cherry-pie.quargsgreene.workers.dev/cherry-pie.wav')
        .then(response => response.arrayBuffer())
        .then(arrayBuffer => audioContext.decodeAudioData(arrayBuffer))
        .then(audioBuffer => {
            const source = audioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(analyzer).connect(audioContext.destination);
            source.start();

            analyzer.getFloatTimeDomainData(timeDomainArray);
            analyzer.getFloatFrequencyData(frequencyDomainArray);

            });
    });
}

export function getTimeDomainData(){
    analyzer.getFloatTimeDomainData(timeDomainArray);
    return timeDomainArray;
}

export function getFrequencyDomainData(){
    analyzer.getFloatFrequencyData(frequencyDomainArray);
    return frequencyDomainArray;
}

export function processTimeDomainData(){
    const data = getTimeDomainData();
    let output = new Float32Array(bufferLength);
    for(let i = 0; i < bufferLength; i++){
                output[i] = 10 * data[i];
         }
    return output;
}

export function processFrequencyDomainData(){
    const data = getFrequencyDomainData();
    let output = new Float32Array(bufferLength);
    for(let i = 0; i < bufferLength; i++){
        if(data[i] === -Infinity){
            output[i] = 0;
        } else {
        output[i] = 10 * Math.abs(data[i]);
        }
    }
    return output;
}

