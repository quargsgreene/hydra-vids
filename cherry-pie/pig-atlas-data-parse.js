import Papa from 'papaparse';

const colorTextureMap = {
    "Left_Hippocampus": 0xed4859,
    "Right_Hippocampus": 0x12b7a6,
    "Left_Internal_Caudate": 0xff690c,
    "Right_Internal_Caudate": 0x3927b6,
    "Left_Internal_Capsule": 0x1b92ee,
    "Right_Internal_Capsule": 0xd7ec6e,
    "Left_Caudate": 0xa0a2a2,
    "Right_Caudate": 0x5f5d5d,
    "Left_Putamen_and_Globus_Pallidus": 0x7d7c83,
    "Right_Putamen_and_Globus_Pallidus": 0x82837c,
    "Corpus_Callosum": "normal",
    "Hypothalamus": "img_0",
    "Thalamus": "img_1",
    "Midbrain": "img_2",
    "Pons": "img_3",
    "Medulla":  "img_4",
    "Cerebellum": 0x8888ff,
    "Left_Cortex": 0x000000,
    "Right_Cortex": 0xffffff,
    "Lateral_Ventricle": 0x000000,
    "Cerebral_Aqueduct": 0x444444,
    "Left_Inferior_Colliculus": 0x555352,
    "Right_Inferior_Colliculus": 0xaaacad,
    "Left_Olfactory_Bulb": 0x85839a,
    "Right_Olfactory_Bulb": 0x7a7c65,
    "Nucleus_Accumbens": "img_5",
    "Substantia_Nigra": "img_6",
    "Third_Ventricle": 0xdae76,
    "Fourth_Ventricle": 0x925189
  };
let rawPigAtlasData = [];
let pigAtlasData = [];

Papa.parse('pig-atlas.csv', {
  download: true,
  header: true,
  skipEmptyLines: true,
  dynamicTyping: true,
  complete: function(results) {
    rawPigAtlasData = results.data;
    getCSVData(results.data);
  }
});

function getColumnIndex(key){
  let columnIndex = null;
  if (key === "4-week-old Atlas" && !columnIndex){
    columnIndex = 0;
  } else if (key === "12-week-old Atlas" && !columnIndex){
    columnIndex = 13;
  } else if (Number(key.substring(1)) <= 13){
    columnIndex = Number(key.substring(1)) - 1;
  } else {
    columnIndex = Number(key.substring(1));
  }
  return columnIndex;
}

function getKeyFromColumnIndex(columnIndex){
  let key = "";
  if(columnIndex < 0 || columnIndex > 24){
    console.log("Column index out of range.");
    return;
  } else if (columnIndex === 12 && !key){
    console.log("No key for column index 12.");
    return;
  } else if (columnIndex === 0 && !key){
    return "4-week-old Atlas";
  } else if (columnIndex === 13 && !key){
    return "12-week-old Atlas";
  } else if (columnIndex <= 13){
    return `_${columnIndex + 1}`;
  } else {
    return `_${columnIndex}`;
  }
}

function getCoordinates(row, columnIndex){
  let coordinates = {};

  if(columnIndex < 0 || columnIndex > 24){
    console.log("Column index out of range.");
    return;
  }

  if(columnIndex === 12){
    console.log("No coordinates for column index 12.");
    return;
  }

  if ((columnIndex < 13 && columnIndex % 2 === 0) || (columnIndex >= 13 && columnIndex % 2 !== 0)){
    coordinates = {x: row[getKeyFromColumnIndex(columnIndex)], y: Math.clz32(row[getKeyFromColumnIndex(columnIndex + 1)]), z: row[getKeyFromColumnIndex(columnIndex)] % Math.clz32(row[getKeyFromColumnIndex(columnIndex + 1)])};
  } else if ((columnIndex < 13 && columnIndex % 2 !== 0) || (columnIndex >=13 && columnIndex % 2 === 0)){
    coordinates = {x: row[getKeyFromColumnIndex(columnIndex - 1)], y: row[getKeyFromColumnIndex(columnIndex)], z: Math.hypot(row[getKeyFromColumnIndex(columnIndex - 1)], row[getKeyFromColumnIndex(columnIndex)])};
  }

  return coordinates;

}

function clampCoordinates(coordinates, min, max){
  if(coordinates.x < min) coordinates.x = min;
  if(coordinates.x > max) coordinates.x = max;
  if(coordinates.y < min) coordinates.y = min;
  if(coordinates.y > max) coordinates.y = max;
  if(coordinates.z < min) coordinates.z = min;
  if(coordinates.z > max) coordinates.z = max;
  return coordinates;
}

function clampSize(size, min, max){
  if(size < min) size = min;
  if(size > max) size = max;
  return size;
}

function getSize(coordinates){
  return 1/coordinates.z;
}

function getMaterialByAge(age){
  let material = null;
  if(age === "4-week-old Atlas"){
    material = "toon";
  } else if (age === "12-week-old Atlas"){
    material = "physical";
  } else {
    material = "standard";
  }
  return material;
}

function getOpacityByRoiMapKind(roiMapKind){
  let opacity = null;
  if(roiMapKind === "individual"){
    opacity = 0.25;
  } else if (roiMapKind === "combined"){
    opacity = 0.1;
  } else {
    opacity = 0;
  }
  return opacity;
}

function getGeometryByThreshold(threshold){
  let geometry = null;
  if(threshold === "thr0"){
    geometry = "torus";
  } else if (threshold === "thr25"){
    geometry = "box";
  } else if (threshold === "thr50"){
    geometry = "plane";
  } else {
    geometry = "cone";
  }
  return geometry;
}

function getAge(columnIndex){
  let age = null;
  if(columnIndex >=0 && columnIndex <=11){
    age = "4-week-old Atlas";
  } else if (columnIndex >=13 && columnIndex <=24){
    age = "12-week-old Atlas";
  } else {
    age = "unknown";
  }
  return age;
}

function getThreshold(columnIndex){
  let threshold = null;
  const thr0Indices = [0, 1, 6, 7, 13, 14, 19, 20];
  const thr25Indices = [2, 3, 8, 9, 15, 16, 21, 22];
  const thr50Indices = [4, 5, 10, 11, 17, 18, 23, 24];

  if(thr0Indices.includes(columnIndex)){
    threshold = "thr0";
  } else if (thr25Indices.includes(columnIndex)){
    threshold = "thr25";
  } else if (thr50Indices.includes(columnIndex)){
    threshold = "thr50";
  } else {
    threshold = "unknown";
  }
  return threshold;
}

function getRoiMapKind(columnIndex){
  let roiMapKind = null;
  if((columnIndex >=0 && columnIndex <=5) || (columnIndex >=13 && columnIndex <=18)){
    roiMapKind = "combined";
  } else if ((columnIndex >=6 && columnIndex <=11) || (columnIndex >=19 && columnIndex <=24)){
    roiMapKind = "individual";
  } else {
    roiMapKind = "unknown";
  }
  return roiMapKind;
}

function getColorOrTexture(region){
    return colorTextureMap[region] || 0xffffff;
}

function getCSVData(results){
  let cleanedData = [];
  let keysToIgnore = ["", "_1", "_13"];
  let minCoordinateValue = 0;
  let maxCoordinateValue = 25;
  let minSizeValue = 2;
  let maxSizeValue = 15;
  for(let i = 3; i < results.length; i++){
    for(const key in results[i]){
      if(!keysToIgnore.includes(key)){
        let index = getColumnIndex(key);
        let row = results[i];      
        let region = results[i]["_1"];
        let age = getAge(index);
        let threshold = getThreshold(index);
        let roiMapKind = getRoiMapKind(index);
        let material = getMaterialByAge(age);
        let opacity = getOpacityByRoiMapKind(roiMapKind);
        let geometry = getGeometryByThreshold(threshold);
        let colorTexture = getColorOrTexture(region);
        let coordinates = getCoordinates(row, index);
        let clampedCoordinates = clampCoordinates(coordinates, minCoordinateValue, maxCoordinateValue);
        let size = getSize(clampedCoordinates);
        let clampedSize = clampSize(size, minSizeValue, maxSizeValue);
        let cleanedRow = {
          region:region,
          age:age,
          threshold:threshold,
          roiMapKind:roiMapKind,
          material:material,
          opacity:opacity,
          geometry:geometry,
          colorTexture:colorTexture,
          coordinates:clampedCoordinates,
          size:clampedSize,
          index:index
        }
        if(JSON.stringify(cleanedRow.coordinates) === JSON.stringify(cleanedData[cleanedData.length -1]?.coordinates)){
          continue;
        }
        cleanedData.push(cleanedRow);
      }
    }
  }
  pigAtlasData = cleanedData;
  return cleanedData;
}

export {pigAtlasData};