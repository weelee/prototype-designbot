async function getFigmaObjTree (figmaApiKey, figmaId) {
  let result = await fetch("https://api.figma.com/v1/files/" + figmaId, {
    method: "GET",
    headers: {
      "X-Figma-Token": figmaApiKey
    }
  });
  let figmaTreeStructure = await result.json();

  // document.getElementById ('output').innerHTML = JSON.stringify (figmaTreeStructure);
  document.getElementById ('output').innerHTML = 'See console output';
  console.log (figmaTreeStructure);
}

getFigmaObjTree (
  '57504-1e9abc79-20d1-4469-ac44-8cf7e48b9c6d',
  'AMeqNtcKKLoCWLJJUHOZSq'
);
