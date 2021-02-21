(function () {

  const staticData = [
    {
      "id": "640:37277",
      "name": "BOT|S|color|Warning",
      "styleType": "color",
      "cssClassName": "color-warning",
      "styles": {
        "blendMode": "NORMAL",
        "type": "SOLID",
        "color": {
          "r": 1,
          "g": 0.6823529601097107,
          "b": 0,
          "a": 1
        }
      }
    },
    {
      "id": "640:37278",
      "name": "BOT|S|color|Error",
      "styleType": "color",
      "cssClassName": "color-error",
      "styles": {
        "blendMode": "NORMAL",
        "type": "SOLID",
        "color": {
          "r": 1,
          "g": 0.250980406999588,
          "b": 0.250980406999588,
          "a": 1
        }
      }
    },
    {
      "id": "640:37279",
      "name": "BOT|S|color|Success",
      "styleType": "color",
      "cssClassName": "color-success",
      "styles": {
        "blendMode": "NORMAL",
        "type": "SOLID",
        "color": {
          "r": 0.34117648005485535,
          "g": 0.8156862854957581,
          "b": 0.4901960790157318,
          "a": 1
        }
      }
    },
    {
      "id": "230:915",
      "name": "BOT|S|text|H1",
      "styleType": "text",
      "cssClassName": "text-h1",
      "styles": {
        "fontFamily": "Assistant",
        "fontPostScriptName": "Assistant-Bold",
        "fontWeight": 700,
        "fontSize": 28,
        "letterSpacing": 0,
        "lineHeightPx": 32.8125,
        "lineHeightPercent": 100,
        "textAlignHorizontal": "LEFT"
      }
    },
    {
      "id": "230:923",
      "name": "BOT|S|text|H2",
      "styleType": "text",
      "cssClassName": "text-h2",
      "styles": {
        "fontFamily": "Assistant",
        "fontPostScriptName": "Assistant-Bold",
        "fontWeight": 700,
        "fontSize": 20,
        "letterSpacing": 0,
        "lineHeightPx": 23.4375,
        "lineHeightPercent": 100,
        "textAlignHorizontal": "LEFT"
      }
    },
    {
      "id": "230:927",
      "name": "BOT|S|text|Subtitle",
      "styleType": "text",
      "cssClassName": "text-subtitle",
      "styles": {
        "fontFamily": "Assistant",
        "fontPostScriptName": "Assistant-Bold",
        "fontWeight": 700,
        "fontSize": 16,
        "letterSpacing": 0,
        "lineHeightPx": 18.75,
        "lineHeightPercent": 100,
        "textAlignHorizontal": "LEFT"
      }
    },
    {
      "id": "1:381",
      "name": "BOT|S|shadow|Elevation0",
      "styleType": "shadow",
      "cssClassName": "shadow-elevation0",
      "styles": {
        "boxShadow": [
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.07999999821186066
            },
            "offset": {
              "x": 0,
              "y": 3
            },
            "radius": 2
          },
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.03999999910593033
            },
            "offset": {
              "x": 0,
              "y": 0
            },
            "radius": 2
          }
        ]
      }
    },
    {
      "id": "1:382",
      "name": "BOT|S|shadow|Elevation1",
      "styleType": "shadow",
      "cssClassName": "shadow-elevation1",
      "styles": {
        "boxShadow": [
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.07999999821186066
            },
            "offset": {
              "x": 0,
              "y": 5
            },
            "radius": 3
          },
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.03999999910593033
            },
            "offset": {
              "x": 0,
              "y": 3
            },
            "radius": 2
          }
        ]
      }
    },
    {
      "id": "1:383",
      "name": "BOT|S|shadow|Elevation2",
      "styleType": "shadow",
      "cssClassName": "shadow-elevation2",
      "styles": {
        "boxShadow": [
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.07999999821186066
            },
            "offset": {
              "x": 0,
              "y": 8
            },
            "radius": 5
          },
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.03999999910593033
            },
            "offset": {
              "x": 0,
              "y": 5
            },
            "radius": 3
          }
        ]
      }
    },
    {
      "id": "1:384",
      "name": "BOT|S|shadow|Elevation3",
      "styleType": "shadow",
      "cssClassName": "shadow-elevation3",
      "styles": {
        "boxShadow": [
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.07999999821186066
            },
            "offset": {
              "x": 0,
              "y": 15
            },
            "radius": 12
          },
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.03999999910593033
            },
            "offset": {
              "x": 0,
              "y": 8
            },
            "radius": 5
          }
        ]
      }
    },
    {
      "id": "1:385",
      "name": "BOT|S|shadow|Elevation4",
      "styleType": "shadow",
      "cssClassName": "shadow-elevation4",
      "styles": {
        "boxShadow": [
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.07999999821186066
            },
            "offset": {
              "x": 0,
              "y": 24
            },
            "radius": 18
          },
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.03999999910593033
            },
            "offset": {
              "x": 0,
              "y": 18
            },
            "radius": 12
          }
        ]
      }
    },
    {
      "id": "1:386",
      "name": "BOT|S|shadow|Elevation5",
      "styleType": "shadow",
      "cssClassName": "shadow-elevation5",
      "styles": {
        "boxShadow": [
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.07999999821186066
            },
            "offset": {
              "x": 0,
              "y": 35
            },
            "radius": 24
          },
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.03999999910593033
            },
            "offset": {
              "x": 0,
              "y": 24
            },
            "radius": 18
          }
        ]
      }
    },
    {
      "id": "1572:973",
      "name": "BOT|C|button|MasterNormal",
      "cssClassName": "button-masternormal",
      "styleType": "component",
      "styles": {
        "size": {
          "x": 130.00050354003906,
          "y": 36
        },
        "backgroundColor": {
          "r": 0.03529411926865578,
          "g": 0.6470588445663452,
          "b": 0.6039215922355652,
          "a": 1
        },
        "fills": [
          {
            "blendMode": "NORMAL",
            "type": "SOLID",
            "color": {
              "r": 0.03529411926865578,
              "g": 0.6470588445663452,
              "b": 0.6039215922355652,
              "a": 1
            }
          }
        ],
        "cornerRadius": 36,
        "rectangleCornerRadii": [
          36,
          36,
          36,
          36
        ],
        "paddingTop": 9,
        "paddingRight": 20,
        "paddingBottom": 9,
        "paddingLeft": 20
      },
      "children": [
        {
          "name": "BOT|icon",
          "cssClassName": "icon",
          "styles": {
            "size": {
              "x": 12,
              "y": 12
            },
            "backgroundColor": {
              "r": 0,
              "g": 0,
              "b": 0,
              "a": 0
            }
          }
        },
        {
          "name": "BOT|label",
          "cssClassName": "label",
          "styles": {
            "fontFamily": "Assistant",
            "fontPostScriptName": "Assistant-Bold",
            "fontWeight": 700,
            "fontSize": 14,
            "textCase": "TITLE",
            "letterSpacing": 0,
            "lineHeightPx": 16.40625,
            "lineHeightPercent": 100,
            "textAlignHorizontal": "LEFT",
            "paragraphSpacing": 12
          }
        },
        {
          "name": "BOT|loader",
          "cssClassName": "loader",
          "styles": {
            "size": {
              "x": 16,
              "y": 16
            },
            "backgroundColor": {
              "r": 0,
              "g": 0,
              "b": 0,
              "a": 0
            }
          }
        },
        {
          "name": "BOT|carrot",
          "cssClassName": "carrot",
          "styles": {
            "size": {
              "x": 12.000499725341797,
              "y": 12
            },
            "backgroundColor": {
              "r": 0,
              "g": 0,
              "b": 0,
              "a": 0
            }
          }
        }
      ]
    },
    {
      "id": "1572:985",
      "name": "BOT|C|button|MasterCompact",
      "cssClassName": "button-mastercompact",
      "styleType": "component",
      "styles": {
        "boxShadow": [
          {
            "color": {
              "r": 0.09019608050584793,
              "g": 0.16862745583057404,
              "b": 0.3019607961177826,
              "a": 0.03999999910593033
            },
            "offset": {
              "x": 0,
              "y": 0
            },
            "radius": 2
          }
        ],
        "size": {
          "x": 122,
          "y": 28
        },
        "backgroundColor": {
          "r": 0.03529411926865578,
          "g": 0.6470588445663452,
          "b": 0.6039215922355652,
          "a": 1
        },
        "fills": [
          {
            "blendMode": "NORMAL",
            "type": "SOLID",
            "color": {
              "r": 0.03529411926865578,
              "g": 0.6470588445663452,
              "b": 0.6039215922355652,
              "a": 1
            }
          }
        ],
        "cornerRadius": 28,
        "rectangleCornerRadii": [
          36,
          36,
          36,
          36
        ],
        "paddingTop": 5,
        "paddingRight": 16,
        "paddingBottom": 5,
        "paddingLeft": 16
      },
      "children": [
        {
          "name": "BOT|icon",
          "cssClassName": "icon",
          "styles": {
            "size": {
              "x": 12,
              "y": 12
            },
            "backgroundColor": {
              "r": 0,
              "g": 0,
              "b": 0,
              "a": 0
            }
          }
        },
        {
          "name": "BOT|label",
          "cssClassName": "label",
          "styles": {
            "fontFamily": "Assistant",
            "fontPostScriptName": "Assistant-Bold",
            "fontWeight": 700,
            "fontSize": 14,
            "textCase": "TITLE",
            "letterSpacing": 0,
            "lineHeightPx": 16.40625,
            "lineHeightPercent": 100,
            "textAlignHorizontal": "LEFT",
            "paragraphSpacing": 12
          }
        },
        {
          "name": "BOT|loader",
          "cssClassName": "loader",
          "styles": {
            "size": {
              "x": 16,
              "y": 16
            },
            "backgroundColor": {
              "r": 0,
              "g": 0,
              "b": 0,
              "a": 0
            }
          }
        },
        {
          "name": "BOT|carrot",
          "cssClassName": "carrot",
          "styles": {
            "size": {
              "x": 12,
              "y": 12
            },
            "backgroundColor": {
              "r": 0,
              "g": 0,
              "b": 0,
              "a": 0
            }
          }
        }
      ]
    },
    {
      "id": "2686:63262",
      "name": "BOT|C|Checkbox|ToggleWithLabel",
      "cssClassName": "checkbox-togglewithlabel",
      "styleType": "component",
      "styles": {
        "size": {
          "x": 36,
          "y": 24
        },
        "backgroundColor": {
          "r": 0,
          "g": 0,
          "b": 0,
          "a": 0
        },
        "fills": [
          {
            "blendMode": "NORMAL",
            "visible": false,
            "type": "SOLID",
            "color": {
              "r": 1,
              "g": 1,
              "b": 1,
              "a": 1
            }
          }
        ]
      },
      "children": [
        {
          "name": "BOT|after",
          "cssClassName": "after",
          "styles": {
            "size": {
              "x": 28,
              "y": 16
            },
            "fills": [
              {
                "blendMode": "NORMAL",
                "type": "SOLID",
                "color": {
                  "r": 0.5607843399047852,
                  "g": 0.6117647290229797,
                  "b": 0.7058823704719543,
                  "a": 1
                }
              }
            ],
            "kornerRadius": 10,
            "rectangleCornerRadii": [
              10,
              10,
              10,
              10
            ]
          }
        },
        {
          "name": "BOT|before",
          "cssClassName": "before",
          "styles": {
            "size": {
              "x": 14,
              "y": 14
            },
            "fills": [
              {
                "blendMode": "NORMAL",
                "type": "SOLID",
                "color": {
                  "r": 1,
                  "g": 1,
                  "b": 1,
                  "a": 1
                }
              }
            ],
            "kornerRadius": 16,
            "rectangleCornerRadii": [
              16,
              16,
              16,
              16
            ]
          }
        },
        {
          "name": "BOT|label",
          "cssClassName": "label",
          "styles": {
            "fontFamily": "Assistant",
            "fontPostScriptName": "Assistant-Regular",
            "fontWeight": 400,
            "fontSize": 14,
            "letterSpacing": 0,
            "lineHeightPx": 16.40625,
            "lineHeightPercent": 100,
            "textAlignHorizontal": "LEFT"
          }
        }
      ]
    },
    {
      "id": "2788:20688",
      "name": "BOT|C|Tabs|Master",
      "cssClassName": "tabs-master",
      "styleType": "component",
      "styles": {
        "size": {
          "x": 90,
          "y": 40
        },
        "backgroundColor": {
          "r": 0.5607843399047852,
          "g": 0.6117647290229797,
          "b": 0.7058823704719543,
          "a": 0.15000000596046448
        },
        "fills": [
          {
            "opacity": 0.15000000596046448,
            "blendMode": "NORMAL",
            "type": "SOLID",
            "color": {
              "r": 0.5607843399047852,
              "g": 0.6117647290229797,
              "b": 0.7058823704719543,
              "a": 1
            }
          }
        ],
        "rectangleCornerRadii": [
          8,
          8,
          0,
          0
        ]
      },
      "children": [
        {
          "name": "BOT|label",
          "cssClassName": "label",
          "styles": {
            "fontFamily": "Assistant",
            "fontPostScriptName": "Assistant-Bold",
            "fontWeight": 700,
            "fontSize": 14,
            "textCase": "TITLE",
            "letterSpacing": 0,
            "lineHeightPx": 16.40625,
            "lineHeightPercent": 100,
            "textAlignHorizontal": "CENTER",
            "paragraphSpacing": 12
          }
        },
        {
          "name": "BOT|Icon",
          "cssClassName": "icon",
          "styles": {
            "size": {
              "x": 20,
              "y": 28
            },
            "backgroundColor": {
              "r": 0,
              "g": 0,
              "b": 0,
              "a": 0
            },
            "fills": [
              {
                "blendMode": "NORMAL",
                "visible": false,
                "type": "SOLID",
                "color": {
                  "r": 1,
                  "g": 1,
                  "b": 1,
                  "a": 1
                }
              }
            ]
          }
        },
        {
          "name": "BOT|active",
          "cssClassName": "active",
          "styles": {
            "size": {
              "x": 90,
              "y": 2
            },
            "fills": [
              {
                "blendMode": "NORMAL",
                "type": "SOLID",
                "color": {
                  "r": 0.03529411926865578,
                  "g": 0.6470588445663452,
                  "b": 0.6039215922355652,
                  "a": 1
                }
              }
            ]
          }
        }
      ]
    }
  ];

  const VERBIAGE = {
    btnNormal: "Execute Design Bot",
    btnLoading: "Running...",
  };  

  const FILE_ID = 'AMeqNtcKKLoCWLJJUHOZSq';
  const API_KEY = '57504-1e9abc79-20d1-4469-ac44-8cf7e48b9c6d';

  const TYPE_STYLES = {
    root: [
      'size',
      'backgroundColor',
      'fills',
      'cornerRadius',
      'rectangleCornerRadii',
      'paddingTop',
      'paddingRight',
      'paddingBottom',
      'paddingLeft',
    ],
    text: [
      'fontFamily',
      'fontPostScriptName',
      'fontWeight',
      'fontSize',
      'textCase',
      'letterSpacing',
      'lineHeightPx',
      'lineHeightPercent',
      'textAlignHorizontal',
      'paragraphSpacing'
    ],
    effect: {
      DROP_SHADOW: [
        'color',
        'offset',
        'radius',
        'spread',
      ]
    },
    container: [
      'size',
      'backgroundColor',
      'fills',
      'cornerRadius',
      'rectangleCornerRadii',
      'paddingTop',
      'paddingRight',
      'paddingBottom',
      'paddingLeft',
    ],
  };
  
  const ALIAS_TYPE = {
    DROP_SHADOW: "boxShadow",
  };

  const patt_rgb_a = /(rgba)\((\d+)\,\s*(\d+)\,\s*(\d+)\,\s*(\S+)\)|(rgb)\((\d+)\,\s*(\d+)\,\s*(\d+)\)/;
  const patt_BoxShadow = /(rgba\(\d+\,\s*\d+\,\s*\d+\,\s*\S+\)|rgb\(\d+\,\s*\d+\,\s*\d+\))\s+(\w+\s+\w+\s+\w+\s*[\w]*)/g;
  
  let btnBot;
  let btnDismissModal;
  let modalBot;
  let areaResults;
  
  const downloadDoc = async (apiKey, id) => {
    const params = {
      headers: { 'X-FIGMA-TOKEN': apiKey }
    };
  
    const url = `https://api.figma.com/v1/files/${id}?geometry=paths`;
    const res = await fetch (url, params);
    const obj = await res.json ();
  
    return obj;
  }

  const getNodeFx = (node, styles) => {
    node.effects.forEach (
      (fx) => {
        let type = ALIAS_TYPE[fx.type] || fx.type;
  
        if (!styles[type]) {
          styles[type] = [];
        }
  
        if (fx.visible) {
          let objfx = {};
          TYPE_STYLES.effect[fx.type].forEach (
            (style) => {
              if (fx[style]) {
                objfx[style] = fx[style];
              }
            }
          );
          styles[type].push (objfx);
        }
      }
    );
  }

  const getNodeStyle = (node) => {
    let styles = {};
  
    switch (node.styleType) {
  
      case 'color':
        return node.fills[0];
      
      case 'text':
        TYPE_STYLES.text.forEach (
          (style) => {
            if (node.style[style] !== undefined) {
              styles[style] = node.style[style];
            }
          }
        );
        break;
  
      case 'shadow':
        break;
  
      default:
        console.log (node);
        break;
    }
  
    getNodeFx (node, styles);
  
    return styles;
  }
  
  const getChildrenStyle = (node) => {
    let children = [];
    
    node.children.forEach (
      (child) => {
        children = children.concat (
          drilldownNodesByName (child, "BOT|")
        );
      }
    );
  
    let styleChildren = [];
    
    children.forEach (
      (child) => {
        let nameparts = child.name.split ("|");
        let objStyleChild = {
          name: child.name,
          cssClassName: `${(nameparts[1]).toLowerCase ()}`,
          styles: {},
        };
  
        switch (child.type.toLowerCase ()) {
  
          case "text":
            TYPE_STYLES.text.forEach (
              (style) => {
                if (child.style[style] !== undefined) {
                  objStyleChild.styles[style] = child.style[style];
                }
              }
            );
            break;
  
          default:
            TYPE_STYLES.root.forEach (
              (style) => {
                if (child[style] !== undefined) {
                  if (Array.isArray (child[style]) && child[style].length === 0) {
                    
                  }
                  else {
                    objStyleChild.styles[style] = child[style];
                  }
                }
              }
            );
            break;
        }
  
        styleChildren.push (objStyleChild);
      }
    );
  
    return styleChildren;
  }
  
  const getContainerStyle = (node, name = "Content") => {
    let children = [];
    node.children.forEach (
      (child) => {
        children = children.concat (
          drilldownNodesByName (child, name)
        );
      }
    );
  
    let styles = {};
  
    children.forEach (
      (child) => {

        TYPE_STYLES.container.forEach (
          (style) => {
            if (child[style] !== undefined) {
              if (Array.isArray (child[style]) && child[style].length === 0) {
                
              }
              else {
                styles[style] = child[style];
              }
            }
          }
        );
  
        getNodeFx (child, styles);
      }
    );
  
    return styles;
  }

  const refactorNode = (node) => {
    let nameparts = node.name.split ("|");
  
    let baseNode = {
      id: node.id,
      name: node.name,
    };
  
    switch (nameparts[1]) {
      case "S":
        baseNode.styleType = node.styleType = nameparts[2];
        baseNode.cssClassName = `${nameparts[2].toLowerCase ()}-${nameparts[3].toLowerCase ()}`;
        baseNode.styles = getNodeStyle (node);
        break;
      
      case "C":
        baseNode.styleType = `component`;
        baseNode.cssClassName = `${nameparts[2].toLowerCase ()}${nameparts[3] ? '-' + nameparts[3].toLowerCase () : ''}`;
        baseNode.styles = getContainerStyle (node);
        baseNode.children = getChildrenStyle (node);
        break;
    }
  
    return baseNode;
  }

  const isThisTheNodeWeAreLookingFor = (item, search) => {
    return item.name && item.name.indexOf (search) > -1 && item.type !== "INSTANCE";
  }
  
  const drilldownNodesByName = (item, search) => {
    let nodes = [];
  
    if (item) {
      if (isThisTheNodeWeAreLookingFor (item, search)) {
        nodes = nodes.concat ([item]);
      }
      else {
        if (item.children) {
          item.children.forEach (
            (child) => {
              nodes = nodes.concat (drilldownNodesByName (child, search));
            }
          );
        }
      }
    }
  
    return nodes;
  }

  const getDocNodes = async (doc) => {
    let styles = drilldownNodesByName (doc.document, "BOT|S");
    let nodes = [];
  
    styles.forEach (
      (node, index) => {
        node = refactorNode (node);
        nodes.push (node);
      }
    );
  
    let components = drilldownNodesByName (doc.document, "BOT|C");
    components.forEach (
      (node, index) => {
        node = refactorNode (node);
        nodes.push (node);
      }
    );
  
    return nodes;
  }

  const roundColourValue = (objColour) => {
    objColour.r = Math.round (objColour.r * 255);
    objColour.g = Math.round (objColour.g * 255);
    objColour.b = Math.round (objColour.b * 255);

    if (objColour.a) {
      objColour.a = parseFloat (objColour.a).toFixed (2);
    }

    return objColour;
  }

  const makeid = (length) => {
    var result = '';
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
       result += characters.charAt (Math.floor (Math.random () * charactersLength));
    }
    return result;
 }

  const appendToResult = (element, className, style, wrong, correct) => {
    let e = element.cloneNode (true);
    
    let ids = e.querySelectorAll ("[id]");
    ids.forEach (
      (ie) => {
        let id = ie.getAttribute ("id");
        let newid = `${id}--${makeid (9)}`;
        ie.setAttribute ("id", newid);
        let fors = e.querySelectorAll ('label[for=' + id + ']');
        fors.forEach (
          (fe) => {
            fe.setAttribute ("for", newid);
          }
        );
      }
    );
    
    e.classList.remove ("bot-error");
    let row = areaResults.insertRow ();
    let cellement = row.insertCell (0);
    cellement.appendChild (e);
    row.innerHTML += `<td><code class="text-muted">${className}</code></td><td><code>${style}</code></td><td><code class="text-danger">${wrong}</code></td><td><code class="text-success">${correct}</code></td>`;
  }

  const buildStringRgbA = (obj) => {
    return `rgb${obj.a ? 'a' : ''}(${obj.r}, ${obj.g}, ${obj.b}${obj.a ? ', ' + obj.a : ''})`;
  }

  const validateStyleColour = (item) => {
    let className = `.text-${item.cssClassName}`;
    let texts = document.querySelectorAll (className);
    texts.forEach (
      (e) => {
        let estyle = window.getComputedStyle (e);
        let m = patt_rgb_a.exec (estyle.color);
        if (!areColourObjectsSame (m, item.styles.color)) {
          appendToResult (e, className, `color`, estyle.color, buildStringRgbA (item.styles.color));
          e.classList.add ("bot-error");
        }
      }
    );
  }

  const validateStyleBackgroundColour = (item) => {
    let className = `.bg-${item.cssClassName}`;
    let bgs = document.querySelectorAll (className);
    bgs.forEach (
      (e) => {
        let estyle = window.getComputedStyle (e);
        let m = patt_rgb_a.exec (estyle.backgroundColor);
        if (!areColourObjectsSame (m, item.styles.color)) {
          appendToResult (e, className, `backgroundColor`, estyle.backgroundColor, buildStringRgbA (item.styles.color));
          e.classList.add ("bot-error");
        }
      }
    );
  }

  const validateStyleColours = (item) => {

    roundColourValue (item.styles.color);

    validateStyleColour (item);
    validateStyleBackgroundColour (item);
    
  }

  const validateStyleText = (item) => {
    let fonts = document.querySelectorAll (`.${item.cssClassName}`);
    fonts.forEach (
      (e) => {
        let estyle = window.getComputedStyle (e);
        Object.keys (item.styles).some (
          (style) => {
            if (estyle[style]) {
              if (!estyle[style].includes (item.styles[style])) {
                appendToResult (e, `.${item.cssClassName}`, style, estyle[style], item.styles[style]),
                e.classList.add ("bot-error");
              }
            }
          }
        );
      }
    );
  }

  const buildStringBoxShadow = (obj) => {
    return `${obj.offset.x}px ${obj.offset.y}px ${obj.radius}px ${obj.spread ? obj.spread + 'px' : '0px'} rgba(${obj.color.r}, ${obj.color.g}, ${obj.color.b}, ${obj.color.a})`;
  }

  const validateStyleShadow = (item) => {
    
    let elements = document.querySelectorAll (`.${item.cssClassName}`);

    let botShadow = [];

    item.styles.boxShadow.forEach (
      (s) => {
        roundColourValue (s.color);
        botShadow.push (buildStringBoxShadow (s));
      }
    );

    let strBoxShadow = botShadow.join (", ");

    elements.forEach (
      (e) => {
        let estyle = window.getComputedStyle (e);
        let groups = [];
        let m;
        while (m = patt_BoxShadow.exec (estyle.boxShadow)) {
          groups.unshift (`${m[2]} ${m[1]}`);
        }
        let strestyle = groups.join (", ");

        if (strestyle != strBoxShadow) {
          appendToResult (e, `.${item.cssClassName}`, `boxShadow`, strestyle, strBoxShadow);
          e.classList.add ("bot-error");
        }
        
      }
    );
  }

  const validateWidthHeight = (item, component, parent = null) => {
    let cstyle = component.getBoundingClientRect ();
    if (cstyle.width !== item.styles.size.x || cstyle.height !== item.styles.size.y) {
      appendToResult (parent || component, `.${item.cssClassName}`, 'width &times; height', `${cstyle.width} &times ${cstyle.height}`, `${item.styles.size.x} &times; ${item.styles.size.y}`);
      component.classList.add ("bot-error");
    }
  }

  const areColourObjectsSame = (m, objColour) => {
    if (m[1] && m[1] === "rgba") {
      if (m[2] != objColour.r || m[3] != objColour.g || m[4] != objColour.b || m[5] != objColour.a) {
        return false;
      }
    }
    else if (m[6] && m[6] === "rgb") {
      if (m[7] != objColour.r || m[8] != objColour.g || m[9] != objColour.b) {
        return false;
      }
    }

    return true;
  }

  const validateElementBackgroundColor = (className, bgColour, e) => {
    let estyle = window.getComputedStyle (e);
    let m = patt_rgb_a.exec (estyle.backgroundColor);
    if (!areColourObjectsSame (m, bgColour)) {
      appendToResult (e, className, `backgroundColor`, estyle.backgroundColor, buildStringRgbA (bgColour));
      e.classList.add ("bot-error");
    }
  }

  const validateElementRadius = (className, valueRadius, e) => {
    let estyle = window.getComputedStyle (e);
    if (parseFloat (estyle.borderRadius) !== valueRadius) {
      appendToResult (e, className, `borderRadius`, estyle.borderRadius, valueRadius);
      e.classList.add ("bot-error");
    }
  }

  const validateElementRadii = (className, radii, e) => {
    if (radii && radii.length === 4) {
      let estyle = window.getComputedStyle (e);
      if (
        parseFloat (estyle.borderTopLeftRadius) != radii[0] ||
        parseFloat (estyle.borderTopRightRadius) != radii[1] ||
        parseFloat (estyle.borderBottomRightRadius) != radii[2] ||
        parseFloat (estyle.borderBottomLeftRadius) != radii[3]
      ) {
        appendToResult (e, className, `borderRadius`, `${estyle.borderTopLeftRadius} ${estyle.borderTopRightRadius} ${estyle.borderBottomRightRadius} ${estyle.borderBottomLeftRadius}`, radii.join (" "));
        e.classList.add ("bot-error");
      }
    }
  }

  const validatePadding = (className, style, value, e) => {
    let estyle = window.getComputedStyle (e);
    if (parseFloat (estyle[style]) !== value) {
      appendToResult (e, className, style, estyle[style], value);
      e.classList.add ("bot-error");
    }
  }

  const validateShadow = (className, styleShadow, e) => {
    let estyle = window.getComputedStyle (e);
    if (estyle.boxShadow) {
      let botShadow = [];
      styleShadow.forEach (
        (s) => {
          roundColourValue (s.color);
          botShadow.push (buildStringBoxShadow (s));
        }
      );
      let strBoxShadow = botShadow.join (", ");
  
      let groups = [];
      let m;
      while (m = patt_BoxShadow.exec (estyle.boxShadow)) {
        groups.unshift (`${m[2]} ${m[1]}`);
      }
      let strestyle = groups.length > 0 ? groups.join (", ") : "none";
  
      if (strestyle != strBoxShadow) {
        appendToResult (e, className, `boxShadow`, strestyle, strBoxShadow);
        e.classList.add ("bot-error");
      }
    }
  }

  const validatePseudo = (parent, pos, item) => {
    let children = parent.children;
    children = Array.from (children);
    children.forEach (
      (sibling) => {
        let pstyle = window.getComputedStyle (sibling, `:${pos}`);
        if (pstyle.content != "none") {
          TYPE_STYLES.root.forEach (
            (style) => {
              switch (style) {
                case "size":
                  let wh = { 
                    w: parseFloat (pstyle.width),
                    h: parseFloat (pstyle.height),
                  };
                  if (item.styles[style].x != wh.w || item.styles[style].y != wh.h) {
                    appendToResult (parent, `${sibling.tagName.toLowerCase()}::${item.cssClassName}`, 'width &times; height', `${wh.w} &times ${wh.h}`, `${item.styles[style].x} &times; ${item.styles[style].y}`);
                    parent.classList.add ("bot-error");
                  }
                  break;

                case "backgroundColor":
                  if (item.styles[style] && pstyle[style]) {
                    roundColourValue (item.styles[style]);
                    let m = patt_rgb_a.exec (pstyle.backgroundColor);
                    if (!areColourObjectsSame (m, item.styles[style])) {
                      appendToResult (parent, `${sibling.tagName.toLowerCase()}::${item.cssClassName}`, 'backgroundColor', estyle.backgroundColor, buildStringRgbA (item.styles[style]));
                      parent.classList.add ("bot-error");
                    }
                  }
                  break;

                case "fills":
                  if (item.styles[style] && item.styles[style].length > 0) {
                    item.styles[style].forEach (
                      (f) => {
                        roundColourValue (f.color);
                        let m = patt_rgb_a.exec (pstyle.backgroundColor);
                        if (!areColourObjectsSame (m, f.color)) {
                          appendToResult (parent, `${sibling.tagName.toLowerCase()}::${item.cssClassName}`, 'backgroundColor', pstyle.backgroundColor, buildStringRgbA (f.color));
                          parent.classList.add ("bot-error");
                        }
                      }
                    );
                  }
  
                case "cornerRadius":
                  if (!item.styles.rectangleCornerRadii || item.styles.rectangleCornerRadii && item.styles.rectangleCornerRadii.length === 0) {
                    let pr = parseFloat (pstyle.borderRadius);
                    if (!isNaN (pr) && pr != item.styles[style]) {
                      appendToResult (parent, `${sibling.tagName.toLowerCase()}::${item.cssClassName}`, `borderRadius`, `${pr}`, `${item.styles[style] || '0'}`);
                      parent.classList.add ("bot-error");
                    }
                  }
                  break;
    
                case "rectangleCornerRadii":
                  if (!item.styles.cornerRadius) {
                    if (
                      parseFloat (pstyle.borderTopLeftRadius) != item.styles[style][0] ||
                      parseFloat (pstyle.borderTopRightRadius) != item.styles[style][1] ||
                      parseFloat (pstyle.borderBottomRightRadius) != item.styles[style][2] ||
                      parseFloat (pstyle.borderBottomLeftRadius) != item.styles[style][3]
                    ) {
                      appendToResult (parent, `${sibling.tagName.toLowerCase()}::${item.cssClassName}`, `borderRadius`, `${pstyle.borderTopLeftRadius} ${pstyle.borderTopRightRadius} ${pstyle.borderBottomRightRadius} ${pstyle.borderBottomLeftRadius}`, item.styles[style].join (" "));
                      parent.classList.add ("bot-error");
                    }
                  }
                  break;

                case "paddingTop":
                case "paddingRight":
                case "paddingBottom":
                case "paddingLeft":
                  let pp = parseFloat (pstyle[style]);
                  pp = isNaN (pp) ? 0 : pp;
                  let ip = item.styles[style] || 0;
                  if (pp != ip) {
                    appendToResult (parent, `${sibling.tagName.toLowerCase()}::${item.cssClassName}`, style, pp, ip);
                    parent.classList.add ("bot-error");
                  }
                  break;
                
                default:
                  console.log (style, pstyle[style], item.styles[style]);
                  if (item.styles[style] && pstyle[style] && item.styles[style] !== pstyle[style]) {
                    appendToResult (parent, `${item.cssClassName} ${sibling.tagName}::${item.cssClassName}`, style, pstyle[style], item.styles[style]);
                    parent.classList.add ("bot-error");
                  }
                  break;
              }
            }
          );
        }
      }
    );
  }

  const validateComponentChild = (parent, child, item) => {

    let estyle = window.getComputedStyle (child);
    let botStyle;
    switch (item.cssClassName) {
      case "label":
        TYPE_STYLES.text.forEach (
          (style) => {
            botStyle = item.styles[style];

            switch (botStyle) {
              case "TITLE":
                botStyle = "capitalize";
                break;

              case "UPPERCASE":
                botStyle = "uppercase";
                break;

              case "LOWERCASE":
                botStyle = "lowercase";
                break;

              case "INITIAL":
                botStyle = "initial";
                break;
            }

            switch (style) {
              case "textCase":
                style = "textTransform";
                break;

              case "lineHeightPx":
                style = "lineHeight";
                break;

              case "textAlignHorizontal":
                style = "textAligh";
                break;

              /*
              case "paragraphSpacing":
                style = "marginBottom";
                break;
              */

              default:
                break;
            }

            if (botStyle && estyle[style] && !estyle[style].includes (botStyle)) {
              appendToResult (parent, `.${item.cssClassName}`, style, estyle[style], botStyle);
            }
          }
        );
        break;
      
      default:

        TYPE_STYLES.root.forEach (
          (style) => {
            botStyle = item.styles[style];
            switch (style) {
              case "size":
                validateWidthHeight (item, child, parent);
                break;

              case "backgroundColor":
                if (botStyle) {
                  validateElementBackgroundColor (`.${item.cssClassName}`, botStyle, child);
                }
                break;

              case "fills":
                if (Array.isArray (item.styles[style]) && item.styles[style].length > 0) {
                  item.styles[style].forEach (
                    (f) => {
                      let itemColour = roundColourValue (f.color);
                      validateElementBackgroundColor (`.${item.cssClassName}`, itemColour, child);
                    }
                  );
                }

                break;

              case "rectangleCornerRadii":
                if (botStyle) {
                  validateElementRadii (`${item.cssClassName}`, botStyle, child);
                }
                break;
              
              default:
                if (botStyle && botStyle != estyle[style]) {
                  appendToResult (parent, `.${item.cssClassName}`, style, estyle[style], botStyle);
                }
                break;
            }
          }
        );
        break;
    }
  }

  const validateComponentChildren = (component, item) => {
    item.children.forEach (
      (childStyle) => {
        if ((['before', 'after']).indexOf (childStyle.cssClassName) > -1) {
          validatePseudo (component, childStyle.cssClassName, childStyle);
        }
        else {
          let cChildren = component.querySelectorAll (`.${childStyle.cssClassName}`);
          cChildren.forEach (
            (cChild) => {
              validateComponentChild (component, cChild, childStyle);
            }
          );
        }
      }
    );
  }

  const validateComponentStyle = (item) => {

    if (item.styles.color) {
      roundColourValue (item.styles.color);
    }

    if (item.styles.backgroundColor) {
      roundColourValue (item.styles.backgroundColor);
    }

    if (item.styles.fills && item.styles.fills.length > 0) {
      item.styles.fills.forEach (
        (f) => {
          roundColourValue (f.color);
        }
      );
    }

    let components = document.querySelectorAll (`.${item.cssClassName}`);
    components.forEach (
      (c) => {
        TYPE_STYLES.root.forEach (
          (style) => {

            if (item.styles[style]) {
              switch (style) {
                case 'size':
                  /* size is dynamic */
                  // validateWidthHeight (item, c);
                  break;

                case 'backgroundColor':
                  validateElementBackgroundColor (`.${item.cssClassName}`, item.styles[style], c);
                  break;
                
                case 'fills':
                  break;

                case 'cornerRadius':
                  validateElementRadius (`.${item.cssClassName}`, item.styles[style], c);
                  break;

                case 'rectangleCornerRadii':
                  validateElementRadii (`.${item.cssClassName}`, item.styles[style], c);
                  break;

                case 'paddingTop':
                case 'paddingRight':
                case 'paddingBottom':
                case 'paddingLeft':
                  validatePadding (`.${item.cssClassName}`, style, item.styles[style], c);
                  break;
              }
            }
          }
        );

        if (item.styles.boxShadow) {
          validateShadow (`.${item.cssClassName}`, item.styles.boxShadow, c);
        }

        if (item.children) {
          validateComponentChildren (c, item);
        }
      }
    );
  }

  const validateDocument = (data) => {
    data.forEach (
      (item) => {
        switch (item.styleType) {
          case 'color':
            validateStyleColours (item);
            break;

          case 'text':
            validateStyleText (item);
            break;

          case 'shadow':
            validateStyleShadow (item);
            break;

          case 'component':
            validateComponentStyle (item);
            break;
        }
      }
    );
  }

  const setBtnLock = (locked = false) => {
    btnBot.innerHTML = locked ? VERBIAGE.btnLoading : VERBIAGE.btnNormal;
    btnBot.disabled = locked ? true : false;
  }

  const displayModal = (show = false) => {
    if (show) {
      modalBot.classList.remove ("d-none");
      document.body.scrollTop = 0;
      document.body.style.overflowY = "hidden";
    }
    if (!show) {
      modalBot.classList.add ("d-none");
      document.body.style.overflowY = "";
    }
  }

  const clearBotError = () => {
    let errors = document.querySelectorAll (".bot-error");
    errors.forEach (
      (e) => {
        e.classList.remove ("bot-error");
      }
    );
  }
  
  const startBot = async () => {

    clearBotError ();
    setBtnLock (true);
    
    console.log ('Downloading Figma file...');
    const doc = await downloadDoc (API_KEY, FILE_ID);
    // fs.writeFileSync ('figma.json', JSON.stringify (doc, 0, 2));
    // const doc = JSON.parse (fs.readFileSync ('figma.json', 'utf-8'));
    
    console.log ('Extracting bot data from Figma file...');
    let dataBot = await getDocNodes (doc);
    
    // fs.writeFileSync ('dump/nodes.json', JSON.stringify (nodes, 0, 2));
  
    setBtnLock (false);

    return dataBot;
  }

  const fakeBot = () => {
    clearBotError ();
    return JSON.parse (JSON.stringify (staticData));
  }

  const runUiDesignTest = (data) => {
    areaResults.innerHTML = "";
    validateDocument (data);
    displayModal (true);
  }

  const onClickDismissModal = () => {
    displayModal (false);
  }

  const onClickStartBot = async () => {
    let dataBot = window.location.hostname === "localhost" ? fakeBot () : await startBot ();
    runUiDesignTest (dataBot);
  }

  const setupUi = () => {

    areaResults = document.getElementById ('content-results');

    modalBot = document.getElementById ('modal-bot');
    displayModal (false);

    btnDismissModal = document.querySelectorAll ('.btn-modal-dismiss');
    btnDismissModal.forEach (
      (e) => {
        e.addEventListener (
          'click',
          onClickDismissModal
        );
      }
    );

    btnBot = document.getElementById ('buttonDesignBot');
    btnBot.innerHTML = VERBIAGE.btnNormal;
    btnBot.addEventListener (
      'click',
      onClickStartBot
    );
  }

  document.addEventListener (
    'DOMContentLoaded',
    setupUi
  );

})()