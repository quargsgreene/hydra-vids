import * as THREE from 'three';

class pigAtlasDataPointDisplay extends THREE.Mesh {
  constructor(dataPoint){
    super();
    this.x = dataPoint.x;
    this.y = dataPoint.y;
    this.z = dataPoint.z;
    this.size = dataPoint.size;

    const geometryType = dataPoint.geometry;
    let geometry = null;
    if(geometryType === "torus"){
        geometry = new THREE.TorusGeometry(3 * dataPoint.size, dataPoint.size/2, this.x % 32, this.y % 32);
    } else if (geometryType === "plane"){
        geometry = new THREE.PlaneGeometry(10 * dataPoint.size, 32, 32);
    } else if (geometryType === "box"){
        geometry = new THREE.BoxGeometry(dataPoint.size, dataPoint.size / 2, dataPoint.size / 3);
    }  else {
        geometry = new THREE.ConeGeometry(dataPoint.size, dataPoint.size/2, this.x % 32, this.y % 32);
    }
    this.geometry = geometry;

    let color = null;
    if(dataPoint.colorTexture == 0xed4859){
        color = new THREE.Color(0xed4859);
    } else if (dataPoint.colorTexture == 0x12b7a6){
        color = new THREE.Color(0x12b7a6);
    } else if (dataPoint.colorTexture == 0xff690c){
        color = new THREE.Color(0xff690c);
    } else if (dataPoint.colorTexture == 0x3927b6){
        color = new THREE.Color(0x3927b6);
    } else if (dataPoint.colorTexture == 0x1b92ee){
        color = new THREE.Color(0x1b92ee);
    } else if (dataPoint.colorTexture == 0xd7ec6e){
        color = new THREE.Color(0xd7ec6e);
    } else if (dataPoint.colorTexture == 0xa0a2a2){
        color = new THREE.Color(0xa0a2a2);
    } else if (dataPoint.colorTexture == 0x5f5d5d){
        color = new THREE.Color(0x5f5d5d);
    } else if (dataPoint.colorTexture == 0x7d7c83){
        color = new THREE.Color(0x7d7c83);
    } else if (dataPoint.colorTexture == 0x82837c){
        color = new THREE.Color(0x82837c);
    } else if (dataPoint.colorTexture === 0xffffff){
        color = new THREE.Color(0xffffff);
    } else if (dataPoint.colorTexture === 0x000000){
        color = new THREE.Color(0x000000);
    } else if (dataPoint.colorTexture === 0x8888ff){
        color = new THREE.Color(0x8888ff);
    } else if (dataPoint.colorTexture === 0x444444){
        color = new THREE.Color(0x444444);
    } else if (dataPoint.colorTexture === 0x555352){
        color = new THREE.Color(0x555352);
    } else if (dataPoint.colorTexture === 0xaaacad){
        color = new THREE.Color(0xaaacad);
    }   else if (dataPoint.colorTexture === 0x85839a){  
        color = new THREE.Color(0x85839a);
    } else if (dataPoint.colorTexture === 0x7a7c65){
        color = new THREE.Color(0x7a7c65);
    } else if (dataPoint.colorTexture === 0x0000ff){
        color = new THREE.Color(0x0000ff);
    } else  if (dataPoint.colorTexture === 0xdae76){
        color = new THREE.Color(0xff00ff);
    } else if (dataPoint.colorTexture === 0x925189){  
        color = new THREE.Color(0x925189);
    } else {
        color = new THREE.Color(0x00ff00);
    }

    this.color = color;

    let material = null;
    if(dataPoint.material === "physical"){
        material = new THREE.MeshPhysicalMaterial( { color: color, opacity: dataPoint.opacity } );
    } else if (dataPoint.material === "standard"){
        material = new THREE.MeshStandardMaterial( { color: color, opacity: dataPoint.opacity } );
    } else if (dataPoint.material === "toon"){
        material = new THREE.MeshToonMaterial( { color: color, opacity: dataPoint.opacity } );
    } else if (dataPoint.colorTexture === "normal"){
        material = new THREE.MeshNormalMaterial( { color: color, opacity: dataPoint.opacity } );
    } else {
        material = new THREE.MeshBasicMaterial( { color: color, opacity: dataPoint.opacity } );
    }

    if(typeof dataPoint.colorTexture === "string" && dataPoint.colorTexture !== "normal"){
        const textureLoader = new THREE.TextureLoader();
        const texture = textureLoader.load( 'textures/' + dataPoint.colorTexture + '.png' );
        material.map = texture;
        material.color = new THREE.Color(0xffffff);
        material.needsUpdate = true;
    }

    this.material = material;

    this.mesh = new THREE.Mesh(this.geometry, this.material);

  }
}
export { pigAtlasDataPointDisplay };
