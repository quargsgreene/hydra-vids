import * as THREE from 'three';
import WebGL from 'three/addons/capabilities/WebGL.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { pigAtlasData }  from './pig-atlas-data-parse';
import { pigAtlasDataPointDisplay } from './pig-atlas-data-point-display.js';
import { modVal } from './media-pipe-hands.js';
import { AnaglyphEffect } from 'three/addons/effects/AnaglyphEffect.js';
import { processTimeDomainData, processFrequencyDomainData } from './process-audio.js';

function main(){

    const threeCanvas = document.getElementById('three_canvas');
    let dataPointDisplays = [];

    if(!WebGL.isWebGL2Available()){
        const warning = WebGL.getWebGL2ErrorMessage();
        document.body.appendChild(warning);
    }
    const scene = new THREE.Scene();
    const threeCamera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 10000);
    threeCamera.position.set(40, 30, 20);
    const renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true });
    const controls = new OrbitControls( threeCamera, renderer.domElement );
    const color = 0xffffff;
    const intensity = 1;
    const light = new THREE.AmbientLight(color, intensity);
    const anaglyph = new AnaglyphEffect( renderer );

    scene.add(light);
    renderer.setSize( window.innerWidth, window.innerHeight );
    renderer.setAnimationLoop( animate );
    document.body.appendChild( renderer.domElement );

    for(const dataPoint of pigAtlasData){
        if(!dataPoint.coordinates.x || !dataPoint.coordinates.y || !dataPoint.coordinates.z){
            continue;
        }
        const dataPointDisplay = new pigAtlasDataPointDisplay(dataPoint);
        dataPointDisplay.position.set(dataPoint.coordinates.x, dataPoint.coordinates.y, dataPoint.coordinates.z);
        dataPointDisplays.push(dataPointDisplay);
        scene.add(dataPointDisplay);
    }

    threeCamera.position.z = 5;

    function animate() {
        controls.update();
        for(const dataPointDisplay of dataPointDisplays){
            const obj = scene.getObjectByProperty('uuid', dataPointDisplay.uuid);
            if(obj){
                let processedTimeData = processTimeDomainData();
                let processedFrequencyData = processFrequencyDomainData();
                if(processedTimeData[0] && processedFrequencyData[0]){
                    obj.position.x += Math.sin(processedTimeData[0] * processedFrequencyData[0]);
                    obj.position.z += Math.cos(Math.hypot(Date.now(), modVal)) * modVal * 2
                }

            }
        }

        renderer.render( scene, threeCamera );
        anaglyph.render( scene, threeCamera );
        
    }
animate();
}

export { main };