function getPalette(stylesArtboard) {
  // empty "palette obj" wheree we will store all colors
  const palette = {};
  // get "palette" artboard
  const palettes = stylesArtboard.filter(item => {
    return item.name.toLowerCase ().includes ("buttons");
  })
  if (palettes.length === 0) { return; }

  const paletteAtrboard = palettes[0].children;

  // get colors from each children
  paletteAtrboard.map(item => {
    function rbaObj(obj) {
      return (item.fills[0]) ? item.fills[0].color[obj] * 255 : null;
    }

    colorObj = (item.fills[0]) ? {
      [item.name]: {
        value: `rgba(${rbaObj("r")}, ${rbaObj("g")}, ${rbaObj(
                  "b"
              )}, ${item.fills[0].color.a})`,
        type: "color"
      }
    } : null;

    Object.assign(palette, colorObj);
  });

  return palette;
}

function getGrids(stylesArtboard) {
  // empty "grids obj" wheree we will store all colors
  const grids = {};
  // get "grids" artboard
  const gridses = stylesArtboard.filter (
    (item) => {
      return item.name.toLowerCase ().includes ("grids");
    }
  );

  if (gridses.length === 0) { return; }

  const gridsAtrboard = gridses[0].children;

  gridsAtrboard.map(item => {
    gridObj = {
      [item.name]: {
        count: {
          value: item.layoutGrids[0].count,
          type: "grids"
        },
        gutter: {
          value: `${item.layoutGrids[0].gutterSize}px`,
          type: "grids"
        },
        offset: {
          value: `${item.layoutGrids[0].offset}px`,
          type: "grids"
        }
      }
    };

    Object.assign(grids, gridObj);
  });

  return grids;
}

function getSpacers(stylesArtboard) {
  // empty "spacers obj" wheree we will store all colors
  const spacers = {};
  // get "spacers" artboard
  const spacerses = stylesArtboard.filter(item => {
    return item.name.toLowerCase ().includes ("spacers");
  });

  if (spacerses.length === 0) { return; }

  const spacersAtrboard = spacerses[0].children;

  spacersAtrboard.map(item => {
    const spacerObj = {
      [item.name]: {
        value: `${item.absoluteBoundingBox.height}px`,
        type: "spacers"
      }
    };

    Object.assign(spacers, spacerObj);
  });

  return spacers;
}

function getFontStyles(stylesArtboard) {
  // empty "spacers obj" wheree we will store all colors
  const fontStyles = {};
  // get "spacers" artboard
  const fonts = stylesArtboard.filter(item => {
    console.log (item.name);
    return item.name.toLowerCase ().includes ("typography");
  });

  if (fonts.length === 0) { return; }

  const fontStylesAtrboard = fonts[0].children;
console.log (fontStylesAtrboard);
  fontStylesAtrboard.map((fontItem, i) => {
    if (fontItem.children) {
      let subFonts = {};

      // get all sub fonts
      fontItem.children.map(subFontItem => {
        let subFontObj = {
          [subFontItem.name]: {
            family: {
              value: `${subFontItem.style.fontFamily}`,
              type: "typography"
            },
            size: {
              value: `${subFontItem.style.fontSize}px`,
              type: "typography"
            },
            weight: {
              value: subFontItem.style.fontWeight,
              type: "typography"
            },
            lineheight: {
              value: `${subFontItem.style.lineHeightPercent}%`,
              type: "typography"
            },
            spacing: {
              value: subFontItem.style.letterSpacing !== 0 ?
                `${subFontItem.style.letterSpacing}px` :
                "normal",
              type: "typography"
            }
          }
        };
        // merge multiple subfonts objects into one
        Object.assign(subFonts, subFontObj);
      });

      //
      let fontObj = {
        [fontItem.name]: subFonts
      };

      Object.assign(fontStyles, fontObj);
    } else {
      let fontObj = {
        [fontItem.name]: {
          family: {
            value: `${fontItem.style.fontFamily}, ${
                          fontItem.style.fontPostScriptName
                      }`,
            type: "typography"
          },
          size: {
            value: fontItem.style.fontSize,
            type: "typography"
          },
          weight: {
            value: fontItem.style.fontWeight,
            type: "typography"
          },
          lineheight: {
            value: `${fontItem.style.lineHeightPercent}%`,
            type: "typography"
          },
          spacing: {
            value: fontItem.style.letterSpacing !== 0 ?
              `${fontItem.style.letterSpacing}px` :
              "normal",
            type: "typography"
          }
        }
      };

      Object.assign(fontStyles, fontObj);
    }
  });

  return fontStyles;
}

function queryFigmaAPI (figmaApiKey, figmaId) {
  return new Promise (
    (resolve) => {
      fetch ("https://api.figma.com/v1/files/" + figmaId, {
        method: "GET",
        headers: {
          "X-Figma-Token": figmaApiKey
        }
      }).then (
        (response) => {
          resolve (response.json ());
        }
      );
    }
  );
}

function onResolveQueryFigmaApi (figmaTreeStructure) {

  const items = figmaTreeStructure.document.children.filter(
    item => {
      return item.name.toLowerCase ().includes ("color");
    }
  );

  if (items.length === 0) {
    return;
  }

  console.log (items);

  const stylesArtboard = items[0].children;

  var baseTokensJSON = {
    token: {
      grids: {},
      spacers: {},
      colors: {},
      fonts: {}
    }
  };

  Object.assign(baseTokensJSON.token.grids, getGrids(stylesArtboard));
  Object.assign(baseTokensJSON.token.spacers, getSpacers(stylesArtboard));
  Object.assign(baseTokensJSON.token.colors, getPalette(stylesArtboard));
  Object.assign(baseTokensJSON.token.fonts, getFontStyles(stylesArtboard));

  document.getElementById ('output').innerHTML = JSON.stringify (baseTokensJSON);
  console.log (baseTokensJSON);
}

async function getStylesArtboard (figmaApiKey, figmaId) {

  const figmaTreeStructure = await queryFigmaAPI (figmaApiKey, figmaId);
  onResolveQueryFigmaApi (figmaTreeStructure);
  
}

getStylesArtboard (
  '57504-1e9abc79-20d1-4469-ac44-8cf7e48b9c6d',
  'AMeqNtcKKLoCWLJJUHOZSq'
);

